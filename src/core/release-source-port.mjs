import { createHash } from 'node:crypto';
import { lstat, readFile, realpath } from 'node:fs/promises';
import { isAbsolute, join, relative, resolve, sep } from 'node:path';

const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const sha256 = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const validPath = value =>
  typeof value === 'string' && (
    /^workflows\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\.md$/.test(value) ||
    value === 'OPERATING_MODEL.md' || value === 'templates/architecture.md'
  );

function validatedManifest(manifest, expectedReleaseId) {
  if (!isObject(manifest) || manifest.schemaVersion !== 1 ||
      typeof manifest.packageVersion !== 'string' || !manifest.packageVersion ||
      typeof expectedReleaseId !== 'string' || !expectedReleaseId ||
      !Array.isArray(manifest.entries) || manifest.entries.length !== 21) {
    throw new Error('INVALID_SOURCE_MANIFEST');
  }
  const roles = { core: 0, standalone: 0, 'operating-model': 0, 'starter-template': 0 };
  const entries = new Map();
  let previous = '';
  for (const entry of manifest.entries) {
    if (!isObject(entry) || !validPath(entry.path) || !sha256(entry.sha256) ||
        !Number.isSafeInteger(entry.byteLength) || entry.byteLength <= 0 ||
        !Object.hasOwn(roles, entry.role) || entry.path <= previous) {
      throw new Error('INVALID_SOURCE_MANIFEST');
    }
    if (entry.path === 'OPERATING_MODEL.md' ? entry.role !== 'operating-model'
      : entry.path === 'templates/architecture.md' ? entry.role !== 'starter-template'
      : entry.role === 'operating-model' || entry.role === 'starter-template') {
      throw new Error('INVALID_SOURCE_MANIFEST');
    }
    roles[entry.role]++;
    entries.set(entry.path, Object.freeze({ ...entry }));
    previous = entry.path;
  }
  if (roles.core !== 19 || roles.standalone !== 0 ||
      roles['operating-model'] !== 1 || roles['starter-template'] !== 1) {
    throw new Error('INVALID_SOURCE_MANIFEST');
  }
  const canonical = JSON.stringify({
    schemaVersion: 1,
    packageVersion: manifest.packageVersion,
    entries: manifest.entries,
  });
  const actualId = `${manifest.packageVersion}+source.${digest(canonical)}`;
  if (actualId !== manifest.releaseId || actualId !== expectedReleaseId) {
    throw new Error('SOURCE_RELEASE_ID_MISMATCH');
  }
  return entries;
}

async function readBoundFile(root, path) {
  const candidate = join(root, ...path.split('/'));
  const located = await realpath(candidate);
  const rel = relative(root, located);
  if (rel === '' || rel === '..' || rel.startsWith(`..${sep}`) || isAbsolute(rel)) {
    throw new Error('SOURCE_PATH_ESCAPE');
  }
  if (!(await lstat(candidate)).isFile()) throw new Error('SOURCE_NOT_REGULAR_FILE');
  return readFile(candidate);
}

/**
 * Installation/bootstrap code alone may provide bundleRoot and expectedReleaseId.
 * The expected identity MUST come from a separately authenticated installation
 * record, not the request or this same manifest. Package/publisher signature
 * verification remains an external release-stage responsibility.
 */
export async function openPinnedSourceBundle({ bundleRoot, expectedReleaseId }) {
  if (typeof bundleRoot !== 'string' || !bundleRoot ||
      typeof expectedReleaseId !== 'string' || !expectedReleaseId) {
    throw new Error('MISSING_TRUSTED_INSTALLATION_ID');
  }
  const root = await realpath(resolve(bundleRoot));
  const manifest = JSON.parse(await readBoundFile(root, 'manifest.json'));
  const entries = validatedManifest(manifest, expectedReleaseId);

  return Object.freeze({
    releaseId: expectedReleaseId,
    async verifyAll() {
      for (const entry of entries.values()) {
        const bytes = await readBoundFile(root, `sources/${entry.path}`);
        if (bytes.byteLength !== entry.byteLength || digest(bytes) !== entry.sha256) {
          throw new Error('SOURCE_BUNDLE_BYTES_MISMATCH');
        }
      }
      return entries.size;
    },
    async load(releaseId, workflowPath) {
      if (releaseId !== expectedReleaseId ||
          typeof workflowPath !== 'string' || entries.get(workflowPath)?.role !== 'core') {
        throw new Error('SOURCE_NOT_IN_PINNED_CORE_INVENTORY');
      }
      const entry = entries.get(workflowPath);
      const bytes = await readBoundFile(root, `sources/${workflowPath}`);
      if (bytes.byteLength !== entry.byteLength || digest(bytes) !== entry.sha256) {
        throw new Error('SOURCE_BUNDLE_BYTES_MISMATCH');
      }
      return {
        pinnedSource: {
          releaseId: expectedReleaseId, path: workflowPath, sha256: entry.sha256,
        },
        observedSource: {
          releaseId: expectedReleaseId, path: workflowPath, bytes: Uint8Array.from(bytes),
        },
      };
    },
  });
}
