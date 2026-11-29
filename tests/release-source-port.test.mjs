import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { cp, mkdtemp, readFile, rm, symlink, unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { openPinnedSourceBundle } from '../src/core/release-source-port.mjs';
import { createCoreEffectExecutor } from '../dist/src/core/host-dispatch.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const bundleRoot = join(root, 'dist/source-bundle');
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const readManifest = async (where = bundleRoot) =>
  JSON.parse(await readFile(join(where, 'manifest.json'), 'utf8'));

async function withBundle(run) {
  const temp = await mkdtemp(join(tmpdir(), 'spsuwi8-source-'));
  const copy = join(temp, 'release');
  try {
    await cp(bundleRoot, copy, { recursive: true });
    return await run(copy);
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
}

test('build produces a deterministic 19-workflow source inventory, Operating Model and starter', async () => {
  const manifest = await readManifest();
  assert.equal(manifest.schemaVersion, 1);
  assert.equal(manifest.entries.length, 21);
  for (const [role, count] of [
    ['core', 19], ['standalone', 0],
    ['operating-model', 1], ['starter-template', 1],
  ]) assert.equal(manifest.entries.filter(x => x.role === role).length, count);
  const packageVersion = JSON.parse(await readFile(join(root, 'package.json'), 'utf8')).version;
  assert.equal(manifest.packageVersion, packageVersion);
  assert.match(manifest.releaseId, /^[^+]+\+source\.[a-f0-9]{64}$/);
  assert.equal(manifest.releaseId.split('+source.')[0], packageVersion);
  for (const removed of ['coding-client-to-gpt-session', 'gpt-to-coding-client-session', 'safe-session-stop', 'usage-limit-resume', 'continuous-execution-guide']) {
    assert.ok(!manifest.entries.some(x => x.path === `workflows/${removed}.md`));
  }
  for (const entry of manifest.entries) {
    const snapshot = await readFile(join(bundleRoot, 'sources', entry.path));
    const original = await readFile(join(root, entry.path));
    assert.deepEqual(snapshot, original, entry.path);
    assert.equal(snapshot.byteLength, entry.byteLength);
    assert.equal(digest(snapshot), entry.sha256);
  }
});

test('loader binds exact installed source ID, path and bytes without a caller hash', async () => {
  const manifest = await readManifest();
  const port = await openPinnedSourceBundle({ bundleRoot, expectedReleaseId: manifest.releaseId });
  const value = await port.load(manifest.releaseId, 'workflows/next-task.md');
  assert.equal(value.pinnedSource.releaseId, manifest.releaseId);
  assert.equal(value.pinnedSource.path, 'workflows/next-task.md');
  assert.equal(digest(value.observedSource.bytes), value.pinnedSource.sha256);
  assert.equal(port.releaseId, manifest.releaseId);
  await assert.rejects(port.load('other-release', 'workflows/next-task.md'), /SOURCE_NOT_IN_PINNED_CORE_INVENTORY/);
  await assert.rejects(port.load(manifest.releaseId, 'workflows/continuous-execution-guide.md'), /SOURCE_NOT_IN_PINNED_CORE_INVENTORY/);
  await assert.rejects(port.load(manifest.releaseId, 'OPERATING_MODEL.md'), /SOURCE_NOT_IN_PINNED_CORE_INVENTORY/);
  await assert.rejects(port.load(manifest.releaseId, '../package.json'), /SOURCE_NOT_IN_PINNED_CORE_INVENTORY/);
});

test('bundle source tampering, missing file and pinned-ID mismatch fail closed', async () => withBundle(async copy => {
  const manifest = await readManifest(copy);
  const port = await openPinnedSourceBundle({ bundleRoot: copy, expectedReleaseId: manifest.releaseId });
  const path = join(copy, 'sources/workflows/next-task.md');
  await writeFile(path, 'tampered in-place');
  await assert.rejects(port.load(manifest.releaseId, 'workflows/next-task.md'), /SOURCE_BUNDLE_BYTES_MISMATCH/);
  await unlink(path);
  await assert.rejects(port.load(manifest.releaseId, 'workflows/next-task.md'));
  await assert.rejects(
    openPinnedSourceBundle({ bundleRoot: copy, expectedReleaseId: 'untrusted-replacement' }),
    /SOURCE_RELEASE_ID_MISMATCH/,
  );
}));

test('changing both manifest and file cannot spoof an independently pinned installation ID', async () => withBundle(async copy => {
  const manifest = await readManifest(copy);
  const originalId = manifest.releaseId;
  const path = join(copy, 'sources/workflows/next-task.md');
  const forged = Buffer.from('forged workflow content\n');
  await writeFile(path, forged);
  const entry = manifest.entries.find(e => e.path === 'workflows/next-task.md');
  entry.sha256 = digest(forged);
  entry.byteLength = forged.length;
  const canonical = JSON.stringify({
    schemaVersion: manifest.schemaVersion,
    packageVersion: manifest.packageVersion,
    entries: manifest.entries,
  });
  manifest.releaseId = `${manifest.packageVersion}+source.${digest(canonical)}`;
  await writeFile(join(copy, 'manifest.json'), JSON.stringify(manifest));
  await assert.rejects(
    openPinnedSourceBundle({ bundleRoot: copy, expectedReleaseId: originalId }),
    /SOURCE_RELEASE_ID_MISMATCH/,
  );
}));

test('loader refuses malformed inventory and symlink escape from installed bundle', async () => {
  await withBundle(async copy => {
    const manifest = await readManifest(copy);
    manifest.entries[0].role = 'core';
    await writeFile(join(copy, 'manifest.json'), JSON.stringify(manifest));
    await assert.rejects(
      openPinnedSourceBundle({ bundleRoot: copy, expectedReleaseId: manifest.releaseId }),
      /INVALID_SOURCE_MANIFEST|SOURCE_RELEASE_ID_MISMATCH/,
    );
  });
  await withBundle(async copy => {
    const manifest = await readManifest(copy);
    const path = join(copy, 'sources/workflows/next-task.md');
    const outside = join(dirname(copy), 'outside-next-task.md');
    await writeFile(outside, 'outside');
    await unlink(path);
    await symlink(outside, path);
    const port = await openPinnedSourceBundle({ bundleRoot: copy, expectedReleaseId: manifest.releaseId });
    await assert.rejects(port.load(manifest.releaseId, 'workflows/next-task.md'), /SOURCE_PATH_ESCAPE/);
  });
});

test('real bundle source port composes with Core preflight before mock Host dispatch', async () => {
  const manifest = await readManifest();
  const source = await openPinnedSourceBundle({ bundleRoot, expectedReleaseId: manifest.releaseId });
  const target = { provider: 'github', repository: 'test/bounded-repo', revision: 'a'.repeat(40) };
  const effectId = 'file-write-01';
  const workBranch = 'docs/source-port-fixture';
  const file = { path: 'docs/bounded.md', content: 'One approved body\n', purpose: 'Bounded file change' };
  const fileSha256 = digest(Buffer.from(file.content, 'utf8'));
  const grant = {
    authorized: true, operation: 'WRITE', target, effectId, workBranch,
    file: { path: file.path, purpose: file.purpose, sha256: fileSha256 },
  };
  let applied = false;
  let dispatched = 0;
  const executor = createCoreEffectExecutor({
    source,
    context: {
      current: async () => ({
        observedTarget: target, workBranch,
        establishedActionIds: ['verify-scope'],
        authorities: { user: grant, project: grant, host: grant },
      }),
    },
    host: {
      inspect: async op => ({
        target: op.target, effectId: op.effectId,
        state: applied ? 'MATCH' : 'ABSENT',
        path: op.file.path, sha256: applied ? op.file.sha256 : undefined,
        evidenceRef: 'mock-only:one-bounded-effect',
      }),
      dispatch: async () => { dispatched++; applied = true; },
    },
  });
  const mission = {
    id: 'test-mission', objective: 'One bounded change', trigger: 'RUN_MISSION',
    target, releaseId: manifest.releaseId, workflowPath: 'workflows/next-task.md',
  };
  const proposal = {
    missionId: mission.id, target, releaseId: manifest.releaseId,
    workflowPath: mission.workflowPath, retainedActionIds: ['verify-scope'],
    operation: 'WRITE', effectId, file,
  };
  const actual = await executor({ mission, proposal });
  assert.deepEqual(actual, {
    status: 'EFFECT_OBSERVED', effectId, disposition: 'DISPATCHED',
    evidenceRef: 'mock-only:one-bounded-effect',
    acceptance: 'EVIDENCE_UNAVAILABLE',
  });
  assert.equal(dispatched, 1);
  assert.equal((await executor({ mission, proposal })).disposition, 'ALREADY_PRESENT');
  assert.equal(dispatched, 1);
  assert.deepEqual(await executor({
    mission: { ...mission, releaseId: 'forged' },
    proposal: { ...proposal, releaseId: 'forged' },
  }), { status: 'REFUSED', reason: 'EVIDENCE_UNAVAILABLE' });
  assert.equal(dispatched, 1);
});
