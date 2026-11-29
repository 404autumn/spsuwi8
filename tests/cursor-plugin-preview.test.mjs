import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { cp, mkdir, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

const root = fileURLToPath(new URL('../', import.meta.url));
const built = join(root, 'dist/cursor-plugin');
const codex = join(root, 'dist/codex-plugin');
const claude = join(root, 'dist/claude-code-plugin');
const payload = reply => JSON.parse(reply.content[0].text);

async function isolated(run) {
  const temporary = await mkdtemp(join(tmpdir(), 'spsuwi8-cursor-preview-'));
  // Cursor officially discovers local plugins from this directory; creating
  // it in a temporary home does NOT show that an actual Cursor app loaded it.
  const plugin = join(temporary, '.cursor', 'plugins', 'local', 'spsuwi8');
  try {
    await mkdir(join(temporary, '.cursor', 'plugins', 'local'), { recursive: true });
    await cp(built, plugin, { recursive: true });
    await run(plugin);
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
}

async function connected(plugin, run, project = '') {
  const config = JSON.parse(await readFile(join(plugin, 'mcp.json'), 'utf8')).mcpServers.spsuwi8;
  const expand = value => value.replaceAll('${CURSOR_PLUGIN_ROOT}', plugin);
  const client = new Client({ name: 'spsuwi8-cursor-preview-test', version: '1.0.0' });
  try {
    await client.connect(new StdioClientTransport({
      command: config.command,
      args: config.args.map(expand),
      cwd: expand(config.cwd),
      env: { ...process.env, CLAUDE_PROJECT_DIR: '', SPSUWI8_CURSOR_PROJECT_DIR: project,
        SPSUWI8_DEV_GITHUB_USER_TOKEN: '',
        SPSUWI8_DEV_GITHUB_LIVE_SMOKE: '' },
    }));
    await run(client);
  } finally {
    await client.close();
  }
}

test('Cursor native Plugin includes the exact pinned MCP and fail-closed shell hook', async () => {
  const manifest = JSON.parse(await readFile(join(built, '.cursor-plugin/plugin.json'), 'utf8'));
  const mcpBytes = await readFile(join(built, 'mcp.json'), 'utf8');
  const mcp = JSON.parse(mcpBytes);
  const hooks = JSON.parse(await readFile(join(built, 'hooks/hooks.json'), 'utf8'));
  const version = JSON.parse(await readFile(join(root, 'package.json'), 'utf8')).version;
  assert.equal(manifest.name, 'spsuwi8');
  assert.equal(manifest.version, version);
  await assert.rejects(stat(join(built, 'plugin.json')), { code: 'ENOENT' });
  assert.deepEqual(Object.keys(mcp.mcpServers), ['spsuwi8']);
  assert.deepEqual(mcp.mcpServers.spsuwi8, {
    type: 'stdio', command: 'node',
    args: ['${CURSOR_PLUGIN_ROOT}/runtime/mcp.mjs'],
    cwd: '${CURSOR_PLUGIN_ROOT}',
    env: { SPSUWI8_CURSOR_PROJECT_DIR: '${workspaceFolder}' },
  });
  assert.ok(!mcpBytes.includes('${PLUGIN_ROOT}'), 'Cursor cannot expand standard PLUGIN_ROOT');
  assert.deepEqual(hooks, {
    version: 1,
    hooks: { beforeShellExecution: [{
      command: 'node ./runtime/cursor-hook.mjs',
      matcher: 'spsuwi8', timeout: 60, failClosed: true,
    }] },
  });
  const skill = await readFile(join(built, 'skills/spsuwi8/SKILL.md'), 'utf8');
  assert.equal(skill, await readFile(
    join(root, 'packaging/cursor/skills/spsuwi8/SKILL.md'), 'utf8'));
  assert.match(skill, /^---\nname: spsuwi8\n/);
  assert.match(skill, /entire.*OPERATING_MODEL\.md/);
  assert.match(skill, /no MCP Git write tool/);
  for (const file of ['runtime/mcp.mjs', 'runtime/cursor-hook.mjs']) {
    assert.equal((await stat(join(built, file))).isFile(), true);
  }
  for (const dep of ['@modelcontextprotocol/core', '@modelcontextprotocol/server', 'zod']) {
    assert.equal((await stat(join(built, 'runtime/node_modules', dep, 'package.json'))).isFile(), true);
  }
});

test('Cursor shell gate refuses bad or unprepared commands without a Git dispatch', () => {
  const script = join(built, 'runtime/cursor-hook.mjs');
  const invoke = input => spawnSync(process.execPath, [script], {
    input, encoding: 'utf8',
    env: { ...process.env, CURSOR_PROJECT_DIR: '' },
    timeout: 15000,
  });
  const unreadable = invoke('{');
  assert.equal(unreadable.status, 2);
  assert.match(unreadable.stderr, /HOOK_INPUT_UNREADABLE/);
  const unprepared = invoke(JSON.stringify({
    command: 'git update-ref refs/heads/feature/checkpoint aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa -m "spsuwi8 checkpoint"',
    cwd: '/tmp/test',
  }));
  assert.equal(unprepared.status, 2);
  assert.match(unprepared.stderr, /NATIVE_COMMAND_NOT_EXACT/);
  const ordinary = invoke(JSON.stringify({ command: 'echo spsuwi8' }));
  assert.equal(ordinary.status, 0);
  assert.equal(JSON.parse(ordinary.stdout).permission, 'ask');
});

test('Cursor is byte-identical to built Codex and Claude pinned Core and 21 authored sources', async () => {
  const manifest = JSON.parse(await readFile(
    join(built, 'runtime/source-bundle/manifest.json'), 'utf8'));
  assert.equal(manifest.entries.length, 21);
  assert.deepEqual(manifest, JSON.parse(await readFile(
    join(codex, 'runtime/source-bundle/manifest.json'), 'utf8')));
  for (const file of [
    'mcp.mjs', 'mcp-server.mjs', 'installed-core.mjs',
    'installed-source-loader.mjs', 'installed-local-git-host.mjs',
    'src/core/host-dispatch.js', 'source-bundle/sources/OPERATING_MODEL.md',
    'source-bundle/sources/workflows/next-task.md',
  ]) {
    const cursorBytes = await readFile(join(built, 'runtime', file));
    assert.deepEqual(cursorBytes, await readFile(join(codex, 'runtime', file)), file);
    assert.deepEqual(cursorBytes, await readFile(join(claude, 'runtime', file)), file);
  }
});

test('isolated local-plugin candidate uses real stdio MCP without forged Git project or any protected write tool', async () => {
  await isolated(plugin => connected(plugin, async client => {
    const tools = (await client.listTools()).tools;
    assert.deepEqual(tools.map(t => t.name), [
      'source_doctor', 'core_denial_probe',
      'local_git_project_probe',
      'core_mission_invoke', 'core_mission_return',
    ]);
    assert.equal(tools.some(t => t.name === 'local_git_checkpoint_execute'), false);
    const source = payload(await client.callTool({ name: 'source_doctor', arguments: {} }));
    assert.equal(source.status, 'SOURCE_VERIFIED');
    assert.equal(source.pluginIdentity.client, 'cursor');
    assert.equal(source.pluginIdentity.pluginVersion, source.releaseId.split('+source.')[0]);
    assert.equal(source.verifiedSourceFiles, 21);
    assert.equal(source.authorization, 'not_checked');
    const denial = payload(await client.callTool({ name: 'core_denial_probe', arguments: {} }));
    assert.deepEqual({
      status: denial.status, reason: denial.reason,
      hostInspectCalls: denial.hostInspectCalls,
      hostDispatchCalls: denial.hostDispatchCalls,
    }, { status: 'REFUSED', reason: 'AUTHORITY_MISMATCH',
      hostInspectCalls: 0, hostDispatchCalls: 0 });
    const project = payload(await client.callTool({
      name: 'local_git_project_probe', arguments: {},
    }));
    assert.equal(project.status, 'NOT_CONFIGURED');
    assert.equal(project.authorization, 'not_checked');
  }));
});

test('Cursor routes an explicitly observed Git Mission without trusting an unrelated Plugin candidate', async () => {
  const temporary = await mkdtemp(join(tmpdir(), 'spsuwi8-cursor-cli-scope-'));
  const project = join(temporary, 'selected');
  const candidate = join(temporary, 'plugin-candidate');
  const git = (cwd, ...args) => execFileSync('git', ['-C', cwd, ...args], {
    encoding: 'utf8', timeout: 15000,
  }).trim();
  try {
    for (const dir of [project, candidate]) {
      await mkdir(dir);
      git(dir, 'init', '-q', '-b', 'test/cursor-e2e');
      git(dir, '-c', 'user.name=Cursor Fixture',
        '-c', 'user.email=cursor-fixture@example.invalid',
        '-c', 'commit.gpgSign=false', 'commit', '--allow-empty',
        '-q', '-m', 'disposable baseline ' + (dir === project ? 'selected' : 'candidate'));
    }
    const head = git(project, 'rev-parse', 'HEAD');
    const candidateHead = git(candidate, 'rev-parse', 'HEAD');
    assert.notEqual(head, candidateHead);
    await connected(built, async client => {
      // A real but unrelated Plugin-level candidate must never grant a
      // protected checkpoint in the selected repository.
      const observed = payload(await client.callTool({
        name: 'local_git_project_probe', arguments: {},
      }));
      assert.equal(observed.status, 'LOCAL_GIT_PROJECT_OBSERVED');
      assert.equal(observed.revision, candidateHead);
      const invoked = payload(await client.callTool({
        name: 'core_mission_invoke',
        arguments: {
          missionId: 'cursor-cli-scope-fixture',
          trigger: 'RUN_MISSION',
          caller: { kind: 'USER' },
          workflowPath: 'workflows/next-task.md',
          explicitIntent: true,
          target: { provider: 'local-git', root: project },
          objective: 'Read-only routing regression; no Host effects',
        },
      }));
      assert.equal(invoked.status, 'INVOKED', JSON.stringify(invoked));
      assert.equal(invoked.target.revision, head);
      assert.equal(invoked.missionAccepted, false);
      assert.ok(invoked.invocationId);
      const blockedCheckpoint = await client.callTool({
        name: 'local_git_checkpoint_prepare',
        arguments: {
          missionId: 'cursor-cli-scope-fixture',
          effectId: 'scope-mismatch',
          workflowPath: 'workflows/next-task.md',
          root: project,
          branch: 'test/cursor-e2e',
          expectedRevision: head,
          authorName: 'Cursor Fixture',
          authorEmail: 'cursor-fixture@example.invalid',
          files: [{ path: 'not-written.txt', sha256: 'a'.repeat(64) }],
        },
      });
      assert.equal(blockedCheckpoint.isError, true);
      assert.equal(payload(blockedCheckpoint).reason, 'CHECKPOINT_PREPARE_UNVERIFIED');
      const returned = payload(await client.callTool({
        name: 'core_mission_return',
        arguments: {
          missionId: 'cursor-cli-scope-fixture',
          invocationId: invoked.invocationId,
          completedScope: 'Read-only Core routing fixture',
          evidenceRefs: ['git:' + head],
          requiredActions: [],
          outcome: 'BLOCKED',
        },
      }));
      assert.equal(returned.status, 'RETURNED', JSON.stringify(returned));
      assert.equal(git(project, 'rev-parse', 'HEAD'), head);
      assert.equal(git(project, 'status', '--porcelain'), '');
      assert.equal(git(candidate, 'status', '--porcelain'), '');
    }, candidate);
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
});

test('Cursor uses a strict PowerShell 5.1 form without changing the Claude Bash command', async () => {
  const { nativeLocalGitCheckpointCommand, parseNativeLocalGitCheckpointCommand } =
    await import('../dist/src/core/host-dispatch.js');
  const request = {
    missionId: 'cursor-ps51', effectId: 'one-effect',
    workflowPath: 'workflows/next-task.md', branch: 'feature/cursor-test',
    expectedRevision: 'a'.repeat(40), commit: 'b'.repeat(40),
  };
  const bash = nativeLocalGitCheckpointCommand('/tmp/cursor repo', request, ['checkpoint.txt']);
  const ps = nativeLocalGitCheckpointCommand('/tmp/cursor repo', request,
    ['checkpoint.txt'], 'powershell');
  assert.match(bash, / && git -C /);
  assert.doesNotMatch(ps, / && git -C /);
  assert.match(ps, /; if \(\$LASTEXITCODE -ne 0\) \{ throw 'spsuwi8 checkpoint update-ref failed' \}/);
  assert.match(ps, /; if \(\$LASTEXITCODE -ne 0\) \{ throw 'spsuwi8 checkpoint reset failed' \}$/);
  assert.deepEqual(parseNativeLocalGitCheckpointCommand(bash).request, request);
  assert.deepEqual(parseNativeLocalGitCheckpointCommand(ps).request, request);
  assert.equal(parseNativeLocalGitCheckpointCommand(ps + '; git status'), null);
});

test('Cursor Windows PowerShell 5.1 native checkpoint: admit, effect, readback, replay block',
  { skip: process.platform !== 'win32' && 'requires native Windows PowerShell' }, async () => {
  const temp = await mkdtemp(join(tmpdir(), 'spsuwi8-cursor-ps51-'));
  const project = join(temp, 'disposable repo');
  const git = (...args) => execFileSync('git', ['-C', project, ...args], {
    encoding: 'utf8', timeout: 15000,
  }).trim();
  try {
    await mkdir(project);
    git('init', '-q', '-b', 'feature/cursor-checkpoint');
    git('config', 'user.name', 'Cursor Fixture');
    git('config', 'user.email', 'cursor-fixture@example.invalid');
    git('config', 'core.autocrlf', 'false');
    await writeFile(join(project, 'checkpoint.txt'), 'baseline\n');
    git('add', 'checkpoint.txt');
    git('commit', '-q', '-m', 'disposable baseline');
    const parent = git('rev-parse', 'HEAD');
    const changed = 'approved checkpoint\n';
    await writeFile(join(project, 'checkpoint.txt'), changed);
    const base = {
      missionId: 'cursor-ps51', effectId: 'one-effect',
      workflowPath: 'workflows/next-task.md', root: project,
      branch: 'feature/cursor-checkpoint', expectedRevision: parent,
    };
    const hook = command => spawnSync(process.execPath,
      [join(built, 'runtime', 'cursor-hook.mjs')], {
        input: JSON.stringify({ command }), encoding: 'utf8', timeout: 30000,
        env: { ...process.env, CURSOR_PROJECT_DIR: project },
      });
    await connected(built, async client => {
      const prepared = payload(await client.callTool({
        name: 'local_git_checkpoint_prepare',
        arguments: {
          ...base, authorName: 'Cursor Fixture',
          authorEmail: 'cursor-fixture@example.invalid',
          files: [{ path: 'checkpoint.txt',
            sha256: createHash('sha256').update(changed).digest('hex') }],
        },
      }));
      assert.equal(prepared.status, 'PREPARED', JSON.stringify(prepared));
      assert.equal(git('rev-parse', 'HEAD'), parent);
      assert.doesNotMatch(prepared.command, / && git -C /);
      assert.match(prepared.command, /\$LASTEXITCODE/);
      const admitted = hook(prepared.command);
      assert.equal(admitted.status, 0, admitted.stderr);
      assert.equal(JSON.parse(admitted.stdout).permission, 'ask');
      const powershell = spawnSync('powershell.exe', [
        '-NoProfile', '-NonInteractive', '-Command', prepared.command,
      ], { encoding: 'utf8', timeout: 30000 });
      assert.equal(powershell.status, 0, powershell.stderr);
      assert.equal(git('rev-parse', 'HEAD'), prepared.commit);
      assert.equal(git('status', '--porcelain=v1'), '');
      const observed = payload(await client.callTool({
        name: 'local_git_checkpoint_observe',
        arguments: { ...base, commit: prepared.commit },
      }));
      assert.equal(observed.status, 'CHECKPOINT_OBSERVED', JSON.stringify(observed));
      assert.equal(observed.missionAccepted, false);
      const replay = hook(prepared.command);
      assert.equal(replay.status, 2);
      assert.match(replay.stderr, /EFFECT_ALREADY_PRESENT/);
      assert.equal(git('rev-parse', 'HEAD'), prepared.commit);
    }, project);
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
});

test('tampered installed Cursor authored workflow fails without write registration', async () => {
  await isolated(async plugin => {
    await writeFile(join(plugin, 'runtime/source-bundle/sources/workflows/next-task.md'),
      'altered outside pinned source identity\n');
    await connected(plugin, async client => {
      const doctor = await client.callTool({ name: 'source_doctor', arguments: {} });
      assert.equal(doctor.isError, true);
      assert.equal(payload(doctor).status, 'SOURCE_REFUSED');
      assert.equal((await client.listTools()).tools.some(t =>
        t.name === 'local_git_checkpoint_execute'), false);
    });
  });
});
