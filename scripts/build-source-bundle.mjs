import { createHash } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import { copyFile, cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { authoredWorkflowPaths } from '../dist/src/validation/inventory.js';
import { writePlanningText } from './write-planning-text.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distRoot = join(root, 'dist');
const bundleRoot = join(distRoot, 'source-bundle');
const packageInfo = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'));
const publicBuild = process.argv[2] === '--release-manifest';
const pinned = publicBuild
  ? JSON.parse(await readFile(join(root, 'release-manifest.json'), 'utf8'))
  : undefined;

function pathsInSection(architecture, start, end) {
  const from = architecture.indexOf(start);
  const to = architecture.indexOf(end, from + start.length);
  if (from < 0 || to <= from) throw new Error('Architecture §6.1 inventory markers missing');
  return [...new Set(architecture.slice(from + start.length, to)
    .match(/workflows\/[a-z0-9][a-z0-9/-]*\.md/g) ?? [])];
}

async function workflowPaths() {
  if (publicBuild) {
    return pinned.entries.filter(entry => entry.role === 'core').map(entry => entry.path);
  }
  const architecture = await readFile(join(root, 'ARCHITECTURE.md'), 'utf8');
  const paths = pathsInSection(architecture, '**Registered Core workflows (19)**', 'All 19 shipped workflow paths');
  if (!isDeepStrictEqual(paths.toSorted(), authoredWorkflowPaths(architecture))) {
    throw new Error('Architecture workflow inventory mismatch');
  }
  return paths;
}
const corePaths = await workflowPaths();
if (corePaths.length !== 19 || new Set(corePaths).size !== 19 ||
    corePaths.some(path => !/^workflows\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\.md$/.test(path))) {
  throw new Error('Expected 19 unique workflow paths');
}

const catalog = [
  ...corePaths.map(path => ({ path, role: 'core' })),
  { path: 'OPERATING_MODEL.md', role: 'operating-model' },
  { path: 'templates/architecture.md', role: 'starter-template' },
].sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);

const sourceFiles = await Promise.all(catalog.map(async item => {
  const bytes = await readFile(join(root, item.path));
  if (bytes.length === 0) throw new Error(`Empty authored source: ${item.path}`);
  return {
    ...item,
    bytes,
    sha256: createHash('sha256').update(bytes).digest('hex'),
    byteLength: bytes.length,
  };
}));

const schemaVersion = 1;
const packageVersion = packageInfo.version;
if (typeof packageVersion !== 'string' || !packageVersion) {
  throw new Error('Missing package version');
}
const entries = sourceFiles.map(({ path, role, sha256, byteLength }) => ({
  path, role, sha256, byteLength,
}));
const canonical = JSON.stringify({ schemaVersion, packageVersion, entries });
const digest = createHash('sha256').update(canonical).digest('hex');
const manifest = {
  schemaVersion,
  packageVersion,
  releaseId: `${packageVersion}+source.${digest}`,
  entries,
};
if (publicBuild && !isDeepStrictEqual(manifest, pinned)) {
  throw new Error('Authored source bytes or version differ from the release manifest');
}

const legalFiles = ['LICENSE', 'THIRD_PARTY_NOTICES.md'];
async function copyLegalFiles(destination) {
  for (const name of legalFiles) {
    const bytes = await readFile(join(root, publicBuild ? '' : 'packaging', name), 'utf8');
    await writeFile(join(destination, name), bytes.replaceAll('\r\n', '\n'));
  }
}

// A single approved brand asset is copied unchanged to the public exports and native packages.
const brandAsset = 'assets/icon.png';
async function copyBrandAsset(destination) {
  await mkdir(join(destination, 'assets'), { recursive: true });
  await copyFile(join(root, brandAsset), join(destination, brandAsset));
}

// Generated bundle is a fixed build snapshot; never regenerate during installed execution.
await rm(bundleRoot, { recursive: true, force: true });
for (const file of sourceFiles) {
  const destination = join(bundleRoot, 'sources', file.path);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, file.bytes);
}
await writeFile(join(bundleRoot, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
// Make the already-authored loader and compiled Core usable without a source checkout.
// The expected release identity lives in the built entry, not in a caller request
// or a value read from the mutable source manifest during execution.
await copyFile(
  join(root, 'src/core/release-source-port.mjs'),
  join(distRoot, 'installed-source-loader.mjs'),
);
await copyFile(
  join(root, 'src/core/local-git-host.mjs'),
  join(distRoot, 'installed-local-git-host.mjs'),
);
await copyFile(
  join(root, 'src/core/github-host.mjs'),
  join(distRoot, 'installed-github-host.mjs'),
);
// Pin each provider's exact Skill bytes into the already built Core identity.
// The 21-entry authored workflow inventory remains unchanged.
const skillPathByClient = {
  'claude-code': 'packaging/claude-code/skills/spsuwi8/SKILL.md',
  codex: 'packaging/codex/skills/spsuwi8/SKILL.md',
  cursor: 'packaging/cursor/skills/spsuwi8/SKILL.md',
  antigravity: 'packaging/antigravity/skills/spsuwi8/SKILL.md',
};
const installedSkillSha256 = Object.fromEntries(await Promise.all(
  Object.entries(skillPathByClient).map(async ([client, path]) => [
    client, createHash('sha256').update(await readFile(join(root, path))).digest('hex'),
  ]),
));
const installedEntry = `
import { fileURLToPath } from 'node:url';
import { openPinnedSourceBundle } from './installed-source-loader.mjs';
import { createCoreEffectExecutor, createCoreLocalGitBootstrapExecutor, createCoreLocalGitWorktreeExecutor, createCoreNativeLocalGitCheckpoint } from './src/core/host-dispatch.js';
export { parseNativeLocalGitCheckpointCommand } from './src/core/host-dispatch.js';
import { createCoreMissionLoop } from './src/core/mission-loop.js';
import { createLocalGitHost, createLocalGitBootstrapHost, createLocalGitWorktreeHost, createLocalGitCheckpointHost } from './installed-local-git-host.mjs';
import { createGitHubHost } from './installed-github-host.mjs';

// Derived at build time from the exact source manifest. The package publisher/
// installation mechanism must separately establish trust in these executable bytes.
export const installedReleaseId = ${JSON.stringify(manifest.releaseId)};
export const installedSkillSha256 = Object.freeze(${JSON.stringify(installedSkillSha256)});

export async function createInstalledCoreExecutor({ context, host, acceptance } = {}) {
  if (typeof context?.current !== 'function' ||
      typeof host?.inspect !== 'function' || typeof host?.dispatch !== 'function') {
    throw new Error('MISSING_TRUSTED_RUNTIME_PORTS');
  }
  const source = await openPinnedSourceBundle({
    bundleRoot: fileURLToPath(new URL('./source-bundle/', import.meta.url)),
    expectedReleaseId: installedReleaseId,
  });
  return createCoreEffectExecutor({ source, context, host, acceptance });
}

// Execution-scoped Core Mission loop over the same pinned workflow inventory:
// invocation, bounded return and continuation only. It grants no permission;
// the adapter supplies target identity and read-only repository observations.
export async function createInstalledMissionLoop({ context, sameTarget, observeSelectedRepository } = {}) {
  const source = await openPinnedSourceBundle({
    bundleRoot: fileURLToPath(new URL('./source-bundle/', import.meta.url)),
    expectedReleaseId: installedReleaseId,
  });
  return createCoreMissionLoop({ source, context, sameTarget, observeSelectedRepository });
}

// Local filesystem Host is created inside the installed entry, not supplied
// as an arbitrary model-selected callback. Caller-supplied project/user
// authorization still belongs to the trusted execution context provider.
export async function createInstalledLocalGitExecutor({ root, context, acceptance } = {}) {
  if (typeof context?.current !== 'function') {
    throw new Error('MISSING_TRUSTED_RUNTIME_PORTS');
  }
  const host = await createLocalGitHost({ root });
  return createInstalledCoreExecutor({ context, host, acceptance });
}

// First-HEAD bootstrap has no existing Git revision: use a distinct admitted
// Core route bound to an empty, canonical, client-selected Local Git directory.
// The model request cannot supply project/user/Host grants or commit identity.
export async function createInstalledLocalGitBootstrapExecutor({ root, context } = {}) {
  if (typeof context?.current !== 'function') {
    throw new Error('MISSING_TRUSTED_RUNTIME_PORTS');
  }
  const source = await openPinnedSourceBundle({
    bundleRoot: fileURLToPath(new URL('./source-bundle/', import.meta.url)),
    expectedReleaseId: installedReleaseId,
  });
  const host = await createLocalGitBootstrapHost({ root });
  return createCoreLocalGitBootstrapExecutor({ source, context, host });
}

// An already initialized local repository can prepare/reuse one exact
// isolated worktree only through the trusted Core source/authority path.
export async function createInstalledLocalGitWorktreeExecutor({ root, context } = {}) {
  if (typeof context?.current !== 'function') {
    throw new Error('MISSING_TRUSTED_RUNTIME_PORTS');
  }
  const source = await openPinnedSourceBundle({
    bundleRoot: fileURLToPath(new URL('./source-bundle/', import.meta.url)),
    expectedReleaseId: installedReleaseId,
  });
  const host = await createLocalGitWorktreeHost({ root });
  return createCoreLocalGitWorktreeExecutor({ source, context, host });
}

// Native client checkpoint route: Core owns only exact pre-dispatch admission
// and source-system return. The client's own Git tool dispatches the admitted
// command after the client's own permission decision; no grant is created.
export async function createInstalledNativeLocalGitCheckpoint({ root, shell = 'bash' } = {}) {
  if (shell !== 'bash' && shell !== 'powershell') {
    throw new Error('UNSUPPORTED_NATIVE_CHECKPOINT_SHELL');
  }
  const source = await openPinnedSourceBundle({
    bundleRoot: fileURLToPath(new URL('./source-bundle/', import.meta.url)),
    expectedReleaseId: installedReleaseId,
  });
  const host = await createLocalGitCheckpointHost({ root });
  return Object.freeze({
    host,
    core: createCoreNativeLocalGitCheckpoint({ source, releaseId: installedReleaseId, host, shell }),
  });
}

// A trusted installed client supplies its own GitHub credential and project
// binding. Caller/model input cannot substitute these runtime ports.
export async function createInstalledGitHubExecutor({ repository, token, context, acceptance } = {}) {
  if (typeof context?.current !== 'function') {
    throw new Error('MISSING_TRUSTED_RUNTIME_PORTS');
  }
  const host = createGitHubHost({ repository, token });
  return createInstalledCoreExecutor({ context, host, acceptance });
}

// Explicit user-token path only. The installed/trusted client supplies the
// credential, stable user ID and existing project/user/Host grants. Neither
// model input nor GitHub role detection is allowed to mint those grants.
export async function createInstalledGitHubUserExecutor({
  repository, token, expectedUserId, context, acceptance,
} = {}) {
  if (typeof context?.current !== 'function') {
    throw new Error('MISSING_TRUSTED_RUNTIME_PORTS');
  }
  const host = createGitHubHost({ repository, token });
  // Validate setup identity before installing a write-capable executor.
  const initial = await host.inspectUserRepositoryAccess({ expectedUserId });
  const access = async () => {
    const verified = await host.inspectUserRepositoryAccess({ expectedUserId });
    if (verified.principalId !== initial.principalId ||
        verified.repository !== repository) {
      throw new Error('GITHUB_PRINCIPAL_MISMATCH');
    }
    return verified;
  };
  const guardedContext = {
    current: async missionId => {
      const trusted = await context.current(missionId);
      const verified = await access();
      if (!trusted || trusted.observedTarget?.provider !== 'github' ||
          trusted.observedTarget.repository !== repository ||
          trusted.authorities?.user?.principalId !== verified.principalId ||
          !Array.isArray(trusted.documentWriteAuthorities?.user) ||
          trusted.documentWriteAuthorities.user.some(grant =>
            grant?.principalId !== verified.principalId)) {
        throw new Error('GITHUB_USER_GRANT_MISMATCH');
      }
      // The project and Host grants remain independently owned by context,
      // then checked by Core; user-role proof is not project authorization.
      return trusted;
    },
  };
  const verifyBeforeDispatch = async () => {
    try {
      await access(); // Re-check the user role before either GitHub write route.
    } catch (error) {
      // A verified pre-dispatch denial is not a lost provider write response.
      const reason = error instanceof Error ? error.message : '';
      if (['GITHUB_PRINCIPAL_MISMATCH', 'GITHUB_PROJECT_PERMISSION_DENIED',
        'GITHUB_PRINCIPAL_UNVERIFIED', 'GITHUB_PROJECT_IDENTITY_MISMATCH']
        .includes(reason)) {
        throw new Error('GITHUB_PRE_DISPATCH_DENIED:' + reason);
      }
      throw error;
    }
  };
  const guardedHost = {
    inspect: operation => host.inspect(operation),
    dispatch: async operation => {
      await verifyBeforeDispatch();
      return host.dispatch(operation);
    },
    inspectDocuments: operations => host.inspectDocuments(operations),
    dispatchDocuments: async operations => {
      await verifyBeforeDispatch();
      return host.dispatchDocuments(operations);
    },
  };
  return createInstalledCoreExecutor({
    context: guardedContext, host: guardedHost, acceptance,
  });
}

// Read-only GitHub PR/CI evidence. These methods observe a provider revision;
// they do not admit a protected action, grant user rights, or close Core Mission.
export function createInstalledGitHubEvidenceReader({ repository, token } = {}) {
  const host = createGitHubHost({ repository, token });
  return Object.freeze({
    observeRepositoryBaseline: host.observeRepositoryBaseline,
    inspectPullRequest: host.inspectPullRequest,
    inspectWorkflowRun: host.inspectWorkflowRun,
  });
}
`;
await writeFile(join(distRoot, 'installed-core.mjs'), installedEntry);
await copyFile(join(root, 'src/core/installed-cli.mjs'), join(distRoot, 'cli.mjs'));
// The isolated dist directory is a private, locally installable package;
// publication and native-client registration require separate acceptance.
await writeFile(join(distRoot, 'package.json'), JSON.stringify({
  name: packageInfo.name,
  version: packageVersion,
  private: true,
  license: 'MIT',
  type: 'module',
  engines: packageInfo.engines,
  bin: { spsuwi8: './cli.mjs' },
  // One private release package owns all derived client-native adapters.
  files: [
    ...legalFiles, 'README.md', brandAsset,
    'cli.mjs', 'installed-*.mjs', 'source-bundle', 'src',
    '.claude-plugin', '.agents/plugins/marketplace.json', 'claude-code-plugin', 'codex-plugin',
    'cursor-plugin', 'antigravity-plugin',
  ],
}, null, 2) + '\n');

await copyLegalFiles(distRoot);
await copyBrandAsset(distRoot);

// The archive's entry is release metadata, not a second copy of the manuals.
const releasePage = `https://github.com/404autumn/spsuwi8/releases/tag/v${packageVersion}`;
const releaseDocs = `https://github.com/404autumn/spsuwi8/blob/v${packageVersion}/docs`;
await writeFile(join(distRoot, 'README.md'), [
  `# spsuwi8 ${packageVersion}`,
  '',
  '![spsuwi8](assets/icon.png)',
  '',
  'Start from the [matching release](' + releasePage + ') and its SHA256SUMS.txt. A local candidate is not a published release.',
  'With Node.js 22 or later, run `node cli.mjs --version` and `node cli.mjs doctor` from this package directory.',
  'The offline doctor checks 21 original sources, not client registration or permissions.',
  'Keep this extracted folder while a client or marketplace references it. Select only one intended Plugin and verify its actual loaded version and source identity.',
  '',
  '- Claude Code: register this directory as a local marketplace, then install spsuwi8@spsuwi8-dev-local. The guarded command hook requires Claude Code 2.1.295 or later.',
  '- Codex: register this directory as a local marketplace and install spsuwi8@spsuwi8-local.',
  '- Cursor: use the cursor-plugin directory through the supported native registration.',
  '- Antigravity: use the antigravity-plugin directory through the supported native workspace or CLI route.',
  '',
  `Read the exact release guides: [installation](${releaseDocs}/installation.md), [getting started](${releaseDocs}/getting-started.md), [user guide](${releaseDocs}/user-guide.md), [troubleshooting](${releaseDocs}/troubleshooting.md).`,
  'Open your intended project, not this installation directory. Native client permissions still apply.',
  'See LICENSE and THIRD_PARTY_NOTICES.md.',
  '',
].join('\n'));

// The native Claude Code Plugin owns only launch/transport and a thin Skill.
// Its MCP diagnostics use the identical pinned runtime snapshot and existing
// TypeScript Core. Its only protected Local Git route is the client's own Git
// tool, admitted by Core in a Plugin PreToolUse hook before the client's own
// permission decision; no trusted grant provider or write tool is injected.
const claudePluginRoot = join(distRoot, 'claude-code-plugin');
const claudeRuntime = join(claudePluginRoot, 'runtime');
const claudeSkill = join(claudePluginRoot, 'skills', 'spsuwi8');
await rm(claudePluginRoot, { recursive: true, force: true });
await mkdir(join(claudePluginRoot, '.claude-plugin'), { recursive: true });
await mkdir(claudeRuntime, { recursive: true });
await mkdir(claudeSkill, { recursive: true });
await writeFile(join(claudePluginRoot, '.claude-plugin', 'plugin.json'), JSON.stringify({
  name: 'spsuwi8',
  displayName: 'spsuwi8',
  version: packageVersion,
  description: 'Version-pinned source Skill, Core diagnostic MCP and a PreToolUse hook that admits one exact native Local Git checkpoint before the Claude Code permission decision; no grant or write tool is added.',
  author: { name: 'spsuwi8 maintainers' },
}, null, 2) + '\n');
await copyFile(
  join(root, 'packaging/claude-code/skills/spsuwi8/SKILL.md'),
  join(claudeSkill, 'SKILL.md'),
);
await copyFile(
  join(root, 'packaging/claude-code/README.md'),
  join(claudePluginRoot, 'README.md'),
);
await writeFile(join(claudePluginRoot, '.mcp.json'), JSON.stringify({
  mcpServers: {
    spsuwi8: {
      command: 'node',
      args: ['${CLAUDE_PLUGIN_ROOT}/runtime/mcp.mjs'],
    },
  },
}, null, 2) + '\n');
await copyFile(join(root, 'src/core/installed-mcp.mjs'),
  join(claudeRuntime, 'mcp.mjs'));
await copyFile(join(root, 'src/core/installed-hook.mjs'),
  join(claudeRuntime, 'hook.mjs'));
// Claude Code owns hook registration for an enabled Plugin. The hook can only
// deny or defer; it never auto-approves, so native permission rules still apply.
// Every protected checkpoint command names spsuwi8, so the client-side `if`
// filter runs the hook only for such commands (and for commands Claude Code
// cannot parse). For those, `onFailure: "block"` (Claude Code >= 2.1.295)
// turns a hook that cannot start, crashes, times out or prints invalid output
// into a block instead of a fail-open. Ordinary Bash/PowerShell calls never
// start this hook, so a broken hook cannot block unrelated native execution.
const protectedHook = tool => ({
  type: 'command',
  if: tool + '(*spsuwi8*)',
  command: 'node "${CLAUDE_PLUGIN_ROOT}/runtime/hook.mjs"',
  timeout: 60,
  onFailure: 'block',
});
await mkdir(join(claudePluginRoot, 'hooks'), { recursive: true });
await writeFile(join(claudePluginRoot, 'hooks', 'hooks.json'), JSON.stringify({
  hooks: {
    PreToolUse: [{
      matcher: 'Bash|PowerShell',
      hooks: [protectedHook('Bash'), protectedHook('PowerShell')],
    }],
  },
}, null, 2) + '\n');
await copyFile(join(root, 'src/core/installed-mcp-server.mjs'),
  join(claudeRuntime, 'mcp-server.mjs'));
// Only the installed stdio adapter's three exact runtime dependencies are
// shipped. Dependencies are taken from this locked npm ci, never fetched or
// installed at Plugin startup. No model API or separate hosted server.
for (const dep of ['@modelcontextprotocol/core', '@modelcontextprotocol/server', 'zod']) {
  await cp(join(root, 'node_modules', ...dep.split('/')),
    join(claudeRuntime, 'node_modules', ...dep.split('/')),
    { recursive: true });
}
for (const file of [
  'installed-core.mjs', 'installed-source-loader.mjs',
  'installed-local-git-host.mjs', 'installed-github-host.mjs',
  'cli.mjs', 'package.json',
]) {
  await copyFile(join(distRoot, file), join(claudeRuntime, file));
}
await cp(join(distRoot, 'source-bundle'), join(claudeRuntime, 'source-bundle'), {
  recursive: true,
});
await cp(join(distRoot, 'src'), join(claudeRuntime, 'src'), {
  recursive: true,
});

// Codex portable Agent Plugins preview uses the SAME installed Core/MCP
// runtime as Claude Code, copied only after that source set is assembled.
// No second workflow source, launcher, grant owner or write registration.
const codexPluginRoot = join(distRoot, 'codex-plugin');
const codexSkill = join(codexPluginRoot, 'skills', 'spsuwi8');
await rm(codexPluginRoot, { recursive: true, force: true });
await mkdir(codexSkill, { recursive: true });
await writeFile(join(codexPluginRoot, 'plugin.json'), JSON.stringify({
  $schema: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json',
  name: 'spsuwi8',
  version: packageVersion,
  description: 'Pinned spsuwi8 Skill, Core workflow routing and local MCP; no protected Git checkpoint admission.',
  author: { name: 'spsuwi8 maintainers' },
  extensions: { 'com.openai': { interface: {
    displayName: 'spsuwi8', logo: './assets/icon.png', composerIcon: './assets/icon.png',
  } } },
}, null, 2) + '\n');
await writeFile(join(codexPluginRoot, 'mcp.json'), JSON.stringify({
  $schema: 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json',
  mcpServers: {
    spsuwi8: {
      type: 'stdio',
      command: 'node',
      args: ['${PLUGIN_ROOT}/runtime/mcp.mjs'],
      cwd: '${PLUGIN_ROOT}',
    },
  },
}, null, 2) + '\n');
await copyFile(join(root, 'packaging/codex/skills/spsuwi8/SKILL.md'),
  join(codexSkill, 'SKILL.md'));
await cp(claudeRuntime, join(codexPluginRoot, 'runtime'), {
  recursive: true,
});

// Antigravity App and agy CLI share an official native Plugin format.
// Reuse the already assembled, version-pinned Core/MCP bytes. Provider-owned
// Plugin registration uses the supported Antigravity format;
// it does not create an independent executor or grant.
// No Hook is registered: Antigravity currently ignores Hook execution errors,
// so a Hook alone cannot establish fail-closed protected Git admission.
const antigravityPluginRoot = join(distRoot, 'antigravity-plugin');
await rm(antigravityPluginRoot, { recursive: true, force: true });
await mkdir(join(antigravityPluginRoot, 'skills', 'spsuwi8'), { recursive: true });
await writeFile(join(antigravityPluginRoot, 'plugin.json'), JSON.stringify({
  $schema: 'https://antigravity.google/schemas/v1/plugin.json',
  name: 'spsuwi8',
  displayName: 'spsuwi8',
  version: packageVersion,
  description: 'Pinned workflows, installed Core and read-only MCP diagnostics. No protected Git write path.',
  logo: brandAsset,
}, null, 2) + '\n');
await writeFile(join(antigravityPluginRoot, 'mcp_config.json'), JSON.stringify({
  mcpServers: {
    spsuwi8: {
      command: 'node',
      args: ['${PLUGIN_ROOT}/runtime/mcp.mjs'],
      cwd: '${PLUGIN_ROOT}',
    },
  },
}, null, 2) + '\n');
await copyFile(join(root, 'packaging/antigravity/skills/spsuwi8/SKILL.md'),
  join(antigravityPluginRoot, 'skills', 'spsuwi8', 'SKILL.md'));
await cp(claudeRuntime, join(antigravityPluginRoot, 'runtime'), {
  recursive: true,
});

// Cursor's native Plugin format is required to register a fail-closed hook.
// Reuse the same already-built Codex/Claude Core, source bytes and thin Skill;
// only Cursor's transport and Hook registration differ.
const cursorPluginRoot = join(distRoot, 'cursor-plugin');
await rm(cursorPluginRoot, { recursive: true, force: true });
await cp(codexPluginRoot, cursorPluginRoot, { recursive: true });
await rm(join(cursorPluginRoot, 'plugin.json')); // replace portable identity
await mkdir(join(cursorPluginRoot, '.cursor-plugin'), { recursive: true });
await writeFile(join(cursorPluginRoot, '.cursor-plugin', 'plugin.json'), JSON.stringify({
  name: 'spsuwi8',
  version: packageVersion,
  description: 'Pinned Skill/Core and one exact native Local Git admission hook.',
  logo: brandAsset,
  author: { name: 'spsuwi8 maintainers' },
}, null, 2) + '\n');
const cursorMcpFile = join(cursorPluginRoot, 'mcp.json');
const cursorMcp = JSON.parse(await readFile(cursorMcpFile, 'utf8'));
const cursorServer = cursorMcp.mcpServers?.spsuwi8;
if (cursorServer?.cwd !== '${PLUGIN_ROOT}') {
  throw new Error('CURSOR_PORTABLE_MCP_ROOT_MISSING');
}
cursorServer.args = cursorServer.args.map(s =>
  s.replaceAll('${PLUGIN_ROOT}', '${CURSOR_PLUGIN_ROOT}'));
cursorServer.cwd = '${CURSOR_PLUGIN_ROOT}';
// The client owns workspaceFolder interpolation; it is a candidate project,
// never a user/project/Host authorization grant.
cursorServer.env = { SPSUWI8_CURSOR_PROJECT_DIR: '${workspaceFolder}' };
await writeFile(cursorMcpFile, JSON.stringify(cursorMcp, null, 2) + '\n');
await copyFile(join(root, 'packaging/cursor/skills/spsuwi8/SKILL.md'),
  join(cursorPluginRoot, 'skills', 'spsuwi8', 'SKILL.md'));
await copyFile(join(root, 'src/core/installed-cursor-hook.mjs'),
  join(cursorPluginRoot, 'runtime', 'cursor-hook.mjs'));
await mkdir(join(cursorPluginRoot, 'hooks'), { recursive: true });
await writeFile(join(cursorPluginRoot, 'hooks', 'hooks.json'), JSON.stringify({
  version: 1,
  hooks: {
    beforeShellExecution: [{
      command: 'node ./runtime/cursor-hook.mjs',
      matcher: 'spsuwi8',
      timeout: 60,
      failClosed: true,
    }],
  },
}, null, 2) + '\n');

// Reuse the exact built Claude Plugin for a client-owned native local
// marketplace installation. This metadata owns no second runtime/source copy
// and does not publish or enable a protected Host effect.
const claudeMarketplaceDir = join(distRoot, '.claude-plugin');
for (const directory of [claudePluginRoot, codexPluginRoot, cursorPluginRoot, antigravityPluginRoot]) {
  await copyLegalFiles(directory);
  await copyLegalFiles(join(directory, 'runtime'));
  await copyBrandAsset(directory);
}
await mkdir(claudeMarketplaceDir, { recursive: true });
await writeFile(join(claudeMarketplaceDir, 'marketplace.json'), JSON.stringify({
  name: 'spsuwi8-dev-local',
  description: 'Local marketplace for the bundled Claude Code Plugin.',
  owner: { name: 'spsuwi8 maintainers' },
  plugins: [{
    name: 'spsuwi8',
    source: './claude-code-plugin',
    description: 'Pinned spsuwi8 Skill, diagnostic MCP and native Local Git checkpoint admission hook; no grant or write tool.',
  }],
}, null, 2) + '\n');

// The native Codex catalog points at the already assembled portable Plugin.
// It adds metadata only: no extra runtime, installer, or authorization.
const codexMarketplaceDir = join(distRoot, '.agents', 'plugins');
await mkdir(codexMarketplaceDir, { recursive: true });
await writeFile(join(codexMarketplaceDir, 'marketplace.json'), JSON.stringify({
  name: 'spsuwi8-local',
  interface: { displayName: 'spsuwi8' },
  plugins: [{
    name: 'spsuwi8',
    source: { source: 'local', path: './codex-plugin' },
    policy: { installation: 'AVAILABLE', authentication: 'ON_INSTALL' },
    category: 'Productivity',
  }],
}, null, 2) + '\n');

// Export from the same build that produced the manifest. Refuse existing destinations.
if (process.argv[2] === '--export-candidate') {
  const output = resolve(process.argv[3]);
  await mkdir(output);
  const snapshot = join(output, 'public-source');
  const planning = join(output, 'planning-materials');
  await mkdir(snapshot);
  await mkdir(planning);
  const publicFiles = [
    '.gitattributes', 'tsconfig.json', 'scripts/build-source-bundle.mjs', 'scripts/write-planning-text.mjs',
    'packaging/claude-code/README.md', ...Object.values(skillPathByClient),
    'src/validation/inventory.ts',
    ...['admission-preflight.ts', 'host-dispatch.ts', 'mission-loop.ts', 'source-receipt.ts',
      'release-source-port.mjs', 'local-git-host.mjs', 'github-host.mjs', 'installed-cli.mjs',
      'installed-cursor-hook.mjs', 'installed-hook.mjs', 'installed-mcp.mjs',
      'installed-mcp-server.mjs'].map(name => 'src/core/' + name),
    ...['installed-cli', 'installed-core', 'release-source-port', 'source-receipt',
      'claude-code-plugin-package', 'claude-code-plugin-mcp', 'codex-plugin-preview',
      'cursor-plugin-preview', 'antigravity-plugin-preview', 'planning-text-export'].map(name => `tests/${name}.test.mjs`),
  ];
  for (const path of publicFiles) {
    await mkdir(dirname(join(snapshot, path)), { recursive: true });
    await copyFile(join(root, path), join(snapshot, path));
  }
  // Preserve the Plugin README's relative image link in the standalone source export.
  // Use the same canonical asset as the installed Plugin; no second authored logo.
  await copyBrandAsset(join(snapshot, 'packaging/claude-code'));
  const attributes = await readFile(join(snapshot, '.gitattributes'), 'utf8');
  await writeFile(join(snapshot, '.gitattributes'), attributes.trimEnd() + '\nLICENSE text eol=lf\n');
  const lock = JSON.parse(await readFile(join(root, 'package-lock.json'), 'utf8'));
  lock.packages[''].license = 'MIT';
  const scripts = { ...packageInfo.scripts, build: packageInfo.scripts.build + ' --release-manifest' };
  delete scripts['dev:mcp'];
  await writeFile(join(snapshot, 'package.json'), JSON.stringify({ ...packageInfo, license: 'MIT', scripts }, null, 2) + '\n');
  await writeFile(join(snapshot, 'package-lock.json'), JSON.stringify(lock, null, 2) + '\n');

  for (const directory of [snapshot, planning]) {
    await copyLegalFiles(directory);
    await copyBrandAsset(directory);
    await copyFile(join(root, 'packaging/public/README.md'), join(directory, 'README.md'));
    await copyFile(join(bundleRoot, 'manifest.json'), join(directory, 'release-manifest.json'));
    for (const { path } of entries) {
      await mkdir(dirname(join(directory, path)), { recursive: true });
      await copyFile(join(bundleRoot, 'sources', path), join(directory, path));
    }
    await mkdir(join(directory, 'docs'));
    for (const name of ['getting-started', 'installation', 'user-guide', 'troubleshooting']) {
      const guide = await readFile(join(root, 'docs', name + '.md'), 'utf8');
      const end = guide.indexOf('<!-- end of distribution guide -->');
      if (end < 0) throw new Error('Missing consumer guide boundary in ' + name);
      await writeFile(join(directory, 'docs', name + '.md'), guide.slice(0, end).trimEnd() + '\n');
    }
  }
  await writePlanningText(planning, join(output, `spsuwi8-${packageVersion}-planning.txt`));

  // The public Pages root is the exported docs directory. Commands and the
  // planning request are rendered from the already exported public guides.
  const installation = await readFile(join(snapshot, 'docs/installation.md'), 'utf8');
  const gettingStarted = await readFile(join(snapshot, 'docs/getting-started.md'), 'utf8');
  function commandBlocks(from, to, count) {
    const start = installation.indexOf(from);
    const end = installation.indexOf(to, start + from.length);
    if (start < 0 || end <= start) throw new Error('Missing public installation section: ' + from);
    const blocks = [...installation.slice(start, end)
      .matchAll(/^\x60{3}(?:sh|powershell)\r?\n([\s\S]*?)\r?\n\x60{3}$/gm)]
      .map(match => match[1].replaceAll('<version>', packageVersion));
    if (blocks.length !== count) throw new Error('Unexpected command blocks in ' + from);
    return blocks;
  }
  const [windowsHash, unixHash, windowsExtract, unixExtract, doctor] = commandBlocks('## 2. Verify and extract once', '## 3. Register in your selected client', 5);
  const [claude] = commandBlocks('### Claude Code — Desktop Code tab and CLI', '### Codex — App and CLI', 1);
  const [codexRegister, codexCli] = commandBlocks('### Codex — App and CLI', '### Cursor — App and CLI', 2);
  const [agy] = commandBlocks('### Google Antigravity — App and agy CLI', '## 4. Confirm actual readiness and first use', 1);
  const prompt = /^> (Use the attached spsuwi8 planning materials[^\r\n]*)$/m.exec(gettingStarted)?.[1];
  if (!prompt) throw new Error('Missing common public planning request');
  const values = {
    VERSION: packageVersion, RELEASE: releasePage, DOCS: releaseDocs,
    DOWNLOAD: 'https://github.com/404autumn/spsuwi8/releases/download/v' + packageVersion,
    PLAN_PROMPT: prompt, WINDOWS_HASH: windowsHash, UNIX_HASH: unixHash,
    WINDOWS_EXTRACT: windowsExtract, UNIX_EXTRACT: unixExtract,
    DOCTOR: doctor, CLAUDE: claude, CODEX_REGISTER: codexRegister,
    CODEX_CLI: codexCli, AGY: agy,
  };
  const template = await readFile(join(root, 'packaging/public/site/index.html'), 'utf8');
  const page = template.replace(/@@([A-Z_]+)@@/g, (_, key) => {
    if (!Object.hasOwn(values, key)) throw new Error('Unknown public page field: ' + key);
    return values[key].replaceAll('&', '&amp;').replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  });
  await writeFile(join(snapshot, 'docs/index.html'), page);
  await writeFile(join(snapshot, 'docs/.nojekyll'), '');
  await copyBrandAsset(join(snapshot, 'docs'));
}
console.log(`Source bundle: ${entries.length} paths; source-set ${manifest.releaseId}`);
