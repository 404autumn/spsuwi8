import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, realpath, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const built = fileURLToPath(new URL('../dist/', import.meta.url));

async function withIsolatedDist(check) {
  const temporary = await mkdtemp(join(tmpdir(), 'spsuwi8-doctor-'));
  const installed = join(temporary, 'product');
  try {
    await cp(built, installed, { recursive: true });
    await check(installed);
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
}

function run(installed, ...args) {
  return spawnSync(process.execPath, [join(installed, 'cli.mjs'), ...args], {
    cwd: installed,
    encoding: 'utf8',
  });
}

test('isolated built dist exposes a truthful read-only doctor with all 21 sources checked', async () => {
  await withIsolatedDist(async installed => {
    const pkg = JSON.parse(await readFile(join(installed, 'package.json'), 'utf8'));
    const manifest = JSON.parse(await readFile(join(installed, 'source-bundle/manifest.json'), 'utf8'));
    assert.equal(pkg.name, 'spsuwi8');
    assert.equal(pkg.private, true);
    assert.equal(pkg.bin.spsuwi8, './cli.mjs');

    const result = run(installed, 'doctor');
    assert.equal(result.status, 0, result.stderr);
    const report = JSON.parse(result.stdout);
    assert.equal(report.command, 'doctor');
    assert.equal(report.sourceIntegrity, 'verified');
    assert.equal(report.releaseId, manifest.releaseId);
    assert.equal(report.packageVersion, pkg.version);
    assert.equal(report.nodeRequirement, pkg.engines.node);
    assert.equal(report.nodeCompatibility, 'supported');
    assert.equal(report.verifiedSourceFiles, 21);
    assert.equal(report.clientRegistration, 'not_checked');
    assert.equal(report.connection, 'not_checked');
    assert.equal(report.authorization, 'not_checked');
    assert.equal(report.missionExecutable, 'not_verified');
    assert.equal(report.nodeVersion, process.versions.node);
  });
});

test('doctor refuses altered bundled source instead of inventing an install PASS', async () => {
  await withIsolatedDist(async installed => {
    const path = join(installed, 'source-bundle/sources/OPERATING_MODEL.md');
    await writeFile(path, 'not the pinned source');
    const result = run(installed, 'doctor');
    assert.equal(result.status, 1);
    assert.equal(result.stdout, '');
    assert.deepEqual(JSON.parse(result.stderr), {
      command: 'doctor',
      sourceIntegrity: 'failed',
      reason: 'SOURCE_BUNDLE_BYTES_MISMATCH',
    });
  });
});

test('doctor rejects installed package version drift after verifying pinned source bytes', async () => {
  await withIsolatedDist(async installed => {
    const file = join(installed, 'package.json');
    const pkg = JSON.parse(await readFile(file, 'utf8'));
    pkg.version = '0.0.0-private.999';
    await writeFile(file, JSON.stringify(pkg));
    const result = run(installed, 'doctor');
    assert.equal(result.status, 1);
    assert.equal(result.stdout, '');
    assert.deepEqual(JSON.parse(result.stderr), {
      command: 'doctor',
      sourceIntegrity: 'verified',
      reason: 'INSTALLED_PACKAGE_VERSION_MISMATCH',
    });
  });
});

test('doctor rejects unsupported installed Node.js requirement without claiming source failure', async () => {
  await withIsolatedDist(async installed => {
    const file = join(installed, 'package.json');
    const pkg = JSON.parse(await readFile(file, 'utf8'));
    pkg.engines.node = '>=999';
    await writeFile(file, JSON.stringify(pkg));
    const result = run(installed, 'doctor');
    assert.equal(result.status, 1);
    assert.equal(result.stdout, '');
    assert.deepEqual(JSON.parse(result.stderr), {
      command: 'doctor',
      sourceIntegrity: 'verified',
      reason: 'UNSUPPORTED_NODE_VERSION',
    });
  });
});

test('CLI provides identity/help without advertising unsupported setup or Host execution', async () => {
  await withIsolatedDist(async installed => {
    const manifest = JSON.parse(await readFile(join(installed, 'source-bundle/manifest.json'), 'utf8'));
    const version = run(installed, '--version');
    assert.equal(version.status, 0, version.stderr);
    assert.equal(version.stdout.trim(), manifest.releaseId);
    const help = run(installed, '--help');
    assert.equal(help.status, 0, help.stderr);
    assert.match(help.stdout, /spsuwi8 doctor/);
    const unsupported = run(installed, 'setup');
    assert.equal(unsupported.status, 2);
    assert.match(unsupported.stderr, /Usage: spsuwi8 doctor/);
  });
});

test('npm packed private dist installs a working doctor executable in an offline consumer', async () => {
  const temporary = await mkdtemp(join(tmpdir(), 'spsuwi8-consumer-'));
  try {
    const packedSource = join(temporary, 'package');
    const consumer = join(temporary, 'consumer');
    const cache = join(temporary, 'npm-cache');
    await cp(built, packedSource, { recursive: true });
    await mkdir(consumer);
    const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
    const options = {
      encoding: 'utf8',
      shell: process.platform === 'win32',
      env: { ...process.env, npm_config_cache: cache },
    };
    const pack = spawnSync(npm,
      ['pack', '--json', '--ignore-scripts', '--pack-destination', temporary],
      { ...options, cwd: packedSource });
    assert.equal(pack.status, 0, pack.stderr);
    const archive = JSON.parse(pack.stdout)[0].filename;
    const install = spawnSync(npm,
      ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund',
        '--prefix', consumer, join(temporary, archive)],
      { ...options, cwd: consumer });
    assert.equal(install.status, 0, install.stderr);
    const product = join(consumer, 'node_modules', 'spsuwi8');
    const project = fileURLToPath(new URL('../', import.meta.url));
    const source = JSON.parse(await readFile(join(project, 'package.json')));
    const lock = JSON.parse(await readFile(join(project, 'package-lock.json')));
    assert.equal(lock.version, source.version);
    assert.equal(lock.packages[''].version, source.version);
    const plugins = ['claude-code-plugin', 'codex-plugin', 'cursor-plugin', 'antigravity-plugin'];
    for (const name of ['LICENSE', 'THIRD_PARTY_NOTICES.md']) {
      const original = await readFile(join(project, source.license === 'MIT' ? '' : 'packaging', name), 'utf8');
      const expected = Buffer.from(original.replaceAll('\r\n', '\n'));
      for (const path of ['', ...plugins, ...plugins.map(plugin => plugin + '/runtime')]) {
        assert.deepEqual(await readFile(join(product, path, name)), expected, join(path, name));
      }
    }
    const packedManifest = JSON.parse(await readFile(join(product, 'source-bundle/manifest.json')));
    assert.equal(packedManifest.entries.length, 21);
    for (const directory of ['', ...plugins.map(plugin => plugin + '/runtime')]) {
      const base = join(product, directory);
      const metadata = JSON.parse(await readFile(join(base, 'package.json')));
      assert.equal(metadata.license, 'MIT');
      assert.equal(metadata.version, source.version);
      assert.deepEqual(JSON.parse(await readFile(join(base, 'source-bundle/manifest.json'))), packedManifest);
      for (const { path } of packedManifest.entries) {
        assert.deepEqual(await readFile(join(base, 'source-bundle/sources', path)), await readFile(join(project, path)), path);
      }
      if (directory) {
        for (const dependency of ['@modelcontextprotocol/core', '@modelcontextprotocol/server', 'zod']) {
          const license = join('node_modules', dependency, 'LICENSE');
          assert.deepEqual(await readFile(join(base, license)), await readFile(join(project, license)), license);
        }
      }
    }
    const executable = join(consumer, 'node_modules', '.bin',
      process.platform === 'win32' ? 'spsuwi8.cmd' : 'spsuwi8');
    assert.ok((await stat(executable)).isFile());
    const result = spawnSync(executable, ['doctor'],
      { ...options, cwd: consumer });
    assert.equal(result.status, 0, result.stderr);
    const report = JSON.parse(result.stdout);
    assert.equal(report.sourceIntegrity, 'verified');
    assert.equal(report.verifiedSourceFiles, 21);
    assert.equal(report.missionExecutable, 'not_verified');
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
});

const git = (root, ...args) => execFileSync('git', ['-C', root, ...args], {
  encoding: 'utf8', timeout: 10000,
}).trim();

async function selectedLocalGitProject(installed, check) {
  const root = join(dirname(installed), 'selected Git project');
  await mkdir(root);
  git(root, 'init', '-q', '-b', 'main');
  git(root, 'config', 'user.name', 'Doctor fixture');
  git(root, 'config', 'user.email', 'doctor-fixture@example.invalid');
  await writeFile(join(root, 'tracked.md'), 'baseline\n');
  await writeFile(join(root, 'staged.md'), 'baseline\n');
  git(root, 'add', 'tracked.md', 'staged.md');
  git(root, 'commit', '-q', '-m', 'initial baseline');
  git(root, 'checkout', '-q', '-b', 'feature/doctor');
  const revision = git(root, 'rev-parse', 'HEAD');
  await writeFile(join(root, 'tracked.md'), 'unstaged current work\n');
  await writeFile(join(root, 'staged.md'), 'staged current work\n');
  git(root, 'add', 'staged.md');
  await writeFile(join(root, 'untracked.env'), 'SECRET_SHOULD_NOT_BE_EXPOSED\n');
  const original = git(root, 'status', '--porcelain=v1', '--untracked-files=all');
  await check({ root, canonicalRoot: await realpath(root), revision, original });
  assert.equal(git(root, 'rev-parse', 'HEAD'), revision);
  assert.equal(git(root, 'status', '--porcelain=v1', '--untracked-files=all'), original);
}

test('doctor can inspect an explicitly selected exact Local Git project without reading contents or granting writes', async () => {
  await withIsolatedDist(async installed => selectedLocalGitProject(installed, async ({
    root, canonicalRoot, revision,
  }) => {
    const result = run(installed, 'doctor', '--local-git', root);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.stderr, '');
    const report = JSON.parse(result.stdout);
    assert.equal(report.command, 'doctor');
    assert.equal(report.scope, 'READ_ONLY_LOCAL_GIT_METADATA');
    assert.equal(report.sourceIntegrity, 'verified');
    assert.equal(report.verifiedSourceFiles, 21);
    assert.equal(report.clientRegistration, 'not_checked');
    assert.equal(report.connection, 'not_checked');
    assert.equal(report.authorization, 'not_checked');
    assert.equal(report.missionExecutable, 'not_verified');
    assert.deepEqual(report.localGitProject, {
      status: 'LOCAL_GIT_PROJECT_OBSERVED',
      root: canonicalRoot,
      revision, branch: 'feature/doctor', detached: false,
      dirty: true, staged: true, unstaged: true, untracked: true,
      projectBinding: 'CALLER_DIRECTORY_CANDIDATE_ONLY',
      projectAuthority: 'not_checked',
      hostAuthority: 'not_checked',
      coreAdmission: 'not_executed',
      missionExecutable: 'not_verified',
    });
    assert.doesNotMatch(result.stdout, /SECRET_SHOULD_NOT_BE_EXPOSED|untracked\.env|staged\.md/);
  }));
});

test('doctor rejects relative, nested, nonexistent and non-Git targets without broadening a directory', async () => {
  await withIsolatedDist(async installed => selectedLocalGitProject(installed, async ({
    root,
  }) => {
    const nested = join(root, 'nested');
    await mkdir(nested);
    for (const candidate of [
      '.', nested, join(root, 'missing'), installed,
    ]) {
      const result = run(installed, 'doctor', '--local-git', candidate);
      assert.equal(result.status, 1, candidate + ': ' + result.stderr);
      assert.equal(result.stdout, '');
      assert.deepEqual(JSON.parse(result.stderr), {
        command: 'doctor', scope: 'READ_ONLY_LOCAL_GIT_METADATA',
        sourceIntegrity: 'verified', reason: 'LOCAL_GIT_PROJECT_SCOPE_UNVERIFIED',
        authorization: 'not_checked', missionExecutable: 'not_verified',
      });
    }
    const missingArgument = run(installed, 'doctor', '--local-git');
    assert.equal(missingArgument.status, 2);
    assert.match(missingArgument.stderr, /Usage: spsuwi8 doctor/);
  }));
});

test('doctor verifies pinned sources before any candidate Git project inspection', async () => {
  await withIsolatedDist(async installed => selectedLocalGitProject(installed, async ({
    root,
  }) => {
    await writeFile(join(installed, 'source-bundle/sources/OPERATING_MODEL.md'),
      'untrusted replacement\n');
    const result = run(installed, 'doctor', '--local-git', root);
    assert.equal(result.status, 1);
    assert.equal(result.stdout, '');
    assert.deepEqual(JSON.parse(result.stderr), {
      command: 'doctor', sourceIntegrity: 'failed',
      reason: 'SOURCE_BUNDLE_BYTES_MISMATCH',
    });
  }));
});
