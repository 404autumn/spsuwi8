Read this entire prompt before execution and re-establish the current phase's execution contract. Do not automatically inherit preceding session/prompt/task execution methods, tools or output/write target unless required here.

Choose the next necessary work, determine the appropriate execution subject/route and **perform the selected work** under current verified state and latest authorized Architecture.

Before selecting/executing, directly read current applicable project-level instructions (e.g. ChatGPT Project Instructions) and the project-designated local instruction/rule source. Determine active path/version from current project state, not hardcoded universal paths. These instructions do not supersede project-local technical Architecture; historical Handoff, chat, summary or copies do not replace current required source reading.

Before selecting the next dependency under §2, apply Operating Model §§1, 2.1 and 7 to the current user intent, scope and decisions.

## Core invocation

Apply Core mode only when the **current caller** explicitly identifies Core mode; never infer it from previous session or workflow order.

Core mode still uses the Next-task selection, execution-subject decision, failure, Architecture/evidence, implementation and verification contracts below.

In Core mode, handle exactly one required dependency as far as presently authorized capability/runtime permits. If its execution spans distinct subjects/runtimes, execute capable segments and **reselect the subject of each remaining segment** from actual current capability/authority/runtime. An already-authorized bounded executor transfer is not a new user decision. Do not declare dependency acceptance or advance Verified Frontier until its applicable due evidence closes. Where Operating Model §5.3 permits temporary external-validation deferral, retain pending acceptance unresolved and return its exact scope plus evidence that Core may select the next allowed bounded dependency; this invocation **does not start that next dependency itself**.

Even for workflow-local outcomes `AGENT`, `ARCHITECTURE CHANGE FIRST`, `USER DECISION REQUIRED`, `BLOCKED` or `MISSION COMPLETE`, return the necessary result/evidence to Core. `AGENT` is a subject classification, **not** automatically user-mediated stop. Only if Host/provider cannot dispatch an already-authorized bounded segment directly and actually requires user procedural transfer does a separate control-transfer boundary apply.

Without a Core caller, follow the original **standalone continuous execution** and its stop rules.

## 1. Choose execution subject for the current segment

**After** choosing a necessary dependency, classify **one execution subject/outcome** for each current execution segment. Reselect when the capability/runtime boundary changes; without a valid temporary-CI continuation exception, do not move to sibling/next dependency before present acceptance closes.

Execution subject is not fixed for a Mission or entire task: after any segment/agent return, check same-dependency remaining acceptance and actual current tools, authority, runtime and validation need.

### DIRECT

Apply Operating Model §9: execute the current segment with the current executor's actual authorized tools. Do not delegate direct-capable work merely because another segment needs a different runtime.

For project text creation/update and implementation quality, apply current `OPERATING_MODEL.md` §10. For an ordinary local folder use actual selected-root and before/after file evidence and authorized native tools rather than a Git-specific mutation, branch or CI requirement. Retain project-required safeguards and validation; do not redefine the transport or create another permission owner.

### AGENT

Apply Operating Model §9: select `AGENT` only for the current segment requiring a separate authorized executor. It does not decide the route for later review, publication, integration or verification.

Examine actual available authorized local runtime, project environment, CI or designated external executor before declaring a segment blocked. If a separate executor is needed, prepare its actionable instruction from current Verified Frontier and authority.

Apply §9 of Operating Model to repository transport, publishing capability and actual result channels.

Even where Core mode selects AGENT, if Core/Host can directly dispatch within user scope, project authority, provider permission and applicable cost boundary, continue Mission ownership without returning it to the user. Where provider UI requires user initiation/transfer but no new semantic choice, return the exact procedural control transfer. Distinguish new cost, credentials/TOS/admin approval, irreversible authority and genuine preference as human decision boundaries.

Prepare a minimum immediately usable agent instruction for the needed segment only.

### ARCHITECTURE CHANGE FIRST

Select when the dependency first requires a change to Architecture/authoritative document behavior, meaning or ownership, **or materialization of an already authorized durable change**.

If new meaning is unsettled, report required change/evidence without editing the actual document. If meaning was already confirmed and only authoritative materialization remains, do not ask for the same decision again; identify `workflows/authoritative-document-update.md` as the next execution contract.

### USER DECISION REQUIRED

Select when an unresolved material product-intent decision requires the user under Operating Model §7, or the current authoritative contract requires human authorization, including an actual new cost, credential, TOS, admin approval or irreversible-risk decision.

Do not confuse routine authorized executor continuation or a provider UI's purely procedural transfer with a new user decision.

### BLOCKED

Apply Operating Model §9's `BLOCKED` condition to the current required dependency and actual permitted DIRECT/AGENT alternatives.

### MISSION COMPLETE

Select only when the still-applicable final Mission satisfies Operating Model §10.4, including its confirmed intended outcome, and no evidenced required dependency remains.

Use the original confirmed/restored Mission, **not** the preceding bounded dependency, workflow-local objective, audit slice, milestone, representative path or supporting/maintenance work. If the user's Mission itself was explicitly bounded, accept completion of that bounded scope. Otherwise re-anchor to remaining final Mission requirements.

Project Architecture or rules specifying an exact executor/route take precedence over general preference.

## 2. Select the next dependency

At Verified Frontier select **only one minimum dependency** actually necessary to the final Mission.

When a new finding, CI failure, client issue or follow-up appears during an active Mission, first compare it with the **still-applicable Mission, current Work Unit and remaining due acceptance**. Keep the current unit if the finding is a necessary correction or validation for that unit; do not promote the newest failure or adjacent client work into a replacement Mission or priority. If it is not required for current acceptance, leave it deferred or record genuinely unresolved follow-up work in the existing project-local issue owner only when separate tracking is warranted. A user-confirmed scope change is applied within its actual boundary, not as permission to displace unrelated Mission obligations. After resolving or disposing of the finding, re-anchor the next dependency to the original still-applicable Mission and Verified Frontier; do not use issue recency, CI event order or checklist position as priority authority.

When the target project has an `Implementation Traceability Checklist`, use it as **supporting navigation/traceability**, as current `OPERATING_MODEL.md` §8.1 defines. Do not retrofit a checklist into an older project or block on its absence merely for formality; an actual new Project Start prerequisite may still require initial materialization.

A checklist is **not** a backlog or candidate generator. Derive a Required Dependency first from current Mission, project authority, relevant evidence and actual repository/runtime/source-system state; check relevant checklist rows for contract, implementation, validation, evidence and currentness only afterward. `NOT_IMPLEMENTED`, row order, incomplete count or checklist status alone cannot select work or set priority.

If a row is stale/conflicts with present sources or cannot recover supporting evidence, re-evaluate only that row using current authority/evidence. Do not classify `VERIFIED`, `BLOCKED`, `ARCHITECTURE CHANGE FIRST` or `MISSION COMPLETE` from an unsupported derived assertion.

### Pending or unavailable external CI

Apply Operating Model §§5.2–5.3 to due or pending CI; §7 owns this workflow's mode-specific return.

Reuse the existing project-local pending disposition.

### Confirmed contracts, minimal scope

If a still-applicable confirmed durable policy/contract/ownership decision from this session or Handoff has not been materialized in its authoritative owner and this affects required subsequent work, prefer the missing **authoritative sync**, not a repeated human decision.

Do not extend features just because adjacent data/code/fields exist or the preceding task was nearby.

Before selecting any new data, feature, identifier, schema, provider, validator, abstraction, component or policy:

- Does a representative path or downstream contract actually fail/block without it?
- Can an existing owner/responsibility/representation handle it?
- Is its meaning internal, cross-domain canonical or user-facing?
- What evidence justifies global/canonical/mandatory promotion?
- Would deletion, consolidation, owner movement, reuse, narrower scope, DEFER or DROP be smaller?

Do not select an unproved dependency or extend the scope to nearby features, future convenience abstractions or adjacent issues.

## 3. Blockers and failure recovery

A `BLOCKED`, `FAIL`, review finding, error report or log is evidence to investigate, **not** automatic authorization for repair, changed scope, mutation or an entirely new task. Conversely, a correction or alternate subject/runtime already authorized by current user, workflow and project rules does not need invented additional user approval.

Before choosing failure recovery, establish:

1. Does current repository/source state reproduce or confirm the reported failure?
2. Does it actually block the still-applicable Mission/representative path/downstream contract?
3. Is root cause known, or only a symptom/report?
4. Is this an implementation defect under existing responsibility, Architecture gap or stale/external condition?
5. Is a minimum correction within existing owner/contract or an already permitted alternate route sufficient?

Agent self-reports, `BLOCKED` labels and failure logs alone do not establish the cause or necessity to mutate.

Do not classify as blocked merely because implementation, validation and repository delivery use different executors, provided their necessary inputs, evidence and results pass between them and can be independently verified.

If agent implementation/validation completed but repository publishing result is **not source-system verified**, do not immediately classify an implementation failure/Architecture gap. Examine the actual publishing/result channel and continue the **same** dependency's remaining acceptance, or reselect the next subject if already closed. Do not invent fallback transport without evidence that a normal publishing route is unavailable.

Without confirmed root cause, the minimum next work is:

`reproduce/current-state verification → root-cause classification → existing owner/permitted recovery route`

Once a correction is actually supported and authorized:

`minimum fix → regression/Self-inspection → verified progress → Mission loop`

If Core returned an exact missing Required Action for correction and the **same** action remains omitted after another return without valid disposition, do **not** start a third identical automatic correction loop. Recheck actual action/effect, classify repeated omission/no-progress cause and choose a genuinely different, already permitted bounded executor/runtime or nonrepeating recovery route for the same dependency. If none exists, classify `BLOCKED`, or `USER DECISION REQUIRED` **only** for genuine human authority/semantic choice. The missing Required Action stays unresolved in every case.

Do not accumulate compensating exception, fallback, blocker, recovery, precheck, validator or workflow rules after one failure. Add the minimum structure only on actual evidence existing owners cannot resolve it.

If a reported blocker is resolved/stale/not material to the current Mission, do not create a new repair task. Continue from actual Verified Frontier. A `BLOCKED` verdict is not itself permission to recover by mutation.

## 4. Architecture and evidence handling

Investigate when actual Architecture meaning is missing or current evidence/implementation reveals a material defect in an existing design decision.

Current Architecture remains the binding normative baseline **but not immutable factual truth**, under Operating Model §2.1. If current verified evidence materially challenges stable assumptions, behavior, owner, boundary or validation meaning, do not falsify evidence or presume every contradiction is an implementation defect. Classify the actual root cause using the existing contract challenge/Architecture change route.

Newer, more familiar, elegant or convenient design alone is not sufficient. Consider evidence-backed Architecture evolution only when it materially improves or reduces risk for the current Mission in a stable product/system contract—behavior, owner, security/privacy, quality, cost, runtime/provider responsibility, validation, etc.—and the improvement cannot be achieved by an interchangeable implementation choice within current contract.

Do not invent Architecture-owned behavior/meaning/ownership through implementation or agent instructions.

**Before** concluding a new Architecture gap/change, additional/external research, missing evidence or `USER DECISION REQUIRED` as semantic escalation, close directly applicable current existing evidence under Operating Model §7 and its project-local evidence router. Do not redefine the required evidence set or full-read contract.

Until that closure is complete, do not return `ARCHITECTURE CHANGE FIRST`, `USER DECISION REQUIRED`, "additional research required" or "existing evidence missing" for the decision. Stay on the same dependency and directly read missing **required current evidence**. When a required artifact is unavailable/stale, preserve that exact unresolved scope rather than pretending coverage closed.

If existing evidence already establishes meaning within current Architecture or a defect correctable under it, **do not escalate** to new Architecture meaning. Existing reference/donor evidence alone does not create new behavior/meaning/ownership; only remaining exact gaps after closure may trigger further source review or genuine decision.

Use Architecture's evidence rules for necessary external research. If absent, prioritize official/primary sources → recent GitHub issues/PRs/implementations → relevant Reddit operational cases when needed.

When authoritative change appears necessary, distinguish:

- **Meaning not yet decided/approved**, versus
- **Meaning already confirmed and only source materialization remains**.

For each affected change, record target, evidence, impact, whether it precedes implementation and actual confirmation/materialization status.

If undecided meaning must precede current dependency, select `ARCHITECTURE CHANGE FIRST`, report its exact boundary and do **not** implement. If only previously approved authoritative materialization is due, select the same local verdict and name `workflows/authoritative-document-update.md` as next execution contract—do not ask again for settled decisions.

Record changes not yet necessary as follow-up without blocking otherwise authorized work. Actually modify Architecture/baseline documents **only** under a separately authorized document-update invocation. The non-authoritative Implementation Traceability Checklist may receive affected-scope updates under Operating Model §8.1 during ordinary workflow, not as new Architecture authority.

## 5. Agent instruction

For `AGENT`, instruct only the **minimum current execution segment**, not all future/remaining work on the dependency. Include explicit non-goals where needed to prevent:

- Adjacent data/features.
- Future functionality.
- Convenience abstractions.
- Unauthorized schema, validator or workflow.
- Behavior, ownership or meaning absent from Architecture.

Do not rerun work already accepted before Verified Frontier without specific new grounds.

The agent task checkout's repository **transport** is not a prerequisite for implementation unless this segment explicitly requires repository publishing; then verify actual publishing capability and result channel separately.

Deliver a **ready-to-execute complete instruction**, not fragments requiring the user to reconstruct scope, execution subject or acceptance.

Where source identity is known, bind:

- Exact target repository.
- Intended branch/ref.
- Exact candidate/expected HEAD SHA.
- Verified Frontier and still-valid PASS evidence.
- Exact new result/evidence agent must produce.

For providers such as Codex Cloud where repository and branch/ref are selected at task creation, **bind them there when launching the task**. Include expected HEAD in the instruction when known; require the agent to verify actual `git rev-parse HEAD` at startup against it as an admission gate. A provider's internal work branch label differing (e.g. `work`) is **not** by itself a mismatch when exact HEAD agrees.

Do not reuse an absolute filesystem path from another machine/session. Verify present repository root, prefer repository-relative paths, and never copy a local `C:\\...` checkout or guessed `/workspace/...` into a cloud agent path. Use provider absolute paths only when current environment evidence established them.

Do **not** presume a cloud worktree has an `origin` remote. For validation-only tasks provisioned on wrong checkout/HEAD or unable to prove exact intended source, do not silently validate another revision or invent `origin`, Git config rewrites, fetch/reset/rebase, or reconstructed patches as a default repair. Unless this task **expressly owns Git topology repair**, classify the exact source mismatch as `BLOCKED` and rerun at a correctly bound target source.

Check required runtime/toolchain from project authority. When the provider's default Node/Python/package-manager version differs, use an already available version manager/project-supported selector to meet the requirement without repository mutation. Do not edit candidate code, lockfile, Architecture or CI just to accommodate an agent's default shell.

When provider network policy, registry/CDN/browser-download or system capability blocks required validation, distinguish **environment blocker** from **candidate defect**. Preserve still-valid focused/unit/type/build PASS within its scope without treating partial evidence as full acceptance. Do not report `FAIL — CANDIDATE VALIDATION FAILURE` without evidence of candidate behavior/test-assertion defect.

Require the agent's result to report at least:

- Exact tested HEAD, or actual mismatching HEAD.
- Actual OS/runtime/toolchain.
- Commands executed and their exit/results.
- Focused validation count/result and overall validation boundary.
- Final `git status` and diff.
- `PASS / FAIL / BLOCKED` and exact acceptance scope.
- Larger still-open CI, merge, Verified Frontier or other evidence.

For a **user-mediated coding-agent instruction** (cloud/local regardless of provider), append this output envelope:

- Return the **entire final response** in one Markdown fenced block.
- The outer fence has **exactly five consecutive backticks**.
- Start with a five-backtick `markdown` opening fence; end with a five-backtick closing fence.
- Nothing—greeting, summary or extra commentary—outside the fence.
- Ordinary triple-backtick code fences may appear **inside** the response block.

The five-backtick form is a **copyable transport rule**, not a new acceptance/PASS criterion.

## 6. Execute, verify and continue

Execute a DIRECT segment now, then immediately inspect its actual result/side effects. If build/test/validation acceptance of the **same dependency** requires a different runtime, do not declare the dependency complete or advance Verified Frontier; reselect the subject for the remaining segment.

Before choosing external CI, publishing a PR or selecting another dependency, apply Operating Model §§5.2–5.3 and the return boundary in §7.

When due acceptance closes, update verified state/Verified Frontier with **actual effects and evidence**. If current work materially changes relevant project-owned Implementation Traceability Checklist entries, update their affected statuses, evidence, baselines and, when authority/implementation coverage changes, add/remove/split/merge/remap **only affected rows** under Operating Model §8.1. Do not create new normative meaning in that derived checklist. A commit alone does not trigger a full checklist reconciliation.

Supporting review, audit, inspection, document sync or checklist maintenance is **not automatically a new Mission or a dependency source**. After supporting work closes, re-anchor to the still-applicable Mission and select only an evidenced next Required Dependency. Do not create work because an artifact exists/changed status or additional checks are merely possible. Open further supporting work only for a new material contract gap, defect, stale/invalid evidence or real blocker. Human-only credential/OAuth/payment/TOS/admin/physical access must not be circumvented by endlessly substituting document checks.

After an external agent/provider result returns, **reselect** subject rather than inheriting AGENT; directly inspect its actual source-system result and first determine **remaining presently due acceptance scope**. Select the validation scope before deciding where it executes. Lack of checkout/dependency/toolchain in the current Host does **not** shrink required scope. Prefer DIRECT for still-capable repository-side review; use external AGENT only for required runtime segments.

In Core mode return this unit's bounded result, Verified Frontier and outstanding evidence to Core without starting the next unit. In standalone mode continue the admitted next segment/dependency without an additional user approval pause, except at an actual stop/transfer boundary. An admitted §2 CI deferral may permit subsequent work while its original acceptance remains unresolved.

Reread actual source-system/repository evidence when it may be stale because:

- The last action mutated the repository.
- Status has only a user/agent assertion.
- PR/branch/merge/external state might have changed.
- Context reduction or long execution obscured Verified Frontier evidence.
- New evidence contradicts previously accepted state.

Do not stop solely to ask permission for a read-only recheck where no human choice is needed.

Apply Operating Model §§5.2 and 10.2 and project-local requirements for affected diff inspection, repeatable local testing, due external CI and exact candidate evidence. If the current Host cannot run a required validation segment, use an existing authorized capable runtime **for that segment** without shrinking acceptance. Do not rerun earlier-revision CI if the applicable latest candidate demonstrably covers it and no separate exact-revision checkpoint is due; do not substitute local PASS for an independently required external result.

Do not rerun validation, repair or research for the sake of self-review when no new failure or contract mismatch exists.

Each cycle requires an evidenced outstanding dependency of the **final Mission**. Remaining acceptance within a unit is ordinarily continuation, not a new dependency; only valid §2 external-CI deferral permits choosing another bounded dependency while preserving unresolved checkpoint. In Core mode Core chooses next; in standalone this workflow chooses next. When the `MISSION COMPLETE` condition in §1 is satisfied, return it without inventing more work.

## 7. Stop and Core-return conditions

In Core mode, after processing one dependency to its current permitted boundary, **return control to Core**. Incomplete due acceptance stays on the same dependency unless Operating Model §5.3 permits independent continuation. In that case return `CONTINUE` with exact pending acceptance/revision/run/unresolved owner: Verified Frontier cannot advance over it, but Core may select the next permitted dependency. If due CI remains incomplete at a genuine execution boundary and no independent work can proceed, return `WAITING_EXTERNAL` with the exact pending evidence and resumption condition even if the run is observable. Do not use repeated status observation to postpone this return or invent a separate Core state; Core decides subsequent routing.

Standalone continuous execution stops only at:

### `AGENT`

Produce an immediately usable minimum agent instruction and current Verified Frontier, then stop.

### `ARCHITECTURE CHANGE FIRST`

If meaning is unsettled, report the target/evidence/impact and whether change precedes implementation, then stop.

If approved meaning only awaits authoritative materialization, name `workflows/authoritative-document-update.md` as next execution contract and stop; **do not update documents within Next Task**.

### `USER DECISION REQUIRED`

Report exact choice, alternatives, impacts and evidence-backed recommendation, then stop.

### `BLOCKED`

Report actual blocker, verified evidence, current Verified Frontier and resumption point when blocker is resolved. Do not automatically invent a repair task.

### `MISSION COMPLETE`

Report completion **of the established still-applicable final Mission** and exact Verified Frontier, then stop. Do not invent cleanup/optimization/future features as completion prerequisites, or include unproved work in Mission completion.

In standalone, absent these stop outcomes, **do not stop after every intermediate unit** for confirmation or a status-only response. Continue to the next actual bounded dependency.
