import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { renderPlanningText, writePlanningText } from '../scripts/write-planning-text.mjs';

const project = fileURLToPath(new URL('../', import.meta.url));

test('planning text preserves the matching manifest, guidance, legal text and all 21 original bytes', async () => {
  const root = await mkdtemp(join(tmpdir(), 'spsuwi8-planning-text-'));
  try {
    const planning = join(root, 'planning-materials');
    await mkdir(join(planning, 'docs'), { recursive: true });
    const bundle = join(project, 'dist/source-bundle');
    await copyFile(join(bundle, 'manifest.json'), join(planning, 'release-manifest.json'));
    const manifest = JSON.parse(await readFile(join(bundle, 'manifest.json'), 'utf8'));
    assert.equal(manifest.entries.length, 21);
    const guideNames = ['getting-started', 'installation', 'user-guide', 'troubleshooting'];
    for (const name of guideNames) {
      const path = 'docs/' + name + '.md';
      const guide = await readFile(join(project, path), 'utf8');
      const boundary = guide.indexOf('<!-- end of distribution guide -->');
      // The public snapshot already contains only the published guide portion.
      await writeFile(join(planning, path),
        (boundary < 0 ? guide : guide.slice(0, boundary)).trimEnd() + '\n');
    }
    for (const path of ['LICENSE', 'THIRD_PARTY_NOTICES.md']) {
      await copyFile(join(project, 'dist', path), join(planning, path));
    }
    for (const { path } of manifest.entries) {
      await mkdir(dirname(join(planning, path)), { recursive: true });
      await copyFile(join(bundle, 'sources', path), join(planning, path));
    }
    const first = join(root, 'first.txt');
    const second = join(root, 'second.txt');
    await writePlanningText(planning, first);
    await writePlanningText(planning, second);
    const actual = await readFile(first);
    assert.deepEqual(actual, await readFile(second));
    assert.deepEqual(actual, await renderPlanningText(planning));
    assert.deepEqual(Buffer.from(new TextDecoder('utf-8', { fatal: true }).decode(actual)), actual);
    const marker = Buffer.from('===== BEGIN FILE ');
    const start = actual.indexOf(marker);
    assert.ok(start > 0);
    const header = actual.subarray(0, start).toString('utf8');
    assert.ok(header.includes('Version: ' + manifest.packageVersion));
    assert.ok(header.includes('Release ID: ' + manifest.releaseId));
    assert.ok(header.includes('https://github.com/404autumn/spsuwi8/releases/tag/v' + manifest.packageVersion));
    assert.ok(header.includes('This embedded version is not proof of the latest release.'));
    assert.ok(header.includes('https://404autumn.github.io/spsuwi8/'));
    const priority = [
      'OPERATING_MODEL.md',
      'workflows/project-start/01-pre-architecture-research.md',
      'workflows/project-start/02-architecture-authoring-review.md',
      'templates/architecture.md',
      'workflows/handoff.md',
      'workflows/session-start.md',
      'workflows/re-entry.md',
      'workflows/project-restart.md',
    ];
    const expected = ['release-manifest.json', 'docs/getting-started.md', ...priority,
      ...manifest.entries.map(entry => entry.path).filter(path => !priority.includes(path)),
      'docs/installation.md', 'docs/user-guide.md', 'docs/troubleshooting.md',
      'LICENSE', 'THIRD_PARTY_NOTICES.md'];
    assert.equal(expected.length, 28);
    assert.equal(new Set(expected).size, expected.length);
    assert.ok(manifest.entries.every(entry => expected.includes(entry.path)));
    assert.ok(priority.every(path => manifest.entries.some(entry => entry.path === path)));
    let offset = start;
    for (const path of expected) {
      const endHeader = actual.indexOf(10, offset);
      assert.ok(endHeader > offset);
      const match = /^===== BEGIN FILE (.+) \((\d+) bytes\) =====$/.exec(
        actual.subarray(offset, endHeader).toString('utf8'));
      assert.ok(match, 'missing frame for ' + path);
      assert.equal(match[1], path);
      const length = Number(match[2]);
      const body = actual.subarray(endHeader + 1, endHeader + 1 + length);
      assert.deepEqual(body, await readFile(join(planning, path)), path);
      const entry = manifest.entries.find(item => item.path === path);
      if (entry) {
        assert.equal(body.length, entry.byteLength, path);
        assert.equal(createHash('sha256').update(body).digest('hex'), entry.sha256, path);
      }
      const footer = Buffer.from('\n===== END FILE ' + path + ' =====\n\n');
      offset = endHeader + 1 + length;
      assert.deepEqual(actual.subarray(offset, offset + footer.length), footer);
      offset += footer.length;
    }
    assert.equal(offset, actual.length, 'no unlisted payload');
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
