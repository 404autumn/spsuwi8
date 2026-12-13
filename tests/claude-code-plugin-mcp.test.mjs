import assert from 'node:assert/strict';
import { cp, mkdir, mkdtemp, readFile, realpath, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import test from 'node:test';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

const built = fileURLToPath(new URL('../dist/claude-code-plugin/', import.meta.url));

async function fixture(run) {
  const temporary = await mkdtemp(join(tmpdir(), 'spsuwi8-plugin-mcp-'));
  const plugin = join(temporary, 'plugin with spaces');
  await cp(built, plugin, { recursive: true });
  try {
    const config = JSON.parse(await readFile(join(plugin, '.mcp.json'), 'utf8'));
    const server = config.mcpServers.spsuwi8;
    assert.equal(server.command, 'node');
    assert.deepEqual(server.args, ['${CLAUDE_PLUGIN_ROOT}/runtime/mcp.mjs']);
    return await run({
      plugin,
      entry: server.args[0].replace('${CLAUDE_PLUGIN_ROOT}', plugin),
    });
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
}

async function connected(entry, run, extraEnv = {}) {
  const client = new Client({ name: 'claude-plugin-integration-test', version: '1.0.0' });
  try {
    await client.connect(new StdioClientTransport({
      command: process.execPath,
      args: [entry],
      env: {
        ...process.env,
        // No credential or live opt-in is ever accepted by this adapter.
        SPSUWI8_DEV_GITHUB_LIVE_SMOKE: '',
        SPSUWI8_DEV_GITHUB_USER_TOKEN: '',
        SPSUWI8_DEV_GITHUB_EXPECTED_USER_ID: '',
        CLAUDE_PROJECT_DIR: '', ...extraEnv,
      },
    }));
    await run(client);
  } finally {
    await client.close();
  }
}

const payload = result => {
  assert.equal(result.content?.length, 1);
  assert.equal(result.content[0].type, 'text');
  return JSON.parse(result.content[0].text);
};

test('isolated Plugin stdio MCP connects to installed source loader and real Core refusal', async () => {
  await fixture(async ({ entry }) => {
    await connected(entry, async client => {
      const tools = await client.listTools();
      assert.equal(tools.tools.some(t => t.name === 'local_git_checkpoint_review'), false);
      assert.equal(tools.tools.some(t => t.name === 'local_git_checkpoint_execute'), false);
      assert.deepEqual(tools.tools.map(t => t.name),
        ['source_doctor', 'core_denial_probe', 'local_git_project_probe',
          'core_mission_invoke', 'core_mission_return']);
      assert.equal(tools.tools.some(t => /write|dispatch|commit|smoke/i.test(t.name)), false);

      const doctor = await client.callTool({ name: 'source_doctor', arguments: {} });
      assert.notEqual(doctor.isError, true);
      const source = payload(doctor);
      assert.equal(source.pluginIdentity.client, 'claude-code');
      assert.equal(source.pluginIdentity.pluginVersion, source.releaseId.split('+source.')[0]);
      assert.equal(source.pluginIdentity.skill, 'sha256_verified');
      assert.equal(source.pluginIdentity.mcpConfiguration, 'matches_running_plugin_layout');
      assert.equal(source.pluginIdentity.clientRegistration, 'not_verified_by_doctor');
      assert.deepEqual({
        status: source.status, sourceIntegrity: source.sourceIntegrity,
        verifiedSourceFiles: source.verifiedSourceFiles,
        coreAdmission: source.coreAdmission, missionExecutable: source.missionExecutable,
      }, {
        status: 'SOURCE_VERIFIED', sourceIntegrity: 'verified',
        verifiedSourceFiles: 21,
        coreAdmission: 'not_executed', missionExecutable: 'not_verified',
      });
      const packageVersion = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8')).version;
      assert.match(source.releaseId, /^[^+]+\+source\.[a-f0-9]{64}$/);
      assert.equal(source.releaseId.split('+source.')[0], packageVersion);

      const unset = await client.callTool({
        name: 'local_git_project_probe', arguments: {},
      });
      assert.notEqual(unset.isError, true);
      assert.deepEqual(payload(unset), {
        status: 'NOT_CONFIGURED', reason: 'CLIENT_PROJECT_NOT_BOUND',
        scope: 'READ_ONLY_LOCAL_GIT_METADATA',
        authorization: 'not_checked', missionExecutable: 'not_verified',
      });

      const denied = await client.callTool({
        name: 'core_denial_probe', arguments: {},
      });
      assert.notEqual(denied.isError, true);
      assert.deepEqual(payload(denied), {
        status: 'REFUSED', reason: 'AUTHORITY_MISMATCH',
        scope: 'SYNTHETIC_DENIAL_ONLY',
        hostInspectCalls: 0, hostDispatchCalls: 0,
        actualProjectAuthority: 'not_checked',
        missionExecutable: 'not_verified',
      });
    });
  });
});

test('mismatched installed Claude Plugin version refuses Doctor and Core Mission', async () => {
  await fixture(async ({ plugin, entry }) => {
    const file = join(plugin, '.claude-plugin/plugin.json');
    const manifest = JSON.parse(await readFile(file, 'utf8'));
    await writeFile(file, JSON.stringify({ ...manifest, version: '0.0.0-private.999' }));
    await connected(entry, async client => {
      const doctor = await client.callTool({ name: 'source_doctor', arguments: {} });
      assert.equal(doctor.isError, true);
      assert.equal(payload(doctor).sourceIntegrity, 'verified');
      assert.equal(payload(doctor).reason, 'INSTALLED_PLUGIN_VERSION_MISMATCH');
      const result = await client.callTool({ name: 'core_mission_invoke', arguments: {
        missionId: 'plugin-version-refusal', trigger: 'RUN_MISSION',
        objective: 'Read-only installation mismatch test',
        target: { provider: 'new-project', intent: 'disposable test' },
        workflowPath: 'workflows/next-task.md', caller: { kind: 'USER' },
      } });
      assert.equal(result.isError, true);
      assert.equal(payload(result).status, 'REFUSED');
      assert.equal(payload(result).reason, 'CORE_MISSION_PLUGIN_IDENTITY_UNVERIFIED');
    });
  });
});

test('mismatched Plugin MCP declaration and Skill refuse Doctor readiness', async () => {
  await fixture(async ({ plugin, entry }) => {
    const file = join(plugin, '.mcp.json');
    const config = JSON.parse(await readFile(file, 'utf8'));
    const original = JSON.stringify(config);
    config.mcpServers.spsuwi8.args = ['$' + '{CLAUDE_PLUGIN_ROOT}/runtime/other.mjs'];
    await writeFile(file, JSON.stringify(config));
    await connected(entry, async client => {
      const reply = await client.callTool({ name: 'source_doctor', arguments: {} });
      assert.equal(reply.isError, true);
      assert.equal(payload(reply).sourceIntegrity, 'verified');
      assert.equal(payload(reply).reason, 'INSTALLED_PLUGIN_REGISTRATION_MISMATCH');
    });
    await writeFile(file, original);
    await writeFile(join(plugin, 'skills/spsuwi8/SKILL.md'), 'name: other\n');
    await connected(entry, async client => {
      const reply = await client.callTool({ name: 'source_doctor', arguments: {} });
      assert.equal(reply.isError, true);
      assert.equal(payload(reply).sourceIntegrity, 'verified');
      assert.equal(payload(reply).reason, 'INSTALLED_PLUGIN_SKILL_UNVERIFIED');
    });
  });
});

test('unchanged Skill header with modified body refuses installed Doctor and Core Mission', async () => {
  await fixture(async ({ plugin, entry }) => {
    const skillPath = join(plugin, 'skills/spsuwi8/SKILL.md');
    const original = await readFile(skillPath, 'utf8');
    assert.match(original, /^---\nname: spsuwi8\n/);
    await writeFile(skillPath, original + '\nUnapproved instructions injected after the header.\n');
    await connected(entry, async client => {
      const doctor = await client.callTool({ name: 'source_doctor', arguments: {} });
      assert.equal(doctor.isError, true);
      const diagnostic = payload(doctor);
      assert.equal(diagnostic.sourceIntegrity, 'verified');
      assert.equal(diagnostic.reason, 'INSTALLED_PLUGIN_SKILL_MISMATCH');
      const attempt = await client.callTool({ name: 'core_mission_invoke', arguments: {
        missionId: 'skill-body-drift', trigger: 'RUN_MISSION',
        objective: 'Confirm tampered Skill cannot begin a Mission',
        target: { provider: 'new-project', intent: 'disposable verification' },
        workflowPath: 'workflows/next-task.md', caller: { kind: 'USER' },
      } });
      assert.equal(attempt.isError, true);
      assert.equal(payload(attempt).status, 'REFUSED');
      assert.equal(payload(attempt).reason, 'CORE_MISSION_PLUGIN_IDENTITY_UNVERIFIED');
    });
  });
});

test('Mission initialization failure is distinct from a verified source refusal', async () => {
  await fixture(async ({ plugin, entry }) => {
    const manifestPath = join(plugin, 'runtime/source-bundle/manifest.json');
    const original = await readFile(manifestPath, 'utf8');
    await writeFile(manifestPath, '{}');
    await connected(entry, async client => {
      const arguments_ = {
        missionId: 'initialization-refusal', trigger: 'RUN_MISSION',
        objective: 'Check initialization and source refusal boundaries',
        target: { provider: 'new-project', intent: 'disposable test' },
        workflowPath: 'workflows/next-task.md', caller: { kind: 'USER' },
      };
      const invoke = () => client.callTool({ name: 'core_mission_invoke', arguments: arguments_ });
      const failed = await invoke();
      assert.equal(failed.isError, true);
      assert.deepEqual(payload(failed), {
        status: 'REFUSED', reason: 'CORE_MISSION_INITIALIZATION_FAILED',
      });
      await writeFile(manifestPath, original);
      await writeFile(join(plugin, 'runtime/source-bundle/sources/workflows/next-task.md'), 'tampered\n');
      const refused = await invoke();
      assert.equal(refused.isError, true);
      assert.deepEqual(payload(refused), {
        status: 'REFUSED', reason: 'WORKFLOW_SOURCE_UNVERIFIED',
      });
    });
  });
});

test('unexpected Mission invocation and return exceptions are not classified as source failures', async () => {
  await fixture(async ({ plugin, entry }) => {
    // Inject an unexpected processing failure only in a disposable runtime
    // fixture; retain real Plugin identity and the source/loop initialization.
    const runtime = join(plugin, 'runtime/installed-core.mjs');
    const original = await readFile(runtime, 'utf8');
    const statement = 'return createCoreMissionLoop({ source, context, sameTarget, observeSelectedRepository });';
    assert.equal(original.split(statement).length, 2);
    await writeFile(runtime, original.replace(statement,
      'const active = createCoreMissionLoop({ source, context, sameTarget, observeSelectedRepository });\n' +
      'return { ...active, invoke: async () => { throw new Error("fixture processing failure"); }, ' +
      'return: async () => { throw new Error("fixture return failure"); } };'));
    await connected(entry, async client => {
      const invoke = await client.callTool({ name: 'core_mission_invoke', arguments: {
        missionId: 'processing-refusal', trigger: 'RUN_MISSION',
        objective: 'Check processing exception classification',
        target: { provider: 'new-project', intent: 'disposable test' },
        workflowPath: 'workflows/next-task.md', caller: { kind: 'USER' },
      } });
      const returned = await client.callTool({ name: 'core_mission_return', arguments: {
        missionId: 'processing-refusal', invocationId: 'processing-refusal#1',
        completedScope: 'fixture', evidenceRefs: [], requiredActions: [], outcome: 'BLOCKED',
      } });
      for (const result of [invoke, returned]) {
        assert.equal(result.isError, true);
        assert.deepEqual(payload(result), {
          status: 'REFUSED', reason: 'CORE_MISSION_PROCESSING_FAILED',
        });
      }
    });
  });
});

test('caller cannot smuggle project grants or a positive target through diagnostic MCP', async () => {
  await fixture(async ({ entry }) => {
    await connected(entry, async client => {
      const tools = await client.listTools();
      assert.deepEqual(tools.tools.map(t => t.name),
        ['source_doctor', 'core_denial_probe', 'local_git_project_probe',
          'core_mission_invoke', 'core_mission_return']);
      const reply = await client.callTool({
        name: 'core_denial_probe',
        arguments: { authorities: { user: { authorized: true } },
          target: { provider: 'local-git', root: '/tmp/other' } },
      });
      // The strict empty input schema must refuse extra fields before any
      // trusted project context can be fabricated by an MCP caller.
      assert.equal(reply.isError, true);
      assert.equal(reply.content[0].type, 'text');
      assert.doesNotMatch(reply.content[0].text, /CHECKPOINT_OBSERVED/);
    });
  });
});

test('Plugin source tampering becomes an MCP diagnostic refusal, not Mission success', async () => {
  await fixture(async ({ plugin, entry }) => {
    await writeFile(join(plugin,
      'runtime/source-bundle/sources/workflows/next-task.md'), 'tampered\n');
    await connected(entry, async client => {
      const result = await client.callTool({
        name: 'source_doctor', arguments: {},
      });
      assert.equal(result.isError, true);
      assert.deepEqual(payload(result), {
        status: 'SOURCE_REFUSED',
        sourceIntegrity: 'failed',
        reason: 'SOURCE_BUNDLE_BYTES_MISMATCH',
        missionExecutable: 'not_verified',
      });
      // A failed source check must not enable a protected effect tool.
      const tools = await client.listTools();
      assert.deepEqual(tools.tools.map(t => t.name),
        ['source_doctor', 'core_denial_probe', 'local_git_project_probe',
          'core_mission_invoke', 'core_mission_return']);
    });
  });
});


function git(root, ...args) {
  return execFileSync('git', ['-C', root, ...args], {
    encoding: 'utf8', timeout: 10000,
  }).trim();
}

async function localGitFixture(plugin) {
  const root = join(dirname(plugin), 'selected Git project');
  await mkdir(root);
  git(root, 'init', '-q', '-b', 'main');
  git(root, 'config', 'user.name', 'Fixture');
  git(root, 'config', 'user.email', 'fixture@example.invalid');
  await writeFile(join(root, 'tracked.md'), 'baseline\n');
  await writeFile(join(root, 'other.md'), 'baseline\n');
  git(root, 'add', '--', 'tracked.md', 'other.md');
  git(root, 'commit', '-q', '-m', 'baseline');
  return { root, revision: git(root, 'rev-parse', 'HEAD') };
}

test('client-bound Local Git probe observes real dirty metadata but never file contents or writes', async () => {
  await fixture(async ({ plugin, entry }) => {
    const { root, revision } = await localGitFixture(plugin);
    // Diagnose the Host's actual canonical-root refusal independently of
    // the MCP's deliberately sanitized error envelope on each OS.
    const { inspectLocalGitProject } = await import(
      pathToFileURL(join(plugin, 'runtime/installed-local-git-host.mjs')).href);
    const direct = await inspectLocalGitProject({ root });
    assert.equal(direct.root, await realpath(root));
    assert.equal(direct.revision, revision);
    await writeFile(join(root, 'tracked.md'), 'staged-private-information\n');
    git(root, 'add', '--', 'tracked.md');
    await writeFile(join(root, 'other.md'), 'unstaged-private-information\n');
    await writeFile(join(root, 'secret.env'), 'SECRET=do-not-report\n');
    const original = git(root, 'status', '--porcelain=v1', '--untracked-files=all');
    await connected(entry, async client => {
      const result = await client.callTool({
        name: 'local_git_project_probe', arguments: {},
      });
      assert.notEqual(result.isError, true);
      const evidence = payload(result);
      assert.deepEqual(evidence, {
        status: 'LOCAL_GIT_PROJECT_OBSERVED',
        scope: 'READ_ONLY_LOCAL_GIT_METADATA',
        root: await realpath(root), revision, branch: 'main', detached: false,
        dirty: true, staged: true, unstaged: true, untracked: true,
        projectBinding: 'CLIENT_DIRECTORY_CANDIDATE_ONLY',
        authorization: 'not_checked', coreAdmission: 'not_executed',
        missionExecutable: 'not_verified',
      });
      assert.doesNotMatch(result.content[0].text,
        /staged-private|unstaged-private|secret\.env|SECRET=/);
      assert.equal(git(root, 'rev-parse', 'HEAD'), revision);
      assert.equal(git(root, 'status', '--porcelain=v1', '--untracked-files=all'),
        original);
      assert.equal(git(root, 'branch', '--show-current'), 'main');
    }, { CLAUDE_PROJECT_DIR: root });
  });
});

test('missing, nested or symlinked project root refuses without inferring a parent Git repo', async () => {
  await fixture(async ({ plugin, entry }) => {
    const { root } = await localGitFixture(plugin);
    const nested = join(root, 'subdir');
    await mkdir(nested);
    for (const candidate of [nested, join(dirname(plugin), 'not-a-project')]) {
      await connected(entry, async client => {
        const result = await client.callTool({
          name: 'local_git_project_probe', arguments: {},
        });
        assert.equal(result.isError, true);
        assert.deepEqual(payload(result), {
          status: 'REFUSED', reason: 'LOCAL_GIT_PROJECT_SCOPE_UNVERIFIED',
          scope: 'READ_ONLY_LOCAL_GIT_METADATA',
          authorization: 'not_checked', missionExecutable: 'not_verified',
        });
      }, { CLAUDE_PROJECT_DIR: candidate });
    }
    const alias = join(dirname(plugin), 'linked-project');
    await symlink(root, alias, 'dir');
    await connected(entry, async client => {
      const result = await client.callTool({
        name: 'local_git_project_probe', arguments: {},
      });
      assert.equal(result.isError, true);
      assert.equal(payload(result).reason, 'LOCAL_GIT_PROJECT_SCOPE_UNVERIFIED');
    }, { CLAUDE_PROJECT_DIR: alias });
    // An aliased parent directory is also forbidden, even if the final
    // selected Git directory itself is an ordinary directory.
    const parentAlias = join(dirname(plugin), 'linked-parent');
    await symlink(dirname(root), parentAlias, 'dir');
    await connected(entry, async client => {
      const result = await client.callTool({
        name: 'local_git_project_probe', arguments: {},
      });
      assert.equal(result.isError, true);
      assert.equal(payload(result).reason, 'LOCAL_GIT_PROJECT_SCOPE_UNVERIFIED');
    }, { CLAUDE_PROJECT_DIR: join(parentAlias, 'selected Git project') });
  });
});

test('client path is never replaced by caller MCP arguments or treated as write authority', async () => {
  await fixture(async ({ plugin, entry }) => {
    const { root, revision } = await localGitFixture(plugin);
    await connected(entry, async client => {
      const forged = await client.callTool({
        name: 'local_git_project_probe',
        arguments: { root: '/arbitrary', authorities: {
          user: { authorized: true }, project: { authorized: true },
          host: { authorized: true },
        } },
      });
      assert.equal(forged.isError, true);
      const permitted = await client.callTool({
        name: 'local_git_project_probe', arguments: {},
      });
      assert.notEqual(permitted.isError, true);
      assert.equal(payload(permitted).revision, revision);
      assert.equal(payload(permitted).authorization, 'not_checked');
      assert.equal(payload(permitted).coreAdmission, 'not_executed');
      assert.equal(git(root, 'rev-parse', 'HEAD'), revision);
    }, { CLAUDE_PROJECT_DIR: root });
  });
});

test('detached selected Local Git worktree reports its exact HEAD without promoting it', async () => {
  await fixture(async ({ plugin, entry }) => {
    const { root, revision } = await localGitFixture(plugin);
    git(root, 'checkout', '-q', '--detach');
    await connected(entry, async client => {
      const result = await client.callTool({
        name: 'local_git_project_probe', arguments: {},
      });
      assert.notEqual(result.isError, true);
      const value = payload(result);
      assert.equal(value.revision, revision);
      assert.equal(value.branch, null);
      assert.equal(value.detached, true);
      assert.equal(value.dirty, false);
      assert.equal(value.missionExecutable, 'not_verified');
      assert.equal(git(root, 'rev-parse', 'HEAD'), revision);
    }, { CLAUDE_PROJECT_DIR: root });
  });
});
