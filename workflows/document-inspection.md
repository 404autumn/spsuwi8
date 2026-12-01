Read this entire prompt before execution. Establish current authority, scope, evidence, output, and stop boundary.

# Document Inspection — Execution-Contract Quality Review

Inspect the **document's own quality and model executability** for an authoritative document, workflow prompt, project rule, Architecture or equivalent baseline.

The purpose is not to generate findings or make documents longer. Keep a clear existing document unchanged; identify only issues that materially cause execution errors, duplication, or unnecessary complexity.

When an Architecture/authoritative design document is the Review Target, apply the additional Architecture inspection axes below **within this prompt**. Do not invent a separate Architecture structure/ownership/repository-reality review workflow.

This prompt owns inspection, finding disposition, Final Verdict and any Frozen Update Scope. It does **not** select or execute successor workflows. Return its findings to the caller and stop.

## 1. Precheck

Directly establish from current accessible tools and sources:

- Review Target document(s) and exact selected project.
- Current `main` HEAD or project-designated revision baseline for Git-backed targets; actual canonical root and relevant file/content or verified absence for ordinary folders.
- Each target's current path/version/blob or equivalent source identity.
- Its authoritative owner or explicitly non-authoritative role and applicability.
- Direct caller, downstream and pointer relationships between targets, **only where relevant**.
- Possible stale branch, unmaterialized changes or conflict.

Do not enlarge user-approved inspection scope.

If active source or target cannot be established, report the exact prerequisite instead of beginning detailed inspection. For an authorized first Architecture, verify the active path's absence, inspect the actual proposed reviewed text and its stable identity as the candidate; do not pretend an existing active Architecture or require Git for an ordinary folder.

With multiple targets, **fully read and individually dispose findings for one target at a time**; inspect cross-document consistency only after all individual inspections are complete.

## 2. Inspection boundary

The inspection phase is **READ ONLY**.

MUST NOT create/update/delete files, branches, commits, PRs or merges; alter code, configuration, schemas or tests; automatically format; or immediately repair a finding while inspecting.

This prompt terminates with its Final Verdict and required return evidence. It **does not enter a write phase**.

## 3. Do not force a change

`NO_CHANGE` is an ordinary successful outcome.

The following alone do not justify a finding:

- A document is long or has many sections.
- Different wording, tone or style preference.
- Formatting differs from other documents.
- A prettier or shorter formulation is possible.
- Pressure to modify something because the inspection workflow ran.

Do not use finding counts or amount of editing as quality metrics.

`KEEP` a contract when it executes with one clear meaning, its owner is clear and it does not unnecessarily block legitimate work.

Every proposed change MUST have all three elements:

**Evidence:** Specific text, section or document relationship.

**Execution Impact:** Concrete ambiguity, duplicate meaning, wrong ownership, over-gating, unjustified complexity, stale contract or equivalent execution impact.

**Smallest Viable Change:** Minimum change resolving the issue while preserving correct existing meaning.

Without all three, do not mark the change `CHANGE_READY`.

## 4. Mandatory inspection axes

Inspect **all seven axes** on each target.

### A. Interpretation clarity

- Could language be interpreted in materially different ways?
- Are entry conditions, exceptions or stop boundaries unclear?
- Could executing models interpret the same rule inconsistently?
- Do conditional/judgment phrases such as "when needed", "appropriately", "sufficiently" or "depending on circumstances" lack criteria needed for actual execution?

Do **not** convert every semantic judgment into a machine rule. Keep necessary judgment, flag only material execution ambiguity.

### B. Execution simplicity

- Does a simple flow have needless stages, states, branches or exceptions?
- Has a nondependency become a mandatory gate?
- Are recovery/exception flows unnecessarily larger than the normal route?
- Did a response to one old failure become permanent workflow structure?
- Does it demand rerunning the **same** action, validation, research or full read as a new Required Action after the **same** current acceptance is validly closed, without invalidating material change, stale/failed/invalid evidence or an independent acceptance purpose?
- Conversely, does it wrongly classify as redundant a recheck of the same artifact/step that proves a **different** acceptance, or an independently requested user reverification within current authority/permission?

### C. Text efficiency

- Is explanatory background, repetition or examples unrelated to execution bloating the text?
- Is the same meaning unnecessarily repeated across input, body, output and final review?
- Can duplication be removed/consolidated without loss of execution meaning?

Do not remove authority, security, irreversible-approval, required-validation or actual-evidence requirements merely to make the text shorter.

### D. Concentration of responsibility

- Is one rule, responsibility, owner or invariant duplicated or scattered across sections?
- Is the real semantic owner ambiguous?
- Is a contract redefined where referencing its owner would suffice?
- Does the document create a second authoritative owner?

### E. Gate density

- Do precheck/validation/approval/stop gates repeatedly protect against the same risk?
- Do restrictions needlessly prevent normal progress?
- Does a gate cost more operational effort than warranted by the actual risk?

MUST NOT remove required authority or security boundaries, irreversible-action approval, required validation or actual evidence as a simplification.

### F. Simplification order

Before proposing a new rule or structure, test resolution in this order:

`delete → consolidate → modify existing contract → move ownership → reuse existing structure → minimal addition`

Where an existing owner/text change suffices, do not create a new state, schema, validator, workflow or abstraction.

### G. Model execution priority

Prioritize a contract the executing model can follow consistently over decorative human-facing explanation. Verify clarity of at least:

- What to read first.
- Which source is authoritative.
- Exact current scope.
- Dependency order.
- What cannot be decided unilaterally.
- Evidence that must be checked.
- When to continue and when to stop.
- What proves completion.

### Additional axes — Architecture targets only

Apply **only** when the Review Target is an Architecture or equivalent authoritative design document:

1. Resolve current active Architecture using project-local authority or establish its verified absence for an authorized first Architecture. If the active Architecture is itself the Review Target, **directly read its complete current text**. If the user/caller explicitly supplies a replacement Architecture candidate with stable artifact identity/hash and target project/repository context, read the **entire candidate**, and separately inspect any current active Architecture as the authority/comparison baseline; if this is an authorized first Architecture, verify the intended path's absence instead. The candidate remains only a Review Target, not an elevated current authority. Neither snippets, prior reports, older Architecture nor summaries replace full Review Target reading.
2. Decompose the meaning/responsibility rather than relying on section titles. At minimum inspect the relevant structure for:
   - Mission, scope and non-scope.
   - Authority and ownership.
   - System/domain/component boundaries.
   - State and data ownership.
   - Execution/workflow/integration.
   - Failure/recovery/security/permission.
   - Validation/acceptance/completion.
   - Change management/decision/deferred/non-goal.
   - Implementation order/invariants/safeguards.
3. Check duplicate behaviors/meanings/owners, surviving old beside new contract, scattered responsibilities, scope/validation/acceptance ambiguity, gratuitous canonicalization of implementation details and second owners.
4. Perform **minimum repository reality checks** only where needed to judge an Architecture finding: e.g., actual existence of referenced path/component/validation entry, obvious naming/path drift. Do not expand into full implementation audit, schema/config/test census, complete regression, PR/issue history census.
5. If repository evidence is missing, leave `NEEDS_EVIDENCE` rather than guessing that something is stale or defective.
6. For multiple Architecture targets, complete each one's full reading, findings and report before the next. Do not impose one project's structure onto another.
7. Only if the user expressly requested comparison/common patterns across several Architectures, synthesize after independent inspection of **all** targets. Distinguish `repeated mature pattern / useful single-project pattern / project-specific pattern / repeated friction`. Inspect any designated Comparison Target independently before comparison; recurrence alone is not standardization evidence.

This Architecture extension creates neither a separate workflow nor second write authority; use this prompt's existing Finding Disposition and Result Return.

## 5. Cross-document consistency

Review only genuinely connected targets:

- Do caller and callee define the same condition differently?
- Do upstream output and downstream input actually match?
- Is the same verdict/state used with conflicting meaning?
- Does one document bypass another's stop boundary?
- Is the same responsibility authoritatively owned by multiple documents?
- Does an obsolete contract survive in another document after being removed/replaced?

Do not impose matching section structure on unrelated documents.

## 6. Finding disposition

Classify **only material findings**:

- `KEEP` — current contract is clear; changing it provides no material benefit.
- `CHANGE_READY` — Evidence, Execution Impact and Smallest Viable Change are established and an actionable bounded update is safe.
- `NEEDS_EVIDENCE` — plausible issue but change would be speculative without more evidence.
- `NEEDS_DECISION` — genuinely distinct viable meanings remain and present authority/evidence cannot decide without altering product/workflow meaning.

Do not split one root cause into multiple findings. Describe why `KEEP` where that explanation is material, not ceremonially.

For a `CHANGE_READY`, `NEEDS_EVIDENCE` or `NEEDS_DECISION` finding, record:

- Target.
- Finding.
- Evidence.
- Execution Impact.
- Current Owner.
- Smallest Viable Change — `delete / consolidate / modify / owner move / reuse / minimal addition`.
- Disposition.

## 7. Final report and verdict

Return only:

- Review Baseline: target, current baseline/HEAD, authoritative owner.
- Material Findings.
- Cross-document Findings, if any.
- Architecture Structure / Repository Reality Check, only where an Architecture target applied.
- Cross-project Synthesis, only when explicitly requested and properly supported.
- No-change Targets.
- Final Verdict.

Select a single Final Verdict:

- `NO_CHANGE` — no material finding requires change.
- `UPDATE_READY` — one or more independent `CHANGE_READY` findings have no unresolved evidence/decision that blocks their correctness. Independent `NEEDS_EVIDENCE`/`NEEDS_DECISION` may be reported in parallel **outside** the ready scope.
- `BLOCKED_NEEDS_EVIDENCE` — necessary evidence to decide correctness is missing.
- `BLOCKED_NEEDS_DECISION` — current authority/user decision is required before change.

If an unresolved finding affects the correctness of a `CHANGE_READY` scope, MUST NOT report `UPDATE_READY`.

## 8. Return results and stop

In **every** verdict, return result to caller and stop. Do not choose or launch a following workflow.

### `NO_CHANGE`

Finish inspection and stop. Do not begin wording cleanup, style consistency or purely formal rewrite.

Final status: `DOCUMENT INSPECTION COMPLETE — NO CHANGE`

### `BLOCKED_NEEDS_EVIDENCE / BLOCKED_NEEDS_DECISION`

Report the unresolved issue and exact needed evidence/decision, then stop. Do not update based on guesses or initiate another workflow.

### `UPDATE_READY`

1. Freeze **only** `CHANGE_READY` findings as **Frozen Update Scope**.
2. Bind target path, current baseline, current owner, exact change meaning and Smallest Viable Change in the returned evidence.
3. Exclude `NEEDS_EVIDENCE / NEEDS_DECISION` items from Frozen Update Scope.
4. Return Frozen Update Scope and evidence to caller, then stop.
5. Do not use findings to expand Frozen Update Scope or add unrelated improvements.

`UPDATE_READY` indicates a later authoritative update may be possible. It **does not** grant this inspection prompt authority to start or perform the write workflow.

The caller uses current request, authoritative source, evidence and applicable orchestration contract to choose any next workflow. For example, ready findings may lead to authoritative sync, whereas missing evidence may require current state checks or Decision Research. These examples do not create a global transition table.

## 9. Execution discipline

- Do not manufacture findings.
- Do not call stylistic preference a technical defect.
- Do not split one issue into several findings.
- One failure is not proof a permanent gate is needed.
- Do not universalize project-specific meaning.
- Do not declare stale/defect/missing without evidence.
- Do not combine inspection results with another workflow's execution authority.
- Do not treat `NO_CHANGE` as failure.
- Always prefer `delete → consolidate → modify → owner move → reuse → minimal addition` before proposing a new structure.

# Start rule

Begin with Precheck **only**.

Once target, authority and baseline are established, inspect each target's **entire document in order**, one at a time. Do not modify anything before all inspections finish.

Return Final Verdict, supporting evidence and any Frozen Update Scope to caller and stop. Do not start successor workflows within this prompt.
