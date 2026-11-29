// Installed coding-agent Plugin's on-demand stdio adapter. The same pinned
// source loader and TypeScript Core run here as in other installed surfaces.
// Default Plugin diagnostics never accept a target, credential or write grant.
// Ordinary development uses the client's own tools and permissions; this adapter
// exposes diagnostics, the Core Mission loop and one optional protected checkpoint route.
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { McpServer } from '@modelcontextprotocol/server';
import * as z from 'zod/v4';
import { openPinnedSourceBundle } from './installed-source-loader.mjs';
import { createInstalledCoreExecutor, createInstalledGitHubEvidenceReader, createInstalledMissionLoop, createInstalledNativeLocalGitCheckpoint, installedReleaseId, installedSkillSha256 } from './installed-core.mjs';
import { inspectLocalFolder, inspectLocalGitProject, observeGitHubOrigin, observeGitHubRemote, sameLocalGitRepository } from './installed-local-git-host.mjs';

const bundleRoot = fileURLToPath(new URL('./source-bundle/', import.meta.url));
const pluginRoot = fileURLToPath(new URL('../', import.meta.url));
// Read only the materialized Plugin containing this running MCP process.
// Config match is not proof of actual provider registration or permissions.
async function pluginJson(path) {
  try { return JSON.parse(await readFile(join(pluginRoot, path), 'utf8')); }
  catch (error) {
    if (error?.code === 'ENOENT') return null;
    throw new Error('INSTALLED_PLUGIN_METADATA_UNVERIFIED');
  }
}
async function inspectInstalledPluginIdentity() {
  const claude = await pluginJson('.claude-plugin/plugin.json');
  const cursor = await pluginJson('.cursor-plugin/plugin.json');
  const common = claude || cursor ? null : await pluginJson('plugin.json');
  const layout = claude
    ? { client: 'claude-code', manifest: claude, config: '.mcp.json', token: '$' + '{CLAUDE_PLUGIN_ROOT}', cwd: false }
    : cursor
      ? { client: 'cursor', manifest: cursor, config: 'mcp.json', token: '$' + '{CURSOR_PLUGIN_ROOT}', cwd: true }
      : common?.$schema === 'https://antigravity.google/schemas/v1/plugin.json'
        ? { client: 'antigravity', manifest: common, config: 'mcp_config.json', token: '$' + '{PLUGIN_ROOT}', cwd: true }
        : common?.$schema === 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json'
          ? { client: 'codex', manifest: common, config: 'mcp.json', token: '$' + '{PLUGIN_ROOT}', cwd: true }
          : null;
  if (!layout) throw new Error('INSTALLED_PLUGIN_IDENTITY_UNVERIFIED');
  const pkg = await pluginJson('runtime/package.json');
  if (layout.manifest.name !== 'spsuwi8' || pkg?.name !== 'spsuwi8' ||
      layout.manifest.version !== pkg.version || typeof pkg.version !== 'string' ||
      !installedReleaseId.startsWith(pkg.version + '+source.'))
    throw new Error('INSTALLED_PLUGIN_VERSION_MISMATCH');
  let skillBytes;
  try { skillBytes = await readFile(join(pluginRoot, 'skills/spsuwi8/SKILL.md')); }
  catch { throw new Error('INSTALLED_PLUGIN_SKILL_UNVERIFIED'); }
  if (!/^---\r?\nname: spsuwi8\r?\n/.test(skillBytes.toString('utf8')))
    throw new Error('INSTALLED_PLUGIN_SKILL_UNVERIFIED');
  if (createHash('sha256').update(skillBytes).digest('hex') !==
      installedSkillSha256[layout.client])
    throw new Error('INSTALLED_PLUGIN_SKILL_MISMATCH');
  const cfg = await pluginJson(layout.config);
  const mcp = cfg?.mcpServers?.spsuwi8;
  if (mcp?.command !== 'node' ||
      JSON.stringify(mcp.args) !== JSON.stringify([layout.token + '/runtime/mcp.mjs']) ||
      (layout.cwd ? mcp.cwd !== layout.token : mcp.cwd !== undefined))
    throw new Error('INSTALLED_PLUGIN_REGISTRATION_MISMATCH');
  return { client: layout.client, pluginVersion: pkg.version, releaseId: installedReleaseId,
    skill: 'sha256_verified', mcpConfiguration: 'matches_running_plugin_layout',
    clientRegistration: 'not_verified_by_doctor' };
}

// Client-owned project candidate only. Cursor's native Plugin MCP uses
// workspaceFolder interpolation; neither value confers write authority.
const clientProjectCandidate = () =>
  process.env.SPSUWI8_CURSOR_PROJECT_DIR || process.env.CLAUDE_PROJECT_DIR;

export function createInstalledMcpServer({ projectContext } = {}) {
  const server = new McpServer({
    name: 'spsuwi8', version: installedReleaseId,
  });

  server.registerTool('source_doctor', {
    description: 'Verify installed 21 authored spsuwi8 sources; not client/project permission or Mission acceptance.',
    inputSchema: z.object({}).strict(),
  }, async () => {
    let sourceIntegrity = 'failed';
    try {
      const source = await openPinnedSourceBundle({
        bundleRoot, expectedReleaseId: installedReleaseId,
      });
      const verifiedSourceFiles = await source.verifyAll();
      sourceIntegrity = 'verified';
      const pluginIdentity = await inspectInstalledPluginIdentity();
      return { content: [{ type: 'text', text: JSON.stringify({
        status: 'SOURCE_VERIFIED', sourceIntegrity: 'verified',
        releaseId: installedReleaseId, verifiedSourceFiles, pluginIdentity,
        clientConnection: 'not_verified_by_doctor',
        authorization: 'not_checked',
        coreAdmission: 'not_executed',
        missionExecutable: 'not_verified',
      }) }] };
    } catch (error) {
      return { isError: true, content: [{ type: 'text', text: JSON.stringify({
        status: 'SOURCE_REFUSED', sourceIntegrity,
        reason: error instanceof Error ? error.message : 'UNKNOWN_ERROR',
        missionExecutable: 'not_verified',
      }) }] };
    }
  });

  // A negative-only Core path. Request cannot select any grant, repository,
  // Host operation or privileged positive context. No real Host is constructed.
  server.registerTool('core_denial_probe', {
    description: 'Verify installed TypeScript Core refuses missing user/project/Host grants before any Host call. Synthetic negative test only.',
    inputSchema: z.object({}).strict(),
  }, async () => {
    let inspectCalls = 0;
    let dispatchCalls = 0;
    const host = {
      inspect: async () => { inspectCalls++; throw new Error('DENIED_HOST_INSPECT'); },
      dispatch: async () => { dispatchCalls++; throw new Error('DENIED_HOST_DISPATCH'); },
    };
    try {
      const target = {
        provider: 'github', repository: 'fixture/repository', revision: 'a'.repeat(40),
      };
      const workflowPath = 'workflows/next-task.md';
      const mission = {
        id: 'installed-claude-negative', trigger: 'RUN_MISSION',
        objective: 'Deny a call with no grants', target,
        releaseId: installedReleaseId, workflowPath,
      };
      const proposal = {
        missionId: mission.id, target, releaseId: installedReleaseId,
        workflowPath, retainedActionIds: ['must-not-dispatch'],
        operation: 'WRITE', effectId: 'claude-negative-effect',
        file: {
          path: 'docs/not-written.md', content: 'never written\n',
          purpose: 'Synthetic no-grant refusal',
        },
      };
      const execute = await createInstalledCoreExecutor({
        context: { current: async () => ({
          observedTarget: target,
          establishedActionIds: ['must-not-dispatch'],
          authorities: null,
        }) },
        host,
      });
      const result = await execute({ mission, proposal });
      if (result.status !== 'REFUSED' ||
          result.reason !== 'AUTHORITY_MISMATCH' ||
          inspectCalls !== 0 || dispatchCalls !== 0) {
        throw new Error('CORE_DENIAL_NOT_VERIFIED');
      }
      return { content: [{ type: 'text', text: JSON.stringify({
        status: 'REFUSED', reason: 'AUTHORITY_MISMATCH',
        scope: 'SYNTHETIC_DENIAL_ONLY',
        hostInspectCalls: inspectCalls, hostDispatchCalls: dispatchCalls,
        actualProjectAuthority: 'not_checked',
        missionExecutable: 'not_verified',
      }) }] };
    } catch {
      return { isError: true, content: [{ type: 'text', text: JSON.stringify({
        status: 'PROBE_FAILED', scope: 'SYNTHETIC_DENIAL_ONLY',
        hostInspectCalls: inspectCalls, hostDispatchCalls: dispatchCalls,
        missionExecutable: 'not_verified',
      }) }] };
    }
  });

  // CLAUDE_PROJECT_DIR is supplied to Claude Code's MCP subprocess by the
  // client. It is a *candidate* project identity, never a write permission.
  // Caller arguments cannot select a different filesystem path.
  server.registerTool('local_git_project_probe', {
    description: 'Observe exact Claude Code project Git root, HEAD, branch and dirty-state flags only; never file content, credentials or write permission.',
    inputSchema: z.object({}).strict(),
  }, async () => {
    const candidate = clientProjectCandidate();
    if (typeof candidate !== 'string' || !candidate) {
      return { content: [{ type: 'text', text: JSON.stringify({
        status: 'NOT_CONFIGURED', reason: 'CLIENT_PROJECT_NOT_BOUND',
        scope: 'READ_ONLY_LOCAL_GIT_METADATA',
        authorization: 'not_checked', missionExecutable: 'not_verified',
      }) }] };
    }
    try {
      const observation = await inspectLocalGitProject({ root: candidate });
      return { content: [{ type: 'text', text: JSON.stringify({
        status: 'LOCAL_GIT_PROJECT_OBSERVED',
        scope: 'READ_ONLY_LOCAL_GIT_METADATA',
        ...observation,
        projectBinding: 'CLIENT_DIRECTORY_CANDIDATE_ONLY',
        authorization: 'not_checked', coreAdmission: 'not_executed',
        missionExecutable: 'not_verified',
      }) }] };
    } catch {
      return { isError: true, content: [{ type: 'text', text: JSON.stringify({
        status: 'REFUSED', reason: 'LOCAL_GIT_PROJECT_SCOPE_UNVERIFIED',
        scope: 'READ_ONLY_LOCAL_GIT_METADATA',
        authorization: 'not_checked', missionExecutable: 'not_verified',
      }) }] };
    }
  });


  // Core Mission loop: workflow invocation → bounded workflow return →
  // same-Mission continuation. Core keeps Mission/workflow/caller identity and
  // established Required Actions; the executing model applies the complete
  // workflow's own judgments, and native client tools/consent perform effects.
  // No tool here grants permission, dispatches a Host effect or verifies the
  // workflow's evidence references. State lives only in this client-launched
  // process; a new session restores the Mission from project evidence.
  // Read the client's selected workspace independently of the model's proposed
  // target. A Plugin working directory (notably Cursor CLI's) is not a selection.
  async function observeSelectedRepository(requested, filePath) {
    // A GitHub-bound launch can supply its existing selected repository and
    // credential independently of MCP arguments. Read only from that Host.
    if (requested.provider === 'github' && process.env.GITHUB_REPOSITORY) {
      const repository = process.env.GITHUB_REPOSITORY;
      if (repository !== requested.repository ||
          (process.env.GITHUB_SERVER_URL && process.env.GITHUB_SERVER_URL !== 'https://github.com') ||
          (process.env.GITHUB_API_URL && process.env.GITHUB_API_URL !== 'https://api.github.com')) return;
      if (!process.env.GITHUB_TOKEN) return observeGitHubRemote(pluginRoot, repository);
      const reader = createInstalledGitHubEvidenceReader({ repository, token: process.env.GITHUB_TOKEN });
      return reader.observeRepositoryBaseline();
    }
    let directory;
    if (server.server.getClientCapabilities()?.roots) {
      const { roots } = await server.server.listRoots();
      if (roots.length !== 1 || !roots[0].uri.startsWith('file:')) return;
      directory = resolve(fileURLToPath(roots[0].uri));
    } else if (await pluginJson('.claude-plugin/plugin.json')) {
      directory = process.env.CLAUDE_PROJECT_DIR;
    }
    if (!directory) return;
    if (requested.provider === 'local-folder') {
      try {
        return await inspectLocalFolder(directory, requested.root, filePath);
      } catch (error) {
        if (['ENOENT', 'EACCES', 'EPERM', 'EIO', 'ESTALE'].includes(error.code)) return;
        // Preserve the Host's refusal (wrong root, Git boundary, alias or drift).
        throw Object.assign(new Error('Folder observation refused', { cause: error }),
          { code: 'FOLDER_OBSERVATION_REFUSED' });
      }
    }
    const workspace = await inspectLocalGitProject({ root: directory });
    if (requested.provider === 'local-git') {
      return { provider: 'local-git', root: workspace.root, revision: workspace.revision };
    }
    return observeGitHubOrigin(workspace.root, requested.repository);
  }
  let missionLoop;
  const loop = () => {
    missionLoop ??= createInstalledMissionLoop({
      context: projectContext, observeSelectedRepository,
      sameTarget: async (bound, requested) =>
        bound.provider === 'local-git' && requested.provider === 'local-git' &&
        sameLocalGitRepository(bound.root, requested.root),
    }).catch(error => { missionLoop = undefined; throw error; });
    return missionLoop;
  };
  const missionReply = (value, isError) => ({ ...(isError ? { isError: true } : {}),
    content: [{ type: 'text', text: JSON.stringify(value) }] });
  const missionId = z.string().regex(/^[A-Za-z0-9][A-Za-z0-9._:-]{0,95}$/);
  const fileEvidence = z.object({ path: z.string().min(1).max(1024),
    sha256: z.string().regex(/^[a-f0-9]{64}$/).nullable() }).strict().optional()
    .describe('Local folder only. Expected SHA-256 or null for absence. Invoke checks the before-state; return checks the same path after native work.');

  server.registerTool('core_mission_invoke', {
    description: 'Invoke one release-pinned workflow and retain its Required Actions. Read the returned source completely. Select and bind the project before persistent PS01 work. Use new-project for preliminary planning. A reviewed PS02 can continue at the independently selected folder or initialized repository. Routing grants no write permission.',
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: z.object({
      missionId,
      trigger: z.literal('RUN_MISSION').optional(),
      objective: z.string().min(1).max(2000).optional(),
      target: z.discriminatedUnion('provider', [
        z.object({ provider: z.literal('local-folder'), root: z.string().min(1).max(1024) }).strict(),
        z.object({ provider: z.literal('local-git'), root: z.string().min(1).max(1024) }).strict(),
        z.object({ provider: z.literal('github'),
          repository: z.string().regex(/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/) }).strict(),
        z.object({ provider: z.literal('new-project'), intent: z.string().min(1).max(2000) }).strict(),
      ]),
      workflowPath: z.string().min(1).max(200),
      caller: z.discriminatedUnion('kind', [
        z.object({ kind: z.literal('USER') }).strict(),
        z.object({ kind: z.literal('CORE') }).strict(),
        z.object({ kind: z.literal('WORKFLOW'), invocationId: z.string().min(1).max(200) }).strict(),
      ]),
      explicitIntent: z.boolean().optional(),
      fileEvidence,
    }).strict(),
  }, async args => {
    let target = args.target;
    if (target.provider === 'local-folder' && process.platform === 'win32') {
      target = { ...target, root: target.root.replaceAll('/', '\\') };
    }
    let observedTarget;
    if (target.provider === 'local-git') {
      // Bind the exact observed Git root; a client project candidate, when
      // present, must be the same repository (linked worktrees included).
      try {
        const root = process.platform === 'win32' ? target.root.replaceAll('/', '\\') : target.root;
        const observed = await inspectLocalGitProject({ root });
        const candidate = clientProjectCandidate();
        // Cursor Plugin MCP configuration is not reliably scoped to a CLI
        // workspace. This routing-only tool verifies the explicit Git root and
        // HEAD, rather than treating that Plugin-level candidate as authority.
        // Protected checkpoint tools and the native Hook retain their own
        // exact client-project matching and fail-closed admission.
        if (!(await pluginJson('.cursor-plugin/plugin.json')) &&
            typeof candidate === 'string' && candidate &&
            !(await sameLocalGitRepository(observed.root, candidate))) {
          return missionReply({ status: 'REFUSED', reason: 'CLIENT_PROJECT_SCOPE_MISMATCH' }, true);
        }
        target = { provider: 'local-git', root: observed.root };
        observedTarget = { ...observed, binding: 'OBSERVED_LOCAL_GIT_METADATA' };
      } catch {
        return missionReply({ status: 'REFUSED', reason: 'LOCAL_GIT_TARGET_UNVERIFIED' }, true);
      }
    }
    try {
      await inspectInstalledPluginIdentity();
      const baseline = observedTarget && { provider: 'local-git', root: observedTarget.root,
        revision: observedTarget.revision };
      const result = await (await loop()).invoke({ ...args, target }, baseline);
      if (result.status !== 'INVOKED') return missionReply(result, true);
      return missionReply({
        ...result,
        // The executing model reads these exact pinned bytes in full.
        sourceFile: join(bundleRoot, 'sources', ...result.workflowPath.split('/')),
        target: result.projectBaseline
          ? { ...result.projectBaseline, binding: 'OBSERVED_SELECTED_LOCAL_FOLDER' }
          : result.repositoryBaseline
          ? { ...observedTarget, ...result.repositoryBaseline, binding: 'OBSERVED_SELECTED_REPOSITORY_BASELINE' }
          : observedTarget ?? { ...target, binding: 'CLIENT_DECLARED_NOT_VERIFIED_BY_CORE' },
        missionAccepted: false,
      });
    } catch {
      return missionReply({ status: 'REFUSED', reason: 'CORE_MISSION_SOURCE_UNVERIFIED' }, true);
    }
  });

  server.registerTool('core_mission_return', {
    description: 'Return the active workflow invocation\'s bounded result (completed scope, evidence references, Required Action status, workflow outcome) and receive Core\'s same-Mission continuation: the next workflow to invoke, the caller to resume, or a typed stop. Core does not re-judge the workflow or verify its evidence.',
    annotations: { readOnlyHint: true, openWorldHint: false },
    inputSchema: z.object({
      missionId,
      invocationId: z.string().min(1).max(200),
      completedScope: z.string().min(1).max(4000),
      evidenceRefs: z.array(z.string().min(1).max(500)).max(64),
      requiredActions: z.array(z.object({
        id: missionId,
        status: z.enum(['OPEN', 'CLOSED', 'DISPOSED']),
        evidenceRef: z.string().min(1).max(500).optional(),
      }).strict()).max(128),
      outcome: z.enum(['CONTINUE', 'WAITING_EXTERNAL', 'CONTROL_TRANSFER_REQUIRED',
        'USER_ACTION_REQUIRED', 'BLOCKED', 'SESSION_END', 'MISSION_COMPLETE']),
      next: z.string().min(1).max(200).optional(),
      fileEvidence,
      repositoryPrerequisite: z.enum(['SELECT_REPOSITORY', 'INITIALIZE_REPOSITORY']).optional()
        .describe('Completed planning PS02 only. Return the repository prerequisite before document update, with the review evidence references.'),
      localVerdict: z.string().min(1).max(200).optional(),
    }).strict(),
  }, async args => {
    try {
      await inspectInstalledPluginIdentity();
      const result = await (await loop()).return(args);
      return missionReply(result, result.status !== 'RETURNED');
    } catch {
      return missionReply({ status: 'REFUSED', reason: 'CORE_MISSION_SOURCE_UNVERIFIED' }, true);
    }
  });

  // Native Claude Code checkpoint route. Registered only when the client
  // supplies its project directory (Claude Code), because its protected effect
  // is admitted by this Plugin's PreToolUse hook. `prepare` writes ONLY
  // unreachable Git objects; the protected ref update is the exact command it
  // returns, which the client's own Bash tool runs after the hook's Core
  // admission and the client's own permission decision. Neither tool accepts
  // or creates a grant, and `observe` is the read-only source-system return.
  const clientProject = clientProjectCandidate();
  // Cursor's Windows shell is PowerShell for the verified native client route.
  // The Claude Code Bash path retains its existing exact command bytes.
  const nativeShell = process.platform === 'win32' &&
    process.env.SPSUWI8_CURSOR_PROJECT_DIR ? 'powershell' : 'bash';
  if (typeof clientProject === 'string' && clientProject) {
    const nativeId = z.string().regex(/^[A-Za-z0-9][A-Za-z0-9._:-]{0,95}$/);
    const nativeBase = {
      missionId: nativeId,
      effectId: nativeId,
      workflowPath: z.enum([
        'workflows/next-task.md',
        'workflows/authoritative-document-update.md',
      ]),
      root: z.string().min(1).max(1024),
      branch: z.string().min(1).max(200),
      expectedRevision: z.string().regex(/^[a-f0-9]{40}$/),
    };
    const nativeReply = (value, isError) => ({ ...(isError ? { isError: true } : {}),
      content: [{ type: 'text', text: JSON.stringify(value) }] });
    const nativeTarget = async root => {
      const native = process.platform === 'win32' ? root.replaceAll('/', '\\') : root;
      const observed = await inspectLocalGitProject({ root: native });
      if (!(await sameLocalGitRepository(observed.root, clientProject))) {
        throw new Error('CLIENT_PROJECT_SCOPE_MISMATCH');
      }
      return observed;
    };

    server.registerTool('local_git_checkpoint_prepare', {
      description: 'Optional, only when a protected Core-admitted checkpoint is explicitly required; ordinary commits use native git. Prepare one exact work-branch checkpoint commit object (no ref, index or worktree change) and return the exact native Git command. Running that command is the protected effect; this Plugin hook admits it before the client permission decision.',
      annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
      inputSchema: z.object({
        ...nativeBase,
        authorName: z.string().min(1).max(160),
        authorEmail: z.email().max(254),
        files: z.array(z.object({
          path: z.string().min(1).max(250),
          sha256: z.string().regex(/^[a-f0-9]{64}$/),
        }).strict()).min(1).max(32),
      }).strict(),
    }, async args => {
      try {
        const observed = await nativeTarget(args.root);
        if (observed.detached || observed.branch !== args.branch ||
            observed.revision !== args.expectedRevision) {
          return nativeReply({ status: 'REFUSED', reason: 'CHECKPOINT_TARGET_DRIFT',
            missionAccepted: false }, true);
        }
        const native = await createInstalledNativeLocalGitCheckpoint({ root: observed.root, shell: nativeShell });
        const { commit } = await native.host.prepare({
          operation: 'COMMIT_LOCAL_WORK_UNIT', root: native.host.root,
          branch: args.branch, expectedRevision: args.expectedRevision,
          missionId: args.missionId, releaseId: installedReleaseId,
          workflowPath: args.workflowPath, effectId: args.effectId,
          authorName: args.authorName, authorEmail: args.authorEmail,
          files: args.files,
        });
        const admission = await native.core.admit({
          missionId: args.missionId, effectId: args.effectId,
          workflowPath: args.workflowPath, branch: args.branch,
          expectedRevision: args.expectedRevision, commit,
        });
        if (admission.status !== 'ADMITTED') return nativeReply(admission, true);
        return nativeReply({
          status: 'PREPARED', commit, command: admission.command,
          effect: admission.effect,
          dispatch: 'Run the exact command once through the selected native client shell. Its installed hook re-runs Core admission first; the client then applies its own permission decision.',
          coreAdmission: 'PRECHECKED_NOT_DISPATCHED',
          hostDispatch: 'not_performed', missionAccepted: false,
        });
      } catch (error) {
        // The one actionable cause: Git's filters (autocrlf, attributes) do not
        // round-trip the reviewed bytes, so no exact commit can be prepared.
        const reason = error instanceof Error &&
          error.message === 'LOCAL_GIT_CHECKPOINT_CONTENT_NOT_ROUNDTRIP'
          ? 'CHECKPOINT_CONTENT_NOT_ROUNDTRIP' : 'CHECKPOINT_PREPARE_UNVERIFIED';
        return nativeReply({ status: 'REFUSED', reason,
          hostDispatch: 'not_performed', missionAccepted: false }, true);
      }
    });

    server.registerTool('local_git_checkpoint_observe', {
      description: 'Only after a protected checkpoint command failed, was refused or is uncertain: read back that effect from Git (present, absent or uncertain). Read-only; reconcile here before any retry. After a clean exit, sufficient native Git readback may replace observe; reconcile here if the exact branch, commit, selected index or claimed canonical effect is uncertain.',
      annotations: { readOnlyHint: true, openWorldHint: false },
      inputSchema: z.object({
        ...nativeBase,
        commit: z.string().regex(/^[a-f0-9]{40}$/),
      }).strict(),
    }, async args => {
      try {
        const observed = await nativeTarget(args.root);
        const native = await createInstalledNativeLocalGitCheckpoint({ root: observed.root, shell: nativeShell });
        const result = await native.core.observe({
          missionId: args.missionId, effectId: args.effectId,
          workflowPath: args.workflowPath, branch: args.branch,
          expectedRevision: args.expectedRevision, commit: args.commit,
        });
        return nativeReply(result, result.status !== 'CHECKPOINT_OBSERVED');
      } catch {
        return nativeReply({ status: 'EFFECT_UNCERTAIN',
          reason: 'RETURN_EVIDENCE_UNAVAILABLE', retry: 'RECONCILE_FIRST',
          missionAccepted: false }, true);
      }
    });
  }

  return server;
}

