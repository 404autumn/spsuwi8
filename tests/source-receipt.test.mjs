import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';
import { verifyWorkflowSourceBytes } from '../dist/src/core/source-receipt.js';

const bytes = new TextEncoder().encode('Complete workflow text\n');
const pinned = {
  releaseId: 'release-a',
  path: 'workflows/project-start/05-first-execution.md',
  sha256: createHash('sha256').update(bytes).digest('hex'),
};
const observed = { releaseId: pinned.releaseId, path: pinned.path, bytes };

test('exact source produces a bounded integrity receipt', async () => {
  assert.deepEqual(await verifyWorkflowSourceBytes(pinned, observed), {
    status: 'MATCH', ...pinned, byteLength: bytes.length,
  });
});

test('stale release, mismatched path/bytes, malformed identity and missing bytes refuse', async () => {
  const reject = reason => ({ status: 'REJECTED', reason });
  assert.deepEqual(await verifyWorkflowSourceBytes(pinned, { ...observed, releaseId: 'release-b' }), reject('SOURCE_IDENTITY_MISMATCH'));
  assert.deepEqual(await verifyWorkflowSourceBytes(pinned, { ...observed, path: 'workflows/handoff.md' }), reject('SOURCE_IDENTITY_MISMATCH'));
  assert.deepEqual(await verifyWorkflowSourceBytes(pinned, { ...observed, bytes: new TextEncoder().encode('changed') }), reject('DIGEST_MISMATCH'));
  assert.deepEqual(await verifyWorkflowSourceBytes({ ...pinned, sha256: 'PASS' }, observed), reject('INVALID_INPUT'));
  assert.deepEqual(await verifyWorkflowSourceBytes({ ...pinned, path: 'workflows/../escape.md' }, observed), reject('INVALID_INPUT'));
  assert.deepEqual(await verifyWorkflowSourceBytes(pinned, { ...observed, bytes: 'not bytes' }), reject('INVALID_INPUT'));
  assert.deepEqual(await verifyWorkflowSourceBytes(pinned, { ...observed, bytes: new Uint8Array() }), reject('INVALID_INPUT'));
  assert.deepEqual(await verifyWorkflowSourceBytes(null, observed), reject('INVALID_INPUT'));
});
