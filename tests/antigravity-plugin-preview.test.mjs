import assert from 'node:assert/strict';
import { cp, mkdtemp, readFile, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

const root = fileURLToPath(new URL('../', import.meta.url));
const built = join(root, 'dist/antigravity-plugin');
const claude = join(root, 'dist/claude-code-plugin');
const payload = response => JSON.parse(response.content[0].text);

test('Antigravity App/CLI native Plugin binds one diagnostic MCP and reuses exact release bytes', async () => {
  const plugin = JSON.parse(await readFile(join(built, 'plugin.json'), 'utf8'));
  const mcp = JSON.parse(await readFile(join(built, 'mcp_config.json'), 'utf8'));
  const version = JSON.parse(await readFile(join(root, 'package.json'), 'utf8')).version;
  assert.deepEqual({
    schema: plugin.$schema, name: plugin.name, version: plugin.version,
  }, {
    schema: 'https://antigravity.google/schemas/v1/plugin.json',
    name: 'spsuwi8', version,
  });
  assert.deepEqual(Object.keys(mcp.mcpServers), ['spsuwi8']);
  assert.deepEqual(mcp.mcpServers.spsuwi8, {
    command: 'node',
    args: ['${PLUGIN_ROOT}/runtime/mcp.mjs'],
    cwd: '${PLUGIN_ROOT}',
  });
  await assert.rejects(stat(join(built, 'hooks.json')), { code: 'ENOENT' });
  const skill = await readFile(join(built, 'skills/spsuwi8/SKILL.md'), 'utf8');
  assert.equal(skill, await readFile(
    join(root, 'packaging/antigravity/skills/spsuwi8/SKILL.md'), 'utf8'));
  assert.match(skill, /^---\nname: spsuwi8\ndescription:/);
  assert.match(skill, /entire.*OPERATING_MODEL\.md/i);
  assert.match(skill, /no hook, protected Git write tool or trusted grant provider/i);
  const manifest = JSON.parse(await readFile(join(built, 'runtime/source-bundle/manifest.json'), 'utf8'));
  assert.equal(manifest.entries.length, 21);
  assert.deepEqual(manifest, JSON.parse(await readFile(
    join(claude, 'runtime/source-bundle/manifest.json'), 'utf8')));
  for (const file of [
    'mcp.mjs', 'mcp-server.mjs', 'installed-core.mjs',
    'source-bundle/sources/OPERATING_MODEL.md',
    'source-bundle/sources/workflows/next-task.md',
    'src/core/host-dispatch.js',
  ]) {
    assert.deepEqual(await readFile(join(built, 'runtime', file)),
      await readFile(join(claude, 'runtime', file)), file);
  }
});

test('Antigravity packaged stdio MCP verifies source and refuses missing grants with no Host calls', async () => {
  const temporary = await mkdtemp(join(tmpdir(), 'spsuwi8-antigravity-'));
  const plugin = join(temporary, 'Antigravity plugin with spaces');
  let client;
  try {
    await cp(built, plugin, { recursive: true });
    const config = JSON.parse(await readFile(join(plugin, 'mcp_config.json'), 'utf8'))
      .mcpServers.spsuwi8;
    const expand = value => value.replaceAll('${PLUGIN_ROOT}', plugin);
    client = new Client({ name: 'antigravity-plugin-test', version: '1.0.0' });
    await client.connect(new StdioClientTransport({
      command: config.command,
      args: config.args.map(expand),
      cwd: expand(config.cwd),
      env: {
        ...process.env, PLUGIN_ROOT: plugin, CLAUDE_PROJECT_DIR: '',
        SPSUWI8_DEV_GITHUB_USER_TOKEN: '', SPSUWI8_DEV_GITHUB_LIVE_SMOKE: '',
      },
    }));
    const names = (await client.listTools()).tools.map(tool => tool.name);
    assert.deepEqual(names, [
      'source_doctor', 'core_denial_probe', 'local_git_project_probe',
      'core_mission_invoke', 'core_mission_return',
    ]);
    assert.equal(names.some(name => /execute|prepare|dispatch/.test(name)), false);
    const doctor = payload(await client.callTool({ name: 'source_doctor', arguments: {} }));
    assert.equal(doctor.status, 'SOURCE_VERIFIED');
    assert.equal(doctor.pluginIdentity.client, 'antigravity');
    assert.equal(doctor.pluginIdentity.pluginVersion, doctor.releaseId.split('+source.')[0]);
    assert.equal(doctor.verifiedSourceFiles, 21);
    assert.equal(doctor.authorization, 'not_checked');
    const denial = payload(await client.callTool({ name: 'core_denial_probe', arguments: {} }));
    assert.deepEqual({
      status: denial.status, reason: denial.reason,
      inspect: denial.hostInspectCalls, dispatch: denial.hostDispatchCalls,
    }, { status: 'REFUSED', reason: 'AUTHORITY_MISMATCH', inspect: 0, dispatch: 0 });
    const project = payload(await client.callTool({
      name: 'local_git_project_probe', arguments: {},
    }));
    assert.equal(project.status, 'NOT_CONFIGURED');
    assert.equal(project.reason, 'CLIENT_PROJECT_NOT_BOUND');
  } finally {
    await client?.close();
    await rm(temporary, { recursive: true, force: true });
  }
});
