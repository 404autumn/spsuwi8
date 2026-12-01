import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const project = fileURLToPath(new URL('../', import.meta.url));
const assembled = join(project, 'dist/claude-code-plugin');

async function isolated(run) {
  const temporary = await mkdtemp(join(tmpdir(), 'spsuwi8-claude-plugin-'));
  const plugin = join(temporary, 'spsuwi8-plugin');
  try {
    await cp(assembled, plugin, { recursive: true });
    await run(plugin);
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
}

function doctor(plugin) {
  return spawnSync(process.execPath, [join(plugin, 'runtime/cli.mjs'), 'doctor'], {
    cwd: plugin, encoding: 'utf8', timeout: 20000,
  });
}

test('derived Claude Code manifest carries one version and one real native Skill', async () => {
  const manifest = JSON.parse(await readFile(
    join(assembled, '.claude-plugin/plugin.json'), 'utf8'));
  const version = JSON.parse(await readFile(join(project, 'package.json'), 'utf8')).version;
  assert.equal(manifest.name, 'spsuwi8');
  assert.equal(manifest.version, version);
  const packagedReadme = await readFile(join(assembled, 'README.md'), 'utf8');
  const authoredReadme = await readFile(
    join(project, 'packaging/claude-code/README.md'), 'utf8');
  assert.equal(packagedReadme, authoredReadme);
  assert.ok(packagedReadme.trim().split(/\s+/u).length >= 40);
  assert.match(packagedReadme, /free public beta/i);
  assert.ok(manifest.description.includes('no grant or write tool is added'));
  assert.equal(manifest.mcpServers, undefined);
  const source = await readFile(
    join(project, 'packaging/claude-code/skills/spsuwi8/SKILL.md'), 'utf8');
  const skill = await readFile(join(assembled, 'skills/spsuwi8/SKILL.md'), 'utf8');
  assert.equal(skill, source); // Derived copy; no second semantic Skill owner.
  assert.match(skill, /^---\nname: spsuwi8\n/);
  assert.match(skill, /runtime\/source-bundle\/sources\/OPERATING_MODEL\.md/);
  assert.match(skill, /entire.*workflow/i);
  assert.match(skill, /\*\*no Core\/Host permission context\*\*/);
  assert.match(skill, /Within an invoked Core Mission, authorized Claude Code-native file, Git and test tools can satisfy/);
  assert.match(skill, /No special checkpoint is required for unrelated authorized native work/);
  assert.match(skill, /verified scope \(read-only or authorized native effects\)/);
});

test('isolated Claude Plugin runtime verifies its exact 21 pinned authored sources', async () => {
  await isolated(async plugin => {
    const sourceManifest = JSON.parse(await readFile(
      join(plugin, 'runtime/source-bundle/manifest.json'), 'utf8'));
    const originalManifest = JSON.parse(await readFile(
      join(project, 'dist/source-bundle/manifest.json'), 'utf8'));
    assert.deepEqual(sourceManifest, originalManifest);
    assert.equal(sourceManifest.entries.length, 21);
    assert.ok(!sourceManifest.entries.some(({ path }) =>
      path.startsWith('docs/handoffs/') || path.startsWith('docs/issues/')));
    assert.equal((await stat(join(plugin, 'runtime/src/core/host-dispatch.js'))).isFile(), true);
    const result = doctor(plugin);
    assert.equal(result.status, 0, result.stderr);
    const report = JSON.parse(result.stdout);
    assert.equal(report.releaseId, sourceManifest.releaseId);
    assert.equal(report.verifiedSourceFiles, 21);
    assert.equal(report.sourceIntegrity, 'verified');
    assert.equal(report.clientRegistration, 'not_checked');
    assert.equal(report.connection, 'not_checked');
    assert.equal(report.authorization, 'not_checked');
    assert.equal(report.missionExecutable, 'not_verified');
  });
});

test('isolated Plugin doctor rejects tampered authored text without granting Mission status', async () => {
  await isolated(async plugin => {
    const file = join(plugin, 'runtime/source-bundle/sources/workflows/next-task.md');
    await writeFile(file, 'modified without matching pinned digest\n');
    const result = doctor(plugin);
    assert.equal(result.status, 1);
    assert.equal(result.stdout, '');
    assert.equal(JSON.parse(result.stderr).reason, 'SOURCE_BUNDLE_BYTES_MISMATCH');
  });
});

test('preview Plugin registers only a self-contained on-demand diagnostic MCP, never protected writes', async () => {
  await isolated(async plugin => {
    const manifest = JSON.parse(await readFile(
      join(plugin, '.claude-plugin/plugin.json'), 'utf8'));
    const config = JSON.parse(await readFile(join(plugin, '.mcp.json'), 'utf8'));
    const skill = await readFile(join(plugin, 'skills/spsuwi8/SKILL.md'), 'utf8');
    assert.equal(Object.hasOwn(manifest, 'mcpServers'), false);
    assert.deepEqual(Object.keys(config.mcpServers), ['spsuwi8']);
    assert.equal(config.mcpServers.spsuwi8.command, 'node');
    assert.deepEqual(config.mcpServers.spsuwi8.args,
      ['${CLAUDE_PLUGIN_ROOT}/runtime/mcp.mjs']);
    for (const module of ['@modelcontextprotocol/core', '@modelcontextprotocol/server', 'zod']) {
      assert.ok((await stat(join(plugin, 'runtime/node_modules', module, 'package.json'))).isFile());
    }
    assert.equal((await stat(join(plugin, 'runtime/mcp.mjs'))).isFile(), true);
    assert.match(skill, /automatically registered diagnostic MCP server and one optional \*\*native Local Git checkpoint route\*\*/);
    // Ordinary work is native by default; the protected checkpoint is explicit opt-in.
    assert.ok(skill.indexOf('**Ordinary development (default).**') > 0 &&
      skill.indexOf('**Ordinary development (default).**') <
        skill.indexOf('**Optional protected Local Git checkpoint'));
    assert.match(skill, /do not route ordinary file changes or Git commits through the checkpoint route/);
    assert.match(skill, /Call `local_git_checkpoint_observe` only when the command failed, was refused or its outcome is uncertain/);
    assert.match(skill, /Admission is \*\*not\*\* permission: Claude Code's own allow\/deny\/prompt then decides/);
    assert.match(skill, /\*\*no Core\/Host permission context\*\*/);
    // The thin Skill routes an explicit Core Mission through Core's own
    // invocation/return tools without granting permission.
    assert.match(skill, /`core_mission_invoke`[\s\S]*`core_mission_return`[\s\S]*follow `continuation` exactly/);
    assert.match(skill, /supply `fileEvidence` on invoke and return to check its before\/after state/);
    assert.match(skill, /native tools own writes and consent/);
    const invalid = spawnSync(process.execPath, [
      join(plugin, 'runtime/cli.mjs'), 'mcp',
    ], { cwd: plugin, encoding: 'utf8', timeout: 20000 });
    assert.equal(invalid.status, 2);
    assert.match(invalid.stderr, /Usage: spsuwi8 doctor/);
  });
});

test('local Claude marketplace references the existing version-matched Plugin without a second runtime', async () => {
  const marketplace = JSON.parse(await readFile(
    join(project, 'dist/.claude-plugin/marketplace.json'), 'utf8'));
  const pluginManifest = JSON.parse(await readFile(
    join(assembled, '.claude-plugin/plugin.json'), 'utf8'));
  assert.equal(marketplace.name, 'spsuwi8-dev-local');
  assert.deepEqual(marketplace.owner, { name: 'spsuwi8 maintainers' });
  assert.equal(marketplace.plugins.length, 1);
  assert.equal(marketplace.plugins[0].name, pluginManifest.name);
  assert.equal(marketplace.plugins[0].source, './claude-code-plugin');
  assert.match(marketplace.plugins[0].description, /no grant or write tool/);
});

test('one private dist release owns all native client packages', async () => {
  const release = join(project, 'dist');
  const packageInfo = JSON.parse(await readFile(join(release, 'package.json'), 'utf8'));
  const sourceInfo = JSON.parse(await readFile(join(project, 'package.json'), 'utf8'));
  assert.equal(packageInfo.name, 'spsuwi8');
  assert.equal(packageInfo.private, true);
  assert.equal(packageInfo.license, 'MIT');
  assert.equal(packageInfo.version, sourceInfo.version);
  assert.deepEqual(packageInfo.files, [
    'LICENSE', 'THIRD_PARTY_NOTICES.md', 'README.md', 'assets/icon.png',
    'cli.mjs', 'installed-*.mjs', 'source-bundle', 'src',
    '.claude-plugin', '.agents/plugins/marketplace.json', 'claude-code-plugin', 'codex-plugin',
    'cursor-plugin', 'antigravity-plugin',
  ]);
  const readme = await readFile(join(release, 'README.md'), 'utf8');
  assert.ok(readme.includes(`releases/tag/v${packageInfo.version}`));
  for (const guide of ['installation', 'getting-started', 'user-guide', 'troubleshooting']) {
    assert.ok(readme.includes(`/blob/v${packageInfo.version}/docs/${guide}.md`));
  }
  assert.match(readme, /offline doctor checks 21 original sources/i);
  const codexMarketplace = JSON.parse(await readFile(
    join(release, '.agents/plugins/marketplace.json'), 'utf8'));
  const codexManifest = JSON.parse(await readFile(join(release, 'codex-plugin/plugin.json'), 'utf8'));
  assert.equal(codexMarketplace.name, 'spsuwi8-local');
  assert.deepEqual(codexMarketplace.plugins.map(({ name, source }) => ({ name, source })), [
    { name: codexManifest.name, source: { source: 'local', path: './codex-plugin' } },
  ]);
  const icon = await readFile(join(project, 'assets/icon.png'));
  assert.equal(icon.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(icon.readUInt32BE(16), 256);
  assert.equal(icon.readUInt32BE(20), 256);
  assert.deepEqual(await readFile(join(release, 'assets/icon.png')), icon);
  assert.match(readme, /!\[spsuwi8\]\(assets\/icon\.png\)/);
  assert.deepEqual(codexManifest.extensions['com.openai'].interface, {
    displayName: 'spsuwi8', logo: './assets/icon.png', composerIcon: './assets/icon.png',
  });
  const cursorManifest = JSON.parse(await readFile(join(release, 'cursor-plugin/.cursor-plugin/plugin.json'), 'utf8'));
  const agyManifest = JSON.parse(await readFile(join(release, 'antigravity-plugin/plugin.json'), 'utf8'));
  assert.equal(cursorManifest.logo, 'assets/icon.png');
  assert.equal(agyManifest.logo, 'assets/icon.png');
  assert.match(await readFile(join(assembled, 'README.md'), 'utf8'), /!\[spsuwi8\]\(assets\/icon\.png\)/);
  const originalSources = await readFile(
    join(release, 'source-bundle/manifest.json'), 'utf8');
  for (const client of [
    'claude-code-plugin', 'codex-plugin', 'cursor-plugin', 'antigravity-plugin',
  ]) {
    const installedSources = await readFile(
      join(release, client, 'runtime/source-bundle/manifest.json'), 'utf8');
    assert.equal(installedSources, originalSources, client);
    assert.deepEqual(await readFile(join(release, client, 'assets/icon.png')), icon, client);
  }
});
