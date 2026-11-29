# Full Architecture Teardown — Stage 2
# Deep Product Architecture and Mechanism Reconstruction

Read this complete prompt and establish the current authority, target, exact version, evidence, output and stop boundary.

Invoke only when the current user/caller selects **Stage 2 or the entire Full Architecture Teardown set** AND an applicable **Stage 1 READY_FOR_STAGE_2 baseline** exists. If Stage 2 alone was selected, completion MUST NOT start Stage 3 automatically.

Using Stage 1's exact analyzed version, visibility classification and frozen evidence/coverage anchors, reconstruct the actual product from user-facing surfaces through application/backend owners, data/state, runtime, persistence, failures and recovery. The question to answer from evidence is:

**What does a user operate; which actual production chain handles the action; whose state does it read/change; what persists; and who detects and recovers failures?**

This is reconstruction, **not** product evaluation, competing-product comparison, implementation change or adoption into any target project.

## 1. Entry and baseline confirmation

Directly recheck Stage 1's **PROGRAM, VERSION/TAG/COMMIT, OPEN_SOURCE/CLOSED_SOURCE/HYBRID boundary, evidence hierarchy, actual Product/Execution Surfaces, UI/Menu/Control entries, preliminary topology, owner map, Investigation Map, Coverage Anchor and important unknowns**.

If the official product version/source has changed materially since Stage 1, report the change and reopen **only the affected Stage 1 identity/evidence boundary** before deciding if this Stage 2 can proceed. MUST NOT silently switch versions.

Apply Stage 1's evidence hierarchy, status taxonomy and version-applicability rules; do not create a second competing classification system. When only comparable behavior is observed, label **FUNCTIONALLY_EQUIVALENT_BEHAVIOR** rather than inventing internals. For an inferred private mechanism use **STRUCTURALLY_INFERRED**; for inaccessible facts use **UNKNOWN**. README, tests, source existence, displayed UI, storage and actual runtime results are distinct evidence levels.

## 2. Full-product coverage obligation

Deeply tracing two or three example features does not complete Stage 2. For **every material Stage 1 Product/Execution Surface, UI/Menu/Control entry, and feature/capability**, assign **RECONSTRUCTED, PARTIAL, NOT_APPLICABLE or UNKNOWN**. UNKNOWN is an honest result; an unclassified disappeared feature is a coverage failure.

Where applicable, reconstruct the actual chain:

**FEATURE → SURFACE → UI/MENU/CONTROL → USER ACTION → ENTRYPOINT/HANDLER → APPLICATION/ORCHESTRATION → DOMAIN/CORE OWNER → STATE READ → PROCESS → STATE MUTATION → PERSISTENCE OWNER → BACKGROUND/ASYNC HANDOFF → FAILURE → RECOVERY/RESUME → USER-VISIBLE RESULT/FEEDBACK.**

Do not insert steps not present in the product. Mark unobservable links UNKNOWN.

## 3. Mechanism record and breadth matrix

### 3.1 Mechanism record

For each major mechanism record as applicable:

**MECHANISM_ID, NAME, PURPOSE, PROBLEM_SOLVED, OWNER, ENTRYPOINT, INPUT, PROCESS, STATE_READ, OUTPUT, STATE_MUTATION, PERSISTENCE, NEXT_CONSUMER, FAILURE/RECOVERY, USER_SURFACE, EVIDENCE, CONFIDENCE, LIMITATION**.

For open-source mechanisms also add **REPO, TAG/COMMIT, PATH, SYMBOL** where the source supports it.

A mechanism reused by several features may be documented once and referenced from each feature. **Mechanism Inventory is not a substitute for coverage of every material feature.**

### 3.2 Feature-to-Backend Ownership Matrix

Build a row for every material Stage 1 feature/capability (and distinct cross-surface production variant):

- **FEATURE/CAPABILITY, PRODUCT SURFACE, UI/MENU/CONTROL ENTRY, USER ACTION**.
- **HANDLER/ENTRYPOINT, APPLICATION/WORKFLOW OWNER, DOMAIN/CORE OWNER**.
- **STATE READ, STATE MUTATION, PERSISTENCE OWNER, BACKGROUND/ASYNC OWNER**.
- **FAILURE OWNER, RECOVERY/RESUME OWNER, USER-VISIBLE OUTPUT/ERROR**.
- **PRODUCTION PATH STATUS, EVIDENCE, COVERAGE STATUS**.

Production-path status MUST distinguish **PRODUCTION_CONFIRMED, REACHABLE_NOT_RUNTIME_CONFIRMED, DOCUMENTED_OR_OBSERVED_ONLY, STRUCTURALLY_INFERRED, UNKNOWN**.

A visible UI with unknown backend remains known UI plus UNKNOWN owner; source existence does not itself confirm runtime production. When Web/CLI/API or other surfaces have differing paths, use separate rows or explicit variants.

## 4. Deep Architecture teardown — all applicable dimensions

Examine every dimension below, marking unavailable or nonexistent product-specific detail **PARTIAL, UNKNOWN or NOT_APPLICABLE** rather than fabricating it. Record actual evidence/provenance and material differences between documentation and behavior.

### 4.1 Product / Operating Model

Identify solved problem, primary users/actors, primary job and workflow, human control versus automation, AI versus deterministic code, local/cloud boundary, actual user journey, plan/pricing/deployment-dependent architecture and marketing-versus-real behavior gaps.

### 4.2 Actual Product / Execution Surfaces

Recheck every Stage 1 surface. Identify entry, responsibility, runtime location, authentication/authorization, integration surfaces (API/SDK/import/export), and whether the same capability genuinely shares owner/path across surfaces. For a newly found material surface, record why Stage 1 missed it and add it to the same Coverage Anchor.

### 4.3 UI / Menu / Control Surface

Map major navigation/menu/command/panel/editor/settings to features and their **actual state/control semantics**, not merely screen names. Trace displayed versus persisted/canonical state; candidate, accepted, canonical and derived status; edit/save/apply/regenerate/rollback controls; provider/runtime settings propagated into effective requests; validation/error/recovery feedback; background mutation and UI-versus-API/CLI/backend divergence. Displayed state is not proof of persistence.

### 4.4 System Topology

Reconstruct only actual frontend, application/controller/orchestration, domain/core, workflow engine, state/context, AI/processing runtime, persistence, workers, integrations and external services. For each component, record **RESPONSIBILITY, OWNER, INPUT/OUTPUT, DEPENDENCY, STATE/PERSISTENCE RELATION, EVIDENCE**.

### 4.5 User Workflow

For each primary real user journey, trace **USER ACTION → SURFACE → UI/CONTROL → CORE OWNER → STATE EFFECT → OUTPUT**. Distinguish ideal documentation flow from the executed product path.

### 4.6 Authority / Source of Truth

For material data/results, identify true owner; canonical versus working/candidate/derived/cache; direct user edit authority; generated-result status; accept/final transitions; conflict owner; and authorization for multi-surface writes. Stored data alone is not canonical authority.

### 4.7 Domain Model

For actual domain entities identify **IDENTITY, OWNER, RELATIONSHIPS, LIFECYCLE, PERSISTENCE, CANONICAL/DERIVED/CACHE/TEMPORARY**. Do not promote internal provenance/debug/join identifiers to global canonical domain concepts without evidence.

### 4.8 State / Time

Where significant, inspect stable/mutable state, current/as-of status, observation/effective/retrieval timestamps, snapshots/events/projections, mutation/rebuild, concurrency/cross-surface state, and stale detection. Add domain-specific state ownership/lifecycle only if real.

### 4.9 Context / Retrieval / Visibility

For AI/context-aware products where applicable, inspect sources, retrieval trigger, keyword/vector/search, ranking/selection, priority, token/context limits, summarization/compression, permission/visibility/knowledge filtering, inclusion/exclusion, provenance and final request construction.

**STORED → RETRIEVED → SELECTED → TRANSFORMED → FINAL REQUEST** are distinct observable or inferred stages. Do not assume all stored knowledge reaches the model context. If the product has no context retrieval, mark NOT_APPLICABLE.

### 4.10 Primary Domain Workflow

Reconstruct real product-specific creation/configuration/planning/editing/processing/review/revision/publishing, ingestion/transform/validation/approval/export, or generate/compare/accept/reject/regenerate stages **only where present**. For each record **OWNER, INPUT, OUTPUT, STATE EFFECT, PERSISTENCE, NEXT CONSUMER**. Keep divergent UI/CLI/API paths distinct.

### 4.11 Candidate / Human Decision

Where system/AI candidates exist, inspect candidate status; accept/reject/edit; partial acceptance, compare/merge, overwrites and human approval; canonical transition and rejected candidate lifecycle. An AI output is not automatically accepted canonical data.

### 4.12 Revision / Reconciliation / Rollback

Inspect working and accepted revisions, history/diff, human direct edit, regeneration, rollback/restore/branching, conflicts, state resync and derived-data invalidation/rebuild. If relevant, trace **HUMAN EDIT → PRIMARY CANONICAL ARTIFACT → STATE → DERIVED DATA/INDEX/SUMMARY → FUTURE READ/CONTEXT**. Do not invent such a pipeline if absent.

### 4.13 Continuity / Validation / Audit

Separate **STRUCTURAL, RULE/DETERMINISTIC, SEMANTIC/AI, HUMAN, RUNTIME/INTEGRATION** checks. Examine schema/reference/continuity/contradiction, security/permission, long-range audit and actual user-workflow evidence versus test/CI. AI judgment and deterministic checks are not interchangeable.

### 4.14 AI / Processing Runtime

Where applicable inspect provider/model abstraction and selection, prompt/template owner, context/request builder, structured output/tool calls, transport/parser, streaming, retry/timeout/fallback/error handling, local/remote execution, provider coupling and effective configuration propagation.

For non-AI products reconstruct the **deterministic processing/runtime owner** to the same depth; mark AI-only properties NOT_APPLICABLE.

### 4.15 Persistence / Artifact / Derived Data

Classify major stored objects as **CANONICAL, DERIVED, CACHE, TEMPORARY or UNKNOWN**. Record **OWNER, WRITE PATH, READ PATH, MUTABILITY, LIFETIME, INVALIDATION, REBUILDABILITY, MIGRATION/VERSION, FAILURE IMPLICATION**. A file or UI-visible result does not itself prove canonical persistence.

### 4.16 Provenance / Trace / Observability

Map source/revision/context/prompt/model/run provenance, mutation traces, audit/events/history, user-action tracing, inspection/debug views and production observability. Do not promote an internal trace/debug field to user-facing canonical meaning without evidence.

### 4.17 Failure / Recovery / Resume

Consider real provider/network/parse/validation/storage failures, partial writes, worker failure, crash, timeout/retry exhaustion, state success but UI/artifact failure, stale/corrupt state, migration failure and cross-surface conflict.

For material failures record as known: **DETECTION, FAILURE OWNER, USER-VISIBLE EFFECT, PARTIAL MUTATION, RETRY LIMIT, ROLLBACK/COMPENSATION, CHECKPOINT, RESUME, CONSISTENCY INVARIANT, RECOVERY OWNER**. UNKNOWN is preferable to speculative recovery.

### 4.18 End-to-End Execution Chains

Deep-trace the **actual distinct representative core workflows, up to three by default**. If the product has only one or two such real paths, trace those without inventing a third. Expand to **at most five** only when additional paths are necessary to explain distinct production routing, state/authority mutation, background handoffs or failures.

Trace actual **USER ACTION → SURFACE → UI/CONTROL → HANDLER → APPLICATION → DOMAIN OWNER → STATE/CONTEXT → AI/DETERMINISTIC PROCESS → RESULT → MUTATION → PERSISTENCE → UI/EXTERNAL OUTPUT**. Omit nonexistent steps.

These chains provide **depth**; the Feature-to-Backend Matrix retains **breadth** and MUST NOT drop other material features.

### 4.19 Ownership / Coupling / Architecture Properties

Investigate potential **DUPLICATE_OWNER, PARALLEL_IMPLEMENTATION, UI_CORE_DIVERGENCE, HIDDEN_STATE, GLOBAL_MUTATION, TIGHT_COUPLING, PROVIDER_COUPLING, STORAGE_COUPLING, PATCH_ACCUMULATION, UNBOUNDED_RETRY, PREMATURE_ABSTRACTION, OVER_GENERALIZATION, UNNECESSARY_LAYER, UNNECESSARY_MATERIALIZATION**.

Report evidenced positive properties as appropriate: **SINGLE_OWNER, CLEAR_BOUNDARY, MINIMAL_PATH, EXPLICIT_STATE, TRACEABLE_CHANGE, RECOVERABLE_STATE, DETERMINISTIC_VALIDATION, REPLACEABLE_RUNTIME**.

Specifically flag unjustified promotion of internal identifiers/provenance/debug fields into global/canonical/user-visible contracts.

### 4.20 Open / Closed / Hybrid deep layer

**Public/open-source regions:** inspect repository/package topology, entrypoints, canonical execution owner, call graph, APIs/schema/serialization, DB/file migration, prompt/context/request builder, parser, background work, mutation points, retry/transaction, tests/fixtures, dependencies/extensions, duplicate production paths, licensing and reuse constraints. Where available cite **REPO/COMMIT/PATH/SYMBOL**.

**Closed/private regions:** inspect official current features/docs, observed UI/workflows, API/SDK, import/export, visible state/context, revision/history, observable persistence, provider controls, failures, demos/releases and repeated user evidence. Distinguish observed input/output from plausible inferred mechanisms, competing hypotheses and unobservable boundaries. Label inferences STRUCTURALLY_INFERRED.

### 4.21 Source / Codebase Reuse Boundary — evidence only

Reconstruct whether source could serve as an implementation starting point **without selecting it**. Inspect:

- Publicly available source scope and missing private components.
- License constraints on copying, modification, redistribution, commercial use and required attribution.
- Third-party code/assets/models/datasets and their independent licenses/ownership.
- Reproducible build/test/package/launch from current source.
- Toolchain/platform/runtime/credentials/secrets/external services needed.
- Generated code, binary-only artifacts, proprietary assets, hosted backends or other source-reproduction gaps.
- Required schemas, migrations, fixtures, seed data and runtime assets.
- Provider/storage/deployment coupling and replaceability; platform/store packaging dependencies.
- Fork/upstream-update requirements and future merge conflicts.
- Data/secrets/environment-specific assets that MUST NOT be reused.

**Public source != practically or legally reusable codebase.** Private or unclear-rights layers remain UNKNOWN or explicitly limited. Return a grounded **SOURCE_CODE_REUSE_BOUNDARY** with restrictions, gaps and sources. This stage MUST NOT decide BASE, REFERENCE, REUSE, ADAPT or target adoption.

### 4.22 Mechanism Inventory

Deduplicate key mechanisms using §3.1 and reference them from feature rows. A mechanism's existence does not itself justify **REFERENCE/BASE/REUSE/ADAPT/REIMPLEMENT/REJECT** or adoption into a different project.

### 4.23 Domain-Specific Extension — only when applicable

For products with actual domain-specific correctness structures, document their owner and lifecycle. A long-form writing application may have manuscript authority, lore/canon, characters/locations/relationships/resources, plot/foreshadowing, story time/order, point-of-view knowledge boundaries, planning→draft→review and long-range continuity. Other domains require their own actual state/workflow/correctness model. These are **examples**, not mandatory generic Architecture concepts.

## 5. Coverage reconciliation

After reconstructing all applicable dimensions, compare the Stage 1 Coverage Anchor to the complete Feature-to-Backend Matrix:

- Every material surface, UI entry and feature must end in **RECONSTRUCTED/PARTIAL/NOT_APPLICABLE/UNKNOWN**.
- Include newly discovered material features with their evidence and affected anchor.
- MUST NOT drop a Stage 1 material feature silently; invent backend/persistence/failure owners from UI alone; call source existence production confirmation; or omit matrix coverage because a feature was not in one representative deep chain.

## 6. Forbidden effects

Stage 2 is READ ONLY: MUST NOT alter source/product/configuration, branch/commit/PR, another product, target project, or repository. MUST NOT score popularity/features, select a donor/base or produce REFERENCE/BASE/REUSE/ADAPT/REIMPLEMENT/REJECT decisions; fill UNKNOWN by guess; promote source to production or UI to persistence; impose domain-specific designs universally.

## 7. Completion and return

Classify each with **CONFIRMED, PARTIAL, NOT_APPLICABLE or UNKNOWN**:

**ACTUAL_PRODUCT_SURFACES, UI_MENU_CONTROL_SURFACES, FEATURE_TO_BACKEND_MAPPING, SYSTEM_TOPOLOGY, USER_WORKFLOW, AUTHORITY, DOMAIN_MODEL, STATE_TIME, CONTEXT, PRIMARY_DOMAIN_WORKFLOW, HUMAN_DECISION, REVISION, VALIDATION, AI_OR_PROCESSING_RUNTIME, PERSISTENCE, TRACE, FAILURE_RECOVERY_RESUME, END_TO_END_CHAINS, OWNERSHIP, OPEN_CLOSED_LAYER, SOURCE_CODE_REUSE_BOUNDARY, MECHANISM_INVENTORY, DOMAIN_SPECIFIC_EXTENSION, STAGE1_COVERAGE_RECONCILIATION.**

After full reconciliation, report the local **STAGE 2 VERDICT: READY_FOR_FINAL_AUDIT** with:

A. Product Surface & UI/Control Reconstruction.
B. Feature-to-Backend Ownership Matrix.
C. Deep Architecture Teardown.
D. Open/Closed/Hybrid Deep Layer and Source/Codebase Reuse Boundary.
E. End-to-End Execution Chains.
F. Data/Persistence/Failure-Recovery Reconstruction.
G. Ownership/Coupling Findings.
H. Mechanism Inventory.
I. Coverage Reconciliation.
J. Domain-Specific Extension, if applicable.
K. Evidence Gaps/Unknowns.
L. Stage 3 Audit Targets.

If Stage 2 alone was selected, stop after this result. If the **full three-stage set** was explicitly selected by the current caller, return this completed Stage 2 result as **Stage 3 input**; Core-controlled routes must return through their actual caller/admission boundary rather than self-dispatch.

End the report with exactly:

STAGE 2 COMPLETE
NEXT: RECONSTRUCTION AUDIT & FINAL TEARDOWN
