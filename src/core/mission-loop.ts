import { documentUpdatePath, ps01, ps02, isExecutionTarget, isProjectBaseline, isFolderFileState,
  matchingProjectRepositoryBinding, sameExecutionTarget, sameRepositoryIdentity, type ExecutionTarget,
  type ProjectBaseline, type ProjectIdentity, type FolderFileState, type ProjectStartPlanningTarget } from './admission-preflight.js';
import type { CoreExecutionPorts } from './host-dispatch.js';
import { verifyWorkflowSourceBytes } from './source-receipt.js';

/**
 * Core Mission loop: workflow invocation, bounded return and same-Mission
 * continuation (Architecture §§7.1–7.2; Operating Model §§5.4–5.5, 11).
 *
 * Core keeps the Mission identity, the version-pinned workflow identity, the
 * invoking caller, the established Required Action set and the return target.
 * The executing model applies each complete workflow's own admission,
 * validation, closure and stop judgments; Core does not re-decide them, does
 * not verify evidence references and does not grant permission for any effect.
 * State is execution-scoped (one client-launched runtime process); a new
 * session restores the Mission from current project evidence, not from Core.
 */

export type MissionTarget = ProjectIdentity | ProjectStartPlanningTarget;

export type StopOutcome =
  | 'WAITING_EXTERNAL' | 'CONTROL_TRANSFER_REQUIRED' | 'USER_ACTION_REQUIRED'
  | 'BLOCKED' | 'SESSION_END' | 'MISSION_COMPLETE';
export type WorkflowOutcome = 'CONTINUE' | StopOutcome;
type ActionStatus = 'OPEN' | 'CLOSED' | 'DISPOSED';

export type MissionLoopPorts = Readonly<{
  /** Release-pinned source loader; only `core` inventory entries resolve. */
  source: Readonly<{
    releaseId: string;
    load(releaseId: string, workflowPath: string): Promise<{
      pinnedSource: unknown; observedSource: unknown;
    }>;
  }>;
  /** When present, the same current context/binding owner used by protected document effects. */
  context?: CoreExecutionPorts['context'];
  /** Read-only observation from the selected client/Host, independent of tool arguments. */
  observeSelectedRepository?: (requested: ProjectIdentity, filePath?: string) => Promise<ProjectBaseline | undefined>;
  /** Adapter-owned identity comparison (e.g. linked worktrees of one repository). */
  sameTarget?: (bound: MissionTarget, requested: MissionTarget) => Promise<boolean>;
}>;

export type Continuation =
  | Readonly<{ kind: 'INVOKE'; caller: 'CORE'; workflowPath: string;
      reason: 'WORKFLOW_CONTINUATION' | 'REQUIRED_ACTION_OMITTED';
      missingActionIds: readonly string[] }>
  | Readonly<{ kind: 'RESUME_CALLER'; invocationId: string; workflowPath: string }>
  | Readonly<{ kind: 'STOP'; outcome: StopOutcome; reason?: string;
      requestedWorkflowPath?: string; missingActionIds?: readonly string[] }>;

// Workflow-reported PS02 evidence. Never use this as a protected review receipt.
type PlanningReview = {
  invocationId: string; planningTarget: ProjectStartPlanningTarget; evidenceRefs: readonly string[];
  repositoryPrerequisite?: 'SELECT_REPOSITORY' | 'INITIALIZE_REPOSITORY';
};
type Invocation = {
  folderFileBefore?: FolderFileState;
  childReview?: PlanningReview;
  id: string; workflowPath: string; sha256: string;
  returnTo: 'CORE' | string;
};
type MissionState = {
  id: string; objective: string; target: MissionTarget;
  complete: boolean; stack: Invocation[];
  planningReview?: PlanningReview;
  pending?: { workflowPath: string; missingActionIds: readonly string[]; review?: PlanningReview };
  actions: Map<string, { status: ActionStatus; evidenceRef?: string }>;
  omission?: { key: string; count: number };
  sequence: number;
  // Advances on every accepted invoke and return, including nested child returns.
  version: number;
};

/** Workflows that Core never routes automatically (Architecture §§6.2, 7.2). */
export const EXPLICIT_ONLY_WORKFLOWS: ReadonlySet<string> = new Set([
  'workflows/re-entry.md',
  'workflows/architecture-rebuild.md',
  'workflows/pre-test-code-inspection.md',
]);
/** Ordinary loop: a completed unit returns to Next Task for the next dependency. */
export const DEFAULT_CONTINUATION_WORKFLOW = 'workflows/next-task.md';

const STOP_OUTCOMES: ReadonlySet<string> = new Set([
  'WAITING_EXTERNAL', 'CONTROL_TRANSFER_REQUIRED', 'USER_ACTION_REQUIRED',
  'BLOCKED', 'SESSION_END', 'MISSION_COMPLETE',
]);
const ID = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,95}$/;

const record = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);
const nonblank = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;
const refused = (reason: string) => ({ status: 'REFUSED' as const, reason });

function parseTarget(value: unknown): MissionTarget | undefined {
  if (!record(value)) return undefined;
  if (value.provider === 'github' && typeof value.repository === 'string' &&
      /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(value.repository)) {
    return { provider: 'github', repository: value.repository };
  }
  if (value.provider === 'local-git' && nonblank(value.root)) {
    return { provider: 'local-git', root: value.root };
  }
  if (isProjectBaseline(value) && value.provider === 'local-folder' && Object.keys(value).length === 2) {
    return { provider: 'local-folder', root: value.root };
  }
  if (value.provider === 'new-project' && nonblank(value.intent)) {
    return { provider: 'new-project', intent: value.intent };
  }
  return undefined;
}

function strictlySame(a: MissionTarget, b: MissionTarget): boolean {
  if (a.provider === 'new-project' || b.provider === 'new-project') {
    return a.provider === 'new-project' && b.provider === 'new-project' && a.intent === b.intent;
  }
  return sameRepositoryIdentity(a, b);
}

export function createCoreMissionLoop(ports: MissionLoopPorts) {
  const missions = new Map<string, MissionState>();
  let sessionEnded = false;
  const sameTarget = async (a: MissionTarget, b: MissionTarget) =>
    a.provider === b.provider &&
    (strictlySame(a, b) || (a.provider !== 'local-folder' && ports.sameTarget ? await ports.sameTarget(a, b) : false));

  // Selection comes from the Host. A proposed file digest can only reject the
  // observation; it cannot replace it or authorize the client's file effect.
  async function observeProject(missionId: string, target: ProjectIdentity, file?: FolderFileState,
    review?: PlanningReview) {
    const current = await ports.context?.current(missionId);
    const baseline = ports.context ? current?.observedTarget :
      await ports.observeSelectedRepository?.(target, file?.path);
    if (!isProjectBaseline(baseline)) return undefined;
    if (review && ports.context && !review.evidenceRefs.some(ref =>
      matchingProjectRepositoryBinding(current?.repositoryBinding, missionId, ports.source.releaseId,
        review.planningTarget, ref, baseline))) return refused('PS02_REPOSITORY_BINDING_REQUIRED');
    if (!sameRepositoryIdentity(baseline, target)) return refused('MISSION_IDENTITY_MISMATCH');
    if (file && (baseline.provider !== 'local-folder' || baseline.file?.path !== file.path ||
        baseline.file.sha256 !== file.sha256)) return refused('PROJECT_FILE_BASELINE_MISMATCH');
    return structuredClone(baseline);
  }

  async function pinned(workflowPath: string) {
    const loaded = await ports.source.load(ports.source.releaseId, workflowPath);
    const receipt = await verifyWorkflowSourceBytes(loaded.pinnedSource, loaded.observedSource);
    if (receipt.status !== 'MATCH') throw new Error('SOURCE_RECEIPT_REJECTED');
    return receipt;
  }
  const sourceRefusal = (error: unknown) => refused(
    error instanceof Error && error.message === 'SOURCE_NOT_IN_PINNED_CORE_INVENTORY'
      ? 'WORKFLOW_NOT_REGISTERED' : 'WORKFLOW_SOURCE_UNVERIFIED');
  const openActionIds = (state: MissionState) =>
    [...state.actions].filter(([, action]) => action.status === 'OPEN').map(([id]) => id);

  /**
   * Invoke one registered workflow for the Mission. `caller.kind`:
   * USER — the current explicit request (client-asserted); CORE — following
   * Core's own continuation; WORKFLOW — a nested child of the active
   * invocation, whose result returns to that caller.
   */
  async function invoke(request: unknown, observedBaseline?: ExecutionTarget) {
    if (sessionEnded) return refused('SESSION_ENDED');
    if (!record(request) || !nonblank(request.missionId) || !ID.test(request.missionId) ||
        !nonblank(request.workflowPath) || !record(request.caller)) {
      return refused('INVALID_INPUT');
    }
    const { missionId, workflowPath, caller } = request;
    const target = parseTarget(request.target);
    if (!target) return refused('INVALID_TARGET');
    if (request.fileEvidence !== undefined && (target.provider !== 'local-folder' || !isFolderFileState(request.fileEvidence))) {
      return refused('INVALID_PROJECT_FILE_EVIDENCE');
    }
    const file = request.fileEvidence && { ...request.fileEvidence };
    const explicit = request.explicitIntent === true;
    if (caller.kind !== 'USER' && caller.kind !== 'CORE' && caller.kind !== 'WORKFLOW') {
      return refused('INVALID_CALLER');
    }
    let state = missions.get(missionId);
    const version = state?.version;
    const top = state?.stack.at(-1);
    const pending = state?.pending;
    const deferredReview = state?.planningReview?.repositoryPrerequisite ? state.planningReview : undefined;
    let review: PlanningReview | undefined;
    if (caller.kind === 'CORE') review = pending?.review ?? deferredReview;
    else if (caller.kind === 'WORKFLOW' && caller.invocationId === top?.id) review = top?.childReview;
    else if (caller.kind === 'USER' && !pending && !top) review = deferredReview;
    const binding = state?.target.provider === 'new-project' && workflowPath === documentUpdatePath;
    const projectStart = workflowPath === ps01 && target.provider !== 'new-project';
    const startBinding = projectStart && state?.target.provider === 'new-project' &&
      !top && !state.planningReview && (!pending || pending.workflowPath === ps01);
    if (workflowPath === documentUpdatePath && target.provider === 'new-project') {
      return refused('PS02_REPOSITORY_BINDING_REQUIRED');
    }
    let projectBaseline: ProjectBaseline | undefined;
    if (!state) {
      // Core activation is explicit only (Architecture §6.2).
      if (request.trigger !== 'RUN_MISSION' || caller.kind !== 'USER' ||
          !nonblank(request.objective)) {
        return refused('EXPLICIT_MISSION_TRIGGER_REQUIRED');
      }
    } else {
      if (state.complete) return refused('MISSION_ALREADY_COMPLETE');
      if (request.objective !== undefined && request.objective !== state.objective) {
        return refused('MISSION_IDENTITY_MISMATCH');
      }
      if (binding && !review) return refused('PS02_REPOSITORY_BINDING_REQUIRED');
      if (binding && review?.repositoryPrerequisite === 'INITIALIZE_REPOSITORY' && target.provider === 'local-folder') {
        return refused('PS02_REPOSITORY_BINDING_REQUIRED');
      }
      if (!binding && !startBinding && !(await sameTarget(state.target, target))) {
        return refused('MISSION_IDENTITY_MISMATCH');
      }
    }
    if (EXPLICIT_ONLY_WORKFLOWS.has(workflowPath) && (caller.kind === 'CORE' || !explicit)) {
      return refused('EXPLICIT_INVOCATION_REQUIRED');
    }
    if (caller.kind === 'WORKFLOW') {
      if (!top || caller.invocationId !== top.id) return refused('CALLER_INVOCATION_NOT_ACTIVE');
    } else if (top) {
      // One active workflow per Mission; it returns before another starts.
      return refused('INVOCATION_ACTIVE');
    }
    if (caller.kind === 'CORE' &&
        (!state?.pending || state.pending.workflowPath !== workflowPath)) {
      return refused('NO_MATCHING_CORE_CONTINUATION');
    }
    let receipt;
    try {
      receipt = await pinned(workflowPath);
    } catch (error) {
      return sourceRefusal(error);
    }
    if (target.provider !== 'new-project' && (binding || projectStart || target.provider === 'local-folder')) {
      const missing = binding ? 'PS02_REPOSITORY_BASELINE_UNVERIFIED' : 'PROJECT_BASELINE_UNVERIFIED';
      try {
        const observed = await observeProject(missionId, target, file, binding ? review : undefined);
        if (!observed) return refused(missing);
        if ('status' in observed) return observed;
        projectBaseline = observed;
      } catch {
        return refused(missing);
      }
      if (observedBaseline && (!isExecutionTarget(projectBaseline) || !sameExecutionTarget(projectBaseline, observedBaseline))) {
        return refused(missing);
      }
    }
    // Commit without yielding after the last source/Host read. An absent version
    // also guards first activation against another invocation creating this Mission.
    if (sessionEnded) return refused('SESSION_ENDED');
    if (missions.get(missionId)?.version !== version) {
      return refused(binding ? 'PS02_REPOSITORY_BINDING_REQUIRED' : 'MISSION_STATE_CHANGED');
    }
    if (state && (binding || startBinding) && projectBaseline) {
      state.target = target;
      state.planningReview = review;
    }
    const activated = !state;
    if (!state) {
      state = {
        id: missionId, objective: request.objective as string, target,
        complete: false, stack: [], actions: new Map(), sequence: 0, version: 0,
      };
      missions.set(missionId, state);
    }
    const correction = caller.kind === 'CORE' ? state.pending?.missingActionIds ?? [] : [];
    if (caller.kind !== 'WORKFLOW') state.pending = undefined;
    const invocation: Invocation = {
      ...(projectBaseline?.provider === 'local-folder' && projectBaseline.file &&
        { folderFileBefore: { ...projectBaseline.file } }),
      id: `${missionId}#${++state.sequence}`, workflowPath, sha256: receipt.sha256,
      returnTo: caller.kind === 'WORKFLOW' ? (caller.invocationId as string) : 'CORE',
    };
    if (state.target.provider === 'new-project' && workflowPath === DEFAULT_CONTINUATION_WORKFLOW &&
        review?.repositoryPrerequisite) {
      // Next Task may invoke document update as a child after the prerequisite.
      invocation.childReview = review;
    }
    if (state.target.provider === 'new-project' && workflowPath === ps02) {
      // A newly invoked review supersedes any earlier review awaiting a baseline.
      state.planningReview = undefined;
      for (const parent of state.stack) parent.childReview = undefined;
    }
    state.stack.push(invocation);
    state.version++;
    return {
      status: 'INVOKED' as const, missionId, invocationId: invocation.id,
      workflowPath, caller: caller.kind,
      // The client model asserts the current request's explicit intent; Core
      // records it as such and does not authenticate the human behind it.
      activation: activated ? 'RUN_MISSION' : caller.kind,
      explicitIntent: explicit ? 'CLIENT_ASSERTED' : 'NOT_ASSERTED',
      source: { releaseId: receipt.releaseId, path: receipt.path,
        sha256: receipt.sha256, byteLength: receipt.byteLength },
      ...(projectBaseline && (projectBaseline.provider === 'local-folder'
        ? { projectBaseline } : { repositoryBaseline: projectBaseline })),
      ...(state.planningReview && { planningReview: structuredClone(state.planningReview),
        reviewEvidence: 'WORKFLOW_REPORTED_NOT_VERIFIED_BY_CORE' as const }),
      fullRead: 'REQUIRED_BEFORE_EXECUTION' as const,
      returnTo: invocation.returnTo,
      openRequiredActionIds: openActionIds(state),
      missingActionIds: [...correction],
      workflowOwns: 'ADMISSION_VALIDATION_CLOSURE_AND_STOP' as const,
      permission: 'NOT_GRANTED_BY_CORE' as const,
    };
  }

  /** Accept one workflow's bounded result and connect the next Mission step. */
  async function returnResult(request: unknown) {
    if (sessionEnded) return refused('SESSION_ENDED');
    if (!record(request) || !nonblank(request.missionId) || !nonblank(request.invocationId) ||
        !nonblank(request.completedScope) || !Array.isArray(request.evidenceRefs) ||
        !request.evidenceRefs.every(nonblank) || !Array.isArray(request.requiredActions) ||
        typeof request.outcome !== 'string' ||
        (request.outcome !== 'CONTINUE' && !STOP_OUTCOMES.has(request.outcome))) {
      return refused('INVALID_RETURN');
    }
    const state = missions.get(request.missionId);
    const top = state?.stack.at(-1);
    if (!state || !top || top.id !== request.invocationId) {
      return refused('INVOCATION_NOT_ACTIVE');
    }
    const version = state.version;
    if (request.fileEvidence !== undefined && (!isFolderFileState(request.fileEvidence) ||
        request.fileEvidence.path !== top.folderFileBefore?.path)) return refused('INVALID_PROJECT_FILE_EVIDENCE');
    const file = request.fileEvidence ? { ...request.fileEvidence } : top.folderFileBefore;
    const outcome = request.outcome as WorkflowOutcome;
    const reported = new Map<string, { status: ActionStatus; evidenceRef?: string }>();
    for (const item of request.requiredActions as unknown[]) {
      if (!record(item) || !nonblank(item.id) || !ID.test(item.id) || reported.has(item.id) ||
          (item.status !== 'OPEN' && item.status !== 'CLOSED' && item.status !== 'DISPOSED') ||
          (item.status !== 'OPEN' && !nonblank(item.evidenceRef))) {
        return refused('INVALID_REQUIRED_ACTION');
      }
      reported.set(item.id, { status: item.status,
        ...(nonblank(item.evidenceRef) ? { evidenceRef: item.evidenceRef } : {}) });
    }
    if (request.next !== undefined && (outcome !== 'CONTINUE' || !nonblank(request.next))) {
      return refused('INVALID_RETURN');
    }
    // Established obligations persist; an omitted one stays OPEN (INV-05).
    const omitted = openActionIds(state).filter(id => !reported.has(id));
    const merged = new Map(state.actions);
    for (const [id, action] of reported) merged.set(id, action);
    const stillOpen = [...merged].filter(([, a]) => a.status === 'OPEN').map(([id]) => id);
    const nested = top.returnTo !== 'CORE';
    if (!nested && outcome === 'MISSION_COMPLETE' && stillOpen.length > 0) {
      // Core never promotes a result with open obligations to completion.
      return refused('MISSION_COMPLETE_WITH_OPEN_REQUIRED_ACTIONS');
    }
    const next = (request.next as string | undefined) ?? DEFAULT_CONTINUATION_WORKFLOW;
    if (!nested && outcome === 'CONTINUE' && !EXPLICIT_ONLY_WORKFLOWS.has(next)) {
      try {
        await pinned(next);
      } catch (error) {
        return sourceRefusal(error);
      }
    }

    const prerequisite = request.repositoryPrerequisite;
    let review: PlanningReview | undefined;
    if (prerequisite !== undefined) {
      if ((prerequisite !== 'SELECT_REPOSITORY' && prerequisite !== 'INITIALIZE_REPOSITORY') ||
          top.workflowPath !== ps02 || state.target.provider !== 'new-project' ||
          next === documentUpdatePath || outcome === 'MISSION_COMPLETE' || outcome === 'SESSION_END' ||
          omitted.length > 0) return refused('INVALID_REPOSITORY_PREREQUISITE');
      if (request.evidenceRefs.length === 0) return refused('PS02_REVIEW_EVIDENCE_REQUIRED');
      review = { invocationId: top.id, planningTarget: state.target, repositoryPrerequisite: prerequisite,
        evidenceRefs: [...request.evidenceRefs as string[]] };
    } else if (state.target.provider === 'new-project' && outcome === 'CONTINUE' &&
        next === documentUpdatePath && omitted.length === 0) {
      if (top.workflowPath === ps02) {
        if (request.evidenceRefs.length === 0) return refused('PS02_REVIEW_EVIDENCE_REQUIRED');
        review = { invocationId: top.id, planningTarget: state.target,
          evidenceRefs: [...request.evidenceRefs as string[]] };
      } else {
        review = top.childReview;
      }
    }

    let fileEvidence;
    if (state.target.provider === 'local-folder') {
      const current = await observeProject(state.id, state.target, file).catch((error: unknown) => {
        if (record(error) && error.code === 'FOLDER_OBSERVATION_REFUSED') {
          return refused('PROJECT_BASELINE_UNVERIFIED');
        }
        return undefined;
      });
      if (current && 'status' in current) return current;
      if (!current) {
        // A stop can carry open work across loss of observation, never a file
        // receipt or a change to an already recorded disposition.
        if (outcome !== 'BLOCKED' || request.fileEvidence !== undefined) return refused('PROJECT_BASELINE_UNVERIFIED');
        for (const [id, action] of reported) {
          const prior = state.actions.get(id);
          if (action.status !== (prior?.status ?? 'OPEN') ||
              (action.status !== 'OPEN' && action.evidenceRef !== prior?.evidenceRef)) {
            return refused('PROJECT_BASELINE_UNVERIFIED');
          }
          if (prior) merged.set(id, prior);
        }
      } else if (current.provider === 'local-folder' && top.folderFileBefore && current.file) {
        fileEvidence = { root: current.root, before: top.folderFileBefore, after: current.file };
      }
    }
    // Progress = an obligation newly closed or disposed by this return.
    const progressed = [...reported].some(([id, a]) =>
      a.status !== 'OPEN' && state.actions.get(id)?.status !== a.status);
    // A child can run and return during the source read, restoring the same
    // stack top while changing obligations. Only commit the version we checked.
    if (sessionEnded) return refused('SESSION_ENDED');
    if (state.version !== version) return refused('MISSION_STATE_CHANGED');
    state.version++;
    // All checks passed: record the bounded result and route.
    if (review?.repositoryPrerequisite) state.planningReview = review;
    state.actions = merged;
    state.stack.pop();
    let continuation: Continuation;
    if (outcome === 'SESSION_END') {
      sessionEnded = true;
      state.stack.length = 0;
    }
    const caller = state.stack.at(-1);
    if (caller) {
      if (review || top.workflowPath === ps02) caller.childReview = review;
      continuation = { kind: 'RESUME_CALLER', invocationId: caller.id,
        workflowPath: caller.workflowPath };
    } else if (outcome !== 'CONTINUE' && outcome !== 'MISSION_COMPLETE') {
      continuation = { kind: 'STOP', outcome,
        ...(omitted.length ? { missingActionIds: omitted } : {}) };
    } else if (outcome === 'MISSION_COMPLETE') {
      state.complete = true;
      continuation = { kind: 'STOP', outcome };
    } else if (omitted.length > 0) {
      // Continue the same dependency with the exact missing obligation; do not
      // start a third identical automatic correction (Operating Model §5.4).
      const key = [...omitted].sort().join('\n');
      const count = state.omission?.key === key && !progressed ? state.omission.count + 1 : 1;
      state.omission = { key, count };
      if (count >= 2) {
        continuation = { kind: 'STOP', outcome: 'BLOCKED',
          reason: 'REQUIRED_ACTION_REPEATEDLY_OMITTED', missingActionIds: omitted };
      } else {
        state.pending = { workflowPath: top.workflowPath, missingActionIds: omitted };
        continuation = { kind: 'INVOKE', caller: 'CORE', workflowPath: top.workflowPath,
          reason: 'REQUIRED_ACTION_OMITTED', missingActionIds: omitted };
      }
    } else if (EXPLICIT_ONLY_WORKFLOWS.has(next)) {
      continuation = { kind: 'STOP', outcome: 'USER_ACTION_REQUIRED',
        reason: 'EXPLICIT_INVOCATION_REQUIRED', requestedWorkflowPath: next };
    } else {
      state.pending = { workflowPath: next, missingActionIds: [], review };
      continuation = { kind: 'INVOKE', caller: 'CORE', workflowPath: next,
        reason: 'WORKFLOW_CONTINUATION', missingActionIds: [] };
    }
    if (omitted.length === 0) state.omission = undefined;
    const byStatus = (status: ActionStatus) =>
      [...state.actions].filter(([, a]) => a.status === status).map(([id]) => id);
    return {
      status: 'RETURNED' as const, missionId: state.id, invocationId: top.id,
      workflowPath: top.workflowPath, completedScope: request.completedScope,
      ...(fileEvidence && { fileEvidence }),
      evidenceRefs: [...request.evidenceRefs as string[]],
      evidence: 'WORKFLOW_REPORTED_NOT_VERIFIED_BY_CORE' as const,
      workflowOutcome: outcome,
      ...(nonblank(request.localVerdict) ? { localVerdict: request.localVerdict } : {}),
      requiredActions: { open: byStatus('OPEN'), closed: byStatus('CLOSED'),
        disposed: byStatus('DISPOSED') },
      omittedActionIds: omitted,
      continuation,
      missionComplete: state.complete,
    };
  }

  return Object.freeze({ invoke, return: returnResult });
}
