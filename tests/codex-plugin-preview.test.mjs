import assert from 'node:assert/strict';
import { cp, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

const root = fileURLToPath(new URL('../', import.meta.url));
const built = join(root, 'dist/codex-plugin');
const claude = join(root, 'dist/claude-code-plugin');
const payload = response => JSON.parse(response.content[0].text);
async function isolated(run) {
  const temp = await mkdtemp(join(tmpdir(), 'spsuwi8-codex-'));
  const plugin = join(temp, 'codex plugin with spaces');
  try {
    await cp(built, plugin, { recursive: true });
    await run(plugin);
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
}
async function connected(plugin, run) {
  const config = JSON.parse(await readFile(join(plugin, 'mcp.json'), 'utf8')).mcpServers.spsuwi8;
  const expand = value => value.replaceAll('${PLUGIN_ROOT}', plugin);
  const client = new Client({ name: 'spsuwi8-codex-plugin-test', version: '1.0.0' });
  try {
    await client.connect(new StdioClientTransport({
      command: config.command, args: config.args.map(expand), cwd: expand(config.cwd),
      env: { ...process.env, CLAUDE_PROJECT_DIR: '',
        SPSUWI8_DEV_GITHUB_USER_TOKEN: '', SPSUWI8_DEV_GITHUB_LIVE_SMOKE: '' },
    }));
    await run(client);
  } finally {
    await client.close();
  }
}

test('portable Codex manifest and Skill bind one pinned no-credential local MCP', async () => {
  const manifest = JSON.parse(await readFile(join(built, 'plugin.json'), 'utf8'));
  const mcp = JSON.parse(await readFile(join(built, 'mcp.json'), 'utf8'));
  const version = JSON.parse(await readFile(join(root, 'package.json'), 'utf8')).version;
  assert.equal(manifest.$schema, 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json');
  assert.equal(manifest.name, 'spsuwi8');
  assert.equal(manifest.version, version);
  assert.match(manifest.description, /Core workflow routing/);
  assert.match(manifest.description, /no protected Git checkpoint admission/);
  assert.equal(manifest.mcpServers, undefined);
  assert.equal(mcp.$schema, 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json');
  assert.deepEqual(Object.keys(mcp.mcpServers), ['spsuwi8']);
  assert.deepEqual(mcp.mcpServers.spsuwi8, {
    type: 'stdio', command: 'node',
    args: ['${PLUGIN_ROOT}/runtime/mcp.mjs'], cwd: '${PLUGIN_ROOT}',
  });
  const skill = await readFile(join(built, 'skills/spsuwi8/SKILL.md'), 'utf8');
  assert.equal(skill, await readFile(join(root, 'packaging/codex/skills/spsuwi8/SKILL.md'), 'utf8'));
  assert.match(skill, /^---\nname: spsuwi8\n/);
  assert.match(skill, /entire.*OPERATING_MODEL\.md/);
  assert.match(skill.replaceAll('**', ''), /does not supply a trusted checkpoint provider or register protected Git write tools/i);
  assert.equal((await stat(join(built, 'runtime/mcp.mjs'))).isFile(), true);
  for (const dep of ['@modelcontextprotocol/core', '@modelcontextprotocol/server', 'zod']) {
    assert.equal((await stat(join(built, 'runtime/node_modules', dep, 'package.json'))).isFile(), true);
  }
});

test('Codex and Claude copies share exactly the same installed 21-source Core runtime', async () => {
  const manifest = JSON.parse(await readFile(join(built, 'runtime/source-bundle/manifest.json'), 'utf8'));
  assert.equal(manifest.entries.length, 21);
  assert.deepEqual(manifest, JSON.parse(await readFile(
    join(claude, 'runtime/source-bundle/manifest.json'), 'utf8')));
  for (const path of ['mcp.mjs', 'mcp-server.mjs', 'installed-core.mjs',
    'installed-source-loader.mjs', 'installed-local-git-host.mjs',
    'src/core/host-dispatch.js', 'source-bundle/sources/OPERATING_MODEL.md',
    'source-bundle/sources/workflows/next-task.md']) {
    assert.deepEqual(await readFile(join(built, 'runtime', path)),
      await readFile(join(claude, 'runtime', path)), path);
  }
});

test('isolated Codex stdio MCP invokes real source doctor and Core denial with zero Host calls', async () => {
  await isolated(plugin => connected(plugin, async client => {
    const listed = await client.listTools();
    assert.deepEqual(listed.tools.map(t => t.name), [
      'source_doctor', 'core_denial_probe', 'local_git_project_probe',
      'core_mission_invoke', 'core_mission_return',
    ]);
    assert.equal(listed.tools.some(t => t.name === 'local_git_checkpoint_execute'), false);
    const doctor = payload(await client.callTool({ name: 'source_doctor', arguments: {} }));
    assert.equal(doctor.status, 'SOURCE_VERIFIED');
    assert.equal(doctor.pluginIdentity.client, 'codex');
    assert.equal(doctor.pluginIdentity.pluginVersion, doctor.releaseId.split('+source.')[0]);
    assert.equal(doctor.pluginIdentity.mcpConfiguration, 'matches_running_plugin_layout');
    assert.equal(doctor.verifiedSourceFiles, 21);
    assert.equal(doctor.authorization, 'not_checked');
    const denial = payload(await client.callTool({ name: 'core_denial_probe', arguments: {} }));
    assert.deepEqual({ status: denial.status, reason: denial.reason,
      inspect: denial.hostInspectCalls, dispatch: denial.hostDispatchCalls },
    { status: 'REFUSED', reason: 'AUTHORITY_MISMATCH', inspect: 0, dispatch: 0 });
    const project = payload(await client.callTool({ name: 'local_git_project_probe', arguments: {} }));
    assert.equal(project.status, 'NOT_CONFIGURED');
  }));
});

test('installed Codex source tampering fails closed without write tool registration', async () => {
  await isolated(async plugin => {
    await writeFile(join(plugin, 'runtime/source-bundle/sources/workflows/next-task.md'),
      'modified without matching digest\n');
    await connected(plugin, async client => {
      const doctor = await client.callTool({ name: 'source_doctor', arguments: {} });
      assert.equal(doctor.isError, true);
      assert.equal(payload(doctor).status, 'SOURCE_REFUSED');
      assert.equal((await client.listTools()).tools.some(t =>
        t.name === 'local_git_checkpoint_execute'), false);
    });
  });
});
