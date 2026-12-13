// Client-owned PreToolUse hook entry of the installed Claude Code Plugin.
//
// Claude Code runs this BEFORE its own permission flow for Bash/PowerShell
// calls that name spsuwi8 (hooks.json `if` filter) or that it cannot parse.
// A command carrying checkpoint identity or a potentially protected ref update
// is treated as a protected Core effect: it
// must be the exact native compare-and-swap checkpoint command for a currently
// admissible prepared effect, or it is blocked before dispatch. An admitted
// command returns NO decision, so the client's own allow/deny/ask rules and
// prompts still decide; this entry never returns "allow" and never creates a
// user/project/Host grant. Other commands are left untouched.
//
// Fail closed: every refusal, unreadable input and internal error exits 2
// (Claude Code's documented blocking exit for PreToolUse) with the reason on
// stderr, plus the equivalent JSON deny. A crash, missing runtime or timeout
// outside this code is blocked by the registration's `onFailure: "block"`.
import { isAbsolute } from 'node:path';

const MAX_INPUT = 1024 * 1024;
// The generated command carries a reserved mission identity and update-ref.
// A plain mention of a checkpoint in a commit message or search is not that
// effect. Keep the conservative ref-update check for malformed commands.
const protectedCommand = command =>
  /spsuwi8[\s_-]*checkpoint[\s_-]+mission\s*=/i.test(command) ||
  (/update-ref/i.test(command) && /spsuwi8/i.test(command));

async function readInput() {
  let raw = '';
  for await (const chunk of process.stdin) {
    raw += chunk;
    if (raw.length > MAX_INPUT) return { raw, tooLarge: true };
  }
  return { raw, tooLarge: false };
}

/** Returns null to leave the client flow unchanged, or a refusal reason. */
async function decide({ raw, tooLarge }) {
  // This entry only starts for spsuwi8-named or unparseable commands, so an
  // input it cannot classify is refused rather than allowed through.
  if (tooLarge) return 'INPUT_TOO_LARGE';
  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    return 'HOOK_INPUT_UNREADABLE';
  }
  const command = input?.tool_input?.command;
  if (input?.hook_event_name !== 'PreToolUse' ||
      !['Bash', 'PowerShell'].includes(input.tool_name) ||
      typeof command !== 'string' || !protectedCommand(command)) {
    return null;
  }
  if (input.tool_name !== 'Bash') return 'NATIVE_CHECKPOINT_REQUIRES_BASH_TOOL';
  const { createInstalledNativeLocalGitCheckpoint, parseNativeLocalGitCheckpointCommand } =
    await import('./installed-core.mjs');
  const { sameLocalGitRepository } = await import('./installed-local-git-host.mjs');
  const parsed = parseNativeLocalGitCheckpointCommand(command);
  if (!parsed) return 'NATIVE_COMMAND_NOT_EXACT';
  const root = process.platform === 'win32'
    ? parsed.root.replaceAll('/', '\\') : parsed.root;
  if (!isAbsolute(root)) return 'NATIVE_COMMAND_NOT_EXACT';
  // The client's project directory is a candidate target only; the selected
  // root must be that same repository (e.g. its linked work-branch worktree).
  const project = process.env.CLAUDE_PROJECT_DIR;
  if (typeof project !== 'string' || !project) return 'CLIENT_PROJECT_NOT_BOUND';
  if (!(await sameLocalGitRepository(root, project))) return 'CLIENT_PROJECT_SCOPE_MISMATCH';
  const native = await createInstalledNativeLocalGitCheckpoint({ root });
  const result = await native.core.admit(parsed.request, command);
  // Admitted: no decision, so the client's own permission flow decides next.
  return result.status === 'ADMITTED' ? null : result.reason;
}

let reason;
try {
  reason = await decide(await readInput());
} catch {
  reason = 'NATIVE_ADMISSION_EVIDENCE_UNAVAILABLE';
}
if (reason) {
  const message = 'spsuwi8 Core refused this protected Local Git checkpoint before dispatch: ' + reason;
  process.stderr.write(message + '\n');
  process.stdout.write(JSON.stringify({ hookSpecificOutput: {
    hookEventName: 'PreToolUse', permissionDecision: 'deny',
    permissionDecisionReason: message,
  } }));
  process.exitCode = 2; // documented PreToolUse blocking exit, even if JSON were ignored
}
