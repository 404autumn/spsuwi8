#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { openPinnedSourceBundle } from './installed-source-loader.mjs';
import { installedReleaseId } from './installed-core.mjs';

const usage = 'Usage: spsuwi8 doctor [--local-git ABSOLUTE_ROOT] | --version | --help';
const args = process.argv.slice(2);

if (args.length === 1 && ['help', '--help'].includes(args[0])) {
  console.log(usage);
} else if (args.length === 1 && args[0] === '--version') {
  console.log(installedReleaseId);
} else if ((args.length === 1 && args[0] === 'doctor') ||
           (args.length === 3 && args[0] === 'doctor' &&
            args[1] === '--local-git' && args[2].length > 0)) {
  let sourceIntegrity = 'failed';
  try {
    const source = await openPinnedSourceBundle({
      bundleRoot: fileURLToPath(new URL('./source-bundle/', import.meta.url)),
      expectedReleaseId: installedReleaseId,
    });
    const verifiedFiles = await source.verifyAll();
    sourceIntegrity = 'verified';
    // A verified source bundle alone cannot prove the owning installed
    // package has the same version or runs on a supported Node.js release.
    const packageInfo = JSON.parse(await readFile(
      new URL('./package.json', import.meta.url), 'utf8'));
    if (packageInfo.name !== 'spsuwi8' ||
        typeof packageInfo.version !== 'string' ||
        !installedReleaseId.startsWith(`${packageInfo.version}+source.`)) {
      throw new Error('INSTALLED_PACKAGE_VERSION_MISMATCH');
    }
    const minimumNode = /^>=(\d+)$/.exec(packageInfo.engines?.node ?? '')?.[1];
    if (minimumNode === undefined ||
        Number(process.versions.node.split('.')[0]) < Number(minimumNode)) {
      throw new Error('UNSUPPORTED_NODE_VERSION');
    }
    const report = {
      command: 'doctor',
      sourceIntegrity: 'verified',
      releaseId: installedReleaseId,
      packageVersion: packageInfo.version,
      verifiedSourceFiles: verifiedFiles,
      nodeVersion: process.versions.node,
      nodeRequirement: packageInfo.engines.node,
      nodeCompatibility: 'supported',
      clientRegistration: 'not_checked',
      connection: 'not_checked',
      authorization: 'not_checked',
      missionExecutable: 'not_verified',
    };
    if (args.length === 3) {
      // Caller-supplied path is a read-only inspection candidate, NOT a
      // client, user, project or Host permission. No Core admission occurs.
      // Never broaden a subdirectory, alias or non-Git root automatically.
      let observed = null;
      try {
        const { inspectLocalGitProject } = await import('./installed-local-git-host.mjs');
        observed = await inspectLocalGitProject({ root: args[2] });
      } catch {
        // Do not disclose path contents or low-level local Git errors.
      }
      if (!observed) {
        console.error(JSON.stringify({
          command: 'doctor',
          scope: 'READ_ONLY_LOCAL_GIT_METADATA',
          sourceIntegrity: 'verified',
          reason: 'LOCAL_GIT_PROJECT_SCOPE_UNVERIFIED',
          authorization: 'not_checked',
          missionExecutable: 'not_verified',
        }));
        process.exitCode = 1;
      } else {
        console.log(JSON.stringify({
          ...report,
          scope: 'READ_ONLY_LOCAL_GIT_METADATA',
          localGitProject: {
            status: 'LOCAL_GIT_PROJECT_OBSERVED',
            ...observed,
            projectBinding: 'CALLER_DIRECTORY_CANDIDATE_ONLY',
            projectAuthority: 'not_checked',
            hostAuthority: 'not_checked',
            coreAdmission: 'not_executed',
            missionExecutable: 'not_verified',
          },
        }));
      }
    } else {
      console.log(JSON.stringify(report));
    }
  } catch (error) {
    console.error(JSON.stringify({
      command: 'doctor',
      sourceIntegrity,
      reason: error instanceof Error ? error.message : 'UNKNOWN_ERROR',
    }));
    process.exitCode = 1;
  }
} else {
  console.error(usage);
  process.exitCode = 2;
}
