import { createHash, randomBytes } from 'node:crypto';
import { execFile } from 'node:child_process';
import { constants } from 'node:fs';
import { lstat, mkdir, open, readdir, realpath, rename, unlink } from 'node:fs/promises';
import { basename, dirname, isAbsolute, join, parse, relative, resolve, sep } from 'node:path';
import { promisify } from 'node:util';

const runFile = promisify(execFile);
const fileHash = bytes => createHash('sha256').update(bytes).digest('hex');
const sha = value => typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);

function safeEnvironment() {
  const env = { ...process.env };
  for (const key of Object.keys(env)) {
    if (key.toUpperCase().startsWith('GIT_')) delete env[key];
  }
  return env;
}

async function git(root, args, allowExitOne = false, env = safeEnvironment()) {
  try {
    const result = await runFile('git', ['-C', root, ...args], {
      cwd: root, env, timeout: 10000, maxBuffer: 1024 * 1024,
      windowsHide: true,
    });
    return { status: 0, stdout: result.stdout.trimEnd() };
  } catch (error) {
    if (allowExitOne && error.code === 1) return { status: 1, stdout: '' };
    throw new Error('LOCAL_GIT_COMMAND_FAILED');
  }
}

// A refused observation must finish all its Git reads. A sibling subprocess
// can otherwise still hold the selected directory open on Windows.
async function finishGitReads(reads) {
  const results = await Promise.allSettled(reads);
  return results.map(result => {
    if (result.status === 'rejected') throw result.reason;
    return result.value;
  });
}

// Read only the selected checkout's GitHub origin and its advertised HEAD.
// Caller input can reject a mismatch, but cannot choose a URL or a credential.
export async function observeGitHubOrigin(root, requestedRepository) {
  const { stdout: url } = await git(root, ['remote', 'get-url', 'origin']);
  return observeGitHubRemote(root, requestedRepository, url);
}

// ls-remote also works in a non-repository directory for a Host-selected repository.
export async function observeGitHubRemote(root, requestedRepository, url = 'https://github.com/' + requestedRepository + '.git') {
  const match = /^https:\/\/github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+?)(?:\.git)?\/?$/.exec(url);
  if (!match || match[1] !== requestedRepository || match[1].split('/').some(p => p === '.' || p === '..')) return;
  // Use the exact HTTPS URL, refusing rewrites, redirects and other protocols.
  if ((await git(root, ['ls-remote', '--get-url', '--', url])).stdout !== url) return;
  const { stdout } = await git(root, ['-c', 'protocol.allow=never', '-c', 'protocol.https.allow=always',
    '-c', 'http.followRedirects=false', '-c', 'credential.interactive=false',
    'ls-remote', '--exit-code', '--', url, 'HEAD'], false, { ...safeEnvironment(), GIT_TERMINAL_PROMPT: '0' });
  const head = /^([a-f0-9]{40})\tHEAD$/.exec(stdout);
  if (head) return { provider: 'github', repository: match[1], revision: head[1] };
}

function safeFilePath(path) {
  if (typeof path !== 'string' ||
      !/^[A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)*$/.test(path)) return false;
  return path.split('/').every(part => part !== '.' && part !== '..' &&
    part.toLowerCase() !== '.git');
}

async function checkedFile(root, path) {
  if (!safeFilePath(path)) throw new Error('LOCAL_GIT_SCOPE_INVALID');
  const full = resolve(root, ...path.split('/'));
  const rel = relative(root, full);
  if (rel === '..' || rel.startsWith(`..${sep}`) || isAbsolute(rel) || !rel) {
    throw new Error('LOCAL_GIT_SCOPE_INVALID');
  }
  const parent = dirname(full);
  // No implicitly created directories or symlinked parent aliases.
  if (await realpath(parent) !== parent) throw new Error('LOCAL_GIT_PATH_ALIAS');
  const name = path.split('/').at(-1);
  const siblings = await readdir(parent);
  if (siblings.some(part => part.toLowerCase() === name.toLowerCase() && part !== name)) {
    throw new Error('LOCAL_GIT_CASE_ALIAS');
  }
  let entry;
  try {
    entry = await lstat(full);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  if (entry && !entry.isFile()) throw new Error('LOCAL_GIT_NOT_REGULAR_FILE');
  return { full, exists: Boolean(entry), entry };
}

/** Fail closed if lstat's file is replaced with a symlink before reading. */
async function readStableFile(full, original, read = handle => handle.readFile()) {
  const handle = await open(full, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
  try {
    const before = await handle.stat();
    if (!original || !before.isFile() ||
        before.dev !== original.dev || before.ino !== original.ino) {
      throw new Error('LOCAL_GIT_PATH_DRIFT');
    }
    const result = await read(handle);
    const after = await handle.stat();
    if (after.size !== before.size || after.mtimeMs !== before.mtimeMs ||
        after.dev !== before.dev || after.ino !== before.ino) {
      throw new Error('LOCAL_GIT_CONTENT_DRIFT');
    }
    return result;
  } finally {
    await handle.close();
  }
}

async function trackedAndClean(root, path) {
  const tracked = await git(root, ['ls-files', '--error-unmatch', '--', path], true);
  if (tracked.status !== 0) return false;
  const status = await git(root, ['status', '--porcelain=v1',
    '--untracked-files=all', '--', path]);
  return status.stdout === '';
}

/**
 * Installed, selected Local Git Host. Creates a missing file, or replaces one
 * clean tracked file with an exact approved old-content digest. No commit or
 * delete is performed. The same-directory rename is atomic but cannot stop
 * uncooperative writers that ignore the Host's cooperative sibling lock.
 * Installation and the execution context must independently bind this root
 * and grant the exact file change. A successful file effect is NOT acceptance
 * of the workflow's post-mutation validations or whole Mission.
 */
export async function createLocalGitHost({ root } = {}) {
  if (typeof root !== 'string' || !root || !isAbsolute(root)) {
    throw new Error('LOCAL_GIT_ROOT_REQUIRED');
  }
  const canonicalRoot = await realpath(root);
  const actualRoot = (await git(canonicalRoot, ['rev-parse', '--show-toplevel'])).stdout;
  if (await realpath(actualRoot) !== canonicalRoot ||
      (await git(canonicalRoot, ['rev-parse', '--is-inside-work-tree'])).stdout !== 'true') {
    throw new Error('LOCAL_GIT_WRONG_ROOT');
  }

  function validateOperation(operation) {
    if (record(operation) &&
        operation.workflowPath === 'workflows/authoritative-document-update.md' &&
        (typeof operation.workBranch !== 'string' ||
         !/^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(operation.workBranch) ||
         operation.workBranch.includes('..') || operation.workBranch.includes('//') ||
         operation.workBranch.endsWith('/') ||
         operation.workBranch === 'main' || operation.workBranch === 'master')) {
      throw new Error('LOCAL_GIT_DOCUMENT_WORK_BRANCH_REQUIRED');
    }
    if (!record(operation) || !record(operation.target) ||
        operation.target.provider !== 'local-git' ||
        operation.target.root !== canonicalRoot ||
        !sha(operation.target.revision) ||
        operation.expectedRevision !== operation.target.revision ||
        !record(operation.file) || !safeFilePath(operation.file.path) ||
        typeof operation.file.content !== 'string' ||
        typeof operation.file.purpose !== 'string' || !operation.file.purpose.trim() ||
        typeof operation.file.sha256 !== 'string' ||
        fileHash(Buffer.from(operation.file.content, 'utf8')) !== operation.file.sha256 ||
        (operation.file.previousSha256 !== undefined &&
          (typeof operation.file.previousSha256 !== 'string' ||
            !/^[a-f0-9]{64}$/.test(operation.file.previousSha256) ||
            operation.file.previousSha256 === operation.file.sha256)) ||
        typeof operation.effectId !== 'string' || !operation.effectId.trim()) {
      throw new Error('LOCAL_GIT_OPERATION_NOT_BOUND');
    }
  }

  async function inspect(operation) {
    validateOperation(operation);
    const head = (await git(canonicalRoot, ['rev-parse', 'HEAD'])).stdout;
    const branch = await git(canonicalRoot, ['symbolic-ref', '-q', '--short', 'HEAD'], true);
    const target = { ...operation.target };
    const observed = { target, effectId: operation.effectId, path: operation.file.path };
    const unknown = { ...observed, state: 'UNKNOWN', evidenceRef: `git:${head}:unreconciled` };
    if (head !== operation.expectedRevision || branch.status !== 0 ||
        (operation.workBranch !== undefined && branch.stdout !== operation.workBranch)) {
      return unknown;
    }
    const { full, exists, entry } = await checkedFile(canonicalRoot, operation.file.path);
    const ignored = await git(canonicalRoot, ['check-ignore', '--no-index', '-q', '--', operation.file.path], true);
    if (ignored.status === 0) return unknown;
    if (exists) {
      const actualHash = fileHash(await readStableFile(full, entry));
      if (actualHash === operation.file.sha256) {
        return { ...observed, state: 'MATCH', sha256: actualHash,
          evidenceRef: `git:${head}:${actualHash}` };
      }
      if (operation.file.previousSha256 === actualHash &&
          await trackedAndClean(canonicalRoot, operation.file.path)) {
        return { ...observed, state: 'ABSENT',
          evidenceRef: `git:${head}:preimage:${actualHash}` };
      }
      return unknown;
    }
    if (operation.file.previousSha256 !== undefined) return unknown;
    const status = (await git(canonicalRoot, ['status', '--porcelain=v1',
      '--untracked-files=all', '--', operation.file.path])).stdout;
    if (status) return unknown;
    return { ...observed, state: 'ABSENT', evidenceRef: `git:${head}:absent` };
  }

  async function dispatch(operation) {
    validateOperation(operation);
    const before = await inspect(operation);
    if (before.state !== 'ABSENT') throw new Error('LOCAL_GIT_EFFECT_NOT_ABSENT');
    const { full, exists } = await checkedFile(canonicalRoot, operation.file.path);
    if (!operation.file.previousSha256) {
      // O_EXCL prevents overwriting an existing file, even after a race.
      if (exists) throw new Error('LOCAL_GIT_FILE_ALREADY_EXISTS');
      if ((await git(canonicalRoot, ['rev-parse', 'HEAD'])).stdout !== operation.expectedRevision ||
          (operation.workBranch !== undefined &&
            (await git(canonicalRoot, ['symbolic-ref', '-q', '--short', 'HEAD'], true)).stdout !== operation.workBranch)) {
        throw new Error('LOCAL_GIT_HEAD_DRIFT');
      }
      const descriptor = await open(full, constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL, 0o600);
      try {
        await descriptor.writeFile(Buffer.from(operation.file.content, 'utf8'));
        await descriptor.sync();
      } finally {
        await descriptor.close();
      }
      return;
    }

    if (!exists) throw new Error('LOCAL_GIT_PREIMAGE_MISSING');
    // A cooperative lock is held for the exact sibling target during replace.
    const lockPath = join(dirname(full), `.${basename(full)}.spsuwi8.lock`);
    const lock = await open(lockPath, constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL, 0o600);
    let temporaryPath;
    try {
      const checked = await inspect(operation);
      if (checked.state !== 'ABSENT') throw new Error('LOCAL_GIT_PREIMAGE_DRIFT');
      const original = await checkedFile(canonicalRoot, operation.file.path);
      if (!original.exists ||
          fileHash(await readStableFile(original.full, original.entry)) !== operation.file.previousSha256) {
        throw new Error('LOCAL_GIT_PREIMAGE_DRIFT');
      }
      const originalMode = original.entry.mode & 0o777;
      temporaryPath = join(dirname(full),
        `.${basename(full)}.spsuwi8-${randomBytes(16).toString('hex')}.tmp`);
      const temp = await open(temporaryPath,
        constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL, originalMode);
      try {
        await temp.writeFile(Buffer.from(operation.file.content, 'utf8'));
        await temp.chmod(originalMode);
        await temp.sync();
      } finally {
        await temp.close();
      }
      // Recheck HEAD, branch, target inode, preimage bytes and tracked-clean
      // immediately before the rename; conflicts refuse replacement.
      const currentBranch = await git(canonicalRoot, ['symbolic-ref', '-q', '--short', 'HEAD'], true);
      if ((await git(canonicalRoot, ['rev-parse', 'HEAD'])).stdout !== operation.expectedRevision ||
          currentBranch.status !== 0 ||
          (operation.workBranch !== undefined && currentBranch.stdout !== operation.workBranch)) {
        throw new Error('LOCAL_GIT_HEAD_DRIFT');
      }
      const current = await checkedFile(canonicalRoot, operation.file.path);
      if (!current.exists || current.entry.dev !== original.entry.dev ||
          current.entry.ino !== original.entry.ino ||
          fileHash(await readStableFile(current.full, current.entry)) !== operation.file.previousSha256 ||
          !(await trackedAndClean(canonicalRoot, operation.file.path))) {
        throw new Error('LOCAL_GIT_PREIMAGE_DRIFT');
      }
      await rename(temporaryPath, full);
      temporaryPath = undefined;
    } finally {
      if (temporaryPath) await unlink(temporaryPath).catch(() => {});
      await lock.close();
      await unlink(lockPath);
    }
  }
  return Object.freeze({ root: canonicalRoot, inspect, dispatch });
}


/**
 * Repository-less Project Start bootstrap Host. Used only after the installed
 * Core admits an exact, trusted initial-repository effect. Never stages user
 * files, changes an existing checkout or creates a remote/worktree/merge.
 * An empty initial commit establishes a real SHA-1 HEAD without inventing
 * project files or author identity.
 */
export async function createLocalGitBootstrapHost({ root } = {}) {
  if (typeof root !== 'string' || !root || !isAbsolute(root)) {
    throw new Error('LOCAL_GIT_BOOTSTRAP_ROOT_REQUIRED');
  }
  const canonicalRoot = await realpath(root);
  const initial = await lstat(canonicalRoot);
  if (!initial.isDirectory() || canonicalRoot !== resolve(root)) {
    throw new Error('LOCAL_GIT_BOOTSTRAP_ROOT_ALIAS');
  }

  function validateOperation(operation) {
    if (!record(operation) || operation.operation !== 'INITIALIZE_LOCAL_GIT' ||
        operation.root !== canonicalRoot || operation.branch !== 'main' ||
        typeof operation.missionId !== 'string' || !operation.missionId.trim() ||
        typeof operation.releaseId !== 'string' || !operation.releaseId.trim() ||
        typeof operation.reviewEvidenceRef !== 'string' || !operation.reviewEvidenceRef.trim() ||
        typeof operation.effectId !== 'string' ||
        !/^[A-Za-z0-9][A-Za-z0-9._:-]{0,95}$/.test(operation.effectId) ||
        typeof operation.authorName !== 'string' || !operation.authorName.trim() ||
        operation.authorName.length > 160 || /[\r\n\x00-\x1f]/.test(operation.authorName) ||
        typeof operation.authorEmail !== 'string' ||
        !/^[^\s@<>]+@[^\s@<>]+$/.test(operation.authorEmail) ||
        operation.authorEmail.length > 254) {
      throw new Error('LOCAL_GIT_BOOTSTRAP_OPERATION_INVALID');
    }
  }

  async function ancestorCheckoutExists() {
    try {
      await runFile('git', ['-C', canonicalRoot, 'rev-parse', '--show-toplevel'], {
        cwd: canonicalRoot, env: safeEnvironment(), timeout: 10000,
        maxBuffer: 1024 * 1024, windowsHide: true,
      });
      return true;
    } catch (error) {
      if (error.code === 128) return false; // Not inside an existing repository.
      throw new Error('LOCAL_GIT_BOOTSTRAP_PROBE_FAILED');
    }
  }

  async function inspect(operation) {
    validateOperation(operation);
    const observed = { root: canonicalRoot, effectId: operation.effectId, branch: 'main' };
    const unknown = { ...observed, state: 'UNKNOWN' };
    const rootStat = await lstat(canonicalRoot);
    if (!rootStat.isDirectory() || rootStat.dev !== initial.dev || rootStat.ino !== initial.ino ||
        await realpath(canonicalRoot) !== canonicalRoot) return unknown;
    const entries = await readdir(canonicalRoot);
    if (entries.length === 0) {
      return (await ancestorCheckoutExists()) ? unknown : { ...observed, state: 'ABSENT' };
    }
    if (entries.length !== 1 || entries[0] !== '.git') return unknown;
    try {
      const gitEntry = await lstat(join(canonicalRoot, '.git'));
      if (!gitEntry.isDirectory()) return unknown; // No implicit linked-worktree bootstrap.
      const [top, revision, branch, rootCommit, paths, status, message, author] =
        await finishGitReads([
          git(canonicalRoot, ['rev-parse', '--show-toplevel']),
          git(canonicalRoot, ['rev-parse', 'HEAD']),
          git(canonicalRoot, ['symbolic-ref', '-q', '--short', 'HEAD']),
          git(canonicalRoot, ['rev-list', '--parents', '-n', '1', 'HEAD']),
          git(canonicalRoot, ['ls-tree', '-r', '--name-only', 'HEAD']),
          git(canonicalRoot, ['status', '--porcelain=v1', '--untracked-files=all']),
          git(canonicalRoot, ['show', '-s', '--format=%B', 'HEAD']),
          git(canonicalRoot, ['show', '-s', '--format=%an%n%ae', 'HEAD']),
        ]);
      const expectedMessage = 'spsuwi8 initial repository: ' + operation.effectId;
      if (await realpath(top.stdout) !== canonicalRoot || !sha(revision.stdout) ||
          branch.stdout !== 'main' || rootCommit.stdout !== revision.stdout ||
          paths.stdout !== '' || status.stdout !== '' ||
          message.stdout !== expectedMessage ||
          author.stdout !== operation.authorName + '\n' + operation.authorEmail) {
        return unknown;
      }
      return { ...observed, state: 'MATCH', revision: revision.stdout,
        evidenceRef: 'git:' + revision.stdout + ':initial-empty:' + operation.effectId };
    } catch {
      return unknown; // Partial init/commit is never retried or deleted blindly.
    }
  }

  async function dispatch(operation) {
    validateOperation(operation);
    if ((await inspect(operation)).state !== 'ABSENT') {
      throw new Error('LOCAL_GIT_BOOTSTRAP_NOT_ABSENT');
    }
    // Recheck the exact, empty directory before Git makes an irreversible
    // metadata/first-commit effect. No file from the directory is staged.
    if ((await readdir(canonicalRoot)).length !== 0) {
      throw new Error('LOCAL_GIT_BOOTSTRAP_ROOT_CHANGED');
    }
    // Atomically claim the Git metadata namespace; a competing bootstrap
    // cannot reinitialize our half-written repository after its own precheck.
    await mkdir(join(canonicalRoot, '.git'));
    await git(canonicalRoot, ['init', '-q', '-b', 'main', '--object-format=sha1']);
    // Commit identity comes from the trusted project/user context, not the
    // model request, git global defaults or a fabricated human principal.
    await git(canonicalRoot, [
      '-c', 'user.name=' + operation.authorName,
      '-c', 'user.email=' + operation.authorEmail,
      '-c', 'commit.gpgSign=false',
      '-c', 'core.hooksPath=.git/spsuwi8-bootstrap-disabled-hooks',
      'commit', '--allow-empty', '-q', '-m',
      'spsuwi8 initial repository: ' + operation.effectId,
    ]);
    if ((await inspect(operation)).state !== 'MATCH') {
      throw new Error('LOCAL_GIT_BOOTSTRAP_READBACK_FAILED');
    }
  }

  return Object.freeze({ root: canonicalRoot, inspect, dispatch });
}


/**
 * Prepare/reuse an exact isolated Local Git worktree after Core admits the
 * separately authorized repository mutation. Never changes the originating
 * checkout, stages files, commits, merges or cleans up someone else's worktree.
 */
export async function createLocalGitWorktreeHost({ root } = {}) {
  if (typeof root !== 'string' || !isAbsolute(root)) {
    throw new Error('LOCAL_GIT_WORKTREE_ORIGIN_REQUIRED');
  }
  const canonicalRoot = await realpath(root);
  const actualTop = (await git(canonicalRoot, ['rev-parse', '--show-toplevel'])).stdout;
  if (await realpath(actualTop) !== canonicalRoot) {
    throw new Error('LOCAL_GIT_WORKTREE_ORIGIN_MISMATCH');
  }
  const baseCommon = (await git(canonicalRoot, ['rev-parse', '--git-common-dir'])).stdout;
  const canonicalCommon = await realpath(resolve(canonicalRoot, baseCommon));

  function validBranch(branch) {
    return typeof branch === 'string' &&
      /^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(branch) &&
      !branch.includes('..') && !branch.includes('//') &&
      !branch.endsWith('/') && !branch.endsWith('.lock') &&
      !['main', 'master', 'HEAD'].includes(branch);
  }

  function validateOperation(operation) {
    if (!record(operation) || operation.operation !== 'PREPARE_LOCAL_WORKTREE' ||
        operation.root !== canonicalRoot || !sha(operation.expectedRevision) ||
        !validBranch(operation.branch) ||
        typeof operation.worktreeRoot !== 'string' ||
        !isAbsolute(operation.worktreeRoot) ||
        resolve(operation.worktreeRoot) !== operation.worktreeRoot ||
        operation.worktreeRoot === canonicalRoot ||
        typeof operation.missionId !== 'string' || !operation.missionId.trim() ||
        typeof operation.releaseId !== 'string' || !operation.releaseId.trim() ||
        typeof operation.effectId !== 'string' ||
        !/^[A-Za-z0-9][A-Za-z0-9._:-]{0,95}$/.test(operation.effectId)) {
      throw new Error('LOCAL_GIT_WORKTREE_OPERATION_INVALID');
    }
    const relOut = relative(canonicalRoot, operation.worktreeRoot);
    const relIn = relative(operation.worktreeRoot, canonicalRoot);
    if ((relOut && !relOut.startsWith('..' + sep) && relOut !== '..' && !isAbsolute(relOut)) ||
        (relIn && !relIn.startsWith('..' + sep) && relIn !== '..' && !isAbsolute(relIn))) {
      throw new Error('LOCAL_GIT_WORKTREE_OVERLAPPING_ROOT');
    }
  }

  async function inspect(operation) {
    validateOperation(operation);
    const observed = { root: canonicalRoot, worktreeRoot: operation.worktreeRoot,
      branch: operation.branch, effectId: operation.effectId };
    const unknown = { ...observed, state: 'UNKNOWN' };
    const actualRevision = (await git(canonicalRoot, ['rev-parse', 'HEAD'])).stdout;
    if (actualRevision !== operation.expectedRevision) return unknown;
    const parent = dirname(operation.worktreeRoot);
    if (await realpath(parent) !== parent) return unknown;
    let entry;
    try {
      entry = await lstat(operation.worktreeRoot);
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
    if (!entry) {
      const branch = await git(canonicalRoot,
        ['show-ref', '--verify', '--quiet', 'refs/heads/' + operation.branch], true);
      return branch.status === 1 ? { ...observed, state: 'ABSENT' } : unknown;
    }
    if (!entry.isDirectory() ||
        await realpath(operation.worktreeRoot) !== operation.worktreeRoot) return unknown;
    try {
      const [top, branch, head, status, dir] = await finishGitReads([
        git(operation.worktreeRoot, ['rev-parse', '--show-toplevel']),
        git(operation.worktreeRoot, ['symbolic-ref', '-q', '--short', 'HEAD']),
        git(operation.worktreeRoot, ['rev-parse', 'HEAD']),
        git(operation.worktreeRoot, ['status', '--porcelain=v1', '--untracked-files=all']),
        git(operation.worktreeRoot, ['rev-parse', '--git-common-dir']),
      ]);
      if (await realpath(top.stdout) !== operation.worktreeRoot ||
          await realpath(resolve(operation.worktreeRoot, dir.stdout)) !== canonicalCommon ||
          branch.stdout !== operation.branch ||
          head.stdout !== operation.expectedRevision || status.stdout !== '') {
        return unknown;
      }
      return { ...observed, state: 'MATCH', revision: head.stdout,
        evidenceRef: 'git:' + head.stdout + ':worktree:' + operation.branch };
    } catch {
      return unknown;
    }
  }

  async function dispatch(operation) {
    validateOperation(operation);
    if ((await inspect(operation)).state !== 'ABSENT') {
      throw new Error('LOCAL_GIT_WORKTREE_NOT_ABSENT');
    }
    if ((await git(canonicalRoot, ['rev-parse', 'HEAD'])).stdout !== operation.expectedRevision ||
        await realpath(dirname(operation.worktreeRoot)) !== dirname(operation.worktreeRoot)) {
      throw new Error('LOCAL_GIT_WORKTREE_ORIGIN_DRIFT');
    }
    // Claim this exact empty worktree path before Git creates a branch; an
    // existing user folder, including a symlink, is never moved or replaced.
    await mkdir(operation.worktreeRoot);
    await git(canonicalRoot, ['worktree', 'add', '-b', operation.branch,
      operation.worktreeRoot, operation.expectedRevision]);
    if ((await inspect(operation)).state !== 'MATCH') {
      throw new Error('LOCAL_GIT_WORKTREE_READBACK_FAILED');
    }
  }

  return Object.freeze({ root: canonicalRoot, inspect, dispatch });
}


/**
 * Optional protected work-unit checkpoint (native client route). prepare() builds
 * an unreachable commit of exactly the selected files through a private
 * temporary index; the client's own Git tool then performs the one protected
 * ref update after Core admission. Ordinary commits do not use this Host.
 * No merge/stash or worktree cleanup is part of this operation.
 */
export async function createLocalGitCheckpointHost({ root } = {}) {
  if (typeof root !== 'string' || !isAbsolute(root)) {
    throw new Error('LOCAL_GIT_CHECKPOINT_ROOT_REQUIRED');
  }
  const canonicalRoot = await realpath(root);
  const actualTop = (await git(canonicalRoot, ['rev-parse', '--show-toplevel'])).stdout;
  if (await realpath(actualTop) !== canonicalRoot) {
    throw new Error('LOCAL_GIT_CHECKPOINT_WRONG_ROOT');
  }
  const gitDirectory = (await git(canonicalRoot, ['rev-parse', '--git-dir'])).stdout;
  const canonicalGitDirectory = await realpath(resolve(canonicalRoot, gitDirectory));

  function validate(operation) {
    if (!record(operation) || operation.operation !== 'COMMIT_LOCAL_WORK_UNIT' ||
        operation.root !== canonicalRoot ||
        !sha(operation.expectedRevision) ||
        typeof operation.branch !== 'string' ||
        !/^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(operation.branch) ||
        operation.branch.includes('..') || operation.branch.includes('//') ||
        operation.branch.endsWith('/') || operation.branch.endsWith('.lock') ||
        ['main', 'master', 'HEAD'].includes(operation.branch) ||
        !Array.isArray(operation.files) || operation.files.length === 0 ||
        operation.files.length > 32 ||
        operation.files.some(file => !record(file) || !safeFilePath(file.path) ||
          typeof file.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(file.sha256)) ||
        new Set(operation.files.map(file => file.path.toLowerCase())).size !== operation.files.length ||
        typeof operation.missionId !== 'string' || !operation.missionId.trim() ||
        typeof operation.releaseId !== 'string' || !operation.releaseId.trim() ||
        typeof operation.workflowPath !== 'string' || !operation.workflowPath.trim() ||
        typeof operation.effectId !== 'string' ||
        !/^[A-Za-z0-9][A-Za-z0-9._:-]{0,95}$/.test(operation.effectId) ||
        typeof operation.authorName !== 'string' || !operation.authorName.trim() ||
        operation.authorName.length > 160 || /[\r\n\x00-\x1f]/.test(operation.authorName) ||
        typeof operation.authorEmail !== 'string' ||
        !/^[^\s@<>]+@[^\s@<>]+$/.test(operation.authorEmail) ||
        operation.authorEmail.length > 254) {
      throw new Error('LOCAL_GIT_CHECKPOINT_OPERATION_INVALID');
    }
  }

  const message = operation => 'spsuwi8 work-unit checkpoint: ' + operation.effectId;
  const paths = operation => operation.files.map(file => file.path);
  const samePaths = (actual, expected) =>
    actual.length === expected.length &&
    actual.every((item, i) => item === expected[i]);

  // Working-tree form of the committed blob (Git's own smudge filters), so the
  // reviewed working-tree digest stays comparable under autocrlf/attributes.
  async function fileContentsAtHead(path) {
    const result = await runFile('git', ['-C', canonicalRoot, 'cat-file', '--filters', 'HEAD:' + path], {
      cwd: canonicalRoot, env: safeEnvironment(), encoding: 'buffer',
      timeout: 10000, maxBuffer: 1024 * 1024, windowsHide: true,
    });
    return result.stdout;
  }

  async function matchingWorktree(operation) {
    const expectedPaths = paths(operation);
    for (const file of operation.files) {
      const { full, exists, entry } = await checkedFile(canonicalRoot, file.path);
      if (!exists || fileHash(await readStableFile(full, entry)) !== file.sha256) {
        return false;
      }
      const ignored = await git(canonicalRoot, ['check-ignore', '--no-index', '-q', '--', file.path], true);
      if (ignored.status === 0) return false;
      // Committing a separately staged version of a selected file would
      // overwrite user-owned index intent, even when another file is approved.
      if ((await git(canonicalRoot, ['diff', '--cached', '--name-only', '--', file.path])).stdout) {
        return false;
      }
      const tracked = await git(canonicalRoot, ['ls-files', '--error-unmatch', '--', file.path], true);
      if (tracked.status === 0) {
        const diff = await git(canonicalRoot, ['diff', '--quiet', 'HEAD', '--', file.path], true);
        if (diff.status === 0) return false;
      }
    }
    return expectedPaths.length > 0;
  }

  async function inspect(operation) {
    validate(operation);
    const observed = { root: canonicalRoot, branch: operation.branch,
      effectId: operation.effectId };
    const unknown = { ...observed, state: 'UNKNOWN' };
    const [head, branch] = await Promise.all([
      git(canonicalRoot, ['rev-parse', 'HEAD']),
      git(canonicalRoot, ['symbolic-ref', '-q', '--short', 'HEAD'], true),
    ]);
    if (branch.status !== 0 || branch.stdout !== operation.branch || !sha(head.stdout)) {
      return unknown;
    }
    if (head.stdout === operation.expectedRevision) {
      return (await matchingWorktree(operation))
        ? { ...observed, state: 'ABSENT' } : unknown;
    }
    try {
      const [parents, subject, author, changes] = await Promise.all([
        git(canonicalRoot, ['rev-list', '--parents', '-n', '1', 'HEAD']),
        git(canonicalRoot, ['show', '-s', '--format=%B', 'HEAD']),
        git(canonicalRoot, ['show', '-s', '--format=%an%n%ae', 'HEAD']),
        git(canonicalRoot, ['diff-tree', '--no-commit-id', '--name-only', '-r', 'HEAD']),
      ]);
      const expectedPaths = paths(operation).sort();
      if (parents.stdout !== head.stdout + ' ' + operation.expectedRevision ||
          subject.stdout !== message(operation) ||
          author.stdout !== operation.authorName + '\n' + operation.authorEmail ||
          !samePaths(changes.stdout.split('\n').filter(Boolean).sort(), expectedPaths)) {
        return unknown;
      }
      for (const file of operation.files) {
        const treeEntry = await git(canonicalRoot, ['ls-tree', 'HEAD', '--', file.path]);
        if (!/^100(?:644|755) blob [a-f0-9]{40}\t/.test(treeEntry.stdout) ||
            fileHash(await fileContentsAtHead(file.path)) !== file.sha256) {
          return unknown;
        }
      }
      return { ...observed, state: 'MATCH', revision: head.stdout,
        parentRevision: operation.expectedRevision,
        evidenceRef: 'git:' + head.stdout + ':checkpoint:' + operation.effectId };
    } catch {
      return unknown;
    }
  }

  // ---- The client's own Git tool performs the effect. ----
  // prepare() writes only unreachable Git objects through a private temporary
  // index; it never moves a ref or touches the user's index or working tree.
  // The protected effect is one native compare-and-swap ref update of that
  // content-addressed commit, which Core admits before the client permission
  // flow (see host-dispatch.ts createCoreNativeLocalGitCheckpoint).
  async function gitRaw(args, { env = {}, encoding = 'utf8' } = {}) {
    try {
      const result = await runFile('git', ['-C', canonicalRoot, ...args], {
        cwd: canonicalRoot, env: { ...safeEnvironment(), ...env }, encoding,
        timeout: 10000, maxBuffer: 4 * 1024 * 1024, windowsHide: true,
      });
      return encoding === 'utf8' ? result.stdout.trimEnd() : result.stdout;
    } catch {
      throw new Error('LOCAL_GIT_COMMAND_FAILED');
    }
  }
  const byPath = (a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0;

  /** Scope of a prepared single-parent commit, derived only from Git objects. */
  async function preparedScope(expectedRevision, commit) {
    if (!sha(expectedRevision) || !sha(commit)) return null;
    try {
      const [type, parents, author, committer, names] = await Promise.all([
        gitRaw(['cat-file', '-t', commit]),
        gitRaw(['rev-list', '--parents', '-n', '1', commit]),
        gitRaw(['show', '-s', '--format=%an%n%ae', commit]),
        gitRaw(['show', '-s', '--format=%cn%n%ce', commit]),
        gitRaw(['diff-tree', '--no-commit-id', '--no-renames', '--name-only',
          '-r', expectedRevision, commit]),
      ]);
      if (type !== 'commit' || parents !== commit + ' ' + expectedRevision ||
          author !== committer) return null;
      const [authorName, authorEmail] = author.split('\n');
      const changed = names.split('\n').filter(Boolean).sort();
      if (!changed.length || changed.length > 32 || !changed.every(safeFilePath)) {
        return null;
      }
      const files = [];
      for (const path of changed) {
        // Deletions, symlinks and submodules are not part of this route.
        const entry = await gitRaw(['ls-tree', commit, '--', path]);
        const match = /^100(?:644|755) blob ([a-f0-9]{40})\t/.exec(entry);
        if (!match) return null;
        // Working-tree form of the stored blob: equal to the reviewed digest
        // when the blob is exactly what Git's own filters make of that file.
        files.push({ path, sha256: fileHash(await gitRaw(
          ['cat-file', '--filters', '--path=' + path, match[1]], { encoding: 'buffer' })) });
      }
      return { files, authorName, authorEmail };
    } catch {
      return null;
    }
  }

  async function verifyPrepared(operation, commit) {
    validate(operation);
    const scope = await preparedScope(operation.expectedRevision, commit);
    if (!scope) return false;
    const body = await gitRaw(['show', '-s', '--format=%B', commit]).catch(() => null);
    const expected = [...operation.files].sort(byPath);
    return body === message(operation) &&
      scope.authorName === operation.authorName &&
      scope.authorEmail === operation.authorEmail &&
      scope.files.length === expected.length &&
      scope.files.every((file, i) => file.path === expected[i].path &&
        file.sha256 === expected[i].sha256);
  }

  async function prepare(operation) {
    validate(operation);
    if ((await inspect(operation)).state !== 'ABSENT') {
      throw new Error('LOCAL_GIT_CHECKPOINT_NOT_ABSENT');
    }
    const index = join(canonicalGitDirectory,
      'spsuwi8-native-' + randomBytes(8).toString('hex') + '.index');
    const env = { GIT_INDEX_FILE: index };
    try {
      await gitRaw(['read-tree', operation.expectedRevision], { env });
      for (const file of operation.files) {
        const { full, exists, entry } = await checkedFile(canonicalRoot, file.path);
        if (!exists || fileHash(await readStableFile(full, entry)) !== file.sha256) {
          throw new Error('LOCAL_GIT_CHECKPOINT_DRIFT');
        }
        // Store the same blob a native `git add` would (Git's own clean
        // filters, e.g. autocrlf). Integrity is the round trip: the stored blob,
        // read back through Git's smudge filters, must equal the reviewed
        // working-tree digest. A file whose filters do not round-trip is refused.
        const blob = await gitRaw(['hash-object', '-w', '--', file.path]);
        if (!sha(blob)) throw new Error('LOCAL_GIT_CHECKPOINT_DRIFT');
        if (fileHash(await gitRaw(['cat-file', '--filters', '--path=' + file.path, blob],
          { encoding: 'buffer' })) !== file.sha256) {
          throw new Error('LOCAL_GIT_CHECKPOINT_CONTENT_NOT_ROUNDTRIP');
        }
        const existing = await gitRaw(['ls-tree', operation.expectedRevision, '--', file.path]);
        const mode = existing.startsWith('100755 ') ? '100755' : '100644';
        await gitRaw(['update-index', '--add', '--cacheinfo',
          mode + ',' + blob + ',' + file.path], { env });
      }
      const tree = await gitRaw(['write-tree'], { env });
      const commit = await gitRaw(['-c', 'commit.gpgSign=false', 'commit-tree', tree,
        '-p', operation.expectedRevision, '-m', message(operation)], { env: {
        GIT_AUTHOR_NAME: operation.authorName, GIT_AUTHOR_EMAIL: operation.authorEmail,
        GIT_COMMITTER_NAME: operation.authorName, GIT_COMMITTER_EMAIL: operation.authorEmail,
      } });
      if (!sha(commit) || !(await verifyPrepared(operation, commit))) {
        throw new Error('LOCAL_GIT_CHECKPOINT_PREPARE_FAILED');
      }
      return Object.freeze({ commit, tree });
    } finally {
      await unlink(index).catch(() => {});
      await unlink(index + '.lock').catch(() => {});
    }
  }

  /** After a native ref update, selected index entries must equal HEAD. */
  async function selectedIndexMatchesHead(operation) {
    validate(operation);
    const result = await git(canonicalRoot,
      ['diff', '--cached', '--quiet', 'HEAD', '--', ...paths(operation)], true);
    return result.status === 0;
  }

  /** Latest reflog subject of one work branch (evidence, not a grant). */
  async function branchReflogSubject(branch) {
    if (typeof branch !== 'string' || !/^[A-Za-z0-9][A-Za-z0-9._/-]{0,199}$/.test(branch) ||
        branch.includes('..')) return null;
    try {
      return await gitRaw(['log', '-g', '-n', '1', '--format=%gs', 'refs/heads/' + branch, '--']);
    } catch {
      return null;
    }
  }

  return Object.freeze({
    root: canonicalRoot, inspect,
    prepare, preparedScope, verifyPrepared, selectedIndexMatchesHead,
    branchReflogSubject,
  });
}

/**
 * Same repository (shared Git common directory), e.g. a linked worktree of the
 * client's project. Observation only; it is never a write grant.
 */
export async function sameLocalGitRepository(first, second) {
  const common = async root => {
    const canonical = await realpath(root);
    const dir = (await git(canonical, ['rev-parse', '--git-common-dir'])).stdout;
    return realpath(resolve(canonical, dir));
  };
  try {
    const [a, b] = await Promise.all([common(first), common(second)]);
    return process.platform === 'win32' ? a.toLowerCase() === b.toLowerCase() : a === b;
  } catch {
    return false;
  }
}


/**
 * Read-only project-root observation for a client-launched local MCP.
 * The client-provided root is a candidate only, NOT trusted user/project/Host
 * authorization. No file contents, index mutation or Git write is performed.
 * A subdirectory or symlink alias cannot silently widen into another root.
 */
async function canonicalProjectRoot(root) {
  if (typeof root !== 'string' || !isAbsolute(root) ||
      resolve(root) !== root) {
    throw new Error('LOCAL_GIT_PROJECT_ROOT_REQUIRED');
  }
  const canonicalRoot = await realpath(root);
  // Windows realpath may shorten existing NTFS path components to 8.3 names.
  // That spelling drift is not a symlink; reject actual linked/junction
  // components separately rather than requiring byte-equal path spelling.
  if (process.platform === 'win32') {
    const volume = parse(root).root;
    let parent = volume;
    for (const part of relative(volume, root).split(sep).filter(Boolean)) {
      parent = join(parent, part);
      if ((await lstat(parent)).isSymbolicLink()) {
        throw new Error('LOCAL_GIT_PROJECT_ROOT_ALIAS');
      }
    }
  } else if (canonicalRoot !== root) {
    throw new Error('LOCAL_GIT_PROJECT_ROOT_ALIAS');
  }
  if (!(await lstat(canonicalRoot)).isDirectory()) {
    throw new Error('LOCAL_GIT_PROJECT_ROOT_ALIAS');
  }
  return canonicalRoot;
}

export async function inspectLocalGitProject({ root } = {}) {
  const canonicalRoot = await canonicalProjectRoot(root);
  const [top, inside, bare, head, branch] = await finishGitReads([
    git(canonicalRoot, ['rev-parse', '--show-toplevel']),
    git(canonicalRoot, ['rev-parse', '--is-inside-work-tree']),
    git(canonicalRoot, ['rev-parse', '--is-bare-repository']),
    git(canonicalRoot, ['rev-parse', '--verify', 'HEAD']),
    git(canonicalRoot, ['symbolic-ref', '-q', '--short', 'HEAD'], true),
  ]);
  if (await realpath(top.stdout) !== canonicalRoot ||
      inside.stdout !== 'true' || bare.stdout !== 'false' || !sha(head.stdout) ||
      (branch.status !== 0 && branch.status !== 1)) {
    throw new Error('LOCAL_GIT_PROJECT_ROOT_MISMATCH');
  }
  // Avoid index refresh/optional locks and configured external fsmonitor.
  // Status path names are evaluated locally but NEVER returned to the model.
  const status = await git(canonicalRoot, [
    '-c', 'core.fsmonitor=false', '--no-optional-locks',
    'status', '--porcelain=v1', '--untracked-files=all',
  ]);
  const xy = status.stdout === '' ? [] :
    status.stdout.split('\n').filter(Boolean).map(line => line.slice(0, 2));
  return Object.freeze({
    root: canonicalRoot,
    revision: head.stdout,
    branch: branch.status === 0 ? branch.stdout : null,
    detached: branch.status === 1,
    dirty: xy.length > 0,
    staged: xy.some(code => code !== '??' && code[0] !== ' '),
    unstaged: xy.some(code => code !== '??' && code[1] !== ' '),
    untracked: xy.includes('??'),
  });
}

async function entryIfPresent(path) {
  try { return await lstat(path); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
}

// Recognize working trees (including gitfiles), their metadata and bare
// repositories without invoking Git or scanning unrelated project content.
async function requireOrdinaryDirectory(directory) {
  if (basename(directory).toLowerCase() === '.git' || await entryIfPresent(join(directory, '.git'))) {
    throw new Error('FOLDER_IS_GIT_MANAGED');
  }
  if (await entryIfPresent(join(directory, 'HEAD'))) {
    const markers = await Promise.all(['objects', 'refs'].map(name => entryIfPresent(join(directory, name))));
    if (markers.every(entry => entry?.isDirectory() || entry?.isSymbolicLink())) {
      throw new Error('FOLDER_IS_GIT_MANAGED');
    }
  }
}

async function ordinaryRoot(directory) {
  const root = await canonicalProjectRoot(directory);
  for (let parent = root; ; parent = dirname(parent)) {
    await requireOrdinaryDirectory(parent);
    if (dirname(parent) === parent) return root;
  }
}

// Only an exact regular file below the selected root can supply evidence.
// An absent component proves absence, but an alias, link or unreadable
// component never does. Do not cross a nested repository boundary.
async function folderEntry(root, parts) {
  let parent = root;
  for (const [index, part] of parts.entries()) {
    await requireOrdinaryDirectory(parent);
    const names = await readdir(parent);
    if (names.some(name => name !== part && name.toLowerCase() === part.toLowerCase())) {
      throw new Error('FOLDER_PATH_ALIAS');
    }
    const path = join(parent, part);
    const entry = await entryIfPresent(path);
    if (!entry) return undefined;
    if (!names.includes(part) || entry.isSymbolicLink() || await realpath(path) !== path) {
      throw new Error('FOLDER_PATH_ALIAS');
    }
    if (index === parts.length - 1) {
      if (!entry.isFile() || entry.nlink !== 1) throw new Error('FOLDER_NOT_SINGLE_REGULAR_FILE');
      return entry;
    }
    if (!entry.isDirectory()) throw new Error('FOLDER_PARENT_NOT_DIRECTORY');
    parent = path;
  }
}

export async function inspectLocalFolder(directory, requestedRoot, filePath) {
  const root = await ordinaryRoot(directory);
  if (requestedRoot !== root) throw new Error('FOLDER_ROOT_MISMATCH');
  const target = { provider: 'local-folder', root };
  if (filePath === undefined) return target;
  const parts = filePath.split('/');
  if (parts.some(part => !part || part.toLowerCase() === '.git' ||
      /[<>:"\\|?*\x00-\x1f]/u.test(part) || /[. ]$/.test(part) ||
      /^(con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/i.test(part))) {
    throw new Error('INVALID_FOLDER_FILE_PATH');
  }
  const entry = await folderEntry(root, parts);
  const sha256 = entry ? await readStableFile(join(root, ...parts), entry, async handle => {
    const hash = createHash('sha256');
    for await (const chunk of handle.createReadStream({ autoClose: false })) hash.update(chunk);
    return hash.digest('hex');
  }) : null;
  const current = await folderEntry(await ordinaryRoot(directory), parts);
  if (current?.dev !== entry?.dev || current?.ino !== entry?.ino || current?.ctimeMs !== entry?.ctimeMs) {
    throw new Error('FOLDER_FILE_CHANGED');
  }
  return { ...target, file: { path: filePath, sha256 } };
}
