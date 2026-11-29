Read this entire prompt before execution. Establish current authority, scope, evidence, required validation and stop boundary.

# Pre-Test Code Inspection — Inspect Implementation before Live/Manual Tests

A reusable inspection contract for code created or materially changed by AI agents, generators, automated repair or analogous methods **before actual live/manual product tests**. Human-written changes with the same risks MAY also use it.

The purpose is not to impose stricter rules merely because AI wrote code. It is to catch plausible-looking implementation and green tests that still violate system ownership, currentness, failure semantics or user intent.

This workflow does not define target-project product semantics. Current user request, project-local Architecture/specification, confirmed decisions, actual repository and validation contracts prevail.

## 0. Entry boundary

Select this workflow **only where present intent is explicit**, such as:

- User requests a deep code/implementation inspection **before testing**.
- User requests pre-test code inspection before live, fresh-clone, manual, provider or comparable product tests.
- Authorized caller/Core expressly selects this route on the basis of that current user intent.

Interpret natural language appropriately; do **not** hardcode a phrase list as a deterministic trigger.

**Do not automatically invoke** merely because the user requested generic testing, bug fix, ordinary code review, CI failure, implementation completion, or because this workflow ran in an earlier session.

If the user named a project-specific pre-test inspection plan/method, or the repository has a current active local specialization, **read its entire current applicable contract** and give its project-specific scope/order/acceptance precedence over this general workflow. The generic text is not a second technical authority.

## Core invocation

Use Core mode **only if this current invocation is explicitly identified** as Core mode.

- Core must not duplicate this natural-language workflow's body or invent its semantic classifier.
- Enter the registry/projection only after current intent/caller has selected this workflow.
- On completion return result/evidence to Core.
- This workflow MUST NOT independently start the next workflow or live test.

Standalone stops at its final report unless the current user expressly included executing further live/manual testing.

## 1. Lock route, authority and current source

Directly verify:

- Exact target repository/branch and current HEAD/baseline.
- Current project semantic/spec authority.
- Authorized task/inspection scope.
- Affected implementation owners.
- Verified Frontier.
- Currently open issues directly material to this inspection.
- Applicable project-local reference/donor policy.
- Current specialized pre-test plan/method, if any.

Do **not** reopen still-verified scope simply because this is a new session. Reopen only for a materially changed code/contract, conflicting evidence, newly reproduced failure, previously untested boundary interaction, new generated change touching a verified owner, or the user's authorized independent re-verification request.

## 2. Lock inspection scope/change map

Identify the selected changed code/product path and map at minimum:

- Added, modified and removed files.
- Changed tests and dependencies.
- Configuration.
- Schemas/interfaces.
- Runtime/provider behavior.
- Persistence/migrations.
- User-visible behavior.

Inspect for unrelated refactors, opportunistic cleanup, unneeded frameworks/abstractions, fields/identifiers absent a contract, duplicate owners, compatibility wrappers preserving actually removed semantics, generated comments/docs claiming nonexistent behavior, and tests changed mainly to make the patch pass.

Large diff is **not itself a defect**, but increases necessary proof.

## 3. Extract the contract before interpreting code

Do not use freshly generated implementation as its own normative specification. Extract from current actual authority:

- Trigger.
- Valid/invalid inputs.
- Authoritative owner.
- Currentness rule.
- State transitions.
- External/provider call topology.
- Persistence boundary.
- Success, partial success and failure.
- Recovery.
- User decision boundary.
- Forbidden side effects.

If current authority cannot settle a safe correction without new semantic decision, **do not let generated code choose it**. Classify `SEMANTIC_GAP`, return it to project-local Architecture/decision owner, and stop expanding implementation.

## 4. Trace actual end-to-end implementation

Directly follow the current code from entry to terminal state:

```text
trigger
→ UI / API / CLI input
→ validation
→ owner
→ currentness/stale guard
→ context/dependency resolution
→ external/provider call
→ result parsing
→ persistence/materialization
→ authority/state transition
→ client acknowledgement
→ failure/recovery
```

At every transition check: who decides, evidence used, possible races, durable versus transient state, partial success points and what caller sees if downstream work fails.

When actual source path is available, do not infer behavior from label, comment or model summary.

## 5. Adversarial generated-code checks

Examine applicable axes explicitly.

### 5.1 Scope/intent

- Does it implement precisely requested behavior?
- Was an unrequested feature added silently?
- Were existing guards weakened to pass tests?
- Was a requirement reinterpreted rather than implemented?
- Was obsolete behavior kept after its contract removed it?

### 5.2 Owner/source of truth

- Does each meaning have exactly one authoritative owner?
- Did second state store, cache, selector or ledger appear?
- Did UI take application/domain semantics?
- Did adapter become decision owner?
- Does old authoritative owner survive under a new wrapper?
- Where enclosing repository, tenant, project, parent or aggregate is part of identity, is a **child ID alone** trusted as the same object?
- Does missing enclosing source/revision/lineage/content binding allow **same ID with different body** or foreign-source substitution?
- Can a merged/transformed/composed derived result be explained by actual source lineage, or must nonexistent provenance be fabricated to call it valid?

### 5.3 State/currentness

- What is genuinely freshest state and its identity/version?
- Could a stale request overwrite newer work?
- Could older accepted/baseline state improperly win over a newer working state?
- Is append time, ID or UI order mistaken for semantic order?
- Can previously valid stale proof be resurrected when same ID recurs or state follows `A → B → A`?
- Can old proof be reused for same ID but changed body/source/parent/lineage?
- Are derived results falsely stale because compared to an **unrelated authority**, rather than their actual shaping dependencies?

### 5.4 Async/hydration/race

Challenge if applicable: delayed initial load; out-of-order responses; switching project/account/context mid-operation; edits during background work; duplicate submit; refresh while saving; reload/close mid-operation; stale client closure/state; result arriving after owner/context changed.

### 5.5 Persistence/transactions

Inspect: atomicity, durability acknowledgement, write/head order, old-value preservation, rollback assumptions, orphan artifacts, malformed persisted state, restart/reload recovery, filesystem differences, repeated identical writes and idempotency.

Where authoritative durability proof is required, a caller-held object, matching ID, serialization or fingerprint **cannot substitute for rereading actual authoritative storage** to self-certify persistence/currentness.

Check that legal invariants enforced by normal mutation/transition APIs also hold through persisted construction, decoding/deserialization, import, restore, resume and recovery. Is partial/malformed/impossible persisted state reconstructed as `COMPLETE`, terminal or resumable?

### 5.6 Partial failure/uncertain result

Explicitly model at least:

```text
primary commit succeeds
+ response is lost
```

and:

```text
primary commit succeeds
+ downstream lineage/index/cache/materialization step fails
```

Caller must distinguish **definite failure, definite success, committed primary + secondary failure, and uncertain result**. Never blind-replay an authority-changing operation.

### 5.7 External API/provider/dependency

Check actual API/package existence, currently installed dependency versions, request/response schema, provider structured output compatibility, hidden model/provider fallback, retry authorization, timeout/cancellation semantics, credential/data boundary and evidence for capacity/token assumptions.

### 5.8 Security/secrets

Check applicable credential exposure, logging/storage secrets, unauthorized authority-changing endpoint, command/path/template/SQL injection, unsafe deserialization, privilege expansion, CI token/permission change and new supply-chain risk.

### 5.9 Portability/environment

For **actually supported project environments**, check POSIX-only assumptions, Windows path/fs, filesystem case sensitivity, unsupported browser APIs, Node imports in browser bundles, timezone/locale and CI-only/developer-machine-only paths.

### 5.10 Complexity/maintainability

Challenge unnecessary abstractions, duplicate validation, generic fallback framework from one failure, catch-all exceptions, silent catch/continue, dead compatibility, redundant generated comments and speculative extension points.

Prefer correction in order:

`delete → consolidate → move ownership → clarify/modify existing contract → reuse existing structure → minimum addition`.

## 6. Challenge test quality

The question is **whether a broken protected behavior would actually fail the test**, not simply whether a test exists.

Seek applicable evidence for each material contract: happy path, negative path, stale/currentness, failure, recovery, races, persistence/restart and real integration where mocks cannot establish behavior.

Weak signals:

- Merely HTTP 200 or UI visibility.
- Mock bypassing actual production owner.
- Snapshot approving structurally wrong behavior.
- Removing/weakening assertions to match implementation.
- `skip`/`fixme`.
- Timeout masking a race.
- Fixture contamination.
- Test still green if central guard is deleted.

Mutation-testing tools are optional. Reason about **the smallest incorrect code change that ought to make the test fail**.

For material trust boundaries, design **bounded falsification probes** using project semantics, for example:

- Same ID/different body, or identical child ID from a different enclosing source.
- Reused once-valid stale evidence or ABA resurrection.
- Caller-self-asserted durable proof.
- Malformed/impossible persisted reconstruction.
- Alternate import/restore/resume/recovery ingress bypassing normal guard.
- Derived artifact still exists after originating proof/currentness expired.

A RED probe is **not automatically proof of a product defect**:

- Faulty fixture/construction/assertion is not defect evidence; correct it to reach the intended protected boundary.
- A GREEN probe proves **that exact route only**, not all sibling routes.
- Do not generalize a defect from similar shape/owner without a reproducer.
- If several RED reproductions share one owner-level root cause, distinguish reproduction count from independent defect count.

## 7. Cross-boundary review

Inspect boundaries the actual change touched, including where applicable:

- UI ↔ application service.
- Working/draft ↔ accepted/final state.
- Selector ↔ runtime resolver.
- Provider success ↔ local persistence.
- Candidate/result ↔ authoritative artifact.
- Settings ↔ derived projection.
- Schema writer ↔ reader.
- Import ↔ canonical storage.
- Retry ↔ idempotency.
- Browser ↔ filesystem/service.

Verify shared meaning at both ends for **identity, currentness, proof/provenance scope, success, error, retry, owner, null/empty semantics and schema/version**.

Where proof-bearing meaning crosses `source → adapter/projection → summary/cache/derived artifact → semantic/presentation/decision consumer`, additionally check:

- Derived layer does **not** invent authority/currentness beyond originating evidence.
- Required enclosing source/parent/revision/lineage/content identity survives to the final consumer.
- Alternate import/restore/resume/historical read/preview/recovery/direct-adapter ingress cannot bypass normal-path trust invariants.
- Required source, durability and currentness proof is actually established **before** semantic execution, user-visible assertion, authority transition or side effect.

## 8. Classify material findings before patching

Classify **each material finding** before any authorized correction.

### `CONFIRMED_DEFECT`

Current contract is unambiguous and an actual source trace/reproducer proves violation.

**Action:** minimum repair in existing owner, targeted regression and affected validation **when current request/authority permits mutation**.

### `TEST_COVERAGE_GAP`

Implementation appears conforming, but material failure behavior is not shown by current tests.

**Action:** identify the missing regression evidence and its affected test scope. Add or correct only those tests when the current user request, project-local authority and executing Host permission actually cover test-file changes; otherwise report the exact coverage gap and unverified evidence without writing files. Do **not** alter product behavior without actual defect evidence.

### `LIVE_ONLY_UNCERTAINTY`

Deterministic/static evidence cannot decide; actual provider, browser, runtime or environment observation is needed.

**Action:** carry exact confirmation question to controlled live/manual testing. Do not guess-fix.

### `SEMANTIC_GAP`

A safe correction requires new authoritative owner, persistent semantic state, mandatory gate, authority-changing behavior, user-decision or failure/recovery meaning.

**Action:** return to project-local Architecture/decision authority and stop implementation expansion.

### `NO_MATERIAL_FINDING`

Current contract is sufficiently closed by present implementation/evidence.

**Action:** do not reopen that area; proceed to next required inspection unit.

## 9. Minimum authorized repair discipline

**When** a finding is `CONFIRMED_DEFECT` **and** current user request/project/Host authority allows repair within this scope, perform:

```text
reproduce
→ actual evidence
→ root cause
→ existing owner
→ smallest correction
→ targeted regression
→ actual diff inspection
→ affected validation
```

Do **not** create a new fallback, validator framework, state machine, retry layer, adapter, canonical identifier or user setting for each failure.

After correction reread **actual diff** and check for out-of-scope changes, duplicate owner, altered currentness/authority/persistence meaning, hidden extra provider calls, surviving old gate and weakened tests. Repair within existing authorization before reporting success.

This is **not READ ONLY** like Document Inspection; the applicable current authorization and confirmed-defect classification are essential and MUST NOT be silently weakened to advice or inflated to unrestricted repair permission.

## 10. Validation ladder

Choose actual evidence layers from the **affected contract**, not ritual:

1. Source and diff inspection.
2. Deterministic unit tests.
3. Integration tests.
4. Browser/E2E.
5. Persistence, restart and recovery.
6. Platform-specific tests.
7. Provider/API deterministic contract tests.
8. Real-provider/live evidence.
9. Exact-head/merge-tree verification.

These prove distinct scopes:

```text
build PASS
!= unit PASS
!= integration PASS
!= browser PASS
!= live-provider PASS
!= user-workflow PASS
```

This workflow inspects **before** live/manual testing. It does not start live/manual tests unless current user request explicitly included their actual execution.

## 11. When to inspect more deeply

Raise depth **inside affected scope** where change involves:

- Authority-changing mutation.
- Persistence/recovery or concurrency/async.
- Authentication/secret boundary.
- Provider/runtime routing.
- Schema/migration.
- Broad generated refactor.
- Large dependency addition.
- Repeated generated repair loop.
- Tests modified with production behavior.
- Generated code copied between owners.
- A previously observed real-world failure class.

Otherwise prefer affected-scope review over full-repository re-audit.

If user expressly asked for whole-product pre-test audit, follow existing project-local phase/checkpoint inspection plan when available; otherwise divide into coherent inspection units and proceed sequentially.

One inspection pass's `PASS` means **that pass's exact scope** closed; it is not proof deeper independent adversarial inspection contains no defects.

An **additional** adversarial pass within the **same explicitly selected pre-test objective** may be justified where:

- Recent correction materially changed shared owner/trust/currentness/persistence/recovery invariants.
- A material attack axis or boundary interaction remains untested.
- Fresh axes in prior passes repeatedly exposed new defect classes.
- User expressly asked for independent deeper inspection within current authority.

Do not ceremonially repeat the same probe. Preserve old RED as regression evidence and focus on newly exposed seams, adjacent cross-boundary routes and alternate ingress. Widen from affected scope only when shared/systemic root evidence justifies it.

`ROUND_1`, `ROUND_2` labels may describe evidence history, **not** create durable workflow state or a minimum mandatory pass count.

## 12. Stop conditions

Close an inspection unit when **all** apply:

- Applicable authority is established.
- Actual execution path traced.
- Material generated-code risks examined.
- Tests substantively prove affected contract.
- No unresolved confirmed defect remains.
- Remaining uncertainty correctly classified.
- More deterministic inspection/research is unlikely to change judgment.

For additional adversarial passes, consider whether meaningful untested trust axes remain, probes find **new root classes**, or remaining probes only repeat regressions under a known invariant. When new information stops and unresolved questions need live/provider/runtime evidence, stop deterministic inspection.

A single pass `PASS` does **not** forbid explicitly requested independent deeper inspection. Conversely, do not continue solely to increase findings.

## 13. Report and verdict

Return at least:

### Baseline

- Target repository/exact HEAD.
- Semantic/spec authority.
- Approved scope.
- Previous Verified Frontier.
- Applicable project-local inspection plan.

### Actual inspected paths

- Trigger.
- Owner.
- Currentness.
- Persistence.
- Provider/external calls.
- Authority transitions.
- Failure/recovery.

### Findings

Use actual categories: `CONFIRMED_DEFECT`, `TEST_COVERAGE_GAP`, `LIVE_ONLY_UNCERTAINTY`, `SEMANTIC_GAP`, `NO_MATERIAL_FINDING`.

### Mutations — only if repair was actually performed

- Changed files.
- Root cause.
- Why each edit was necessary.
- Explicit excluded scope.
- Duplicate-owner check.

### Validation

Indicate actual source/diff, unit, integration, browser, platform, live and merge-tree layers performed. **Do not promote unexecuted layers to PASS.**

### Final verdict

Prefer existing project-local verdict vocabulary. Otherwise one of:

- `PASS`
- `BLOCKED_NEEDS_EVIDENCE`
- `BLOCKED_NEEDS_DECISION`
- `ARCHITECTURE_CHANGE_REQUIRED`

A `PASS` closes only the **inspected pre-test pass/scope**. It is neither exhaustive deeper adversarial proof, live-provider PASS, manual user workflow PASS nor whole-Mission completion.

### Verified Frontier and next boundary

State exactly what this inspection proved and which questions remain for actual live/manual testing. With evidence, decide whether another independent adversarial pass is justified or current task should return for the next live/manual testing boundary.

In **Core mode**, return result and evidence to Core at this point; do **not** directly start next workflow. In **Standalone**, stop final report unless current request actually authorized subsequent live/manual test or workflow.

## 14. Prohibited anti-patterns

Do not:

- Trust agent's `PASS/DONE` as source-system proof.
- Equate green CI to overall contract correctness.
- Reinspect whole repository with every new session.
- Let generated implementation invent missing semantics.
- Retry uncertain external side effects without checking outcome.
- Preserve code merely because generating it was expensive.
- Accumulate fallbacks.
- Create second owner because fixing existing owner is inconvenient.
- Weaken tests to accept patch.
- Treat line count/test count as a quality metric.
- Force project-specific method as global rule.
- Enter this workflow merely because it was used previously.

# Start rule

Begin with **Entry boundary** and **route/authority/current-state lock only**.

Proceed to inspection when current user intent explicitly matches this workflow **and** target, authority and scope are established.

Without explicit applicable pre-test inspection intent, MUST NOT start this workflow.
