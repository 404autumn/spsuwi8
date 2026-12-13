import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// A text presentation of the existing planning export, not a second source
// inventory. Length-framed original bytes stay reversible even when a source
// contains Markdown fences or text resembling a section boundary.
export async function renderPlanningText(planningRoot) {
  const manifestBytes = await readFile(join(planningRoot, 'release-manifest.json'));
  const manifest = JSON.parse(manifestBytes.toString('utf8'));
  const header = [
    'spsuwi8 — general-chat planning materials',
    'Version: ' + manifest.packageVersion,
    'Release ID: ' + manifest.releaseId,
    'Matching release: https://github.com/404autumn/spsuwi8/releases/tag/v' + manifest.packageVersion,
    '',
    'For a new project, attach the newest published planning TXT from https://404autumn.github.io/spsuwi8/ to ChatGPT or Claude Chat and use the common planning request in docs/getting-started.md.',
    'Check currentness when the official Releases list https://github.com/404autumn/spsuwi8/releases is accessible, including prereleases. This embedded version is not proof of the latest release. Follow Getting started for known older or unobservable currentness, and preserve original evidence across release transitions.',
    'Planning only: no installed Core, MCP, project mutation or protected admission is established.',
    'Read OPERATING_MODEL.md first; at the applicable stages read workflows/project-start/01-pre-architecture-research.md (PS01), workflows/project-start/02-architecture-authoring-review.md and templates/architecture.md (PS02), then workflows/handoff.md on request or assent. Read any other complete applicable dependency when required.',
    'For planning-to-planning or development-to-planning transfer, use Handoff and Session Start with the matching materials and actual accessible originals; planning receipt needs no writable target or installed Core. For development receipt verify the actual installed release, project and permissions, preserving original evidence and reconciling affected differences. For a fresh installation use the current official homepage, not older commands from this attachment.',
    'The manifest identifies the original files by path, role, SHA-256 and raw byte length.',
    'Read the complete applicable source sections before execution; attachment or hash metadata alone does not prove model reading or integrity verification.',
    'If a required section is inaccessible, request its matching original from the planning ZIP or another authorized matching source. Do not require GitHub access.',
    'A local export is not proof of publication. Use the exact published release and its SHA256SUMS.txt to verify the downloaded artifact.',
    '',
    '',
  ].join('\n');
  const blocks = [Buffer.from(header, 'utf8')];
  async function append(path, bytes = undefined) {
    const body = bytes ?? await readFile(join(planningRoot, path));
    blocks.push(
      Buffer.from('===== BEGIN FILE ' + path + ' (' + body.length + ' bytes) =====\n', 'utf8'),
      body,
      Buffer.from('\n===== END FILE ' + path + ' =====\n\n', 'utf8'),
    );
  }
  await append('release-manifest.json', manifestBytes);
  await append('docs/getting-started.md');
  // Presentation order only: preserve the canonical manifest and each original.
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
  for (const path of priority) {
    if (!manifest.entries.some(entry => entry.path === path)) {
      throw new Error('Missing priority planning original: ' + path);
    }
    await append(path);
  }
  for (const { path } of manifest.entries) {
    if (!priority.includes(path)) await append(path);
  }
  for (const name of ['installation', 'user-guide', 'troubleshooting']) {
    await append('docs/' + name + '.md');
  }
  await append('LICENSE');
  await append('THIRD_PARTY_NOTICES.md');
  return Buffer.concat(blocks);
}

export async function writePlanningText(planningRoot, destination) {
  await writeFile(destination, await renderPlanningText(planningRoot));
}
