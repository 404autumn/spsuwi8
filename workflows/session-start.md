Read this entire prompt before execution and re-establish the present step's contract. Do not automatically inherit previous session/prompt/task tools, procedures or output/write paths unless this prompt expressly requires them.

Before restoring session state or resuming work, **identify, directly read and apply** the current execution surface's project-level instructions (e.g., private-development ChatGPT Project Instructions) and, after binding the exact target below, the selected target's applicable project-designated local instructions/rules. Determine their actual active path, loading hierarchy and scope from the selected client and current project state, not a universal filename. Examples include Codex `AGENTS.md`, Claude Code `CLAUDE.md` or an actually supported import, Cursor `.cursor/rules` or applicable `AGENTS.md`, Antigravity `AGENTS.md`/`GEMINI.md` or `.agents/rules`, and legacy Gemini CLI `GEMINI.md` only when its enterprise/API-key route is actually supported; a file's existence alone does not prove the selected client loaded it. Use the applicable client's existing instruction-loading contract (PS04 owns authoring/reconciliation), without requiring every other client's instruction files.

When the **complete current applicable instruction text** is already present in this live model context through a verified client-provided loading path, reuse that reading. Otherwise directly read each required active instruction source in full and establish its actual applicability; do not infer complete loading from a filename, summary, historical Handoff or old chat. Record the exact missing content or loading evidence if it materially affects restoration or execution, rather than claiming it was read. These instructions do not override the target project's technical Architecture. Reuse the exact current release/Skill entry and verified directly addressed sources; inspect only applicable client instruction paths and required target evidence. Do not recursively enumerate installed source bundles, unrelated global instructions, workspaces or historical archives when direct current paths and identities suffice. Required complete current source reading remains mandatory.

## Intent and stop boundary

Apply Operating Model §4.1. A plain new-session start, resume-menu selection or request to report the current position is **restoration only** unless the current user explicitly requests continued execution. Restore and report in this invocation, recommend the nearest necessary dependency, offer only meaningful alternatives, and stop. Do not activate Core, begin Next Task/PS stages, create branches or worktrees, edit files, install dependencies, synchronize changes, trigger CI or otherwise mutate the project for this default request. A previous Handoff's instruction, old Mission, prior Core usage or a ready verdict is not present execution intent. An explicit resume-and-continue request permits the already authorized continuation without a redundant confirmation. An actual current Core caller and explicit Re-entry retain their distinct routes below. No new Core outcome or approval gate is required.

## Bind target project first

**Before reading project-local restoration material**, establish the exact target for **this invocation**:

- Use direct present target evidence: current user request, established still-applicable Mission target/owner or an explicit Core caller target.
- If the runtime is explicitly bound to exactly **one** project/workspace root, its exact identity and management mode can be verified from current client/file or repository metadata, and there is no competing candidate, that binding may establish target. Working directory, recently opened files and old session clues alone are not enough.
- A workflow/control repository, product authoring repository, Core or recently inspected/changed repository does **not** thereby become this Mission's target.
- Handoff, Long-term Memory, issues, prior chat, summaries and another repository's Next Action **MUST NOT** select the current target.
- If target is unresolved, do not read arbitrary repositories' Handoff/Memory/issues to invent a restoration. Resolve only the minimum target identity first.

Keep the confirmed current target fixed throughout restoration. An ordinary local folder is a real bound project: verify its canonical root, current management mode and relevant file/path evidence under Operating Model §2.4 and Architecture §9. Do not require Git, infer shared history/remote, or silently widen to a parent, nested repository or alias. If the intended root differs from the selected client workspace, give the actual supported opening/selection instruction and re-observe it rather than reading the wrong project's records or overriding the Host selection. Only when no durable project location has been bound is the current user/caller's specific goal a **provisional planning target**; a user-carried report alone cannot establish target or mutation authority. Do not require a fabricated repository/HEAD for preliminary PS01/PS02 planning. If a Handoff mentions a different next project, that is **cross-project continuation information**, not automatic rebinding. Only a current user/Mission/caller target or explicit authorized orchestration transition can select that different project as the new target.

### Local Git checkout/worktree boundary

When execution occurs in a target Local Git checkout or derived worktree, local files being accessible **do not** prove current repository freshness.

Before state restoration/new mutation, as relevant check:

- Exact Git repository/worktree identity from metadata.
- Current branch or detached HEAD and exact local HEAD.
- Tracked/untracked working-tree changes.
- Matching shared remote identity, if configured, and relevant upstream/remote refs.
- Where remote freshness materially affects restoration, use the minimum permitted remote read to determine local relation to relevant remote state: `aligned / behind / ahead / diverged`. In restoration-only mode do not update local refs or integrate remote changes; report the evidence gap or required synchronization if read-only comparison cannot settle it. With authorized continuation, refresh relevant refs only when needed and permitted.

Different PCs' local clones do not share local-only state. An uncommitted change, unpushed commit, private branch or local Handoff on another machine is not shared evidence; do not mark it complete/deleted/stale just because it is invisible on the present machine. Likewise, different worktrees on the same PC share Git objects but not uncommitted working files or index state. A missing Handoff or pending file in the selected worktree is not proof that a different worktree's local-only work was deleted, integrated or accepted; verify the exact current root/HEAD and any explicitly identified originating worktree without silently rebinding the execution target.

If checkout is **clean** and its relevant tracked branch is simply **behind** its remote, normal non-destructive fast-forward synchronization MAY be performed as a continuation prerequisite **only if** current explicit continuation scope and project rules allow it. Restoration-only reports the dependency without applying it.

For `dirty / ahead / diverged / detached`, do not automatically reset, rebase, stash, force-update, delete local changes or overwrite another branch. Establish local-only work's owner/intended continuation, preserve it, and resolve only necessary checks/synchronization boundaries.

If remote cannot be checked now, do not treat last-known remote state as current truth. When remote freshness affects Next Action correctness, retain that evidence as a prerequisite; otherwise separate the unverified remote dimension and continue feasible read-only restoration.

## Re-entry invocation

If the current user request/authorized caller clearly indicates Re-entry intent under current `OPERATING_MODEL.md` and `workflows/re-entry.md`, complete ordinary restoration but **do not execute or finalize the restored Next Action/execution subject/route as current route**. Return them only as continuity evidence.

Re-entry itself owns Preserve/Reopen isolation and route selection; do not replicate or pre-execute that logic here.

After required restoration, preserve Re-entry intent, target and evidence, then transfer control to `workflows/re-entry.md`. Without Re-entry intent, apply the current restoration-only or explicitly authorized continuation boundary.

## Core invocation

Apply Core mode only if the **current caller** expressly identifies this invocation as Core mode. Do not infer it from previous session/order.

Core mode requires the same source checks, full applicable Handoff read, Long-term Memory/issue inspection, stale segregation, restoration and validation below. The current Core caller represents an already authorized execution context, not something to start merely because a Handoff mentions a Mission. Recover established Required Actions and pending workflow prerequisites from reliable current evidence; return the exact gap rather than silently restarting with an empty set. Ordinary-folder invocations retain the observed selected root and applicable file evidence; no Git-only protected operation or invented Core admission.

Compare Core caller-supplied target against the target bound above. If they do not refer to the same project, **return target mismatch to Core without reading project-local continuity or selecting another route**.

After checks in Core mode:

- With Re-entry intent, return Verified Frontier, progress verdict, restored Next Action/execution subject/route **as continuity evidence** and identify Re-entry as the next workflow.
- Without Re-entry, return Verified Frontier, verdict, Next Entry Point and applicable execution subject/route.

Do **not** execute the next workflow inside Session Start in Core mode.

With no Core caller, apply the standalone intent and stop boundary above; Re-entry intent takes precedence.

If a durable target project exists, locate the previous Handoff **only in that project's verified folder or repository**. Also inspect any additional current restoration evidence supplied with this invocation.

A user-supplied **LIMITED HANDOFF — NO BOUND PROJECT** (including legacy **LIMITED HANDOFF — NO REPOSITORY**) from planning is only provisional continuity input, not a durable project Handoff or trusted Core receipt, even if the receiving session has now selected a real project. A bound ordinary folder is itself a durable target; a portable input does not change that. Directly inspect the complete supplied portable Handoff, PS01 research, reviewed PS02 Architecture candidate and PS02 report where available, their original evidence and actual release/source identity, and still-applicable decisions/actions. Treat the portable `ARCHITECTURE.md` as a reviewed candidate, not active authority in the receiving project; a filename or claimed saved path is insufficient. For an earlier transfer, retain the actual incomplete stages. Reuse valid evidence and identify only the missing or invalidated prerequisite; do not treat a carried `ACCEPTED`/`ROUTE_ADMITTED`/`RETURN_VERIFIED` claim as authenticated proof. Independently verify accessible protected admission/parent/Required Action provenance with the trusted current client/Core integration where applicable and authorized, or report the exact verification gap; do not activate a new Core Mission solely to reconstruct a receipt in restoration-only mode. Preserve accessible research/design work without blindly redoing it. Do not create/read a Handoff, Memory or issue file in another project as a fallback.

For bound projects, directly read existing active authoritative sources and the complete applicable project-owned Handoff before resuming. At first receipt of a portable planning transfer, inspect its full supplied material separately from any actual project archive; absence of a durable Handoff in a new target does not invalidate accessible planning work. Reuse saved PS01–05 reports and exact reviewed drafts where relevant, including before the first active Architecture; verify their actual selected-project paths and evidence. Source-system state supersedes a transferred report. Prioritize each document's actual role over presentation order.

## 1. Restoration order

1. After target and applicable project-level/local instruction rules are confirmed and read where available, **read the entire current active Architecture or equivalent project-authoritative technical baseline**, from beginning to end **if one exists**; reuse a complete current reading already established in this live context without drift. Before active Architecture exists, inspect the actual saved PS01/PS02 evidence and reviewed draft (or accessible provisional input), without representing either as active materialized authority. Directly read other applicable integrated/baseline instructions. A quote or summary in Handoff, chat, attachments or Project Sources does not substitute for required current source.
2. If a durable target exists, inspect and **fully read the latest applicable Handoff of that target** under §2 if present; directly read additional current attachments where supplied. If none exists, reconstruct only what current project evidence supports and report the absence without inventing or creating a Handoff. Without a durable target, inspect expressly provided limited continuity material and accessible underlying evidence, preserving unverified provenance. For a planning transfer with a verified actual receiving target, reconcile its original evidence and current file/revision baseline. Identify the next required report-storage and reviewed-Architecture adoption dependency under Operating Model §8.3. After explicit continuation, use PS01/PS02's existing report owners to preserve imported evidence under the selected project's conventions, including the limited Handoff as original continuity input (not a verified project-local Handoff). Use existing applicable workflow admission/review and document adoption with original evidence where required, never a fabricated previous Core receipt. In restoration-only mode do not create a new project, import files, materialize Architecture or start PS03–05; if target selection, bootstrap, storage or adoption is still needed, report that prerequisite for separately authorized continuation.
   - If active Architecture or Handoff designates documents as **directly required** to decide/execute/accept current Mission, Verified Frontier, unresolved blocker or Next Action—including execution contracts, plans and evidence—**directly read each entire current version**. Follow recursively designated prerequisite contracts when genuinely required.
   - Scope direct reading to actual contributions to the current intent: in restoration-only mode, read sources needed to establish the Mission, current position, outstanding evidence and recommendation; defer execution-only contracts and prerequisites until continuation is authorized. Incidental links, unrelated past archives or finished work do not make full reading obligatory. If the same current identity was already fully read in this live context and no drift occurred, do not repeat it. Full-reading does not rerun completed tests, CI or effects; a remaining execution-only check is reported as such, not performed merely to report readiness.
3. Check whether the target has an existing project-local Long-term Memory owner:
   - Read the existing Memory file/equivalent owner if present.
   - Use it only for reusable reviewed/resolved knowledge and rationale.
   - Do not elevate it above Architecture, actual repository, issue owner or Handoff.
   - Current authority/repository evidence wins on conflict.
   - Do not invent/add Memory to reconstruct an absent historical point.
   - Do not create Memory merely because a new session began.
4. Separate superseded/inapplicable historical baselines as `stale`.
5. Check whether Handoff's stated baseline matches current active authority.
6. From Handoff restore each item **with its original evidence level and qualification retained**:
   - Current / Final Mission and active bounded work's dependency relationship.
   - Work purpose and current location.
   - Material progress.
   - Confirmed outcomes/decisions.
   - Verified completion point/Verified Frontier.
   - Rejected/deferred approaches.
   - Outstanding issues and blocker.
   - Next Entry Point.
   - Next-work instructions and designated execution subject/route.
   - Any different repository named as a next target only as cross-project information, **never as current target binding**.
7. Where additional post-Handoff reports, diffs, logs or results are provided, update **only affected** state based on their evidence.
8. If Handoff references an issue log, or carries unresolved issue/blocker/contract drift/validation failure and an issue owner exists, check necessary project-local issue records:
   - Reuse the specified owner/path.
   - Compare unresolved work with Handoff.
   - Prefer actual repository evidence for post-Handoff state changes.
   - Do not treat issue-log existence as automatic Next Action or repair authority.
   - Do not create/update issue logs within Session Start.
9. Once required restoration closes without a real blocker:
   - With Re-entry: in Core mode return current Verified Frontier/verdict/restored continuity evidence plus Re-entry entry identity to Core; in standalone mode transfer to Re-entry without executing old Next Action.
   - Without Re-entry: in Core mode return Verified Frontier/verdict/Next Entry Point and execution subject/route. In standalone restoration-only mode, report current position, recommended next dependency and genuinely meaningful alternatives under §6, then stop without executing it. With explicit continuation, only after confirming the still-applicable Current / Final Mission and that the Next Entry Point is a required dependency, continue using the valid current target/execution route. A cross-project transfer needs separate current target authorization before switching.

An older Handoff lacking an explicit Current / Final Mission field does **not** turn its bounded session purpose into a new final Mission. Recover a single Mission from the current request, confirmed Mission, active authority and Handoff's other explicit continuity evidence where possible; otherwise ask only enough to establish it rather than inventing a new Mission.

## 2. Verify project Handoff

When an actual durable target exists, use **only that project** to locate its project-local Handoff archive. Without a bound project, **do not search another project** or assume durable Handoff exists; use only the limited current-user-provided material described above.

- Reuse its existing location, defaulting to `docs/handoffs/` only where no convention exists.
- Do not search/fallback into another repository's Handoff archive.
- Inspect current archive entries and identify **latest applicable Handoff**.
- If a newer Handoff exists but an older one is selected, verify/document why the newer is inapplicable to this target/Mission.
- A date/name alone does not prove applicability, but do not blindly choose an older Handoff without checking newer entries.

Before reading the selected Handoff, verify the archive belongs to **this target**; check the record's stated project identity against the verified target and exclude mismatches. For ordinary folders check actual canonical root and available content, not Git metadata. If mismatched, do not read/use it as this project's continuity evidence. If an explicitly identified Handoff belongs to another worktree of the same repository, verify whether its content and referenced local-only state are actually accessible to this session; do not treat shared Git history as file availability or search unrelated worktrees for a substitute. If required content is inaccessible, retain the originating worktree identity and exact verification gap instead of restoring a guessed or older state.

**Directly read the entire applicable Handoff text**; filenames, search hits, partial sections, prior chat quotes and summaries are insufficient. Reuse an already established complete reading of that exact current record in this live context if unchanged.

Session Start does not create, edit, rewrite, duplicate or relocate Handoffs.

## 3. Source roles and priority

- **Architecture/authoritative baseline:** current contract, safeguards, owners and judgment criteria.
- **Handoff:** transfer of last session's state and context; not authority to switch the target repository.
- **Long-term Memory:** reusable reviewed/resolved project lessons/rationale, **not** current-state, unresolved-work or current-contract owner.
- **Additional attachment or pre-repository limited transfer report:** evidence candidates and user-reported continuity; never authenticated Core admission or current repository facts merely because supplied.
- **Project issue owner/log:** project-local unresolved issues, blockers, contract drift or persistent repair; not Architecture semantics or Handoff state.

Do not presume Project Sources contain a complete history or live repository state.

Current authoritative baseline wins if Handoff contract assertions conflict. Current directly verified source-system facts win if Handoff's external-state claims are stale; those facts do not automatically change Architecture meaning.

Absent new conflict, material change or error evidence, do **not** reconstruct Handoff progress from the beginning for ceremony.

## 4. Classify restored state

Use evidence-level categories:

- `CONFIRMED` — may be used as Next Action premise.
- `UNVERIFIED` — do not assume factual before evidence.
- `NOT_EXECUTED` — not performed.
- `BLOCKED` — no authorized feasible GPT DIRECT/AGENT or equivalent route for the current required dependency.

Use Verified Frontier as the resume baseline. Do not rerun accepted scope without new material invalidation.

Separate user/agent-reported external facts from independently verified facts.

Long-term Memory cannot alone establish current state or outstanding issue status.

A Handoff/issue `BLOCKED`, `FAIL`, review finding or error is **evidence of a condition**, not automatic repair authorization. If its current applicability/cause is unknown, keep it `UNVERIFIED` and check necessary evidence first.

## 5. Handle mismatches or unreadable required evidence

Determine whether any of these actually affects the current work:

- Current target project/repository cannot be established.
- Chosen Handoff belongs to a different project/repository.
- Required authoritative source cannot be read directly.
- A current directly required linked document cannot be fully read, or its applicability cannot be established.
- Handoff cites a baseline different from current active authority.
- Handoff and additional evidence disagree.
- Handoff, project issue owner and current repository evidence disagree about status.
- Long-term Memory conflicts with current authority or source-system evidence.
- Material inconsistency exists beyond Verified Frontier.
- Current / Final Mission or the Next Entry Point's required-dependency relationship remains uncertain.
- Authoritative contract for the next action cannot be determined.

**Only if** the current required dependency is actually blocked, report:

```text
PROGRESS BLOCKED
Reason:
Unavailable evidence or conflicting sources:
Currently verified scope:
Exact further verification needed:
```

Do not fill missing state by assumption or force an execution, mutation or acceptance judgment dependent on an unreadable authoritative source.

Stale or conflicting Long-term Memory alone is **not** a blocker. Disregard it or check only affected evidence if it materially changes the current dependency.

If a discrepancy does not affect the immediate required dependency, isolate only that part as `UNVERIFIED` and continue feasible restoration or explicitly authorized work.

## 6. Restoration result and next entry

Do not summarize the entire Handoff again. Briefly show only the evidence needed to establish whether continuity was restored, using plain language under Operating Model §4.1.

### Current position

- Current / Final Mission:
- Current bounded Work Unit and its relationship to the Mission's required dependency:

Explain current Verified Frontier and immediate continuation point in one or two lines.

### Sources checked

- Current project identity, actual location/management mode and applicable file/revision baseline.
- Active authoritative source, or its verified absence and relevant stage evidence.
- Project Handoff and additional material.
- Directly relevant documents: entire current source read / not applicable / unverified (identify the exact gap).
- Long-term Memory: checked / not applicable / unverified.
- Project-local issue owner: checked / not applicable / unverified.
- Stale, conflicting or unverified facts.

### Continuation verdict

- Ready to proceed / prerequisite check required / blocked.
- Recommended next work and why it is the nearest required dependency; show only other genuinely viable user choices (including optional work if useful), not an artificial menu. Explain any material consequence and actual blocker. State whether restoration alone changed any project state.

In **Core mode**, after the necessary checks/report, return restoration evidence and Verified Frontier to Core. For Re-entry, include restored Next Action/execution subject/route as continuity evidence and the Re-entry workflow entry. Otherwise return the next entry point and selected subject/route. Do not execute the next workflow inside Session Start.

In **Standalone mode**:

- **Re-entry intent**: do **not** execute restored Next Action; transfer control to `workflows/re-entry.md`.
- **Restoration only** (default): finish the minimum read-only restoration checks, report current position/recommendation and meaningful alternatives, then **stop and await the user's choice or instruction**. If a needed check requires a change, report it as a prerequisite rather than perform it. Do not start an implementation/toolchain setup/validation cycle merely to show readiness. A ready verdict is not permission to execute. This is a completed restoration, not Mission completion or a Core activation.
- **Explicit continuation**: if ready, execute the appropriate next entry under its current contract in the same response; if prerequisite verification is needed, perform the minimum authorized check then continue where possible. Do not add a second approval turn solely to report restoration.
- **Blocked**: report actual blocker and exact needed input/evidence; stop the affected execution.

A later user choice to continue uses this restored evidence within its unchanged scope. Do not repeat the entire restoration simply because that choice arrives.

## 7. Resume discipline

Only once continuation is explicitly authorized or the current authorized Core caller routes it:

- Use the current applicable authoritative source.
- Preserve still-valid Handoff-confirmed decisions and Verified Frontier.
- Do not repeat failed/rejected approaches without new evidence.
- Do not promote unverified effects to accepted completion.
- Do not skip prerequisite contracts or required validation.
- Compare new evidence with previously verified facts.
- Do not unilaterally decide a new Architecture change or user choice.
- Do not treat Long-term Memory as authoritative contract, current-state or unresolved-work owner; use old lessons only while applicable to current authority/evidence.
- Do not use the project issue owner as automatic execution backlog.
- Do not treat one issue in Handoff and issue owner as two separate problems.

With **Re-entry intent**, these usual Next Action/subject/route preservation rules do not predetermine the route. Preserve restored evidence, then transfer to Re-entry for opened design scope and new route selection.

If Handoff contains a complete actionable next-work instruction and current Architecture, supplemental material, actual repository facts, capability/authority/runtime and project-local rules do not invalidate it, **reuse that instruction and its designated execution subject/route** rather than rewriting it for style.

When Handoff's next target names a different repository, retain it only as cross-project continuation information unless current user/Mission/Core caller or authorized orchestration transition established that repository as the new target. Do not switch or read the other repository's Handoff under the already bound target.

Retain the previously designated execution subject/route while its present capability, authority, required runtime and project-local constraints remain valid; re-evaluate the **affected segment only** if those conditions changed. Do not change routes merely because another feels preferable.

If the instruction is invalid or needs prerequisites, determine the minimum correct dependency at Verified Frontier instead of forcing it. Where final Mission or dependency chain itself cannot be established from current evidence, verify that essential boundary first instead of inferring implementation/repair work.

For an external agent continuation, use the actual downstream execution workflow's instruction and output-transport contract rather than defining a second Markdown fence format in Session Start.

**Immediately before actual work**, self-check:

1. Is the existing folder/repository directly bound and verified with applicable file or revision evidence, or is the current specific unbound planning intent established without pretending it is a real writable target?
2. Is exactly one still-applicable Current / Final Mission established from current user request, confirmed Mission, active authority and Handoff continuity evidence?
3. Is active bounded work / next entry point an applicable required dependency of that Mission?
4. Where a durable project exists, are Handoff and other project-local sources from this exact project? Otherwise, is the limited report kept provisional rather than treated as project authority?
5. Where a durable project exists, has a newer applicable Handoff been overlooked in favor of an older one?
6. Was a cross-project Handoff next target improperly treated as target rebinding?
7. Did the executing model fully read the **existing** active Architecture/equivalent, entire applicable project Handoff **where available**, and all directly required accessible source evidence, without fabricating missing pre-repository sources or promoting a limited report to authority?
8. Were applicable project-level and project-local instructions read directly and applied?
9. Are the original evidence levels and qualifications retained for restored facts?
10. Did additional attachments/current repository facts invalidate the stored next instruction or entry point?
11. Is work before Verified Frontier being repeated without a new material reason?
12. Is a restored execution subject/route being arbitrarily changed?
13. Are issue/Memory administration tasks displacing the actual current required dependency?

If any check reveals an issue, correct/re-evaluate **only affected state**, then continue where admitted.
