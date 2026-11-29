import { verifyWorkflowSourceBytes } from './source-receipt.js';

/**
 * Mechanical preflight for one GitHub-bound work unit. The caller MUST supply
 * pinnedSource and establishedActionIds from their actual trusted owners,
 * and observedTarget/permission claims from the actual Host/authority owners.
 * This pure function cannot authenticate those owners or dispatch an effect.
 */
export type GitHubTarget = Readonly<{ provider: 'github'; repository: string; revision: string }>;
export type LocalGitTarget = Readonly<{ provider: 'local-git'; root: string; revision: string }>;
export type ExecutionTarget = GitHubTarget | LocalGitTarget;
export type LocalFolderTarget = Readonly<{ provider: 'local-folder'; root: string }>;
/** null denotes observed absence at this exact project-relative path. */
export type FolderFileState = Readonly<{ path: string; sha256: string | null }>;
export type ProjectBaseline = ExecutionTarget | (LocalFolderTarget & { file?: FolderFileState });
/** Planning-only identity before a repository exists; never a Host/write target. */
export type ProjectStartPlanningTarget = Readonly<{ provider: 'new-project'; intent: string }>;
export type ProjectStartTarget = ProjectBaseline | ProjectStartPlanningTarget;
/** A single exact UTF-8 file effect. Host still owns canonical path and permission checks. */
export type ExactFileWrite = Readonly<{
  path: string;
  content: string;
  purpose: string;
  sha256: string;
  /** For an existing tracked file, the exact authorized old bytes. Omit for create-only. */
  previousSha256?: string;
}>;
export type UnitPreflight =
  | Readonly<{
      status: 'PRECHECK_PASSED';
      missionId: string;
      target: ProjectBaseline;
      releaseId: string;
      workflowPath: string;
      retainedActionIds: readonly string[];
      operation: 'READ' | 'WRITE';
      effectId?: string;
      file?: ExactFileWrite;
    }>
  | Readonly<{
      status: 'REJECTED';
      reason:
        | 'INVALID_INPUT'
        | 'CORE_NOT_ACTIVATED'
        | 'TARGET_MISMATCH'
        | 'SOURCE_MISMATCH'
        | 'REQUIRED_ACTION_MISMATCH'
        | 'AUTHORITY_MISMATCH';
    }>;

const record = (value: unknown): value is Record<string, unknown> =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

const nonblank = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

function target(value: unknown): value is ExecutionTarget {
  if (!record(value) || typeof value.revision !== 'string' ||
      !/^[a-f0-9]{40}$/.test(value.revision)) return false;
  if (value.provider === 'local-git') {
    return typeof value.root === 'string' && !value.root.includes('\0') &&
      (value.root.startsWith('/') || /^[A-Za-z]:[\\/]/.test(value.root));
  }
  if (value.provider !== 'github' || typeof value.repository !== 'string' ||
      !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(value.repository)) return false;
  const [owner, name] = value.repository.split('/');
  return owner !== '.' && owner !== '..' && name !== '.' && name !== '..';
}

export { target as isExecutionTarget };
export type RepositoryIdentity = Omit<GitHubTarget, 'revision'> | Omit<LocalGitTarget, 'revision'>;
export type ProjectIdentity = RepositoryIdentity | LocalFolderTarget;

export function sameRepositoryIdentity(a: ProjectIdentity, b: ProjectIdentity): boolean {
  return a.provider === 'github'
    ? b.provider === 'github' && a.repository === b.repository
    : b.provider === a.provider && a.root === b.root;
}

function sameTarget(a: ExecutionTarget, b: ExecutionTarget): boolean {
  return a.revision === b.revision && sameRepositoryIdentity(a, b);
}

export { sameTarget as sameExecutionTarget };

export function isFolderFileState(value: unknown): value is FolderFileState {
  return record(value) && Object.keys(value).length === 2 && nonblank(value.path) &&
    !/[\\:\0]/.test(value.path) && value.path.split('/').every(part =>
      part && part !== '.' && part !== '..' && part.toLowerCase() !== '.git') &&
    (value.sha256 === null || (typeof value.sha256 === 'string' && /^[a-f0-9]{64}$/.test(value.sha256)));
}

export function isProjectBaseline(value: unknown): value is ProjectBaseline {
  return target(value) || (record(value) && value.provider === 'local-folder' &&
    typeof value.root === 'string' && !value.root.includes('\0') &&
    (value.root.startsWith('/') || /^[A-Za-z]:[\\/]/.test(value.root)) &&
    !value.root.split(/[\\/]/).some(part => part === '.' || part === '..') &&
    Object.keys(value).every(key => ['provider', 'root', 'file'].includes(key)) &&
    (value.file === undefined || isFolderFileState(value.file)));
}

/** Only the two non-mutating PS01/PS02 routes can use this planning identity.
 * A carried report does not authenticate trusted context or stage-exit evidence.
 */
function projectStartTarget(value: unknown): value is ProjectStartTarget {
  if (isProjectBaseline(value)) return true;
  return record(value) && value.provider === 'new-project' &&
    nonblank(value.intent) && !value.intent.includes('\0') &&
    Object.keys(value).length === 2;
}

function sameProjectStartTarget(a: ProjectStartTarget, b: ProjectStartTarget): boolean {
  if (a.provider === 'new-project' || b.provider === 'new-project') {
    return a.provider === 'new-project' && b.provider === 'new-project' &&
      a.intent === b.intent;
  }
  if (a.provider === 'local-folder' || b.provider === 'local-folder') {
    return a.provider === 'local-folder' && b.provider === 'local-folder' && a.root === b.root &&
      a.file?.path === b.file?.path && a.file?.sha256 === b.file?.sha256;
  }
  return sameTarget(a, b);
}

function actionIds(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(nonblank) &&
    new Set(value).size === value.length;
}

function validFile(value: unknown): value is { path: string; content: string; purpose: string; previousSha256?: string } {
  if (!record(value) || typeof value.path !== 'string' ||
      typeof value.content !== 'string' || !nonblank(value.purpose) ||
      !/^[A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)*$/.test(value.path)) return false;
  const segments = value.path.split('/');
  return segments.every(segment =>
    segment !== '.' && segment !== '..' && segment.toLowerCase() !== '.git');
}

async function hashContent(content: string): Promise<string> {
  const digest = new Uint8Array(await globalThis.crypto.subtle.digest(
    'SHA-256', new TextEncoder().encode(content)));
  return Array.from(digest, value => value.toString(16).padStart(2, '0')).join('');
}

function matchingGrant(
  grant: unknown, expectedTarget: ExecutionTarget, effectId: string, file: ExactFileWrite,
): boolean {
  if (!record(grant) || !record(grant.file) || grant.authorized !== true ||
      grant.operation !== 'WRITE' || grant.effectId !== effectId ||
      !target(grant.target) || !sameTarget(grant.target, expectedTarget)) return false;
  return grant.file.path === file.path &&
    grant.file.purpose === file.purpose && grant.file.sha256 === file.sha256 &&
    grant.file.previousSha256 === file.previousSha256;
}

/**
 * A PRECHECK_PASSED result is NOT Core ADVANCE_ALLOWED, permission proof,
 * protected-route admission, a Host dispatch token, or accepted work.
 * Those checks must be composed with actual source-system owners before effects.
 */
export async function checkUnitAdmissionPreflight(input: unknown): Promise<UnitPreflight> {
  const reject = (reason: Extract<UnitPreflight, { status: 'REJECTED' }>['reason']): UnitPreflight =>
    ({ status: 'REJECTED', reason });
  if (!record(input) || !record(input.mission) || !record(input.proposal) ||
      !record(input.pinnedSource) || !record(input.observedSource) ||
      !isProjectBaseline(input.observedTarget) || !actionIds(input.establishedActionIds)) {
    return reject('INVALID_INPUT');
  }
  const { mission, proposal, pinnedSource, observedSource } = input;
  if (!nonblank(mission.id) || !nonblank(mission.objective) || !isProjectBaseline(mission.target) ||
      !nonblank(mission.releaseId) || !nonblank(mission.workflowPath) ||
      !nonblank(proposal.missionId) || !isProjectBaseline(proposal.target) ||
      !nonblank(proposal.releaseId) || !nonblank(proposal.workflowPath) ||
      !actionIds(proposal.retainedActionIds) ||
      (proposal.operation !== 'READ' && proposal.operation !== 'WRITE')) {
    return reject('INVALID_INPUT');
  }
  if (mission.trigger !== 'RUN_MISSION') return reject('CORE_NOT_ACTIVATED');
  if (!sameProjectStartTarget(mission.target, input.observedTarget) ||
      !sameProjectStartTarget(mission.target, proposal.target) || proposal.missionId !== mission.id) {
    return reject('TARGET_MISMATCH');
  }
  if (!nonblank(pinnedSource.releaseId) || !nonblank(pinnedSource.path) ||
      mission.releaseId !== pinnedSource.releaseId || mission.workflowPath !== pinnedSource.path ||
      proposal.releaseId !== pinnedSource.releaseId || proposal.workflowPath !== pinnedSource.path) {
    return reject('SOURCE_MISMATCH');
  }

  const source = await verifyWorkflowSourceBytes(pinnedSource, observedSource);
  if (source.status !== 'MATCH') return reject('SOURCE_MISMATCH');
  const established = input.establishedActionIds;
  const retained = proposal.retainedActionIds;
  if (established.length !== retained.length ||
      established.some((id, index) => id !== retained[index])) {
    return reject('REQUIRED_ACTION_MISMATCH');
  }

  let file: ExactFileWrite | undefined;
  if (proposal.operation === 'WRITE') {
    if (!target(mission.target) || !validFile(proposal.file)) return reject('INVALID_INPUT');
    if (proposal.file.previousSha256 !== undefined &&
        (typeof proposal.file.previousSha256 !== 'string' ||
          !/^[a-f0-9]{64}$/.test(proposal.file.previousSha256))) {
      return reject('INVALID_INPUT');
    }
    // Capture immutable primitives; neither a mutable caller object nor a
    // caller-provided digest may change the authorized payload after checking.
    file = {
      path: proposal.file.path,
      content: proposal.file.content,
      purpose: proposal.file.purpose,
      sha256: await hashContent(proposal.file.content),
      ...(proposal.file.previousSha256 === undefined
        ? {} : { previousSha256: proposal.file.previousSha256 }),
    };
    if (file.previousSha256 === file.sha256) return reject('INVALID_INPUT');
    if (!nonblank(proposal.effectId) || !record(input.authorities) ||
        !matchingGrant(input.authorities.user, mission.target, proposal.effectId, file) ||
        !matchingGrant(input.authorities.project, mission.target, proposal.effectId, file) ||
        !matchingGrant(input.authorities.host, mission.target, proposal.effectId, file)) {
      return reject('AUTHORITY_MISMATCH');
    }
  } else if (proposal.effectId !== undefined || proposal.file !== undefined) {
    return reject('INVALID_INPUT');
  }
  return {
    status: 'PRECHECK_PASSED',
    missionId: mission.id,
    target: structuredClone(mission.target),
    releaseId: pinnedSource.releaseId,
    workflowPath: pinnedSource.path,
    retainedActionIds: [...established],
    operation: proposal.operation,
    ...(file ? { effectId: proposal.effectId as string, file } : {}),
  };
}


/** First protected Project Start entry only. Project/AI semantic PS01 acceptance
 * is supplied by the integration, not inferred or asserted by a request.
 * This check does not admit PS02 materialization or any Host effect.
 */
export type ProtectedEntryResult =
  | Readonly<{ status: 'REJECTED'; reason:
      'INVALID_INPUT' | 'ROUTE_NOT_ADMITTED' | 'CORE_NOT_ACTIVATED' |
      'TARGET_MISMATCH' | 'SOURCE_MISMATCH' | 'REQUIRED_ACTION_MISMATCH' |
      'UPSTREAM_NOT_ACCEPTED' }>
  | Readonly<{ status: 'ROUTE_ADMITTED'; scope: 'PROJECT_START_02_ENTRY';
      missionId: string; target: ProjectStartTarget; releaseId: string;
      from: string; to: string; evidenceRef: string }>;

export const ps01 = 'workflows/project-start/01-pre-architecture-research.md';
export const ps02 = 'workflows/project-start/02-architecture-authoring-review.md';

export async function checkProjectStart02Entry(input: unknown): Promise<ProtectedEntryResult> {
  const reject = (reason: Extract<ProtectedEntryResult, { status: 'REJECTED' }>['reason']):
    ProtectedEntryResult => ({ status: 'REJECTED', reason });
  if (!record(input) || !record(input.mission) || !record(input.proposal) ||
      !projectStartTarget(input.observedTarget) || !actionIds(input.establishedActionIds)) {
    return reject('INVALID_INPUT');
  }
  const { mission, proposal } = input;
  if (!nonblank(mission.id) || !nonblank(mission.objective) ||
      !nonblank(mission.releaseId) || !nonblank(mission.workflowPath) ||
      !projectStartTarget(mission.target) || !nonblank(proposal.missionId) ||
      !nonblank(proposal.workflowPath) || !nonblank(proposal.releaseId) ||
      !projectStartTarget(proposal.target) || !actionIds(proposal.retainedActionIds) ||
      proposal.operation !== 'TRANSITION' || proposal.file !== undefined ||
      proposal.effectId !== undefined) return reject('INVALID_INPUT');
  if (mission.trigger !== 'RUN_MISSION') return reject('CORE_NOT_ACTIVATED');
  if (mission.workflowPath !== ps01 || proposal.workflowPath !== ps02) {
    return reject('ROUTE_NOT_ADMITTED');
  }
  if (mission.id !== proposal.missionId || !sameProjectStartTarget(mission.target, proposal.target) ||
      !sameProjectStartTarget(mission.target, input.observedTarget)) return reject('TARGET_MISMATCH');
  if (mission.releaseId !== proposal.releaseId) return reject('SOURCE_MISMATCH');
  const ids = input.establishedActionIds;
  const retained = proposal.retainedActionIds as string[]; // narrowed by actionIds above
  if (ids.length !== retained.length ||
      ids.some((id, i) => id !== retained[i])) {
    return reject('REQUIRED_ACTION_MISMATCH');
  }
  if (!record(input.ps01Source) || !record(input.ps02Source) ||
      !record(input.ps01Source.pinnedSource) || !record(input.ps02Source.pinnedSource)) {
    return reject('SOURCE_MISMATCH');
  }
  for (const [path, source] of [[ps01, input.ps01Source], [ps02, input.ps02Source]] as const) {
    const pinned = source.pinnedSource;
    if (!record(pinned) || pinned.releaseId !== mission.releaseId || pinned.path !== path ||
        (await verifyWorkflowSourceBytes(pinned, source.observedSource)).status !== 'MATCH') {
      return reject('SOURCE_MISMATCH');
    }
  }

  const exit = input.stageExit;
  if (!record(exit) || exit.status !== 'ACCEPTED' ||
      !nonblank(exit.evidenceRef) || !projectStartTarget(exit.target) ||
      !sameProjectStartTarget(exit.target, mission.target) ||
      exit.missionId !== mission.id || exit.releaseId !== mission.releaseId ||
      exit.workflowPath !== ps01 || !Array.isArray(exit.actions) ||
      exit.actions.length !== ids.length ||
      !exit.actions.every((item: unknown, i: number) =>
        record(item) && item.id === ids[i] &&
        nonblank(item.evidenceRef))) return reject('UPSTREAM_NOT_ACCEPTED');
  return { status: 'ROUTE_ADMITTED', scope: 'PROJECT_START_02_ENTRY',
    missionId: mission.id, target: structuredClone(mission.target),
    releaseId: mission.releaseId, from: ps01, to: ps02,
    evidenceRef: exit.evidenceRef };
}


/** PS02 returns reviewed content identities to Core; it does not grant repository
 * mutation, select a restart verdict or invoke Authoritative Document Update.
 * Review semantics and restart applicability originate in the trusted context.
 */
export type ProjectStart02ReviewReturn =
  | Readonly<{ status: 'REJECTED'; reason:
      'INVALID_INPUT' | 'ROUTE_NOT_ADMITTED' | 'CORE_NOT_ACTIVATED' |
      'TARGET_MISMATCH' | 'SOURCE_MISMATCH' | 'REQUIRED_ACTION_MISMATCH' |
      'UPSTREAM_NOT_REVIEWED' | 'INVALID_REVIEWED_DOCUMENTS' |
      'PARENT_ADMISSION_MISSING' }>
  | Readonly<{ status: 'RETURN_VERIFIED'; scope: 'PROJECT_START_02_REVIEW';
      missionId: string; target: ProjectStartTarget; releaseId: string;
      workflowPath: string; nextContract: string; evidenceRef: string;
      architecture: Readonly<{ path: string; sha256: string }>;
      blueprint?: Readonly<{ path: string; sha256: string }>;
      actionEvidence: readonly Readonly<{ id: string; evidenceRef: string }>[] }>;

export const documentUpdatePath = 'workflows/authoritative-document-update.md';

function reviewedDocumentShape(value: unknown): value is {
  path: string; content: string; sha256: string
} {
  if (!record(value) || !nonblank(value.path) ||
      !/^[A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)*\.md$/.test(value.path) ||
      value.path.split('/').some(part => part === '.' || part === '..' || part.toLowerCase() === '.git') ||
      !nonblank(value.content) || typeof value.sha256 !== 'string' ||
      !/^[a-f0-9]{64}$/.test(value.sha256)) return false;
  return true;
}

export async function checkProjectStart02ReviewReturn(input: unknown): Promise<ProjectStart02ReviewReturn> {
  const reject = (reason: Extract<ProjectStart02ReviewReturn, { status: 'REJECTED' }>['reason']):
    ProjectStart02ReviewReturn => ({ status: 'REJECTED', reason });
  if (!record(input) || !record(input.mission) || !record(input.proposal) ||
      !projectStartTarget(input.observedTarget) || !actionIds(input.establishedActionIds)) {
    return reject('INVALID_INPUT');
  }
  const { mission, proposal } = input;
  if (!nonblank(mission.id) || !nonblank(mission.objective) ||
      !nonblank(mission.releaseId) || !nonblank(mission.workflowPath) ||
      !projectStartTarget(mission.target) || !nonblank(proposal.missionId) ||
      !nonblank(proposal.workflowPath) || !nonblank(proposal.releaseId) ||
      !projectStartTarget(proposal.target) || !actionIds(proposal.retainedActionIds) ||
      proposal.operation !== 'TRANSITION' || proposal.file !== undefined ||
      proposal.effectId !== undefined) return reject('INVALID_INPUT');
  if (mission.trigger !== 'RUN_MISSION') return reject('CORE_NOT_ACTIVATED');
  if (mission.workflowPath !== ps02 || proposal.workflowPath !== documentUpdatePath) {
    return reject('ROUTE_NOT_ADMITTED');
  }
  if (mission.id !== proposal.missionId ||
      !sameProjectStartTarget(mission.target, input.observedTarget) ||
      !sameProjectStartTarget(mission.target, proposal.target)) return reject('TARGET_MISMATCH');
  if (mission.releaseId !== proposal.releaseId) return reject('SOURCE_MISMATCH');
  const ids = input.establishedActionIds;
  const retained = proposal.retainedActionIds as string[];
  if (ids.length !== retained.length || ids.some((id, i) => id !== retained[i])) {
    return reject('REQUIRED_ACTION_MISMATCH');
  }
  if (!record(input.ps02Source) || !record(input.updateSource) ||
      !record(input.ps02Source.pinnedSource) || !record(input.updateSource.pinnedSource)) {
    return reject('SOURCE_MISMATCH');
  }
  for (const [path, source] of [[ps02, input.ps02Source], [documentUpdatePath, input.updateSource]] as const) {
    const pinned = source.pinnedSource;
    if (!record(pinned) || pinned.releaseId !== mission.releaseId ||
        pinned.path !== path ||
        (await verifyWorkflowSourceBytes(pinned, source.observedSource)).status !== 'MATCH') {
      return reject('SOURCE_MISMATCH');
    }
  }
  // Preserve the first protected entry across the PS02 child return.
  // This must originate in the trusted current context, not the request.
  const parent = input.parentAdmission;
  if (!record(parent) || parent.status !== 'ROUTE_ADMITTED' ||
      parent.scope !== 'PROJECT_START_02_ENTRY' ||
      parent.missionId !== mission.id || parent.releaseId !== mission.releaseId ||
      parent.from !== ps01 || parent.to !== ps02 ||
      !projectStartTarget(parent.target) || !sameProjectStartTarget(parent.target, mission.target) ||
      !nonblank(parent.evidenceRef)) {
    return reject('PARENT_ADMISSION_MISSING');
  }
  const exit = input.stageExit;
  if (!record(exit) || exit.status !== 'REVIEWED' ||
      !nonblank(exit.evidenceRef) || !projectStartTarget(exit.target) ||
      !sameProjectStartTarget(exit.target, mission.target) ||
      exit.missionId !== mission.id || exit.releaseId !== mission.releaseId ||
      exit.workflowPath !== ps02 || exit.nextContract !== proposal.workflowPath ||
      !Array.isArray(exit.actions) || exit.actions.length !== ids.length ||
      !exit.actions.every((item: unknown, i: number) =>
        record(item) && item.id === ids[i] &&
        nonblank(item.evidenceRef))) return reject('UPSTREAM_NOT_REVIEWED');
  if (!reviewedDocumentShape(exit.architecture) ||
      !nonblank(input.architecturePath) ||
      exit.architecture.path !== input.architecturePath ||
      (await hashContent(exit.architecture.content)) !== exit.architecture.sha256) {
    return reject('INVALID_REVIEWED_DOCUMENTS');
  }
  const blueprint = exit.blueprint;
  if (blueprint !== undefined && (
      !reviewedDocumentShape(blueprint) ||
      blueprint.path === exit.architecture.path ||
      (await hashContent(blueprint.content)) !== blueprint.sha256 ||
      !blueprint.content.includes(exit.architecture.path) ||
      !blueprint.content.includes(exit.architecture.sha256) ||
      !/non-authoritative/i.test(blueprint.content))) {
    return reject('INVALID_REVIEWED_DOCUMENTS');
  }
  return { status: 'RETURN_VERIFIED', scope: 'PROJECT_START_02_REVIEW',
    missionId: mission.id, target: structuredClone(mission.target),
    releaseId: mission.releaseId, workflowPath: ps02,
    nextContract: exit.nextContract as string, evidenceRef: exit.evidenceRef,
    architecture: { path: exit.architecture.path, sha256: exit.architecture.sha256 },
    ...(blueprint === undefined ? {} :
      { blueprint: { path: blueprint.path, sha256: blueprint.sha256 } }),
    actionEvidence: exit.actions.map((item: { id: string; evidenceRef: string }) =>
      ({ id: item.id, evidenceRef: item.evidenceRef })) };
}


/** Protected PS02 project-materialization entry: a route decision, never a
 * document write, merge, or post-sync acceptance. Trustworthy review and grant
 * provenance remain responsibilities of the integrating project/Host.
 */
export type ProjectStart02DocumentUpdateAdmission =
  | Readonly<{ status: 'REJECTED'; reason:
      'INVALID_INPUT' | 'ROUTE_NOT_ADMITTED' | 'CORE_NOT_ACTIVATED' |
      'TARGET_MISMATCH' | 'SOURCE_MISMATCH' | 'REQUIRED_ACTION_MISMATCH' |
      'PS02_REVIEW_NOT_VERIFIED' | 'DOCUMENT_SCOPE_MISMATCH' |
      'AUTHORITY_MISMATCH' }>
  | Readonly<{ status: 'ROUTE_ADMITTED'; scope: 'PS02_DOCUMENT_UPDATE_ENTRY';
      missionId: string; target: ProjectBaseline; releaseId: string;
      workflowPath: string; reviewEvidenceRef: string;
      documents: readonly Readonly<{ path: string; sha256: string }>[] }>;

function reviewedDocumentIdentity(value: unknown): value is { path: string; sha256: string } {
  return record(value) && typeof value.path === 'string' &&
    /^[A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)*\.md$/.test(value.path) &&
    value.path.split('/').every(part =>
      part !== '.' && part !== '..' && part.toLowerCase() !== '.git') &&
    typeof value.sha256 === 'string' && /^[a-f0-9]{64}$/.test(value.sha256);
}

function exactDocumentScope(value: unknown, documents: readonly { path: string; sha256: string }[]): boolean {
  return Array.isArray(value) && value.length === documents.length &&
    value.every((document: unknown, index: number) =>
      record(document) && document.path === documents[index]?.path &&
      document.sha256 === documents[index]?.sha256);
}

/** Trusted integration-owned bridge from planning PS02 review to an observed folder
 * or repository baseline. It does not create the project or grant write.
 * The caller's report or request MUST NOT supply this bridge as trusted evidence.
 */
export function matchingProjectRepositoryBinding(
  binding: unknown, missionId: string, releaseId: string, planningTarget: ProjectStartPlanningTarget,
  reviewEvidenceRef: string, observedTarget: ProjectBaseline,
): boolean {
  return record(binding) &&
    binding.missionId === missionId && binding.releaseId === releaseId &&
    binding.reviewEvidenceRef === reviewEvidenceRef &&
    nonblank(binding.baselineEvidenceRef) &&
    projectStartTarget(binding.planningTarget) &&
    binding.planningTarget.provider === 'new-project' &&
    sameProjectStartTarget(binding.planningTarget, planningTarget) &&
    isProjectBaseline(binding.repositoryTarget) &&
    sameProjectStartTarget(binding.repositoryTarget, observedTarget);
}

function matchingDocumentGrant(
  value: unknown, missionId: string, targetValue: ProjectBaseline,
  releaseId: string, documents: readonly { path: string; sha256: string }[],
): boolean {
  return record(value) && value.authorized === true &&
    value.operation === 'ADMIT_DOCUMENT_UPDATE' &&
    value.missionId === missionId && value.releaseId === releaseId &&
    value.workflowPath === documentUpdatePath &&
    isProjectBaseline(value.target) && sameProjectStartTarget(value.target, targetValue) &&
    exactDocumentScope(value.documents, documents);
}

export async function checkProjectStart02DocumentUpdateAdmission(
  input: unknown,
): Promise<ProjectStart02DocumentUpdateAdmission> {
  const reject = (reason: Extract<ProjectStart02DocumentUpdateAdmission, { status: 'REJECTED' }>['reason']):
    ProjectStart02DocumentUpdateAdmission => ({ status: 'REJECTED', reason });
  if (!record(input) || !record(input.mission) || !record(input.proposal) ||
      !isProjectBaseline(input.observedTarget) || !actionIds(input.establishedActionIds)) {
    return reject('INVALID_INPUT');
  }
  const { mission, proposal } = input;
  if (!nonblank(mission.id) || !nonblank(mission.objective) ||
      !nonblank(mission.releaseId) || !isProjectBaseline(mission.target) ||
      !nonblank(mission.workflowPath) || !nonblank(proposal.missionId) ||
      !nonblank(proposal.releaseId) || !isProjectBaseline(proposal.target) ||
      !nonblank(proposal.workflowPath) || !actionIds(proposal.retainedActionIds) ||
      proposal.file !== undefined || proposal.effectId !== undefined) return reject('INVALID_INPUT');
  if (mission.trigger !== 'RUN_MISSION') return reject('CORE_NOT_ACTIVATED');
  if (mission.workflowPath !== ps02 || proposal.workflowPath !== documentUpdatePath ||
      proposal.operation !== 'ADMIT_DOCUMENT_UPDATE') return reject('ROUTE_NOT_ADMITTED');
  if (mission.id !== proposal.missionId ||
      !sameProjectStartTarget(mission.target, proposal.target) ||
      !sameProjectStartTarget(mission.target, input.observedTarget)) return reject('TARGET_MISMATCH');
  if (mission.releaseId !== proposal.releaseId) return reject('SOURCE_MISMATCH');
  const retained = proposal.retainedActionIds as string[];
  const established = input.establishedActionIds;
  if (retained.length !== established.length ||
      retained.some((id, index) => id !== established[index])) {
    return reject('REQUIRED_ACTION_MISMATCH');
  }
  const source = input.updateSource;
  if (!record(source) || !record(source.pinnedSource) ||
      source.pinnedSource.releaseId !== mission.releaseId ||
      source.pinnedSource.path !== documentUpdatePath ||
      (await verifyWorkflowSourceBytes(source.pinnedSource, source.observedSource)).status !== 'MATCH') {
    return reject('SOURCE_MISMATCH');
  }
  const reviewed = input.reviewReturn;
  if (!record(reviewed) || reviewed.status !== 'RETURN_VERIFIED' ||
      reviewed.scope !== 'PROJECT_START_02_REVIEW' ||
      reviewed.missionId !== mission.id || reviewed.releaseId !== mission.releaseId ||
      reviewed.workflowPath !== ps02 || reviewed.nextContract !== documentUpdatePath ||
      !projectStartTarget(reviewed.target) ||
      !nonblank(reviewed.evidenceRef) || !Array.isArray(reviewed.actionEvidence) ||
      reviewed.actionEvidence.length !== established.length ||
      !reviewed.actionEvidence.every((action: unknown, index: number) =>
        record(action) && action.id === established[index] && nonblank(action.evidenceRef))) {
    return reject('PS02_REVIEW_NOT_VERIFIED');
  }
  // Only a trusted project observation may bind a planning-only review.
  const reviewedTargetMatches = reviewed.target.provider === 'new-project'
    ? matchingProjectRepositoryBinding(input.repositoryBinding, mission.id, mission.releaseId,
        reviewed.target, reviewed.evidenceRef, input.observedTarget)
    : sameProjectStartTarget(reviewed.target, mission.target) &&
      input.repositoryBinding === undefined;
  if (!reviewedTargetMatches) return reject('PS02_REVIEW_NOT_VERIFIED');
  if (!reviewedDocumentIdentity(reviewed.architecture) ||
      (reviewed.blueprint !== undefined &&
        (!reviewedDocumentIdentity(reviewed.blueprint) ||
          reviewed.architecture.path === reviewed.blueprint.path))) {
    return reject('PS02_REVIEW_NOT_VERIFIED');
  }
  const documents = [
    { path: reviewed.architecture.path, sha256: reviewed.architecture.sha256 },
    ...(reviewed.blueprint === undefined ? [] :
      [{ path: reviewed.blueprint.path, sha256: reviewed.blueprint.sha256 }]),
  ];
  if (!exactDocumentScope(proposal.documents, documents)) {
    return reject('DOCUMENT_SCOPE_MISMATCH');
  }
  const grants = input.authorities;
  if (!record(grants) ||
      !matchingDocumentGrant(grants.user, mission.id, mission.target, mission.releaseId, documents) ||
      !matchingDocumentGrant(grants.project, mission.id, mission.target, mission.releaseId, documents) ||
      !matchingDocumentGrant(grants.host, mission.id, mission.target, mission.releaseId, documents) ||
      !record(grants.host) ||
      (grants.host.executor !== 'DIRECT_TRUSTED_MAINTAINER' &&
        grants.host.executor !== 'AUTHORIZED_WORK_BRANCH_AGENT')) {
    return reject('AUTHORITY_MISMATCH');
  }
  return { status: 'ROUTE_ADMITTED', scope: 'PS02_DOCUMENT_UPDATE_ENTRY',
    missionId: mission.id, target: structuredClone(mission.target),
    releaseId: mission.releaseId, workflowPath: documentUpdatePath,
    reviewEvidenceRef: reviewed.evidenceRef,
    documents: documents.map(document => ({ ...document })) };
}


/** A protected work-branch file effect, not an authoritative merge or PS05
 * admission. Route grant and file-write grants remain independent scopes.
 */
export type ProjectStart02Materialization =
  | Readonly<{ status: 'REJECTED'; reason: string }>
  | Readonly<{ status: 'DOCUMENT_EFFECT_ADMITTED'; missionId: string;
      target: ExecutionTarget; releaseId: string; workflowPath: string;
      effectId: string; workBranch: string;
      documents: readonly ExactFileWrite[]; retainedActionIds: readonly string[] }>;

/** Reuse the existing reviewed-route and exact WRITE grant checks; do not
 * trust proposed file digests or caller-supplied approval receipts.
 */
export async function checkProjectStart02DocumentMaterialization(
  input: unknown,
): Promise<ProjectStart02Materialization> {
  const reject = (reason: string): ProjectStart02Materialization =>
    ({ status: 'REJECTED', reason });
  if (!record(input) || !record(input.mission) || !record(input.proposal)) {
    return reject('INVALID_INPUT');
  }
  const { proposal } = input;
  if (proposal.operation !== 'MATERIALIZE_DOCUMENTS' ||
      !nonblank(proposal.effectId) ||
      !Array.isArray(proposal.documents) ||
      ![1, 2].includes(proposal.documents.length)) {
    return reject('INVALID_DOCUMENT_EFFECT');
  }
  const branch = input.workBranch;
  if (!nonblank(branch) || !/^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(branch) ||
      branch.includes('..') || branch.includes('//') || branch.endsWith('/') ||
      branch === 'main' || branch === 'master' || branch === 'HEAD') {
    return reject('WORK_BRANCH_REQUIRED');
  }
  const documents: ExactFileWrite[] = [];
  for (const proposed of proposal.documents) {
    if (!validFile(proposed) || !proposed.path.endsWith('.md') ||
        proposed.purpose !== 'AUTHORITATIVE_DOCUMENT_UPDATE' ||
        (proposed.previousSha256 !== undefined &&
          (typeof proposed.previousSha256 !== 'string' ||
            !/^[a-f0-9]{64}$/.test(proposed.previousSha256)))) {
      return reject('INVALID_DOCUMENT_EFFECT');
    }
    const sha256 = await hashContent(proposed.content);
    if (proposed.previousSha256 === sha256) return reject('INVALID_DOCUMENT_EFFECT');
    documents.push({
      path: proposed.path, content: proposed.content, purpose: proposed.purpose,
      sha256,
      ...(proposed.previousSha256 === undefined ? {} :
        { previousSha256: proposed.previousSha256 }),
    });
  }
  const admission = await checkProjectStart02DocumentUpdateAdmission({
    ...input,
    proposal: {
      ...proposal, operation: 'ADMIT_DOCUMENT_UPDATE',
      effectId: undefined, file: undefined,
      documents: documents.map(doc => ({ path: doc.path, sha256: doc.sha256 })),
    },
  });
  if (admission.status !== 'ROUTE_ADMITTED') return admission;
  const gitTarget = admission.target;
  if (!target(gitTarget)) return reject('GIT_TARGET_REQUIRED');

  const write = input.documentWriteAuthorities;
  if (!record(write) || !['user', 'project', 'host'].every(owner => {
    const grants = write[owner];
    return Array.isArray(grants) && grants.length === documents.length &&
      documents.every((doc, i) =>
        record(grants[i]) && grants[i].workBranch === branch &&
        matchingGrant(grants[i], gitTarget, proposal.effectId + ':' + i, doc));
  })) {
    return reject('WRITE_AUTHORITY_MISMATCH');
  }
  return {
    status: 'DOCUMENT_EFFECT_ADMITTED',
    missionId: admission.missionId, target: { ...gitTarget },
    releaseId: admission.releaseId, workflowPath: admission.workflowPath,
    effectId: proposal.effectId, workBranch: branch,
    documents, retainedActionIds: [...(proposal.retainedActionIds as string[])],
  };
}
