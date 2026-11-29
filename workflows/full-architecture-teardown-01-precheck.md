# Full Architecture Teardown — Stage 1
# Identity, Evidence Freeze, Product Surface and System Topology Precheck

Read this complete workflow before invocation. Confirm target, authority, source/version, evidence, scope, expected output and stop boundary.

Invoke Stage 1 **only when the current user/caller explicitly selects Stage 1 or the full three-stage Full Architecture Teardown**. Stage 1 alone MUST NOT automatically start Stage 2. For a full-set invocation, return the Stage 1 result as Stage 2 input only after the required READY verdict.

This stage is **READ ONLY** and creates the latest-product evidence and coverage baseline. Do not claim a detailed reconstructed Architecture, compare another product, select a donor/BASE, change code or apply findings to a target project's Architecture.

## 0. Mission and stage purpose

The full Teardown aims to reconstruct the latest product across real Product/Execution Surfaces, UI/Menu/Control, user actions, feature-to-application/domain/backend owners, source of truth, data/domain/state/context, AI/deterministic runtime, persistence/revision, validation, failure/recovery/resume, key mechanisms and actual end-to-end production paths.

Stage 1 establishes **which version**, **what can/cannot be observed**, **which evidence is authoritative**, the real user-facing surfaces and controls, an initial topology/ownership model, and the investigation/coverage anchors that Stage 2 MUST trace.

## 1. Required entry sequence

1. Directly read every attachment provided with the current request; distinguish what was accessible, usable and applicable.
2. Identify the product and exact user-specified version, if any.
3. Inspect official repository, product site and relevant official documentation.
4. Verify the latest **stable** version as of the analysis date unless the user specified another version.
5. Check whether each attachment actually applies to that version.
6. Classify the product/individual relevant layers as OPEN_SOURCE, CLOSED_SOURCE or HYBRID.
7. Establish the applicable evidence authority and evidence labels.
8. Inventory actual Product/Execution Surfaces and material UI/Menu/Control entries.
9. Outline the observable system topology and initial responsibility owners.
10. Freeze the Stage 2 Investigation Map, Coverage Anchor and unresolved primary evidence gaps.

Do not make detailed Architecture conclusions before version/source/evidence precheck is complete.

## 2. Exact version and current applicability

If no version was specified, prefer (1) latest official stable tag/release, (2) official release page, (3) official changelog/package distribution, then (4) current official default branch only if there is no stable release. For continuously deployed products with no official version identifier, record **CURRENT_PRODUCTION_STATE** and the observed official production baseline.

Alpha/beta/nightly/experimental/development versions do not displace a stable release merely because they are newer. Historical version comparison is not a default task; inspect previous versions only when necessary to explain current behavior.

The controlling test is **CURRENT_VERSION_APPLICABILITY**, not document age: a newly published description of obsolete behavior may be stale, while an older official contract that still governs the current release can remain applicable.

## 3. Product visibility boundary

Classify as exactly one of **OPEN_SOURCE**, **CLOSED_SOURCE**, or **HYBRID**. For HYBRID, specify separate exposure by real layer, such as client, backend, AI runtime or extension; MUST NOT pretend that one visibility class or evidence standard covers all layers.

### 3.1 OPEN_SOURCE evidence priority

1. User-confirmed objective/scope.
2. Current version's actual source.
3. Same version's tests, schema, migrations and API contracts.
4. Applicable current official technical documentation.
5. Release notes/changelog.
6. Current relevant issues, PRs and discussions.
7. Real user operational observations.
8. Repeated community observations.
9. Structural inference.

### 3.2 CLOSED_SOURCE evidence priority

1. User-confirmed objective/scope.
2. Current official product/documentation contracts.
3. Directly observable current product behavior.
4. Official public API/SDK/import-export contracts.
5. Release notes/changelog.
6. Repeated verified user observations.
7. Community observations.
8. Structural inference.

Apply the relevant priority per exposed or closed layer. These priorities describe **evidence for the analyzed product**, not authority to override the target project's own contracts.

### 3.3 Do not promote lower evidence

The following are distinct and MUST NOT be asserted equivalent without additional proof:

- README feature claim versus source implementation.
- Source implementation versus a reachable production path versus runtime-observed behavior.
- Displayed UI versus confirmed persistence.
- Project-stored information versus retrieval versus selected model context versus the final request.
- AI/generated result versus user acceptance versus canonical state.
- Test-helper path versus production path.
- One user report versus general product behavior.

## 4. Evidence classification and attachments

For OPEN_SOURCE classify each significant claim with an applicable status: **SOURCE_CONFIRMED, TEST_CONFIRMED, DOCUMENTATION_CONFIRMED, RUNTIME_OBSERVED, USER_REPORTED, STRUCTURALLY_INFERRED, UNKNOWN**.

For CLOSED_SOURCE use **OFFICIALLY_DOCUMENTED, PUBLICLY_OBSERVED, USER_REPORTED, STRUCTURALLY_INFERRED, UNKNOWN**.

For material conclusions record, when available: **EVIDENCE, CONFIDENCE (HIGH/MEDIUM/LOW), VERSION_APPLICABILITY, SOURCE**. Unknown must remain UNKNOWN rather than a fabricated confirmation.

Keep attachment statuses distinct:

- Directly read.
- Actually used for this analysis.
- Applicable to the analyzed current version.
- Stale/non-applicable.
- Could not be directly read.

An older identically named file, summary or search hit MUST NOT replace an unread current attachment.

## 5. OPEN_SOURCE evidence freeze

Where a layer is publicly inspectable, directly inspect the available relevant repository identity, release/tag/commit, tree, package/module layout, manifests, entrypoints, UI/application/domain/core, storage/database, AI/provider/runtime packages, schema/migrations, prompts/templates, tests/fixtures, API contracts, relevant issues/PRs, release notes and license.

Report items unavailable or inaccessible as such. A README feature list alone is not adequate source verification. Do not claim runtime observation from static source only.

## 6. CLOSED_SOURCE evidence freeze

Within a closed layer, inspect available official product page/documentation/help/manual, current feature contracts, public API/SDK, import/export formats, releases, direct UI/menu/navigation/controls, official demos/tutorials, material plan/pricing capability differences, repeated real observations and publicly observable persistence/revision/context behavior.

Keep observable behavior separate from inferred private implementation.

## 7. Actual Product and Execution Surface Inventory

Inventory only surfaces supported by actual evidence. Examples **only if they exist**: Web, Desktop, Mobile, CLI/TUI, Editor, Chat, Project Workspace, API/SDK, Plugin/Extension, Import/Export, Local Runtime, Cloud Runtime, background worker and scheduler.

For each material surface record:

- **SURFACE, PURPOSE, USER ENTRY, PRIMARY USER ACTION**.
- **MAIN OWNER** or UNKNOWN; **CONNECTED CORE** if evidenced.
- **RUNTIME BOUNDARY** and **EVIDENCE**.

A visible surface does **not** prove its own backend or state authority.

## 8. UI, Menu and Control Entry Inventory

For each material user-facing UI/menu/command/control entry capture:

- **SURFACE, UI/MENU/CONTROL ENTRY, USER-OBSERVABLE PURPOSE, USER ACTION**.
- **CONNECTED FEATURE** or UNKNOWN.
- **EXPECTED OWNER** or UNKNOWN.
- **OBSERVABLE STATE/OUTPUT, EVIDENCE**.

This is a **Stage 2 coverage anchor**, not merely a list of screens. If a feature exists on Web, Desktop, CLI and API, retain the distinct entry/surface cases until Stage 2 verifies whether they share an actual production path.

## 9. Initial system topology

Outline only evidenced responsibilities, as applicable: surfaces, application/controller, domain/core, product/project data, state/context, primary workflow, AI or deterministic processing, persistence, background processing, integrations and external services.

Do not force an example topology onto the product. For each observed component record **RESPONSIBILITY, OWNER, INPUT/OUTPUT BOUNDARY, CONNECTED COMPONENT, EVIDENCE** where available.

## 10. Initial ownership map

Find, only where meaningful and observable, **APPLICATION_OWNER, PRIMARY_DOMAIN_OWNER, USER_WORKFLOW_OWNER, STATE_OWNER, CONTEXT_OWNER, REVISION_OWNER, VALIDATION_OWNER, AI_OR_PROCESSING_RUNTIME_OWNER, PERSISTENCE_OWNER, TRACE_OR_AUDIT_OWNER, UI_OWNER**.

Domain-specific owners (for example project, document/manuscript, canon/knowledge, planning or story state) are extensions **only if actually present**.

An unsupported owner remains **UNKNOWN**. Apparently overlapping owners remain **POSSIBLE_DUPLICATE_OWNER** pending later investigation; do not consolidate them here.

## 11. Preliminary Architecture risk candidates

Record **candidates, not fixes or confirmed defects**: duplicate owners, parallel execution paths, UI/Core divergence, hidden mutable state, implicit authority, provider/storage coupling, excessive abstraction, accumulated patches, unclear canonical data, unbounded retries, undocumented background effects and unnecessary materialization.

For **UNNECESSARY_MATERIALIZATION**, inspect whether an internal identifier was promoted to global identity; provenance/debug/join data became a required domain field; local responsibility became a cross-domain contract; or usage alone turned a mechanism into an official Architecture concept.

Stage 2/3 owns actual confirmation. Stage 1 MUST NOT apply proposed changes.

## 12. Stage 2 Investigation Map

Classify each domain as **CONFIRMED, PARTIAL, UNKNOWN, NOT_APPLICABLE**:

1. Product Definition.
2. Actual Product/Execution Surfaces.
3. UI/Menu/Control Surface.
4. System Topology.
5. User Workflow.
6. Feature-to-Backend/Owner Mapping.
7. Authority/Source of Truth.
8. Domain Model.
9. State/Time.
10. Context/Retrieval/Visibility.
11. Primary Domain Workflow.
12. Candidate/Human Decision.
13. Revision/Reconciliation/Rollback.
14. Continuity/Validation/Audit.
15. AI/Processing Runtime.
16. Persistence/Artifact/Derived Data.
17. Provenance/Trace/Observability.
18. Failure/Recovery/Resume.
19. End-to-End Execution Chains.
20. Ownership/Coupling.
21. Open/Closed Deep Layer.
22. Mechanism Inventory.

Domain-only investigation axes MAY be added as explicit extension targets where applicable; otherwise use NOT_APPLICABLE rather than inventing a universal domain.

## 13. Stage 2 Coverage Anchor

Freeze the enumerated material Product/Execution Surfaces, UI/Menu/Control entries, features/capabilities, surface-specific entries with possibly different production paths, state/persistence-changing actions and important unknowns/evidence gaps.

Every material feature/capability MUST eventually receive a Stage 2 coverage disposition: **RECONSTRUCTED, PARTIAL, NOT_APPLICABLE or UNKNOWN**. Stage 1 MUST NOT invent a backend owner merely to fill this map.

## 14. Forbidden effects and scope

Stage 1 MUST NOT mutate code, repositories, branches/commits/PRs, product settings or the target project's Architecture. It MUST NOT compare competing products, choose a donor/BASE, assign REFERENCE/BASE/REUSE/ADAPT/REIMPLEMENT/REJECT verdicts, score/rank features, invent private implementations or report runtime-specific PASS from source-only evidence.

## 15. Completion and result

The Stage 1 result MUST explicitly cover **LATEST_VERSION_IDENTITY, OPEN_CLOSED_BOUNDARY, ATTACHMENT_STATUS, EVIDENCE_HIERARCHY, ACTUAL_PRODUCT_SURFACES, UI_MENU_CONTROL_ENTRIES, INITIAL_SYSTEM_TOPOLOGY, INITIAL_OWNER_MAP, STAGE2_INVESTIGATION_MAP, STAGE2_COVERAGE_ANCHOR**. UNKNOWN is acceptable when identified accurately.

Return exactly one **STAGE 1 VERDICT**:

- **READY_FOR_STAGE_2** — the applicable identity/evidence/coverage baseline is sufficiently established to enter Stage 2.
- **BLOCKED_BY_MISSING_PRIMARY_EVIDENCE** — missing primary source/evidence prevents a responsible coverage baseline. Identify the missing material and affected coverage. Stage 2 MUST NOT start, even if the full three-stage set was requested.

For the completed report, use this order:

A. Identity Manifest.
B. Attachment/Evidence Manifest.
C. Open/Closed/Hybrid Boundary.
D. Current-Version Applicability.
E. Actual Product/Execution Surface Inventory.
F. UI/Menu/Control Entry Inventory.
G. Initial System Topology.
H. Initial Ownership Map.
I. Architecture Risk Candidates.
J. Stage 2 Investigation Map.
K. Stage 2 Coverage Anchor.
L. Important Unknowns.
M. Evidence Index.

Return the Stage 1 baseline to Stage 2 **only if** the current caller selected the entire teardown set and the verdict is READY_FOR_STAGE_2. A standalone Stage 1 invocation ends here.

If READY, end the report with exactly:

STAGE 1 COMPLETE
NEXT: DEEP ARCHITECTURE & MECHANISM TEARDOWN

If BLOCKED, end with exactly:

STAGE 1 BLOCKED
NEXT: RESOLVE PRIMARY EVIDENCE GAP
