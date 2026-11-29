import { createHash } from 'node:crypto';

const digest = content => createHash('sha256').update(content).digest('hex');
const sha = value => typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);
const hex256 = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const repositoryName = value => typeof value === 'string' &&
  /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(value) &&
  value.split('/').every(part => part !== '.' && part !== '..');

function validBranch(value) {
  return typeof value === 'string' &&
    /^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(value) &&
    !value.includes('..') && !value.includes('//') &&
    !value.endsWith('/') && !value.endsWith('.') &&
    !value.split('/').some(part => part.endsWith('.lock') || part === '.git') &&
    !['main', 'master', 'HEAD'].includes(value);
}

function validPath(path) {
  return typeof path === 'string' &&
    /^[A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)*\.md$/.test(path) &&
    path.split('/').every(part => part !== '.' && part !== '..' &&
      part.toLowerCase() !== '.git');
}

/**
 * A real GitHub Contents/Git Database adapter for Core-admitted reviewed
 * documents and a single scoped Next Task Markdown file. Uses an existing
 * work branch; no branch creation, PR,
 * merge, CI verdict or authoritative main adoption is performed here.
 *
 * Token/repository selection is installation/Host-owned; the model cannot
 * select a different network endpoint or manufacture GitHub permission.
 */
export function createGitHubHost({ repository, token } = {}) {
  if (!repositoryName(repository)) throw new Error('GITHUB_REPOSITORY_REQUIRED');
  if (typeof token !== 'string' || token.trim().length === 0) {
    throw new Error('GITHUB_TOKEN_REQUIRED');
  }
  const base = '/repos/' + repository;
  const pathSegments = path => path.split('/').map(encodeURIComponent).join('/');
  const actualFetch = (...args) => globalThis.fetch(...args);

  async function api(method, path, body, allowMissing = false) {
    const response = await actualFetch('https://api.github.com' + path, {
      method,
      headers: {
        Authorization: 'Bearer ' + token,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
      },
      redirect: 'error',
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    if (allowMissing && response.status === 404) return null;
    if (!response.ok) {
      const reason = response.status === 401 || response.status === 403
        ? 'GITHUB_AUTHORIZATION_DENIED' :
        response.status === 404 ? 'GITHUB_SOURCE_NOT_FOUND' :
        response.status === 409 || response.status === 422
          ? 'GITHUB_REVISION_CONFLICT' : 'GITHUB_PROVIDER_UNAVAILABLE';
      throw new Error(reason);
    }
    return response.json();
  }

  function validateBatch(operations) {
    if (!Array.isArray(operations) || ![1, 2].includes(operations.length)) {
      throw new Error('GITHUB_DOCUMENT_SCOPE_INVALID');
    }
    const first = operations[0];
    if (!record(first) || !record(first.target) || first.target.provider !== 'github' ||
        first.target.repository !== repository || !sha(first.target.revision) ||
        first.expectedRevision !== first.target.revision ||
        !validBranch(first.workBranch) || !record(first.file) ||
        !nonblank(first.effectId)) {
      throw new Error('GITHUB_DOCUMENT_SCOPE_INVALID');
    }
    const nextTask = first.workflowPath === 'workflows/next-task.md';
    if (nextTask && operations.length !== 1) {
      throw new Error('GITHUB_DOCUMENT_SCOPE_INVALID');
    }
    for (const op of operations) {
      if (!record(op) || !record(op.target) || op.target.provider !== 'github' ||
          op.target.repository !== repository ||
          op.target.revision !== first.target.revision ||
          op.expectedRevision !== first.expectedRevision ||
          op.workBranch !== first.workBranch ||
          (nextTask
            ? op.workflowPath !== 'workflows/next-task.md' || !nonblank(op.file?.purpose)
            : op.workflowPath !== 'workflows/authoritative-document-update.md' ||
              op.file?.purpose !== 'AUTHORITATIVE_DOCUMENT_UPDATE') ||
          !record(op.file) || !validPath(op.file.path) ||
          typeof op.file.content !== 'string' ||
          !hex256(op.file.sha256) ||
          op.file.sha256 !== digest(op.file.content) ||
          (op.file.previousSha256 !== undefined && !hex256(op.file.previousSha256)) ||
          op.file.previousSha256 === op.file.sha256 ||
          !nonblank(op.effectId)) {
        throw new Error('GITHUB_DOCUMENT_SCOPE_INVALID');
      }
    }
    if (!nextTask && (!first.effectId.endsWith(':0') ||
        (operations.length === 2 && (
          first.file.path === operations[1].file.path ||
          first.effectId === operations[1].effectId ||
          first.effectId.split(':').slice(0, -1).join(':') !==
            operations[1].effectId.split(':').slice(0, -1).join(':') ||
          !operations[1].effectId.endsWith(':1'))))) {
      throw new Error('GITHUB_DOCUMENT_SCOPE_INVALID');
    }
    return first;
  }

  function nonblank(value) {
    return typeof value === 'string' && value.trim().length > 0;
  }

  async function branchState(first) {
    const metadata = await api('GET', base);
    if (!record(metadata) || !nonblank(metadata.default_branch) ||
        metadata.default_branch === first.workBranch) {
      throw new Error('GITHUB_PROTECTED_BRANCH');
    }
    return branchHead(first.workBranch);
  }

  async function observeRepositoryBaseline() {
    const metadata = await api('GET', base);
    if (metadata?.full_name !== repository || !nonblank(metadata.default_branch)) {
      throw new Error('GITHUB_PROJECT_IDENTITY_MISMATCH');
    }
    return { provider: 'github', repository, revision: await branchHead(metadata.default_branch) };
  }

  async function branchHead(branch) {
    const ref = await api('GET', base + '/git/ref/heads/' + pathSegments(branch));
    if (!record(ref) || !record(ref.object) || !sha(ref.object.sha) ||
        ref.object.type !== 'commit') {
      throw new Error('GITHUB_REF_INVALID');
    }
    return ref.object.sha;
  }

  async function readDocument(head, filePath) {
    const observed = await api('GET',
      base + '/contents/' + pathSegments(filePath) + '?ref=' + head,
      undefined, true);
    if (observed === null) return null;
    if (!record(observed) || observed.type !== 'file' ||
        observed.encoding !== 'base64' || typeof observed.content !== 'string') {
      throw new Error('GITHUB_DOCUMENT_CONTENT_UNAVAILABLE');
    }
    const encoded = observed.content.replace(/\s/g, '');
    const bytes = Buffer.from(encoded, 'base64');
    if (bytes.toString('base64') !== encoded) {
      throw new Error('GITHUB_DOCUMENT_CONTENT_INVALID');
    }
    return digest(bytes);
  }

  async function verifiedReplayedCommit(head, expectedRevision, paths) {
    const commit = await api('GET', base + '/commits/' + head);
    return record(commit) && Array.isArray(commit.parents) &&
      commit.parents.length === 1 && commit.parents[0].sha === expectedRevision &&
      Array.isArray(commit.files) && commit.files.length >= 1 &&
      commit.files.length <= paths.length &&
      commit.files.every(file => record(file) && paths.includes(file.filename));
  }

  /** Every observation is sourced from the *same* GitHub branch head. */
  async function inspectDocuments(operations) {
    const first = validateBatch(operations);
    const head = await branchState(first);
    const paths = operations.map(op => op.file.path);
    const replay = head !== first.expectedRevision;
    if (replay && !(await verifiedReplayedCommit(head, first.expectedRevision, paths))) {
      return operations.map(op => ({
        state: 'UNKNOWN', target: { ...op.target }, effectId: op.effectId,
        path: op.file.path, evidenceRef: 'github:' + repository + ':' + head + ':drift',
      }));
    }
    const contents = await Promise.all(operations.map(op =>
      readDocument(head, op.file.path)));
    return operations.map((op, index) => {
      const actual = contents[index];
      const state = actual === op.file.sha256 ? 'MATCH' :
        !replay && (actual === null && op.file.previousSha256 === undefined ||
          actual === op.file.previousSha256) ? 'ABSENT' : 'UNKNOWN';
      return {
        state, target: { ...op.target }, effectId: op.effectId,
        path: op.file.path,
        ...(state === 'MATCH' ? { sha256: actual } : {}),
        evidenceRef: 'github:' + repository + ':' + first.workBranch + ':' +
          head + ':' + (actual ?? 'absent'),
      };
    });
  }

  /** One all-or-nothing commit to the existing *non-default* work branch. */
  async function dispatchDocuments(operations) {
    const first = validateBatch(operations);
    const before = await inspectDocuments(operations);
    if (before.some(x => x.state === 'UNKNOWN') ||
        before.every(x => x.state === 'MATCH')) {
      throw new Error('GITHUB_DOCUMENT_EFFECT_NOT_ABSENT');
    }
    // The branch must still be at the admitted baseline; Git refs update with
    // force=false refuses overwriting a concurrently advanced branch.
    if ((await branchState(first)) !== first.expectedRevision) {
      throw new Error('GITHUB_REVISION_CONFLICT');
    }
    const original = await api('GET', base + '/git/commits/' + first.expectedRevision);
    if (!record(original) || !record(original.tree) || !sha(original.tree.sha)) {
      throw new Error('GITHUB_TREE_NOT_FOUND');
    }
    const tree = await api('POST', base + '/git/trees', {
      base_tree: original.tree.sha,
      tree: operations.map(op => ({
        path: op.file.path, mode: '100644', type: 'blob', content: op.file.content,
      })),
    });
    if (!record(tree) || !sha(tree.sha)) throw new Error('GITHUB_TREE_INVALID');
    const commit = await api('POST', base + '/git/commits', {
      message: first.workflowPath === 'workflows/next-task.md'
        ? 'Apply authorized Next Task work-branch file'
        : operations.length === 1
          ? 'Materialize reviewed Architecture'
          : 'Materialize reviewed Architecture and Blueprint',
      tree: tree.sha, parents: [first.expectedRevision],
    });
    if (!record(commit) || !sha(commit.sha)) throw new Error('GITHUB_COMMIT_INVALID');
    const moved = await api('PATCH',
      base + '/git/refs/heads/' + pathSegments(first.workBranch),
      { sha: commit.sha, force: false });
    if (!record(moved) || !record(moved.object) || moved.object.sha !== commit.sha) {
      throw new Error('GITHUB_REF_UPDATE_UNCONFIRMED');
    }
  }

  /**
   * Read-only PR publication evidence. This observes provider state and
   * exact caller-bound revision identities; it never merges or admits a
   * protected action. The integrating project owns who may request/accept it.
   */
  async function inspectPullRequest({ number, expectedHead, expectedHeadBranch,
    expectedBaseBranch } = {}) {
    if (!Number.isSafeInteger(number) || number < 1 ||
        !sha(expectedHead) || !validBranch(expectedHeadBranch) ||
        typeof expectedBaseBranch !== 'string' ||
        !/^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(expectedBaseBranch) ||
        expectedBaseBranch.includes('..') ||
        expectedBaseBranch.includes('//') ||
        expectedBaseBranch.endsWith('/')) {
      throw new Error('GITHUB_PR_SCOPE_INVALID');
    }
    const pull = await api('GET', base + '/pulls/' + number);
    if (!record(pull) || pull.number !== number ||
        !record(pull.head) || !record(pull.base) ||
        !record(pull.head.repo) || !record(pull.base.repo) ||
        pull.head.repo.full_name !== repository ||
        pull.base.repo.full_name !== repository ||
        pull.head.sha !== expectedHead ||
        pull.head.ref !== expectedHeadBranch ||
        pull.base.ref !== expectedBaseBranch) {
      throw new Error('GITHUB_PR_IDENTITY_MISMATCH');
    }
    const merged = pull.merged === true && pull.state === 'closed';
    if ((pull.merged === true && pull.state !== 'closed') ||
        (pull.state !== 'open' && pull.state !== 'closed')) {
      throw new Error('GITHUB_PR_STATE_INVALID');
    }
    let status = merged ? 'MERGED_OBSERVED' :
      pull.state === 'open' ? 'OPEN_OBSERVED' : 'CLOSED_UNMERGED';
    let baseHead;
    let mergeSha;
    if (merged) {
      if (!sha(pull.merge_commit_sha)) throw new Error('GITHUB_MERGE_SHA_INVALID');
      mergeSha = pull.merge_commit_sha;
      // A merge receipt is historical; current main can have advanced since.
      const ref = await api('GET',
        base + '/git/ref/heads/' + pathSegments(expectedBaseBranch));
      if (!record(ref) || !record(ref.object) ||
          ref.object.type !== 'commit' || !sha(ref.object.sha)) {
        throw new Error('GITHUB_BASE_REF_INVALID');
      }
      baseHead = ref.object.sha;
      status = baseHead === mergeSha ? 'MERGED_AT_BASE_HEAD' : 'MERGED_BASE_ADVANCED';
    }
    return {
      status, repository, number, headSha: expectedHead,
      headBranch: expectedHeadBranch, baseBranch: expectedBaseBranch,
      ...(mergeSha ? { mergeSha, baseHead } : {}),
      evidenceRef: 'github:' + repository + ':pull/' + number,
    };
  }

  /**
   * Read-only, exact-run CI observation. The caller supplies the names of
   * actually required jobs from the project-owned check policy. No automatic
   * run discovery and no interpretation of PASS as Mission acceptance.
   */
  async function inspectWorkflowRun({ runId, expectedHead, expectedEvent,
    expectedWorkflowPath, requiredJobs } = {}) {
    if (!Number.isSafeInteger(runId) || runId < 1 ||
        !sha(expectedHead) ||
        !['pull_request', 'push', 'workflow_dispatch'].includes(expectedEvent) ||
        typeof expectedWorkflowPath !== 'string' ||
        !/^\.github\/workflows\/[A-Za-z0-9_.-]+\.ya?ml$/.test(expectedWorkflowPath) ||
        !Array.isArray(requiredJobs) || requiredJobs.length === 0 ||
        new Set(requiredJobs).size !== requiredJobs.length ||
        !requiredJobs.every(name => typeof name === 'string' &&
          name.trim().length > 0 && name.length <= 128)) {
      throw new Error('GITHUB_CI_SCOPE_INVALID');
    }
    const run = await api('GET', base + '/actions/runs/' + runId);
    if (!record(run) || run.id !== runId ||
        !record(run.repository) || run.repository.full_name !== repository ||
        run.head_sha !== expectedHead || run.event !== expectedEvent ||
        (run.path !== expectedWorkflowPath &&
          !(typeof run.path === 'string' &&
            run.path.startsWith(expectedWorkflowPath + '@')))) {
      throw new Error('GITHUB_CI_IDENTITY_MISMATCH');
    }
    if (typeof run.status !== 'string' ||
        (run.conclusion !== null && typeof run.conclusion !== 'string')) {
      throw new Error('GITHUB_CI_STATE_INVALID');
    }
    // Queued/running workflows may not have materialized any job records.
    // Their exact run identity already proves only that work is pending.
    if (run.status !== 'completed') {
      return {
        status: 'RUN_IN_PROGRESS', repository, runId,
        headSha: expectedHead, event: expectedEvent,
        workflowPath: expectedWorkflowPath,
        conclusion: run.conclusion, jobs: [],
        evidenceRef: 'github:' + repository + ':actions/runs/' + runId,
      };
    }
    const result = await api('GET',
      base + '/actions/runs/' + runId + '/jobs?per_page=100');
    if (!record(result) || !Number.isSafeInteger(result.total_count) ||
        !Array.isArray(result.jobs) ||
        result.total_count !== result.jobs.length) {
      // Truncated pagination is NOT evidence of required job completion.
      throw new Error('GITHUB_CI_JOBS_INCOMPLETE');
    }
    const jobs = [];
    for (const name of requiredJobs) {
      const matched = result.jobs.filter(job =>
        record(job) && job.name === name);
      if (matched.length !== 1 ||
          typeof matched[0].status !== 'string' ||
          (matched[0].conclusion !== null &&
            typeof matched[0].conclusion !== 'string')) {
        throw new Error('GITHUB_CI_JOB_EVIDENCE_INVALID');
      }
      jobs.push({ name, status: matched[0].status,
        conclusion: matched[0].conclusion });
    }
    const status = run.status !== 'completed' ? 'RUN_IN_PROGRESS' :
      run.conclusion === 'success' && jobs.every(job =>
        job.status === 'completed' && job.conclusion === 'success')
        ? 'RUN_PASSED' : 'RUN_NOT_PASSED';
    return {
      status, repository, runId,
      headSha: expectedHead, event: expectedEvent,
      workflowPath: expectedWorkflowPath,
      conclusion: run.conclusion, jobs,
      evidenceRef: 'github:' + repository + ':actions/runs/' + runId,
    };
  }

  /**
   * Bind a GitHub *user* token to the trusted installed client principal and
   * exact target repo. A collaborator's role is a user permission signal,
   * NOT evidence that the token has Contents:write. The provider's actual
   * operation and post-effect readback remain authoritative for token rights.
   * Installation tokens cannot be silently treated as user credentials.
   */
  async function inspectUserRepositoryAccess({ expectedUserId } = {}) {
    if (!Number.isSafeInteger(expectedUserId) || expectedUserId <= 0) {
      throw new Error('GITHUB_EXPECTED_USER_REQUIRED');
    }
    const user = await api('GET', '/user');
    if (!record(user) || !Number.isSafeInteger(user.id) || user.id <= 0 ||
        typeof user.login !== 'string' ||
        !/^[A-Za-z0-9-]{1,39}$/.test(user.login)) {
      throw new Error('GITHUB_PRINCIPAL_UNVERIFIED');
    }
    if (user.id !== expectedUserId) {
      throw new Error('GITHUB_PRINCIPAL_MISMATCH');
    }
    const metadata = await api('GET', base);
    if (!record(metadata) || typeof metadata.full_name !== 'string' ||
        metadata.full_name.toLowerCase() !== repository.toLowerCase()) {
      throw new Error('GITHUB_PROJECT_IDENTITY_MISMATCH');
    }
    const permission = await api('GET',
      base + '/collaborators/' + encodeURIComponent(user.login) + '/permission');
    if (!record(permission) || !['admin', 'write'].includes(permission.permission)) {
      throw new Error('GITHUB_PROJECT_PERMISSION_DENIED');
    }
    // An accessible repo and write-level collaborator role do not grant
    // workflow/project/user consent and do not prove token Contents:write.
    return Object.freeze({
      principalId: user.id, principalLogin: user.login,
      repository, role: permission.permission,
      scope: 'USER_ROLE_ONLY',
      evidenceRef: 'github:' + repository + ':collaborators/' +
        encodeURIComponent(user.login) + '/permission',
    });
  }

  return Object.freeze({
    repository,
    inspectUserRepositoryAccess,
    observeRepositoryBaseline,
    inspectPullRequest,
    inspectWorkflowRun,
    inspectDocuments,
    dispatchDocuments,
    // Both single-file Next Task calls reuse the exact batch validation,
    // current-branch preimage, non-forced ref update and source readback.
    // The installed Core must bind the trusted user/project/Host grants first.
    inspect: async operation => {
      if (operation?.workflowPath !== 'workflows/next-task.md') {
        throw new Error('GITHUB_SINGLE_FILE_SCOPE_INVALID');
      }
      return (await inspectDocuments([operation]))[0];
    },
    dispatch: async operation => {
      if (operation?.workflowPath !== 'workflows/next-task.md') {
        throw new Error('GITHUB_SINGLE_FILE_SCOPE_INVALID');
      }
      return dispatchDocuments([operation]);
    },
  });
}
