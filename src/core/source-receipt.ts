/** Byte integrity only: neither authorization nor proof of model full-reading. */
export type SourceReceipt =
  | { status: 'MATCH'; releaseId: string; path: string; sha256: string; byteLength: number }
  | { status: 'REJECTED'; reason: 'INVALID_INPUT' | 'SOURCE_IDENTITY_MISMATCH' | 'DIGEST_MISMATCH' };

function record(x: unknown): x is Record<string, unknown> {
  return typeof x === 'object' && x !== null && !Array.isArray(x);
}

/** Caller must supply the expected identity from a separately trusted, pinned release inventory. */
export async function verifyWorkflowSourceBytes(expected: unknown, observed: unknown): Promise<SourceReceipt> {
  if (!record(expected) || !record(observed) ||
    typeof expected.releaseId !== 'string' || !expected.releaseId.trim() ||
    typeof expected.path !== 'string' ||
    !/^workflows\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\.md$/.test(expected.path) ||
    typeof expected.sha256 !== 'string' || !/^[0-9a-f]{64}$/.test(expected.sha256) ||
    typeof observed.releaseId !== 'string' || typeof observed.path !== 'string' ||
    !(observed.bytes instanceof Uint8Array) || observed.bytes.byteLength === 0) {
    return { status: 'REJECTED', reason: 'INVALID_INPUT' };
  }
  if (expected.releaseId !== observed.releaseId || expected.path !== observed.path) {
    return { status: 'REJECTED', reason: 'SOURCE_IDENTITY_MISMATCH' };
  }
  const snapshot = Uint8Array.from(observed.bytes);
  const digest = new Uint8Array(await globalThis.crypto.subtle.digest('SHA-256', snapshot));
  const sha256 = Array.from(digest, x => x.toString(16).padStart(2, '0')).join('');
  if (sha256 !== expected.sha256) return { status: 'REJECTED', reason: 'DIGEST_MISMATCH' };
  return { status: 'MATCH', releaseId: expected.releaseId, path: expected.path, sha256, byteLength: snapshot.length };
}
