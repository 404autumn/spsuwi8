// Cursor-native beforeShellExecution gate for one exact spsuwi8 checkpoint.
// The Cursor Plugin registers it with failClosed:true. The adapter does not
// authenticate user consent, mint grants, or dispatch Git effects.
import { isAbsolute } from 'node:path';

const MAX_INPUT = 1024 * 1024;
const protectedCommand = command =>
  /spsuwi8[\s_-]*checkpoint/i.test(command) ||
  (/update-ref/i.test(command) && /spsuwi8/i.test(command));

async function readInput() {
  let raw = '';
  for await (const chunk of process.stdin) {
    raw += chunk;
    if (raw.length > MAX_INPUT) return { raw, tooLarge: true };
  }
  return { raw, tooLarge: false };
}

async function decide({ raw, tooLarge }) {
  if (tooLarge) return 'INPUT_TOO_LARGE';
  let input;
  try { input = JSON.parse(raw); }
  catch { return 'HOOK_INPUT_UNREADABLE'; }

  const command = input?.command; // Cursor beforeShellExecution payload
  if (typeof command !== 'string') return 'HOOK_INPUT_UNREADABLE';
  if (!protectedCommand(command)) return null;

  const { createInstalledNativeLocalGitCheckpoint, parseNativeLocalGitCheckpointCommand } =
    await import('./installed-core.mjs');
  const { sameLocalGitRepository } = await import('./installed-local-git-host.mjs');
  const parsed = parseNativeLocalGitCheckpointCommand(command);
  if (!parsed) return 'NATIVE_COMMAND_NOT_EXACT';
  const root = process.platform === 'win32'
    ? parsed.root.replaceAll('/', '\\') : parsed.root;
  if (!isAbsolute(root)) return 'NATIVE_COMMAND_NOT_EXACT';

  // Client-provided project identity is only a candidate, not a write grant.
  const project = process.env.CURSOR_PROJECT_DIR;
  if (typeof project !== 'string' || !project) return 'CLIENT_PROJECT_NOT_BOUND';
  if (!(await sameLocalGitRepository(root, project))) return 'CLIENT_PROJECT_SCOPE_MISMATCH';

  const native = await createInstalledNativeLocalGitCheckpoint({
    root, shell: process.platform === 'win32' ? 'powershell' : 'bash',
  });
  const admission = await native.core.admit(parsed.request, command);
  return admission.status === 'ADMITTED' ? null : admission.reason;
}

let reason;
try { reason = await decide(await readInput()); }
catch { reason = 'NATIVE_ADMISSION_EVIDENCE_UNAVAILABLE'; }

if (reason) {
  const message = 'spsuwi8 Core refused this protected Local Git checkpoint before dispatch: ' + reason;
  process.stderr.write(message + '\n');
  process.stdout.write(JSON.stringify({
    permission: 'deny', user_message: message, agent_message: message,
  }));
  process.exitCode = 2;
} else {
  // Never return "allow" to bypass Cursor's own permission decision.
  process.stdout.write(JSON.stringify({ permission: 'ask' }));
}
