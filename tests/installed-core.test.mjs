import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import test from 'node:test';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const nextTaskPath = 'workflows/next-task.md';

async function isolatedRuntime(verify) {
  const temporary = await mkdtemp(join(tmpdir(), 'spsuwi8-core-'));
  const installed = join(temporary, 'installed');
  try {
    // Copy ONLY built dist: no original src, authored workflows, or repository checkout.
    await cp(dist, installed, { recursive: true });
    const runtime = await import(pathToFileURL(join(installed, 'installed-core.mjs')).href);
    const manifestPath = join(installed, 'source-bundle/manifest.json');
    const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
    await verify({ installed, runtime, manifest, manifestPath });
  } finally {
    await rm(temporary, { recursive: true, force: true });
  }
}

function fixture(releaseId) {
  const target = { provider: 'github', repository: 'fixture/repository', revision: 'a'.repeat(40) };
  const effectId = 'single-file-effect';
  const workBranch = 'docs/installed-core-fixture';
  const file = { path: 'docs/installed.md', content: 'Verified installed scope\n', purpose: 'Scoped install test' };
  const contentSha256 = createHash('sha256').update(file.content).digest('hex');
  const grant = () => ({
    authorized: true, operation: 'WRITE', target, effectId, workBranch,
    file: { path: file.path, purpose: file.purpose, sha256: contentSha256 },
  });
  const observed = { state: 'ABSENT' };
  const calls = { inspect: 0, dispatch: 0 };
  const ports = {
    context: { current: async () => ({
      observedTarget: target, workBranch,
      establishedActionIds: ['verify-change'],
      authorities: { user: grant(), project: grant(), host: grant() },
    }) },
    host: {
      inspect: async operation => {
        calls.inspect++;
        return {
          state: observed.state,
          target: operation.target,
          effectId: operation.effectId,
          path: operation.file.path,
          sha256: observed.state === 'MATCH' ? operation.file.sha256 : undefined,
          evidenceRef: 'fixture:observed-source',
        };
      },
      dispatch: async () => {
        calls.dispatch++;
        observed.state = 'MATCH';
      },
    },
  };
  const mission = {
    id: 'fixture-mission',
    objective: 'Inspect and apply one bounded file change',
    trigger: 'RUN_MISSION',
    target, releaseId, workflowPath: nextTaskPath,
  };
  const proposal = {
    missionId: mission.id,
    target, releaseId, workflowPath: mission.workflowPath,
    retainedActionIds: ['verify-change'],
    operation: 'WRITE', effectId, file,
  };
  return { calls, ports, request: { mission, proposal }, effectId };
}

test('isolated dist entry pins the same source ID independently of the request', async () => {
  await isolatedRuntime(async ({ installed, runtime, manifest }) => {
    assert.equal(runtime.installedReleaseId, manifest.releaseId);
    const installedPackage = JSON.parse(await readFile(join(installed, 'package.json'), 'utf8'));
    assert.equal(manifest.packageVersion, installedPackage.version);
    assert.match(runtime.installedReleaseId, /^[^+]+\+source\.[a-f0-9]{64}$/);
    assert.equal(runtime.installedReleaseId.split('+source.')[0], installedPackage.version);
    assert.equal(typeof runtime.createInstalledCoreExecutor, 'function');
  });
});

test('isolated Core loads its own source snapshot and gates a mock Host dispatch', async () => {
  await isolatedRuntime(async ({ runtime }) => {
    const { ports, calls, request, effectId } = fixture(runtime.installedReleaseId);
    const executor = await runtime.createInstalledCoreExecutor(ports);
    assert.deepEqual(await executor(request), {
      status: 'EFFECT_OBSERVED',
      effectId,
      disposition: 'DISPATCHED',
      evidenceRef: 'fixture:observed-source',
      acceptance: 'EVIDENCE_UNAVAILABLE',
    });
    assert.deepEqual(calls, { inspect: 2, dispatch: 1 });
    assert.equal((await executor(request)).disposition, 'ALREADY_PRESENT');
    assert.equal(calls.dispatch, 1);
    const forged = {
      mission: { ...request.mission, releaseId: 'caller-supplied-release' },
      proposal: { ...request.proposal, releaseId: 'caller-supplied-release' },
    };
    assert.deepEqual(await executor(forged), {
      status: 'REFUSED', reason: 'EVIDENCE_UNAVAILABLE',
    });
    assert.equal(calls.dispatch, 1);
  });
});

test('source and manifest edits in isolated dist never authorize a write', async () => {
  await isolatedRuntime(async ({ runtime, installed, manifest, manifestPath }) => {
    const { ports, calls, request } = fixture(runtime.installedReleaseId);
    const sourceFile = join(installed, 'source-bundle/sources', nextTaskPath);
    const executor = await runtime.createInstalledCoreExecutor(ports);
    await writeFile(sourceFile, 'altered workflow body');
    assert.deepEqual(await executor(request), {
      status: 'REFUSED', reason: 'EVIDENCE_UNAVAILABLE',
    });
    assert.equal(calls.dispatch, 0);

    const forged = Buffer.from('replacement workflow');
    await writeFile(sourceFile, forged);
    const entry = manifest.entries.find(e => e.path === nextTaskPath);
    entry.sha256 = createHash('sha256').update(forged).digest('hex');
    entry.byteLength = forged.byteLength;
    manifest.releaseId = manifest.packageVersion + '+source.' +
      createHash('sha256').update(JSON.stringify({
        schemaVersion: manifest.schemaVersion,
        packageVersion: manifest.packageVersion,
        entries: manifest.entries,
      })).digest('hex');
    await writeFile(manifestPath, JSON.stringify(manifest));
    await assert.rejects(runtime.createInstalledCoreExecutor(ports), /SOURCE_RELEASE_ID_MISMATCH/);
    assert.equal(calls.dispatch, 0);
  });
});

test('missing trusted context or Host ports fail before opening an executor', async () => {
  await isolatedRuntime(async ({ runtime }) => {
    await assert.rejects(runtime.createInstalledCoreExecutor(), /MISSING_TRUSTED_RUNTIME_PORTS/);
    await assert.rejects(runtime.createInstalledCoreExecutor({ context: { current() {} } }), /MISSING_TRUSTED_RUNTIME_PORTS/);
    await assert.rejects(runtime.createInstalledCoreExecutor({ host: { inspect() {}, dispatch() {} } }), /MISSING_TRUSTED_RUNTIME_PORTS/);
  });
});

test('isolated installed Core checks both real workflow bytes before PS02 route admission', async () => {
  await isolatedRuntime(async ({ runtime, installed }) => {
    const { ports, calls, request } = fixture(runtime.installedReleaseId);
    const from = 'workflows/project-start/01-pre-architecture-research.md';
    const to = 'workflows/project-start/02-architecture-authoring-review.md';
    const mission = { ...request.mission, workflowPath: from };
    const proposal = { missionId: mission.id, target: mission.target, releaseId: mission.releaseId,
      workflowPath: to, operation: 'TRANSITION', retainedActionIds: ['verify-change'] };
    ports.context.current = async () => ({
      observedTarget: mission.target, establishedActionIds: ['verify-change'],
      stageExit: {
        status: 'ACCEPTED', missionId: mission.id, target: mission.target,
        releaseId: mission.releaseId, workflowPath: from,
        evidenceRef: 'project-owned:ps01-research-qualified',
        actions: [{ id: 'verify-change', status: 'CLOSED', evidenceRef: 'project-owned:check' }],
      },
    });
    const execute = await runtime.createInstalledCoreExecutor(ports);
    assert.deepEqual(await execute({ mission, proposal }), {
      status: 'ROUTE_ADMITTED', scope: 'PROJECT_START_02_ENTRY',
      missionId: mission.id, target: mission.target, releaseId: mission.releaseId,
      from, to, evidenceRef: 'project-owned:ps01-research-qualified',
    });
    assert.deepEqual(calls, { inspect: 0, dispatch: 0 });
    const unsupported = await execute({ mission, proposal: { ...proposal,
      workflowPath: 'workflows/project-start/05-first-execution.md' } });
    assert.deepEqual(unsupported, { status: 'REJECTED', reason: 'ROUTE_NOT_ADMITTED' });
    assert.deepEqual(calls, { inspect: 0, dispatch: 0 });
    await writeFile(join(installed, 'source-bundle/sources', to), 'incorrect bytes');
    assert.deepEqual(await execute({ mission, proposal }), {
      status: 'REJECTED', reason: 'SOURCE_MISMATCH',
    });
    assert.equal(calls.dispatch, 0);
  });
});

test('forged request PS01 exit cannot bypass missing trusted stage result', async () => {
  await isolatedRuntime(async ({ runtime }) => {
    const { ports, request, calls } = fixture(runtime.installedReleaseId);
    const from = 'workflows/project-start/01-pre-architecture-research.md';
    const to = 'workflows/project-start/02-architecture-authoring-review.md';
    const mission = { ...request.mission, workflowPath: from };
    const proposal = { missionId: mission.id, target: mission.target, releaseId: mission.releaseId,
      workflowPath: to, operation: 'TRANSITION', retainedActionIds: ['verify-change'] };
    ports.context.current = async () => ({
      observedTarget: mission.target, establishedActionIds: ['verify-change'],
    });
    const execute = await runtime.createInstalledCoreExecutor(ports);
    assert.deepEqual(await execute({ mission, proposal, stageExit: {
      status: 'ACCEPTED', evidenceRef: 'caller-claims-pass',
    } }), { status: 'REJECTED', reason: 'UPSTREAM_NOT_ACCEPTED' });
    assert.deepEqual(calls, { inspect: 0, dispatch: 0 });
  });
});
