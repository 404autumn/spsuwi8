import { checkUnitAdmissionPreflight, checkProjectStart02Entry, checkProjectStart02ReviewReturn, checkProjectStart02DocumentUpdateAdmission, checkProjectStart02DocumentMaterialization, type ProjectStart02DocumentUpdateAdmission, type ExecutionTarget, type ExactFileWrite, type ProtectedEntryResult, type ProjectStart02ReviewReturn } from './admission-preflight.js';
import { verifyWorkflowSourceBytes } from './source-receipt.js';

/**
 * The integration, not the untrusted model request, owns these ports.
 * An installed release loader and authenticated project/Host provider must
 * supply their evidence. This module cannot establish that port provenance.
 */
export interface CoreExecutionPorts {
  source: {
    load(releaseId: string, workflowPath: string): Promise<{
      pinnedSource: unknown;
      observedSource: unknown;
    }>;
  };
  context: {
    current(missionId: string): Promise<{
      observedTarget: unknown;
      establishedActionIds: unknown;
      authorities: unknown;
      /** Integration-owned PS01 result, never the model's request fields. */
      stageExit?: unknown;
      /** Project-owned active/proposed Architecture path and Restart applicability. */
      architecturePath?: unknown;
      restartRequired?: unknown;
      /** Previously admitted protected PS01 → PS02 Core route, carried by context. */
      parentAdmission?: unknown;
      /** Trusted verified PS02 review return from the current Core context. */
      reviewReturn?: unknown;
      /** Trusted link from a planning PS02 review to the observed project baseline. */
      repositoryBinding?: unknown;
      /** Trusted project/user-selected empty local-root bootstrap scope; not request input. */
      localBootstrap?: unknown;
      /** Trusted separately permitted worktree destination and non-protected branch. */
      localWorktree?: unknown;
      /** Trusted selected non-baseline branch for actual reviewed text effects. */
      workBranch?: unknown;
      /** Distinct user/project/Host exact file-WRITE grants for each reviewed document. */
      documentWriteAuthorities?: unknown;
    }>;
  };
  host: {
    inspect(operation: BoundHostOperation): Promise<HostEffectObservation>;
    dispatch(operation: BoundHostOperation): Promise<void>;
    /** Optional atomic reviewed-document batch API for GitHub (one or two files). */
    inspectDocuments?(operations: readonly BoundHostOperation[]): Promise<readonly HostEffectObservation[]>;
    dispatchDocuments?(operations: readonly BoundHostOperation[]): Promise<void>;
  };
  /** Integration-owned project validation and Required Action evidence, never request fields. */
  acceptance?: {
    observe(operation: BoundHostOperation, actionIds: readonly string[]): Promise<unknown>;
  };
}

export type BoundHostOperation = Readonly<{
  target: ExecutionTarget;
  missionId: string;
  releaseId: string;
  workflowPath: string;
  effectId: string;
  expectedRevision: string;
  workBranch?: string;
  file: ExactFileWrite;
}>;

export type HostEffectObservation = Readonly<{
  state: 'ABSENT' | 'MATCH' | 'UNKNOWN';
  target: ExecutionTarget;
  effectId: string;
  evidenceRef: string;
  /** The Host must report the exact observed file path and hash for MATCH. */
  path: string;
  sha256?: string;
}>;

/** Evidence supplied by the project-owned validation/obligation owner after an observed effect. */
export type ScopedAcceptanceObservation = Readonly<{
  missionId: string;
  target: ExecutionTarget;
  releaseId: string;
  workflowPath: string;
  effectId: string;
  file: Readonly<{ path: string; sha256: string }>;
  validation: Readonly<{ status: 'PASSED' | 'FAILED' | 'NOT_RUN'; evidenceRef?: string }>;
  actions: readonly Readonly<{
    id: string;
    status: 'CLOSED' | 'OPEN';
    evidenceRef?: string;
  }>[];
}>;

export type CoreEffectResult =
  | ProtectedEntryResult
  | ProjectStart02ReviewReturn
  | ProjectStart02DocumentUpdateAdmission
  | Readonly<{ status: 'DOCUMENTS_OBSERVED'; scope: 'WORK_BRANCH_ONLY';
      missionId: string; effectId: string; workBranch: string;
      documents: readonly Readonly<{ path: string; sha256: string; evidenceRef: string }>[];
      remainingActionIds: readonly string[] }>
  | Readonly<{ status: 'REFUSED'; reason: string }>
  | Readonly<{ status: 'EFFECT_UNCERTAIN'; effectId: string; reason: string }>
  | Readonly<{
      status: 'EFFECT_OBSERVED';
      effectId: string;
      disposition: 'ALREADY_PRESENT' | 'DISPATCHED';
      evidenceRef: string;
      /** Observation is not a work-unit or Mission acceptance. */
      acceptance?: 'EVIDENCE_UNAVAILABLE' | 'INVALID_EVIDENCE';
      remainingActionIds?: readonly string[];
    }>
  | Readonly<{
      status: 'EFFECT_OBSERVED';
      scope: 'WORK_UNIT';
      missionId: string;
      target: ExecutionTarget;
      releaseId: string;
      workflowPath: string;
      effectId: string;
      disposition: 'ALREADY_PRESENT' | 'DISPATCHED';
      effectEvidenceRef: string;
      validation: ScopedAcceptanceObservation['validation'];
      actions: ScopedAcceptanceObservation['actions'];
    }>;

const record = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);
const nonblank = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

function validObservation(value: unknown, operation: BoundHostOperation): value is HostEffectObservation {
  if (!record(value) || (value.state !== 'ABSENT' && value.state !== 'MATCH' && value.state !== 'UNKNOWN') ||
      !record(value.target) || !nonblank(value.evidenceRef) ||
      value.effectId !== operation.effectId) return false;
  const t = value.target;
  const matchesTarget = t.provider === operation.target.provider &&
    t.revision === operation.target.revision &&
    (operation.target.provider === 'github'
      ? t.repository === operation.target.repository
      : t.root === operation.target.root);
  return matchesTarget && value.path === operation.file.path &&
    (value.state !== 'MATCH' || value.sha256 === operation.file.sha256);
}

function validAcceptance(value: unknown, operation: BoundHostOperation, actionIds: readonly string[]): value is ScopedAcceptanceObservation {
  if (!record(value) || !record(value.target) || !record(value.file) ||
      !record(value.validation) || !Array.isArray(value.actions) ||
      value.missionId !== operation.missionId || value.releaseId !== operation.releaseId ||
      value.workflowPath !== operation.workflowPath || value.effectId !== operation.effectId ||
      value.file.path !== operation.file.path || value.file.sha256 !== operation.file.sha256) return false;
  const t = value.target;
  if (t.provider !== operation.target.provider || t.revision !== operation.target.revision ||
      (operation.target.provider === 'github'
        ? t.repository !== operation.target.repository
        : t.root !== operation.target.root)) return false;
  const v = value.validation;
  if (v.status !== 'PASSED' && v.status !== 'FAILED' && v.status !== 'NOT_RUN') return false;
  if (v.status === 'PASSED' && !nonblank(v.evidenceRef)) return false;
  if (value.actions.length !== actionIds.length) return false;
  return value.actions.every((item: unknown, index: number) =>
    record(item) && item.id === actionIds[index] &&
    (item.status === 'CLOSED' || item.status === 'OPEN') &&
    (item.status !== 'CLOSED' || nonblank(item.evidenceRef)));
}

/**
 * One in-process guarded effect path for the current unprotected Next Task
 * workflow. Other routes are REFUSED until their protected route/return
 * admission is implemented. Does not declare work-unit or Mission PASS.
 *
 * Host dispatch MUST enforce the bound revision and effect scope atomically.
 * A real adapter, release trust anchor and permission-source authentication
 * are still required before this path can authorize real external writes.
 */
export function createCoreEffectExecutor(ports: CoreExecutionPorts) {
  const inFlight = new Set<string>();

  async function completeObserved(
    operation: BoundHostOperation,
    actionIds: readonly string[],
    disposition: 'ALREADY_PRESENT' | 'DISPATCHED',
    evidenceRef: string,
  ): Promise<CoreEffectResult> {
    const observation = {
      status: 'EFFECT_OBSERVED' as const, effectId: operation.effectId,
      disposition, evidenceRef,
    };
    if (!ports.acceptance) {
      return { ...observation, acceptance: 'EVIDENCE_UNAVAILABLE' };
    }
    let candidate: unknown;
    try {
      candidate = await ports.acceptance.observe(operation, [...actionIds]);
    } catch {
      return { ...observation, acceptance: 'EVIDENCE_UNAVAILABLE' };
    }
    if (!validAcceptance(candidate, operation, actionIds)) {
      return { ...observation, acceptance: 'INVALID_EVIDENCE' };
    }
    // Reconcile the Host effect after collecting project-owned evidence.
    // This readback proves only the effect, not workflow or Mission acceptance.
    let final: HostEffectObservation;
    try {
      final = await ports.host.inspect(operation);
    } catch {
      return { status: 'EFFECT_UNCERTAIN', effectId: operation.effectId,
        reason: 'READBACK_NOT_CONFIRMED' };
    }
    if (!validObservation(final, operation) || final.state !== 'MATCH') {
      return { status: 'EFFECT_UNCERTAIN', effectId: operation.effectId,
        reason: 'READBACK_NOT_CONFIRMED' };
    }
    return {
      status: 'EFFECT_OBSERVED', scope: 'WORK_UNIT',
      missionId: operation.missionId, target: { ...operation.target },
      releaseId: operation.releaseId, workflowPath: operation.workflowPath,
      effectId: operation.effectId, disposition, effectEvidenceRef: final.evidenceRef,
      validation: { ...candidate.validation },
      actions: candidate.actions.map(action => ({ ...action })),
    };
  }

  return async function executeEffect(request: unknown): Promise<CoreEffectResult> {
    if (!record(request) || !record(request.mission) || !record(request.proposal)) {
      return { status: 'REFUSED', reason: 'INVALID_INPUT' };
    }
    const { mission, proposal } = request;
    if (proposal.operation === 'MATERIALIZE_DOCUMENTS') {
      // One or two reviewed documents on a work branch. GitHub may commit to
      // that branch; this path never merges, adopts main or admits PS05.
      const ps02 = 'workflows/project-start/02-architecture-authoring-review.md';
      const update = 'workflows/authoritative-document-update.md';
      if (mission.workflowPath !== ps02 || proposal.workflowPath !== update) {
        return { status: 'REFUSED', reason: 'ROUTE_NOT_ADMITTED' };
      }
      if (!nonblank(mission.id) || !nonblank(mission.releaseId) ||
          !nonblank(proposal.effectId)) {
        return { status: 'REFUSED', reason: 'INVALID_INPUT' };
      }
      const key = JSON.stringify([mission.target, proposal.effectId]);
      if (inFlight.has(key)) return { status: 'REFUSED', reason: 'EFFECT_IN_FLIGHT' };
      inFlight.add(key);
      let mutationAttempted = false;
      try {
        const [source, context] = await Promise.all([
          ports.source.load(mission.releaseId, update),
          ports.context.current(mission.id),
        ]);
        const checked = await checkProjectStart02DocumentMaterialization({
          mission, proposal, observedTarget: context.observedTarget,
          establishedActionIds: context.establishedActionIds,
          reviewReturn: context.reviewReturn,
          repositoryBinding: context.repositoryBinding,
          authorities: context.authorities, updateSource: source,
          workBranch: context.workBranch,
          documentWriteAuthorities: context.documentWriteAuthorities,
        });
        if (checked.status !== 'DOCUMENT_EFFECT_ADMITTED') {
          return { status: 'REFUSED', reason: checked.reason };
        }
        const operations: BoundHostOperation[] = checked.documents.map((file, index) => ({
          target: { ...checked.target }, missionId: checked.missionId,
          releaseId: checked.releaseId, workflowPath: checked.workflowPath,
          effectId: checked.effectId + ':' + index,
          expectedRevision: checked.target.revision,
          workBranch: checked.workBranch,
          file: { ...file },
        }));
        // Inspect both before mutation. GitHub uses one atomic branch commit;
        // the Local Git adapter continues to use per-file guarded effects.
        const github = checked.target.provider === 'github';
        if (github && (!ports.host.inspectDocuments || !ports.host.dispatchDocuments)) {
          return { status: 'REFUSED', reason: 'GITHUB_DOCUMENT_BATCH_HOST_REQUIRED' };
        }
        const inspectPair = async (): Promise<readonly HostEffectObservation[]> =>
          github ? ports.host.inspectDocuments!(operations) :
            Promise.all(operations.map(operation => ports.host.inspect(operation)));
        const observedPair = (values: readonly HostEffectObservation[]): boolean =>
          Array.isArray(values) && values.length === operations.length &&
          values.every((value, index) => validObservation(value, operations[index]));
        const before = await inspectPair();
        if (!observedPair(before)) {
          return { status: 'REFUSED', reason: 'INVALID_HOST_OBSERVATION' };
        }
        if (before.some(observed => observed.state === 'UNKNOWN')) {
          return { status: 'EFFECT_UNCERTAIN', effectId: checked.effectId,
            reason: 'UNRECONCILED_DOCUMENTS' };
        }
        if (github) {
          if (before.some(observed => observed.state === 'ABSENT')) {
            try {
              mutationAttempted = true;
              await ports.host.dispatchDocuments!(operations);
            } catch (error) {
              const reason = error instanceof Error ? error.message : '';
              const verifiedDenial = 'GITHUB_PRE_DISPATCH_DENIED:';
              if (reason.startsWith(verifiedDenial)) {
                const cause = reason.slice(verifiedDenial.length);
                if (['GITHUB_PRINCIPAL_MISMATCH', 'GITHUB_PROJECT_PERMISSION_DENIED',
                  'GITHUB_PRINCIPAL_UNVERIFIED', 'GITHUB_PROJECT_IDENTITY_MISMATCH']
                  .includes(cause)) {
                  return { status: 'REFUSED', reason: cause };
                }
              }
              // All other errors may have occurred after provider dispatch.
              return { status: 'EFFECT_UNCERTAIN', effectId: checked.effectId,
                reason: 'DISPATCH_RESULT_UNKNOWN' };
            }
          }
        } else {
          for (let index = 0; index < operations.length; index++) {
            if (before[index].state === 'MATCH') continue;
            try {
              mutationAttempted = true;
              await ports.host.dispatch(operations[index]);
            } catch {
              return { status: 'EFFECT_UNCERTAIN', effectId: checked.effectId,
                reason: 'DISPATCH_RESULT_UNKNOWN' };
            }
            const observed = await ports.host.inspect(operations[index]);
            if (!validObservation(observed, operations[index]) || observed.state !== 'MATCH') {
              return { status: 'EFFECT_UNCERTAIN', effectId: checked.effectId,
                reason: 'READBACK_NOT_CONFIRMED' };
            }
          }
        }
        // Final source-system readback after every effect.
        const final = await inspectPair();
        if (!observedPair(final) || final.some(observed => observed.state !== 'MATCH')) {
          return { status: 'EFFECT_UNCERTAIN', effectId: checked.effectId,
            reason: 'READBACK_NOT_CONFIRMED' };
        }
        const documents = final.map((observed, index) => ({
          path: operations[index].file.path, sha256: operations[index].file.sha256,
          evidenceRef: observed.evidenceRef,
        }));
        return { status: 'DOCUMENTS_OBSERVED', scope: 'WORK_BRANCH_ONLY',
          missionId: checked.missionId, effectId: checked.effectId,
          workBranch: checked.workBranch, documents,
          remainingActionIds: [...checked.retainedActionIds] };
      } catch (error) {
        // Authentication or protected-branch refusal before any dispatch is a
        // concrete denial, not an uncertain mutation. After dispatch, never
        // infer absence or success from a lost provider response.
        const reason = error instanceof Error ? error.message : '';
        if (!mutationAttempted && (
          reason === 'GITHUB_AUTHORIZATION_DENIED' ||
          reason === 'GITHUB_PROTECTED_BRANCH' ||
          reason === 'GITHUB_SOURCE_NOT_FOUND' ||
          reason === 'GITHUB_PRINCIPAL_UNVERIFIED' ||
          reason === 'GITHUB_PRINCIPAL_MISMATCH' ||
          reason === 'GITHUB_PROJECT_IDENTITY_MISMATCH' ||
          reason === 'GITHUB_PROJECT_PERMISSION_DENIED' ||
          reason === 'GITHUB_USER_GRANT_MISMATCH')) {
          return { status: 'REFUSED', reason };
        }
        return { status: 'EFFECT_UNCERTAIN', effectId: proposal.effectId,
          reason: 'SOURCE_OR_HOST_EVIDENCE_UNAVAILABLE' };
      } finally {
        inFlight.delete(key);
      }
    }
    if (proposal.operation === 'ADMIT_DOCUMENT_UPDATE') {
      // Only a protected route admission; this branch never calls Host.dispatch.
      const ps02 = 'workflows/project-start/02-architecture-authoring-review.md';
      const update = 'workflows/authoritative-document-update.md';
      if (mission.workflowPath !== ps02 || proposal.workflowPath !== update) {
        return { status: 'REJECTED', reason: 'ROUTE_NOT_ADMITTED' };
      }
      if (!nonblank(mission.id) || !nonblank(mission.releaseId)) {
        return { status: 'REJECTED', reason: 'INVALID_INPUT' };
      }
      try {
        const [source, context] = await Promise.all([
          ports.source.load(mission.releaseId, update),
          ports.context.current(mission.id),
        ]);
        return checkProjectStart02DocumentUpdateAdmission({
          mission, proposal, observedTarget: context.observedTarget,
          establishedActionIds: context.establishedActionIds,
          reviewReturn: context.reviewReturn,
          repositoryBinding: context.repositoryBinding,
          authorities: context.authorities, updateSource: source,
        });
      } catch {
        return { status: 'REJECTED', reason: 'SOURCE_MISMATCH' };
      }
    }
    if (proposal.operation === 'TRANSITION') {
      const ps01 = 'workflows/project-start/01-pre-architecture-research.md';
      const ps02 = 'workflows/project-start/02-architecture-authoring-review.md';
      const update = 'workflows/authoritative-document-update.md';
      const isPs01Entry = mission.workflowPath === ps01 && proposal.workflowPath === ps02;
      const isPs02Return = mission.workflowPath === ps02 && proposal.workflowPath === update;
      if (!isPs01Entry && !isPs02Return) {
        return { status: 'REJECTED', reason: 'ROUTE_NOT_ADMITTED' };
      }
      if (!nonblank(mission.id) || !nonblank(mission.releaseId) ||
          !nonblank(mission.workflowPath) || !nonblank(proposal.workflowPath) ||
          !nonblank(proposal.releaseId)) {
        return { status: 'REJECTED', reason: 'INVALID_INPUT' };
      }
      try {
        const [fromSource, toSource, context] = await Promise.all([
          ports.source.load(mission.releaseId, mission.workflowPath),
          ports.source.load(mission.releaseId, proposal.workflowPath),
          ports.context.current(mission.id),
        ]);
        const shared = {
          mission, proposal, observedTarget: context.observedTarget,
          establishedActionIds: context.establishedActionIds,
          stageExit: context.stageExit,
        };
        return isPs01Entry
          ? checkProjectStart02Entry({
              ...shared, ps01Source: fromSource, ps02Source: toSource,
            })
          : checkProjectStart02ReviewReturn({
              ...shared, ps02Source: fromSource, updateSource: toSource,
              architecturePath: context.architecturePath,
              parentAdmission: context.parentAdmission,
            });
      } catch {
        return { status: 'REJECTED', reason: 'SOURCE_MISMATCH' };
      }
    }
    if (proposal.operation !== 'WRITE' || !nonblank(proposal.effectId) ||
        !nonblank(mission.id) || !nonblank(mission.releaseId) ||
        !nonblank(mission.workflowPath) || !nonblank(proposal.workflowPath) ||
        !nonblank(proposal.missionId)) {
      return { status: 'REFUSED', reason: 'UNSUPPORTED_EFFECT' };
    }
    // No protected Project Start, Re-entry, teardown or inspection bypass.
    if (mission.workflowPath !== 'workflows/next-task.md' ||
        proposal.workflowPath !== mission.workflowPath) {
      return { status: 'REFUSED', reason: 'ROUTE_NOT_ADMITTED' };
    }

    // This is a per-executor concurrency guard, not durable effect history.
    const key = JSON.stringify([mission.target, proposal.effectId]);
    if (inFlight.has(key)) {
      return { status: 'REFUSED', reason: 'EFFECT_IN_FLIGHT' };
    }
    inFlight.add(key);
    try {
      // The model cannot submit pinned hashes, established actions or grants.
      const [source, context] = await Promise.all([
        ports.source.load(mission.releaseId, mission.workflowPath),
        ports.context.current(mission.id),
      ]);
      const checked = await checkUnitAdmissionPreflight({
        mission,
        proposal,
        pinnedSource: source.pinnedSource,
        observedSource: source.observedSource,
        observedTarget: context.observedTarget,
        establishedActionIds: context.establishedActionIds,
        authorities: context.authorities,
      });
      if (checked.status !== 'PRECHECK_PASSED' || checked.operation !== 'WRITE' ||
          checked.target.provider === 'local-folder' || !nonblank(checked.effectId) || !checked.file) {
        return { status: 'REFUSED', reason: checked.status === 'REJECTED'
          ? checked.reason : 'UNSUPPORTED_EFFECT' };
      }
      // For GitHub, the selected non-baseline branch is part of the
      // trusted effect scope. Caller request fields cannot supply this grant.
      const grants = context.authorities;
      const workBranch = context.workBranch;
      const branchAuthorized = nonblank(workBranch) && record(grants) &&
        ['user', 'project', 'host'].every(owner => {
          const grant = grants[owner];
          return record(grant) && grant.workBranch === workBranch;
        });
      if (checked.target.provider === 'github' && !branchAuthorized) {
        return { status: 'REFUSED', reason: 'WORK_BRANCH_AUTHORITY_MISMATCH' };
      }

      const operation: BoundHostOperation = {
        target: { ...checked.target },
        missionId: checked.missionId,
        releaseId: checked.releaseId,
        workflowPath: checked.workflowPath,
        effectId: checked.effectId,
        expectedRevision: checked.target.revision,
        ...(checked.target.provider === 'github'
          ? { workBranch: workBranch as string } : {}),
        file: { ...checked.file },
      };
      const before = await ports.host.inspect(operation);
      if (!validObservation(before, operation)) {
        return { status: 'REFUSED', reason: 'INVALID_HOST_OBSERVATION' };
      }
      if (before.state === 'UNKNOWN') {
        return { status: 'EFFECT_UNCERTAIN', effectId: operation.effectId, reason: 'UNRECONCILED_EFFECT' };
      }
      if (before.state === 'MATCH') {
        return completeObserved(operation, checked.retainedActionIds,
          'ALREADY_PRESENT', before.evidenceRef);
      }

      // Only this code path invokes Host.dispatch, after all previous guards.
      // A missing response is not evidence that no write occurred.
      try {
        await ports.host.dispatch(operation);
      } catch (error) {
        const reason = error instanceof Error ? error.message : '';
        if (reason.startsWith('GITHUB_PRE_DISPATCH_DENIED:')) {
          const denied = reason.slice('GITHUB_PRE_DISPATCH_DENIED:'.length);
          if (['GITHUB_PRINCIPAL_MISMATCH', 'GITHUB_PROJECT_PERMISSION_DENIED',
            'GITHUB_PRINCIPAL_UNVERIFIED', 'GITHUB_PROJECT_IDENTITY_MISMATCH']
            .includes(denied)) {
            return { status: 'REFUSED', reason: denied };
          }
        }
        return { status: 'EFFECT_UNCERTAIN', effectId: operation.effectId, reason: 'DISPATCH_RESULT_UNKNOWN' };
      }
      let after: HostEffectObservation;
      try {
        after = await ports.host.inspect(operation);
      } catch {
        return { status: 'EFFECT_UNCERTAIN', effectId: operation.effectId, reason: 'READBACK_NOT_CONFIRMED' };
      }
      if (!validObservation(after, operation) || after.state !== 'MATCH') {
        return { status: 'EFFECT_UNCERTAIN', effectId: operation.effectId, reason: 'READBACK_NOT_CONFIRMED' };
      }
      return completeObserved(operation, checked.retainedActionIds,
        'DISPATCHED', after.evidenceRef);
    } catch {
      // A thrown port is never an authorization/acceptance signal.
      return { status: 'REFUSED', reason: 'EVIDENCE_UNAVAILABLE' };
    } finally {
      inFlight.delete(key);
    }
  };
}


/** Initial empty Local Git commit is a distinct protected effect before any
 * revision-bound file operation. It never admits PS05, reviewed-document
 * materialization, repository creation at an arbitrary path or protected merge.
 */
export type LocalGitInitialHeadOperation = Readonly<{
  operation: 'INITIALIZE_LOCAL_GIT';
  root: string;
  branch: 'main';
  missionId: string;
  releaseId: string;
  reviewEvidenceRef: string;
  effectId: string;
  authorName: string;
  authorEmail: string;
}>;

export type LocalGitInitialHeadObservation = Readonly<{
  root: string;
  branch: 'main';
  effectId: string;
  state: 'ABSENT' | 'MATCH' | 'UNKNOWN';
  revision?: string;
  evidenceRef?: string;
}>;

export function createCoreLocalGitBootstrapExecutor(ports: Pick<CoreExecutionPorts, 'source' | 'context'> & {
  host: {
    root: string;
    inspect(operation: LocalGitInitialHeadOperation): Promise<LocalGitInitialHeadObservation>;
    dispatch(operation: LocalGitInitialHeadOperation): Promise<void>;
  };
}) {
  const inFlight = new Set<string>();
  const ps02Path = 'workflows/project-start/02-architecture-authoring-review.md';

  const validObservation = (observed: unknown, op: LocalGitInitialHeadOperation) =>
    record(observed) &&
    observed.root === op.root && observed.branch === 'main' &&
    observed.effectId === op.effectId &&
    (observed.state === 'ABSENT' || observed.state === 'UNKNOWN' ||
      (observed.state === 'MATCH' &&
       typeof observed.revision === 'string' && /^[a-f0-9]{40}$/.test(observed.revision) &&
       typeof observed.evidenceRef === 'string' &&
       observed.evidenceRef === 'git:' + observed.revision + ':initial-empty:' + op.effectId));

  return async function bootstrap(request: unknown) {
    if (!record(request) || request.operation !== 'INITIALIZE_LOCAL_GIT' ||
        !record(request.mission) || !nonblank(request.effectId) ||
        !/^[A-Za-z0-9][A-Za-z0-9._:-]{0,95}$/.test(request.effectId)) {
      return { status: 'REFUSED', reason: 'INVALID_BOOTSTRAP_REQUEST' } as const;
    }
    const mission = request.mission;
    if (mission.trigger !== 'RUN_MISSION' || !nonblank(mission.id) ||
        !nonblank(mission.objective) || !nonblank(mission.releaseId) ||
        mission.workflowPath !== ps02Path || !record(mission.target) ||
        mission.target.provider !== 'new-project' || !nonblank(mission.target.intent)) {
      return { status: 'REFUSED', reason: 'BOOTSTRAP_ROUTE_NOT_ADMITTED' } as const;
    }
    const key = mission.id + ':' + request.effectId;
    if (inFlight.has(key)) {
      return { status: 'REFUSED', reason: 'EFFECT_IN_FLIGHT' } as const;
    }
    inFlight.add(key);
    try {
      const source = await ports.source.load(mission.releaseId, ps02Path)
        .catch(() => null);
      if (!source) {
        return { status: 'REFUSED', reason: 'SOURCE_MISMATCH' } as const;
      }
      const context = await ports.context.current(mission.id);
      if (!record(source.pinnedSource) ||
          source.pinnedSource.releaseId !== mission.releaseId ||
          source.pinnedSource.path !== ps02Path ||
          (await verifyWorkflowSourceBytes(source.pinnedSource, source.observedSource)).status !== 'MATCH') {
        return { status: 'REFUSED', reason: 'SOURCE_MISMATCH' } as const;
      }
      const review = context.reviewReturn;
      const scope = context.localBootstrap;
      const actions = context.establishedActionIds;
      const authorities = context.authorities;
      if (!record(context.observedTarget) ||
          context.observedTarget.provider !== 'new-project' ||
          context.observedTarget.intent !== mission.target.intent ||
          !record(review) || review.status !== 'RETURN_VERIFIED' ||
          review.scope !== 'PROJECT_START_02_REVIEW' ||
          review.workflowPath !== ps02Path ||
          review.nextContract !== 'workflows/authoritative-document-update.md' ||
          !record(review.architecture) ||
          !nonblank(review.architecture.path) ||
          typeof review.architecture.sha256 !== 'string' ||
          !/^[a-f0-9]{64}$/.test(review.architecture.sha256) ||
          review.missionId !== mission.id ||
          review.releaseId !== mission.releaseId ||
          !record(review.target) || review.target.provider !== 'new-project' ||
          review.target.intent !== mission.target.intent ||
          !nonblank(review.evidenceRef) ||
          !Array.isArray(review.actionEvidence) || !Array.isArray(actions) ||
          !actions.every(nonblank) || actions.length !== review.actionEvidence.length ||
          !review.actionEvidence.every((item: unknown, i: number) =>
            record(item) && item.id === actions[i] && nonblank(item.evidenceRef)) ||
          !record(scope) || scope.root !== ports.host.root ||
          scope.effectId !== request.effectId ||
          scope.reviewEvidenceRef !== review.evidenceRef ||
          scope.branch !== 'main' || !nonblank(scope.authorName) ||
          !nonblank(scope.authorEmail)) {
        return { status: 'REFUSED', reason: 'BOOTSTRAP_CONTEXT_MISMATCH' } as const;
      }
      const operation: LocalGitInitialHeadOperation = {
        operation: 'INITIALIZE_LOCAL_GIT',
        root: ports.host.root,
        branch: 'main',
        missionId: mission.id,
        releaseId: mission.releaseId,
        reviewEvidenceRef: review.evidenceRef,
        effectId: request.effectId,
        authorName: scope.authorName as string,
        authorEmail: scope.authorEmail as string,
      };
      const authorized = record(authorities) &&
        ['user', 'project', 'host'].every(owner => {
          const grant = authorities[owner];
          return record(grant) && grant.authorized === true &&
            grant.operation === operation.operation &&
            grant.root === operation.root && grant.branch === operation.branch &&
            grant.missionId === operation.missionId &&
            grant.releaseId === operation.releaseId &&
            grant.effectId === operation.effectId &&
            grant.reviewEvidenceRef === operation.reviewEvidenceRef &&
            grant.authorName === operation.authorName &&
            grant.authorEmail === operation.authorEmail;
        });
      if (!authorized) {
        return { status: 'REFUSED', reason: 'AUTHORITY_MISMATCH' } as const;
      }
      const before = await ports.host.inspect(operation);
      if (!validObservation(before, operation) || before.state === 'UNKNOWN') {
        return { status: 'EFFECT_UNCERTAIN', effectId: operation.effectId,
          reason: 'BOOTSTRAP_UNRECONCILED' } as const;
      }
      let disposition: 'ALREADY_PRESENT' | 'DISPATCHED' = 'ALREADY_PRESENT';
      if (before.state === 'ABSENT') {
        try {
          await ports.host.dispatch(operation);
        } catch {
          return { status: 'EFFECT_UNCERTAIN', effectId: operation.effectId,
            reason: 'BOOTSTRAP_DISPATCH_UNKNOWN' } as const;
        }
        disposition = 'DISPATCHED';
      }
      let after: LocalGitInitialHeadObservation;
      try {
        after = await ports.host.inspect(operation);
      } catch {
        return { status: 'EFFECT_UNCERTAIN', effectId: operation.effectId,
          reason: 'BOOTSTRAP_READBACK_UNCONFIRMED' } as const;
      }
      if (!validObservation(after, operation) || after.state !== 'MATCH' ||
          !after.revision || !after.evidenceRef) {
        return { status: 'EFFECT_UNCERTAIN', effectId: operation.effectId,
          reason: 'BOOTSTRAP_READBACK_UNCONFIRMED' } as const;
      }
      return {
        status: 'INITIAL_HEAD_OBSERVED',
        scope: 'LOCAL_GIT_BOOTSTRAP_ONLY',
        missionId: mission.id,
        effectId: operation.effectId,
        root: operation.root,
        branch: operation.branch,
        revision: after.revision,
        evidenceRef: after.evidenceRef,
        reviewEvidenceRef: operation.reviewEvidenceRef,
        disposition,
        remainingActionIds: [...actions] as string[],
      } as const;
    } catch {
      return { status: 'REFUSED', reason: 'BOOTSTRAP_EVIDENCE_UNAVAILABLE' } as const;
    } finally {
      inFlight.delete(key);
    }
  };
}


/** Worktree preparation is an admitted repository mutation, not document
 * materialization, an accepted Work Unit or an automatic baseline merge.
 */
export type LocalGitWorktreeOperation = Readonly<{
  operation: 'PREPARE_LOCAL_WORKTREE';
  root: string;
  worktreeRoot: string;
  branch: string;
  expectedRevision: string;
  missionId: string;
  releaseId: string;
  workflowPath: string;
  effectId: string;
}>;

export type LocalGitWorktreeObservation = Readonly<{
  root: string;
  worktreeRoot: string;
  branch: string;
  effectId: string;
  state: 'ABSENT' | 'MATCH' | 'UNKNOWN';
  revision?: string;
  evidenceRef?: string;
}>;

export function createCoreLocalGitWorktreeExecutor(ports: Pick<CoreExecutionPorts, 'source' | 'context'> & {
  host: {
    root: string;
    inspect(operation: LocalGitWorktreeOperation): Promise<LocalGitWorktreeObservation>;
    dispatch(operation: LocalGitWorktreeOperation): Promise<void>;
  };
}) {
  const inFlight = new Set<string>();
  const ps02 = 'workflows/project-start/02-architecture-authoring-review.md';
  const nextTask = 'workflows/next-task.md';
  const validObservation = (value: unknown, op: LocalGitWorktreeOperation) =>
    record(value) && value.root === op.root && value.worktreeRoot === op.worktreeRoot &&
    value.branch === op.branch && value.effectId === op.effectId &&
    (value.state === 'ABSENT' || value.state === 'UNKNOWN' ||
      (value.state === 'MATCH' && value.revision === op.expectedRevision &&
       value.evidenceRef === 'git:' + op.expectedRevision + ':worktree:' + op.branch));

  return async function prepare(request: unknown) {
    if (!record(request) || request.operation !== 'PREPARE_LOCAL_WORKTREE' ||
        !record(request.mission) || !nonblank(request.effectId) ||
        !/^[A-Za-z0-9][A-Za-z0-9._:-]{0,95}$/.test(request.effectId)) {
      return { status: 'REFUSED', reason: 'INVALID_WORKTREE_REQUEST' } as const;
    }
    const mission = request.mission;
    if (mission.trigger !== 'RUN_MISSION' || !nonblank(mission.id) ||
        !nonblank(mission.objective) || !nonblank(mission.releaseId) ||
        (mission.workflowPath !== ps02 && mission.workflowPath !== nextTask) ||
        !record(mission.target) || mission.target.provider !== 'local-git' ||
        typeof mission.target.root !== 'string' ||
        typeof mission.target.revision !== 'string' ||
        !/^[a-f0-9]{40}$/.test(mission.target.revision) ||
        mission.target.root !== ports.host.root) {
      return { status: 'REFUSED', reason: 'WORKTREE_ROUTE_NOT_ADMITTED' } as const;
    }
    const key = mission.id + ':' + request.effectId;
    if (inFlight.has(key)) {
      return { status: 'REFUSED', reason: 'EFFECT_IN_FLIGHT' } as const;
    }
    inFlight.add(key);
    try {
      const source = await ports.source.load(mission.releaseId, mission.workflowPath)
        .catch(() => null);
      if (!source || !record(source.pinnedSource) ||
          source.pinnedSource.releaseId !== mission.releaseId ||
          source.pinnedSource.path !== mission.workflowPath ||
          (await verifyWorkflowSourceBytes(source.pinnedSource, source.observedSource)).status !== 'MATCH') {
        return { status: 'REFUSED', reason: 'SOURCE_MISMATCH' } as const;
      }
      const context = await ports.context.current(mission.id);
      const target = context.observedTarget;
      const selected = context.localWorktree;
      const actions = context.establishedActionIds;
      if (!record(target) || target.provider !== 'local-git' ||
          target.root !== mission.target.root ||
          target.revision !== mission.target.revision ||
          !record(selected) || selected.root !== ports.host.root ||
          selected.expectedRevision !== mission.target.revision ||
          selected.effectId !== request.effectId ||
          !nonblank(selected.worktreeRoot) || !nonblank(selected.branch) ||
          !Array.isArray(actions) || !actions.every(nonblank)) {
        return { status: 'REFUSED', reason: 'WORKTREE_CONTEXT_MISMATCH' } as const;
      }
      if (mission.workflowPath === ps02) {
        // Repository-less PS02 review may enter this repository only through
        // the existing trusted binding, not a caller-provided positive claim.
        const review = context.reviewReturn;
        const binding = context.repositoryBinding;
        if (!record(review) || review.status !== 'RETURN_VERIFIED' ||
            review.scope !== 'PROJECT_START_02_REVIEW' ||
            review.missionId !== mission.id || review.releaseId !== mission.releaseId ||
            review.workflowPath !== ps02 ||
            review.nextContract !== 'workflows/authoritative-document-update.md' ||
            !record(review.target) || review.target.provider !== 'new-project' ||
            !nonblank(review.target.intent) || !nonblank(review.evidenceRef) ||
            !record(review.architecture) || !nonblank(review.architecture.path) ||
            typeof review.architecture.sha256 !== 'string' ||
            !/^[a-f0-9]{64}$/.test(review.architecture.sha256) ||
            !Array.isArray(review.actionEvidence) ||
            review.actionEvidence.length !== actions.length ||
            !review.actionEvidence.every((item: unknown, i: number) =>
              record(item) && item.id === actions[i] && nonblank(item.evidenceRef)) ||
            !record(binding) || binding.missionId !== mission.id ||
            binding.releaseId !== mission.releaseId ||
            binding.reviewEvidenceRef !== review.evidenceRef ||
            !nonblank(binding.baselineEvidenceRef) ||
            !record(binding.planningTarget) ||
            binding.planningTarget.provider !== 'new-project' ||
            binding.planningTarget.intent !== review.target.intent ||
            !record(binding.repositoryTarget) ||
            binding.repositoryTarget.provider !== 'local-git' ||
            binding.repositoryTarget.root !== mission.target.root ||
            binding.repositoryTarget.revision !== mission.target.revision) {
          return { status: 'REFUSED', reason: 'PS02_REPOSITORY_BINDING_REQUIRED' } as const;
        }
      }
      const op: LocalGitWorktreeOperation = {
        operation: 'PREPARE_LOCAL_WORKTREE',
        root: ports.host.root,
        worktreeRoot: selected.worktreeRoot as string,
        branch: selected.branch as string,
        expectedRevision: mission.target.revision as string,
        missionId: mission.id,
        releaseId: mission.releaseId,
        workflowPath: mission.workflowPath as string,
        effectId: request.effectId,
      };
      const grants = context.authorities;
      if (!record(grants) || !['user', 'project', 'host'].every(owner => {
        const grant = grants[owner];
        return record(grant) && grant.authorized === true &&
          grant.operation === op.operation && grant.root === op.root &&
          grant.worktreeRoot === op.worktreeRoot && grant.branch === op.branch &&
          grant.expectedRevision === op.expectedRevision &&
          grant.missionId === op.missionId && grant.releaseId === op.releaseId &&
          grant.workflowPath === op.workflowPath && grant.effectId === op.effectId;
      })) {
        return { status: 'REFUSED', reason: 'AUTHORITY_MISMATCH' } as const;
      }
      const before = await ports.host.inspect(op);
      if (!validObservation(before, op) || before.state === 'UNKNOWN') {
        return { status: 'EFFECT_UNCERTAIN', effectId: op.effectId,
          reason: 'WORKTREE_UNRECONCILED' } as const;
      }
      let disposition: 'DISPATCHED' | 'REUSED' = 'REUSED';
      if (before.state === 'ABSENT') {
        try {
          await ports.host.dispatch(op);
        } catch {
          return { status: 'EFFECT_UNCERTAIN', effectId: op.effectId,
            reason: 'WORKTREE_DISPATCH_UNKNOWN' } as const;
        }
        disposition = 'DISPATCHED';
      }
      let after: LocalGitWorktreeObservation;
      try {
        after = await ports.host.inspect(op);
      } catch {
        return { status: 'EFFECT_UNCERTAIN', effectId: op.effectId,
          reason: 'WORKTREE_READBACK_UNCONFIRMED' } as const;
      }
      if (!validObservation(after, op) || after.state !== 'MATCH' ||
          !after.evidenceRef || !after.revision) {
        return { status: 'EFFECT_UNCERTAIN', effectId: op.effectId,
          reason: 'WORKTREE_READBACK_UNCONFIRMED' } as const;
      }
      return { status: 'WORKTREE_OBSERVED',
        scope: 'ISOLATED_LOCAL_GIT_WORKTREE_ONLY',
        effectId: op.effectId, missionId: op.missionId,
        root: op.root, worktreeRoot: op.worktreeRoot, branch: op.branch,
        revision: after.revision, evidenceRef: after.evidenceRef,
        disposition, remainingActionIds: [...actions] as string[],
      } as const;
    } catch {
      return { status: 'REFUSED', reason: 'WORKTREE_EVIDENCE_UNAVAILABLE' } as const;
    } finally {
      inFlight.delete(key);
    }
  };
}


/** A work-unit commit is separate from file WRITE, worktree preparation and
 * baseline adoption. Used only by the optional native checkpoint route below.
 */
export type LocalGitCheckpointOperation = Readonly<{
  operation: 'COMMIT_LOCAL_WORK_UNIT';
  root: string;
  branch: string;
  expectedRevision: string;
  missionId: string;
  releaseId: string;
  workflowPath: string;
  effectId: string;
  authorName: string;
  authorEmail: string;
  files: readonly Readonly<{ path: string; sha256: string }>[];
}>;

export type LocalGitCheckpointObservation = Readonly<{
  root: string;
  branch: string;
  effectId: string;
  state: 'ABSENT' | 'MATCH' | 'UNKNOWN';
  revision?: string;
  parentRevision?: string;
  evidenceRef?: string;
}>;

/**
 * Native client route for one exact Local Git work-unit checkpoint.
 *
 * The selected client's own Git tool performs the protected effect: a single
 * compare-and-swap update of the work branch to a prepared, content-addressed
 * commit, followed by re-syncing only the selected index entries. Core admits
 * the exact command BEFORE the client dispatches it (Claude Code: Plugin
 * PreToolUse hook, which runs before the client's own permission flow and
 * whose deny is not overridden by allow rules). Core does NOT observe or
 * synthesize the user's decision: the client's native allow/deny still
 * follows admission and remains the user authority. No grant object is
 * created. Project policy checked here is mechanical only: exact repository,
 * non-baseline work branch, current revision, and a prepared single-parent
 * commit whose changed paths and blob digests equal the selected files.
 */
export type NativeLocalGitCheckpointRequest = Readonly<{
  missionId: string;
  effectId: string;
  workflowPath: string;
  branch: string;
  expectedRevision: string;
  commit: string;
}>;

const NATIVE_ID = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,95}$/;
const NATIVE_WORKFLOWS = new Set([
  'workflows/next-task.md', 'workflows/authoritative-document-update.md',
]);
const nativeRoot = (root: string) => root.replaceAll('\\', '/');

export type NativeLocalGitCheckpointShell = 'bash' | 'powershell';

export function nativeLocalGitCheckpointCommand(
  root: string, request: NativeLocalGitCheckpointRequest, paths: readonly string[],
  shell: NativeLocalGitCheckpointShell = 'bash',
) {
  const at = "'" + nativeRoot(root) + "'";
  const update = 'git -C ' + at + " update-ref -m '" +
    nativeLocalGitCheckpointReflog(request) + "' refs/heads/" +
    request.branch + ' ' + request.commit + ' ' + request.expectedRevision;
  const reset = 'git -C ' + at + ' reset -q ' + request.commit +
    ' -- ' + paths.map(path => "'" + path + "'").join(' ');
  // Keep the existing Claude Code/Git Bash form unchanged. Cursor on Windows
  // uses Windows PowerShell 5.1, which cannot parse Bash's && operator.
  // Both native commands fail before the second Git step on a nonzero exit.
  return shell === 'powershell'
    ? update + "; if ($LASTEXITCODE -ne 0) { throw 'spsuwi8 checkpoint update-ref failed' }; " +
      reset + "; if ($LASTEXITCODE -ne 0) { throw 'spsuwi8 checkpoint reset failed' }"
    : update + ' && ' + reset;
}

/** The reflog subject written by the canonical native ref update. */
export function nativeLocalGitCheckpointReflog(request: NativeLocalGitCheckpointRequest) {
  return 'spsuwi8 checkpoint mission=' + request.missionId + ' effect=' +
    request.effectId + ' workflow=' + request.workflowPath;
}

/** Strict parse both supported shell forms; admission regenerates exact bytes. */
export function parseNativeLocalGitCheckpointCommand(command: unknown) {
  if (typeof command !== 'string' || command.length > 8192) return null;
  const match = /^git -C '([^'\x00-\x1f]+)' update-ref -m 'spsuwi8 checkpoint mission=([A-Za-z0-9][A-Za-z0-9._:-]{0,95}) effect=([A-Za-z0-9][A-Za-z0-9._:-]{0,95}) workflow=(workflows\/[a-z0-9/.-]+\.md)' refs\/heads\/([A-Za-z0-9][A-Za-z0-9._/-]{0,199}) ([a-f0-9]{40}) ([a-f0-9]{40})(?: && git -C '\1' reset -q \6 -- '[^\x00-\x1f]+'|; if \(\$LASTEXITCODE -ne 0\) \{ throw 'spsuwi8 checkpoint update-ref failed' \}; git -C '\1' reset -q \6 -- '[^\x00-\x1f]+'; if \(\$LASTEXITCODE -ne 0\) \{ throw 'spsuwi8 checkpoint reset failed' \})$/.exec(command);
  if (!match) return null;
  return {
    root: match[1],
    request: {
      missionId: match[2], effectId: match[3], workflowPath: match[4],
      branch: match[5], commit: match[6], expectedRevision: match[7],
    } as NativeLocalGitCheckpointRequest,
  };
}

export function createCoreNativeLocalGitCheckpoint(ports: Pick<CoreExecutionPorts, 'source'> & {
  releaseId: string;
  shell?: NativeLocalGitCheckpointShell;
  host: {
    root: string;
    inspect(operation: LocalGitCheckpointOperation): Promise<LocalGitCheckpointObservation>;
    preparedScope(expectedRevision: string, commit: string): Promise<{
      files: { path: string; sha256: string }[]; authorName: string; authorEmail: string;
    } | null>;
    verifyPrepared(operation: LocalGitCheckpointOperation, commit: string): Promise<boolean>;
    selectedIndexMatchesHead(operation: LocalGitCheckpointOperation): Promise<boolean>;
    branchReflogSubject(branch: string): Promise<string | null>;
  };
}) {
  const refuse = (reason: string) => ({ status: 'REFUSED', reason,
    scope: 'NATIVE_LOCAL_GIT_CHECKPOINT', missionAccepted: false } as const);

  // Shared exact-effect binding for admission and return. Nothing here comes
  // from a grant or approval flag; scope is derived from Git objects only.
  async function bind(request: unknown) {
    if (!record(request) || !nonblank(request.missionId) ||
        !NATIVE_ID.test(request.missionId) || !nonblank(request.effectId) ||
        !NATIVE_ID.test(request.effectId) ||
        !NATIVE_WORKFLOWS.has(request.workflowPath as string) ||
        typeof request.expectedRevision !== 'string' ||
        !/^[a-f0-9]{40}$/.test(request.expectedRevision) ||
        typeof request.commit !== 'string' || !/^[a-f0-9]{40}$/.test(request.commit) ||
        !nonblank(request.branch) || /'/.test(ports.host.root) ||
        /[\x00-\x1f]/.test(ports.host.root)) {
      return { refused: refuse('INVALID_NATIVE_CHECKPOINT_REQUEST') } as const;
    }
    const req = request as unknown as NativeLocalGitCheckpointRequest;
    const source = await ports.source.load(ports.releaseId, req.workflowPath)
      .catch(() => null);
    if (!source || !record(source.pinnedSource) ||
        source.pinnedSource.releaseId !== ports.releaseId ||
        source.pinnedSource.path !== req.workflowPath ||
        (await verifyWorkflowSourceBytes(source.pinnedSource, source.observedSource)).status !== 'MATCH') {
      return { refused: refuse('SOURCE_MISMATCH') } as const;
    }
    const scope = await ports.host.preparedScope(req.expectedRevision, req.commit)
      .catch(() => null);
    if (!scope) return { refused: refuse('PREPARED_EFFECT_INVALID') } as const;
    const op: LocalGitCheckpointOperation = {
      operation: 'COMMIT_LOCAL_WORK_UNIT', root: ports.host.root,
      branch: req.branch, expectedRevision: req.expectedRevision,
      missionId: req.missionId, releaseId: ports.releaseId,
      workflowPath: req.workflowPath, effectId: req.effectId,
      authorName: scope.authorName, authorEmail: scope.authorEmail,
      files: scope.files.map(file => ({ path: file.path, sha256: file.sha256 })),
    };
    // The Host validates branch (never main/master/HEAD), paths, identity and
    // the exact checkpoint message against this same operation.
    if (!(await ports.host.verifyPrepared(op, req.commit).catch(() => false))) {
      return { refused: refuse('PREPARED_EFFECT_INVALID') } as const;
    }
    const command = nativeLocalGitCheckpointCommand(ports.host.root, req,
      op.files.map(file => file.path), ports.shell);
    return { req, op, command } as const;
  }

  const effect = (op: LocalGitCheckpointOperation, req: NativeLocalGitCheckpointRequest) => ({
    root: op.root, branch: op.branch, expectedRevision: op.expectedRevision,
    commit: req.commit, missionId: op.missionId, effectId: op.effectId,
    workflowPath: op.workflowPath, releaseId: op.releaseId,
    author: op.authorName + ' <' + op.authorEmail + '>', files: op.files,
  });

  /** Pre-dispatch admission. `command`, when given, must be the exact form. */
  async function admit(request: unknown, command?: unknown) {
    try {
      const bound = await bind(request);
      if ('refused' in bound) return bound.refused;
      const { req, op } = bound;
      if (command !== undefined && command !== bound.command) {
        return refuse('NATIVE_COMMAND_NOT_EXACT');
      }
      let observed: LocalGitCheckpointObservation;
      try {
        observed = await ports.host.inspect(op);
      } catch {
        return refuse('TARGET_UNVERIFIED');
      }
      if (observed.state === 'MATCH') {
        // Never dispatch the same effect twice; reconcile via return instead.
        return { ...refuse('EFFECT_ALREADY_PRESENT'), revision: observed.revision };
      }
      if (observed.state !== 'ABSENT') return refuse('TARGET_DRIFT_OR_UNRECONCILED');
      return {
        status: 'ADMITTED', scope: 'NATIVE_LOCAL_GIT_CHECKPOINT',
        command: bound.command, effect: effect(op, req),
        // The client's own allow/deny follows this admission; Core neither
        // observes nor substitutes it, and no grant object is created.
        nativeUserApproval: 'CLIENT_DECIDES_AFTER_ADMISSION_NOT_OBSERVED',
        hostExecutor: 'NATIVE_CLIENT_GIT_TOOL',
        missionAccepted: false,
      } as const;
    } catch {
      return refuse('NATIVE_ADMISSION_EVIDENCE_UNAVAILABLE');
    }
  }

  /**
   * Git source-system readback for the same effect; reconcile before any retry.
   * A matching ref, tree and reflog subject prove only the observed Git state
   * and the canonical command form. They do NOT prove that the hook admitted
   * that dispatch, that a human approved it, or that the Mission is accepted:
   * the reflog subject is text from the command itself.
   */
  async function observe(request: unknown) {
    try {
      const bound = await bind(request);
      if ('refused' in bound) return bound.refused;
      const { req, op } = bound;
      const observed = await ports.host.inspect(op).catch(() => null);
      if (!observed || observed.state === 'UNKNOWN') {
        return { status: 'EFFECT_UNCERTAIN', reason: 'TARGET_DRIFT_OR_UNRECONCILED',
          retry: 'RECONCILE_FIRST', missionAccepted: false } as const;
      }
      if (observed.state === 'ABSENT') {
        return { status: 'EFFECT_ABSENT', effect: effect(op, req),
          missionAccepted: false } as const;
      }
      if (observed.revision !== req.commit ||
          (await ports.host.branchReflogSubject(req.branch)) !==
            nativeLocalGitCheckpointReflog(req)) {
        return { status: 'EFFECT_UNCERTAIN', reason: 'EFFECT_NOT_FROM_CANONICAL_COMMAND',
          revision: observed.revision, retry: 'RECONCILE_FIRST',
          missionAccepted: false } as const;
      }
      if (!(await ports.host.selectedIndexMatchesHead(op))) {
        return { status: 'EFFECT_UNCERTAIN', reason: 'SELECTED_INDEX_NOT_SYNCED',
          revision: observed.revision, retry: 'RECONCILE_FIRST',
          missionAccepted: false } as const;
      }
      return {
        status: 'CHECKPOINT_OBSERVED', scope: 'LOCAL_GIT_COMMIT_ONLY',
        effect: effect(op, req), revision: observed.revision,
        evidenceRef: observed.evidenceRef,
        readback: 'GIT_SOURCE_SYSTEM_ONLY',
        coreAdmission: 'NOT_PROVEN_BY_READBACK',
        nativeUserApproval: 'NOT_OBSERVED',
        missionAccepted: false,
      } as const;
    } catch {
      return { status: 'EFFECT_UNCERTAIN', reason: 'RETURN_EVIDENCE_UNAVAILABLE',
        retry: 'RECONCILE_FIRST', missionAccepted: false } as const;
    }
  }

  return Object.freeze({ admit, observe });
}
