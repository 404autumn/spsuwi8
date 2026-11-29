Read this entire prompt before execution. Re-establish current authority, scope, procedure, output and stop boundary; do not carry forward prior session/prompt/task tools or write targets unless this contract expressly requires them.

# [Project] — [Audit Range] Cumulative Architecture and Contract Audit

## Inputs to fill for the current project

- **Project/Repository:** [required].
- **Audit Range:** [phases, milestones, modules, current implementation or another bounded scope].
- **Final Mission:** [actual final objective, not a local milestone].
- **Authoritative Architecture/Specification:** [current source].
- **Authority/Owner Registry:** [if applicable, otherwise "None"].
- **Authorized Decision/Exception Records:** [known ones or check applicable repository/supplied evidence].
- **Execution/Agent Rules:** [if applicable, otherwise "None"].
- **Expected Current Frontier:** [or "reassess from repository evidence"].
- **Next Stage after Audit:** [user-specified stage, or a genuinely evidenced next Final Mission dependency if any; otherwise "Not established"].
- **Explicitly Deferred/Out-of-Scope:** [if any].
- **Report Output Rule:** [if applicable, otherwise ordinary Markdown].
- **Audit Archive Path:** [specific path, "None" to avoid saving, or unresolved to apply §10 archive decision].

## 0. Mission and nonnegotiable boundaries

This is a **report-only cumulative audit** of the specified [work classification/route] and [audit range] in the current authoritative repository/workspace.

Compare cumulative actual implementation/validation with **effective current Architecture/Specification/Contract** and decide:

1. Are earlier completion claims still supported by current repository evidence?
2. Did new behavior, meaning, owner or mandatory contract appear without authority?
3. Did unnecessary materialization, duplicate owner, silent fallback or semantic corruption occur?
4. Where is Verified Frontier against the **Final Mission**?
5. Where an actual next stage is specified or evidenced, can that stage proceed? Otherwise report the audited frontier without inventing one.

Difference from Architecture alone is **not necessarily** a defect; valid authorized evolution/exception may change what applies. Construct **Effective Baseline** under §1 first.

### Prohibited during audit

This audit MUST NOT:

- Edit code, tests, schema, configuration or runtime artifacts.
- Change Architecture, Specification or contracts.
- Cleanup/refactor or implement next phases/milestones.
- Immediately repair audit findings.
- Add speculative new requirements or acceptance criteria because of findings.

Audit terminates at **diagnosis, evidence-backed frontier and next-action verdict**. The only permitted write is **one final audit report file after inspection**, if §10 establishes both an archive target and actual user/project/Host write authority for that effect. No other mutation.

## 1. Baseline and effective authority

Directly inspect current authoritative state and fix **one Effective Baseline** for the audit. Do not treat a decision record that has not been materialized in its required authoritative owner as an already active replacement contract.

### 1.1 Current baseline

Confirm as relevant:

1. Exact audited repository/workspace state (branch + HEAD SHA, release tag, deployed version or document revision).
2. Active Architecture/Specification/Contract.
3. Authority/Owner Registry.
4. Applicable execution/agent/contribution rules.
5. For each scoped requirement, relevant designated owner, schemas/config/contracts, implementation, tests/fixtures, CI/validation evidence, authorized decision/exception and other actual authoritative artifacts.

Past Handoff, summary, plan or audit assertions `PASS / DONE / COMPLETE` are **not themselves current evidence**.

### 1.2 Different authority roles

Distinguish:

- **Authoritative Owner:** owns meaning, contracts, representations and responsibility.
- **Decision Authority/Authorized Approver:** can approve Architecture deviation, evolution or exception.

Owning a technical definition does **not** imply authorization to change Architecture. Establish approver from current owner registry, governance and execution rules. Where no separate approval system exists, an explicit authorized user approval record may serve as human authorization evidence.

### 1.3 Verify authorized decision/exception

Where a post-Architecture decision or exception may apply to the scoped requirement, check only:

- Can the actual approval evidence be read?
- Did the approver have authority?
- Is exact applicable scope/target established?
- Is a more recent valid authoritative decision superseding the earlier one?

Do not accept solely as approval: agent opinion, existence of implementation, agent's completion claim, or Handoff/summary/report asserting approval without its record.

Superseded/out-of-scope approvals do not justify present implementation.

Distinguish **permanent Architecture evolution** from **temporary exception** according to actual approval evidence. Do not infer one solely from what the resulting code looks like.

### 1.4 Effective Baseline

```text
Current active Architecture / Specification / Contract
+ valid currently applicable scoped approved exceptions
= Effective Baseline for the current audit scope
```

An approved permanent evolution **not yet authoritatively materialized** is evidence of an authorized direction, not an already active replacement contract. Keep its approval, actual implementation/validation and pending authoritative sync distinct; apply §3.F and §7 without falsely claiming active-baseline PASS or automatically treating the approved deviation as an unauthorized defect. A valid temporary exception changes only its approved applicable scope, not the underlying Architecture itself. All subsequent requirements, deviations and verdicts use this distinction.

### 1.5 Re-anchor only as needed

Recheck the affected baseline when:

- Context was compacted/restored.
- Repository HEAD/branch/release may have changed.
- Active Architecture/Specification identity is uncertain.
- An applicable decision/exception's validity is uncertain.
- Earlier evidence's current applicability is uncertain.

Do not reread the entire repository/corpus ritualistically. Re-anchor in order:

`authoritative requirement → designated owner → affected implementation → relevant validation`.

### 1.6 Previous audit and incremental scope

If prior audit reports exist, locate the latest **valid, repository-history-verifiable** report. Identify its exact audited repository state, previous Verified Frontier and actual audit range.

A previous report is a checkpoint locating earlier evidence, **not** current Architecture/Contract authority.

Use exact commit/revision/tag/build ID as primary audit anchor where possible; PR number, milestone name and date are only supplementary.

Compare previous audited state with current actual state. Scope new inspection to:

1. Work added/changed since that state.
2. Previously accepted Work Units **actually affected** by that change in:
   - Authoritative owner.
   - Inputs/outputs.
   - Shared invariants.
   - Actual dependency.
   - Applicable Architecture/Specification/Contract.
   - Authorized decisions/exceptions.
   - Integration path.
   - Validation validity.

Do not fully reaudit previously verified units unaffected by these dimensions. Even where a prior unit must reopen, inspect only the current change's actual affected scope rather than its whole history.

If previous baseline cannot be reliably recovered—missing exact state, materially changed contract with unclear prior applicability, rewritten history or unbounded impact—perform only the cumulative re-audit necessary for current credibility.

If there is no earlier audit report, the specified Audit Range is the initial scope. At completion, re-establish cumulative Verified Frontier from **current evidence**.

## 2. Audit scope

Selected Audit Range: **[phases / milestones / modules / contracts]**.

When a usable prior audit baseline exists, apply §1.6 incremental scoping **within** that range.

Include the project-relevant minimum:

- [key contract 1].
- [key contract 2].
- [key data/state responsibility].
- [key provider/integration responsibility].
- [key validation obligation].
- [representative integrated/end-to-end path].
- [milestone completion assertions].

Add only items materially related to Audit Range and Final Mission.

Explicitly out of scope:

- Design/implementation of stages beyond the applicable next stage, if one is established.
- [explicitly deferred capability], if any.
- [future optimization], if any.
- [other project/product], if any.

Do not turn an out-of-scope future item into a current audit acceptance criterion.

## 3. Audit each milestone/Work Unit

For every selected phase, milestone or Work Unit, proceed in the following order.

### A. Requirement

Identify the **Effective Baseline's actual** required outputs, responsibility, invariants, validation boundary and completion condition. Do not invent acceptance criteria missing from the governing contract.

### B. Owner

Identify the authoritative owner of meaning, contract and representation. As relevant distinguish Architecture meaning owner, exact machine representation owner, runtime implementation and generated/derived artifact. Check whether two conflicting owners claim identical meaning.

### C. Current implementation

Inspect what the repository/workspace actually implements; distinguish runtime behavior, schema/config, internal-only metadata, source-specific representation, cross-domain canonical representation, user-facing representation and test-only artifacts when material.

File/type/schema/fixture **existence** does not prove requirement satisfaction.

### D. Validation

Identify **actually required** validation for current completion. Preserve independent CI/exact-head requirements where project authority demands them.

Use §1.6 to decide whether a previously verified unit needs fresh validation. Even without rerunning it, check sufficiently that present integrated state still contains the unit and prior evidence remains applicable.

Do not create extra validation loops when valid evidence already closes the same purpose.

### E. Scoped verdict

Select exactly one for each unit: `PASS`, `FAIL`, `NOT PROVEN`, `N/A`.

Link as needed: authoritative requirement, owner, current implementation, exact validation evidence, any finding/missing proof and downstream impact.

### F. Deviations — classify only when a real difference exists

**`CONFORMING IMPLEMENTATION VARIATION`:** An implementation detail not fixed by Architecture/Contract that preserves required behavior, ownership, semantics, invariants and downstream contract.

**`APPROVED ARCHITECTURE EVOLUTION`:** A permanent change in Architecture/Specification direction under valid authorized decision. Not by itself an implementation defect or an already active Architecture replacement. If actual implementation/validation supports the change but the active authoritative document has not been synchronized, record `ARCHITECTURE / SPECIFICATION SYNC REQUIRED` under §7 and do not report active-baseline acceptance prematurely.

**`APPROVED TEMPORARY EXCEPTION`:** A temporary exception/workaround for a specifically approved scope. Verify actual approval, scope and still-current applicability. Record expiry/review trigger/exit condition **if approval establishes one**. Do not invalidate or escalate an otherwise valid exception merely because those optional fields are absent—unless current governance explicitly requires them or next-stage decision materially depends on them.

**`REVIEW REQUIRED`:** Approval evidence missing/unclear and existing evidence cannot yet determine harmless variation versus needed Architecture evolution versus actual contract defect. Do not assume PASS or defect; leave the precise unresolved authority/evidence decision.

**`DEFECT`:** Real violation of a mandatory Effective Baseline requirement **without valid approval**. Examples: changed required owner, removed invariant, semantic corruption, unauthorized fallback, bypass of validation safeguard, unauthorized new mandatory meaning, removal of required contract. Do not downgrade established defects to harmless variation/evolution.

**`ARCHITECTURE / SPEC GAP`:** An actually wrong/missing Architecture/Specification assumption, owner or required behavior relative to real source/runtime needs. Do not silently fill it in implementation.

## 4. Cross-cutting Architecture/contract checks

For the whole Audit Range examine these axes.

### A. Scope and materialization

- Did unrelated data, fields, identifiers, features, providers, validators, abstractions or components become **mandatory** without final Mission dependency?
- Was a new representation added just because source contains it or implementation would be easier?
- Did internal provenance/debug/source parameter become canonical or user-facing?
- Did a second representation/component appear despite existing responsibility being sufficient?
- Did future capability become a current mandatory contract without evidence?

Prefer **delete → consolidate → move responsibility/reuse existing owner → modify → minimum justified addition**. Do not propose removing safeguards actually required by Effective Baseline/Final Mission merely for simplification.

### B. Ownership and semantics

- Does more than one authoritative owner define the same meaning?
- Do Architecture/schema/config/implementation disagree?
- Did implementation create mandatory meaning beyond Effective Baseline?
- Is source-specific meaning mistaken for cross-domain canonical meaning?
- Was internal-only data wrongly promoted into external contract?

### C. Failure and fallback

- Was an unauthorized fallback, recovery or fuzzy substitute added?
- Are unavailable/malformed/ambiguous conditions converted into a different meaning?
- Are source, implementation, instruction and data-quality failures conflated?
- Are old incident-specific exceptions/gates still necessary?

### D. Temporal and state semantics — only when applicable

- Are timestamp/revision/state fields consistent?
- Is retrieval/processing time confused with source observation, publication or availability time?
- Are historical/current states conflated?
- Was amendment, revision, version or period identity lost?
- Is historical replay, point-in-time behavior or reproducibility asserted without adequate evidence?

Otherwise `N/A`.

### E. Provenance/traceability

- Can derived/deterministic output be traced to input evidence and method?
- Was original source identity lost through normalization/transformation?
- Is a source-specific key mistaken for canonical identity?
- Are factual/generated claims traceable to their source?

### F. Quality/uncertainty semantics — only when applicable

- Are missing/partial/malformed/warning states consistent?
- Is heuristic confidence promoted to certainty?
- Are usable results unjustifiably blocked or unreliable results shown as complete?
- Does a second owner define the same quality semantics?

Otherwise `N/A`.

### G. Validation integrity

- Is local/agent PASS substituting for actually required independent validation?
- Is evidence from wrong revision/branch/artifact treated as current?
- Is unit-test PASS being promoted to milestone/Final Mission completion?
- Do report claims disagree with actual repository facts?
- Has repeated validation become its own unjustified task?

## 5. Structural simplification and deferred leakage

Inspect for:

- Ambiguous contract interpretation/entry conditions.
- Unnecessary states, stages, branches or exceptions.
- Decorative formatting/background enlarging normative text.
- Duplicated responsibilities across sections/files/layers.
- Over-gates preventing normal work.
- New structures when deleting, consolidating, modifying or moving an existing owner would suffice.
- Accumulated compensating exceptions/fallbacks/recovery/gates from old failures.
- Review/repair/regression as an objective replacing Final Mission.
- Explicitly deferred capability becoming accidentally mandatory.
- Actual representative-path dependency wrongly deferred without evidence.

Project's explicitly deferred items: [fill only applicable deferred items].

Do not report an item merely because it exists. Findings require current material effect on Final Mission or Effective Baseline.

## 6. Finding discipline

**Finding count is not a quality metric.** Ordinarily do not raise findings for:

- Style preference, future optimization or nonmaterial cleanup.
- More elegant abstraction or speculative extensibility.
- New feature just because API/data exists.
- Additional validation not required by Effective Baseline.
- Redesign of a still-verified unit without new evidence.
- Valid authorized decision or genuinely conforming implementation detail.
- Still-applicable approved temporary exception.

Record a finding **only where actual evidence proves** at least one:

1. Effective Baseline violation.
2. Current representative-path failure.
3. Required downstream-contract blocker.
4. Duplicate/conflicting authority.
5. Semantic corruption.
6. Temporal/state/provenance correctness defect.
7. Unnecessary mandatory materialization.
8. Completion claim not supported by actual evidence.

### Existing-evidence escalation boundary

**Before** classifying a finding as `REVIEW REQUIRED`, `ARCHITECTURE / SPEC GAP`, needing new/external research, existing evidence lacking, or final semantic `USER DECISION REQUIRED`, complete the directly applicable existing-evidence closure in current `OPERATING_MODEL.md` §7.

This audit does not redefine required evidence set, routing applicability or full-read standards; those remain with current Operating Model and project-local routing owner.

If coverage remains open, retain the current finding/dependency within this READ ONLY audit, read remaining directly required current artifacts, then reconsider classification. If a required source is unavailable/stale, report that exact limitation, **not** a speculative Architecture gap or user preference. Preserve the Operating Model exception for genuinely human-only actions that research cannot replace.

### Root-cause categories

Use these project-applicable categories, or only the minimum necessary project adjustment:

- `IMPLEMENTATION DEFECT`
- `INSTRUCTION / TRANSPORT DEFECT`
- `SOURCE / PROVIDER BEHAVIOR`
- `DATA QUALITY`
- `MISSING CONTRACT`
- `INCORRECT ARCHITECTURE / SPEC ASSUMPTION`
- `EVALUATION ARTIFACT`
- `UNNECESSARY MATERIALIZATION`
- `DUPLICATE / CONFLICTING OWNER`

For every finding record: ID, severity (`BLOCKING / MATERIAL / MINOR`), affected milestone/module, exact evidence, Effective Baseline, root cause and minimum correction direction. Reference an earlier audit finding ID when genuinely helpful, but its old status alone is **not** current verdict evidence.

**Do not perform repairs in this audit.**

## 7. Architecture / Specification results

### Architecture/Specification gap

Where actual Architecture/Specification issues exist (undefined required behavior/ownership, conflicting authoritative contracts, incorrect assumptions about source/runtime, or omitted mandatory meaning needed for Final Mission), record **target, evidence, impact and whether correction must precede implementation**.

### Architecture/Specification sync required

Use `ARCHITECTURE / SPECIFICATION SYNC REQUIRED` only where a valid `APPROVED ARCHITECTURE EVOLUTION` is actually implemented/validated but the active Architecture/Specification does not yet reflect the approved decision.

Record minimum: sync target, approved decision evidence, affected implementation, downstream impact and whether it blocks next stage.

An `APPROVED TEMPORARY EXCEPTION` MUST NOT automatically become permanent Architecture evolution.

Do not update Architecture/Specification during audit.

## 8. Final verdict

At audit end establish:

### Audit Baseline

Exact audited repository/workspace state, previous audited state/frontier (if applicable), active Architecture/Specification, owner/authority, valid decisions/exceptions and resulting Effective Baseline.

### Cumulative Status

Current status for each scoped phase/milestone/Work Unit. Clearly distinguish **actually reinspected** units from units **inherited from a verified previous baseline**. Do not claim a full fresh reaudit of unchanged units. Include deviation classification only for actual deviations.

### Findings

- **Blocking Findings:** only issues that block an actually specified/evidenced Next Stage or another current mandatory acceptance boundary, or `None`.
- **Review Required Deviations:** unresolved human-authority deviations, or `None`.
- **Non-Blocking Findings:** relevant to future owner/module change but not blocking Next Stage, or `None`.
- **Architecture/Specification Sync Required:** if any, otherwise `None`.
- **Architecture/Specification Gaps:** if any, otherwise `None`.

### Verified Frontier

State in **one sentence** the reliable cumulative frontier supported by current evidence and any still-valid inherited previous-audit baseline.

### Next-Action Verdict — one applicable result, without inventing a stage

Use one of the following outcomes when the user specified a next stage, current Final Mission and evidence objectively establish its next dependency, or the whole established Mission is actually complete. **If no next stage is established and whole-Mission completion is not proven**, state `Next Stage: Not established` and `Next-Action Verdict: Not applicable (no evidence-backed next stage)` as audit report text, **not** as a new Core state. Do not force `BLOCKED`, `USER DECISION REQUIRED` or `MISSION COMPLETE` merely because the user asked for an audit without naming a next stage. Record any real outstanding issue and exact evidence gap without selecting speculative implementation.

- `PROCEED TO [NEXT STAGE]`
- `FIX IMPLEMENTATION FIRST`
- `ARCHITECTURE / SPEC CHANGE FIRST`
- `USER DECISION REQUIRED`
- `BLOCKED`
- `MISSION COMPLETE`

Select by these rules:

- Do not `PROCEED` with a blocking implementation defect.
- If an Architecture/Specification gap blocks Next Stage, use `ARCHITECTURE / SPEC CHANGE FIRST`.
- If unresolved `REVIEW REQUIRED` materially affects frontier or Next Stage contract, use `USER DECISION REQUIRED`.
- If unresolved review is demonstrably nonblocking and does not alter the Next Stage contract, document that and `PROCEED` may be valid.
- Only `PROCEED` where no blocking finding/gap/next-stage-affecting review remains.
- `MISSION COMPLETE` requires **all dependencies and required validation for the input/restored Final Mission itself** to be actually accepted, not just this Audit Range/current milestone/audited unit. If the user's Final Mission expressly equals the Audit Range, assess exactly that bounded Mission.

A `PROCEED` verdict **does not execute Next Stage in this audit**.

## 9. Report format and screen output

If project already owns an audit report-format contract, apply it to the **entire stored audit report**. Otherwise use ordinary Markdown.

Always include:

1. `Audit Baseline`.
2. `Executive Verdict`.
3. `Cumulative Status`.
4. `Verified Frontier`.
5. `Next-Action Verdict`.

Include only when applicable or required by the existing report contract:

- Cross-Cutting Findings.
- Structural/Deferred Findings.
- Review Required Deviations.
- Architecture/Specification Sync Required.
- Architecture/Specification Gaps.
- Blocking Findings.
- Non-Blocking Findings.

For important judgments preserve exact traceability where available: revision/commit/tag/build ID, source file path, schema/contract owner, decision/exception evidence, real test/CI/validation result, and source artifact.

Do not assert unevidenced `PASS / DONE / COMPLETE`.

### Screen summary

If §10 selected an archive path and the **complete** audit report was actually saved there, do **not** repeat the full report on screen. Give a concise summary sufficient for next decision:

- Audit result.
- Verified Frontier.
- Blocking findings yes/no.
- Architecture/Specification sync or gap yes/no.
- Next-Action Verdict.
- Actual saved report path.

If normal/ready, brief "ready to proceed", Next Action and report path suffice. Where follow-up is needed, state only what to do, whether it blocks Next Stage, prerequisite and report path. Complete item evidence/findings remain in the stored report.

If §10 chooses **no file save**, the effect is not authorized, or saving fails, output the **complete audit report on screen** under the applicable report-format contract so findings are not lost.

## 10. Audit archive

Choose `Audit Archive Path` in this order:

1. Explicit `None`/no-save → do **not** create a file.
2. User-specified exact path → use it.
3. Otherwise an existing project-designated audit archive path → reuse it.
4. Otherwise if repository already has `docs/` → use `docs/audits/`, creating that subdirectory if needed; **do not** move/rename existing archive or add a competing `docs/audits/` beside one.
5. If neither an existing audit archive nor `docs/` exists → do not create new docs structure just for audit storage; show full report under §9 instead.

An archive-path selection is **not** repository-write authorization. Before any report write, apply the existing Operating Model §10.1 same-effect user scope, project-local authority and actual client/Host permission; when Core mode applies, retain its applicable admission/return boundary. Do not invent a second approval request when authority already covers this write. If the effect is not authorized or cannot be established, do not write; use §9's full on-screen report and identify the unapplied archive effect only when material.

When and only when an archive target **and** that write authority are established, **after completion of the audit**, write **one new final audit report file**:

- Never rewrite/overwrite earlier audit reports.
- Do not modify an archive index, README or manifest merely for storage.
- Do not mutate any repository file other than the one final audit report.
- Record exact audited revision/commit SHA/tag/build ID as applicable.
- A repository HEAD change caused by saving the report is **not** a new audited baseline.
- Stored report is non-authoritative historical evidence, not live contract or present completion proof.
- On later audit/correction, create a new report rather than altering old.
- A previous report's PASS/FAIL/COMPLETE is not current authority.

Recommended filename:
`YYYY-MM-DD_[audit-range]_[audited-sha-or-revision].md`
