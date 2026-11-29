# Full Architecture Teardown — Stage 3
# Reconstruction Audit and Final Full-Product Teardown

Read this complete workflow before execution; confirm the current authority, version, evidence, output and stop boundary.

Invoke **only** if the current user/caller selects Stage 3 or the full three-stage Full Architecture Teardown, **and applicable Stage 1 and Stage 2 evidence/results exist**. Directly compare those results with original/current official evidence to audit the reconstructed product across real surface, controls, workflow, backend owners, state, persistence and failure/recovery.

This stage **does not** invent a new Architecture, integrate another product, select a donor/BASE, implement code or adopt the result as any target project's authoritative Architecture. On completion, MUST NOT automatically start another workflow.

## 1. Reconfirm analyzed baseline

Verify **PROGRAM, VERSION, TAG/COMMIT or CURRENT_PRODUCTION_STATE, OPEN_SOURCE/CLOSED_SOURCE/HYBRID, Stage 1 baseline and Coverage Anchor, Stage 2 result and Feature-to-Backend Ownership Matrix, CURRENT_VERSION_APPLICABILITY**.

If upstream stable version changes, do not silently switch; determine whether the earlier analyzed version is still stable, whether the change materially alters evidence or conclusion, and whether the **affected Stage 1 identity/evidence boundary** needs rechecking. A changed upstream release alone does not require rerunning the entire Teardown.

Retain Stage 1's detailed evidence taxonomy and hierarchy. For high-level final certainty, MAY additionally classify **DIRECT_EVIDENCE, STRUCTURAL_INFERENCE, UNKNOWN**; these labels do not replace the underlying specific Stage 1 evidence status. UNKNOWN is acceptable when its scope is explicit; masking uncertainty or overstating confidence is not.

## 2. Stage 1 → Stage 2 decision reconciliation

For every material Stage 1 conclusion, surface, UI entry, feature and owner candidate, classify its Stage 2 handling as:

- **PRESERVED**
- **STRUCTURAL_CONSOLIDATION**
- **OWNER_CORRECTION**
- **EVIDENCE_UPGRADE**
- **EVIDENCE_DOWNGRADE**
- **CONTRADICTION**
- **REMOVED_OVERINTERPRETATION**
- **NOT_APPLICABLE**
- **UNKNOWN**

Do not silently delete a material Stage 1 coverage item merely because Stage 2 produced a more convenient summary.

## 3. Full-product coverage audit

Directly compare the Stage 1 Coverage Anchor, any new Stage 2 material entries, and Stage 2 Feature-to-Backend Matrix. Every material **Product/Execution Surface, UI/Menu/Control entry, feature and capability** MUST have a final **RECONSTRUCTED, PARTIAL, NOT_APPLICABLE or UNKNOWN** disposition.

A full-coverage claim fails if:

- Any material item disappears without a disposition.
- UI/menu evidence is represented as a confirmed backend/core owner.
- Source presence is promoted to actual production use.
- A feature outside representative end-to-end chains is omitted from breadth coverage.
- Unknown persistence or recovery connections are labeled fully reconstructed.
- A domain-specific example is asserted as a mandatory real layer without evidence.

For newly discovered material features, add a real coverage row with evidence and why the earlier anchor missed it. Stage 3 cannot declare FULL PRODUCT COVERAGE merely because its three representative chains are correct.

## 4. Cross-layer production audit

For material features, verify each real relation where applicable:

**ACTUAL PRODUCT SURFACE ↔ UI/MENU/CONTROL ↔ USER ACTION/WORKFLOW ↔ HANDLER/APPLICATION ↔ DOMAIN/CORE OWNER ↔ STATE/CONTEXT ↔ PROCESS ↔ PERSISTENCE ↔ FAILURE/RECOVERY ↔ USER-VISIBLE RESULT**.

Label each connection **CONFIRMED, INFERRED or UNKNOWN**; a layer not actually present is **NOT_APPLICABLE**, not invented.

Specifically test evidence for differing Web/Desktop/Mobile/CLI/API paths, UI/Core divergence, test-only/deprecated path, worker/async handoff, hidden state writes, displayed-versus-effective configuration, and generated-versus-accepted/persisted result.

## 5. Owner audit

Revalidate the materially applicable **Application, Primary Domain, User Workflow, State, Context, Revision, Validation, AI/Processing Runtime, Persistence, Trace/Audit and UI** responsibilities. Add project, document/manuscript, lore/canon/knowledge, planning or story-state owners **only when actually present**.

When several components apparently own the same responsibility, determine whether the duplication is documentation-only, genuine duplicate ownership, distinct architectural layers, parallel execution paths or historical/deprecated ownership. Do not erase real parallel implementation simply by representing it as one owner in a document.

## 6. End-to-end execution audit

Revisit the Stage 2 representative production chains:

**USER → SURFACE → UI/CONTROL → HANDLER → APPLICATION → DOMAIN OWNER → STATE/CONTEXT → PROCESS → RESULT → MUTATION → PERSISTENCE → UI/EXTERNAL OUTPUT**.

Classify relevant links **CONFIRMED/INFERRED/UNKNOWN** without inserting absent steps. End-to-end chain correctness does not override outstanding breadth-matrix coverage gaps.

## 7. Data lifecycle audit

For actual important data, trace relevant **CREATE, READ, RETRIEVE, SELECT, TRANSFORM, MUTATE, PERSIST, VERSION, INVALIDATE, REBUILD, ROLLBACK, DELETE** transitions.

At minimum, distinguish product-specific primary canonical artifacts/data, user-managed state, generated/candidate results, derived data, cache/index, revision/history, session/run data and behavior-affecting configuration where they exist. Add domain artifacts such as documents, plans, knowledge, story state or embeddings only when actually present.

For each record **OWNER, AUTHORITY, CANONICAL/DERIVED/CACHE/TEMPORARY/UNKNOWN, MUTABILITY, PERSISTENCE, REBUILDABLE, FAILURE IMPLICATION**. An inaccessible value remains UNKNOWN; do not impose one generic data model on every product.

## 8. Focused consistency audits — applicable only

### 8.1 Context and retrieval

Where the product has context/retrieval, distinguish **STORED → RETRIEVED → SELECTED → TRANSFORMED → PROMPT/REQUEST → FINAL REQUEST**. Recheck context visibility, provenance, budget, truncation and overflow. A memory or index label does not prove canonical state or actual inclusion in the final request.

### 8.2 Revision/reconciliation

Where revisions, candidates or derived state exist, trace the real **GENERATED CANDIDATE → HUMAN EDIT/DECISION → ACCEPT → CANONICAL ARTIFACT → REVISION → STATE → DERIVED DATA → FUTURE READ/CONTEXT** path.

When a direct edit path exists also trace **DIRECT HUMAN EDIT → SAVE → STATE RECONCILIATION → DERIVED INVALIDATION/REBUILD**. Mark nonexistent stages NOT_APPLICABLE.

### 8.3 Partial failure consistency

Analyze actual cross-owner partial failures, such as canonical artifact success/state failure; state success/artifact failure; processing success/persistence failure; persistence success/UI feedback failure; background write success/stale client; or partial migration. Identify the actual recovery authority and consistency preservation mechanism, or report UNKNOWN.

## 9. Architecture-quality audit

Look for evidenced **AMBIGUOUS_OWNER, DUPLICATE_OWNER, PARALLEL_IMPLEMENTATION, EXCESSIVE_COMPLEXITY, REACTIVE_WORKAROUND, LOCAL_OPTIMIZATION_LOOP, PREMATURE_ABSTRACTION, OVER_GENERALIZATION, UNNECESSARY_LAYER, UNNECESSARY_MATERIALIZATION, UI_CORE_DIVERGENCE, HIDDEN_MUTATION, UNBOUNDED_RETRY**.

For apparent **UNNECESSARY_MATERIALIZATION**, ask whether a real use case, downstream contract, correctness/traceability or genuinely shared independent responsibilities require the global/canonical/mandatory concept. If none supports it, classify **OVER_MATERIALIZED**. Do not modify the analyzed program.

## 10. Evidence and contradiction audit

Compare where applicable: documentation versus source; source versus tests; tests versus production; UI versus backend; UI state versus persisted/canonical; stored versus effective configuration; effective configuration versus final request; generated versus accepted/persisted results; revision versus state; persistence versus derived data; failure claims versus observed recovery; release notes versus current implementation.

For a contradiction record **CLAIM_A, CLAIM_B, VERSION/ENVIRONMENT, EVIDENCE_STRENGTH, FINAL_CLASSIFICATION, REMAINING_UNKNOWN**. Retain Stage 1's evidence-type taxonomy; do not create a second equivalent system.

### 10.1 Source/codebase reuse boundary audit

Recheck Stage 2's **SOURCE_CODE_REUSE_BOUNDARY** against actual current source, rights and build/runtime evidence:

- What open repository/source actually covers relative to material production implementation.
- License and third-party rights for copy/modification/redistribution/commercial use and required notices/attribution.
- Separate assets/models/datasets and credentials or data that must not be copied.
- Whether build/test/package/launch is reproducible from available current code.
- Missing private backend, hosted service, proprietary asset, binary-only component or credential.
- Provider, storage, platform, deployment dependencies, required schemas/migrations/fixtures and portability limitations.
- Whether user data, secrets or local environment material were misclassified as reusable source.

MUST NOT claim reuse wider than evidence/rights permit. Material impossibility or unknown rights remain explicit restrictions or UNKNOWN. This is **not** a REFERENCE or BASE decision.

## 11. Remove over-interpretation

Lower unsupported certainty for common invalid leaps:

- Feature name → internal Architecture.
- README → runtime behavior.
- Source existence → production use.
- Test PASS → actual user-workflow PASS.
- UI → persistence.
- Stored data → source of truth.
- Memory name, summary, index or vector store → canonical memory/domain state.
- AI reviewer → deterministic validator.
- Model selector → effective final request/model propagation.
- Generated result → accepted result.
- Representative workflows → full-product coverage.

## 12. Final Mechanism Inventory

Review Stage 2 mechanisms against its actual common record fields. Consolidate genuine duplicates but preserve different mechanisms that share a name. Make the Feature-to-Backend Matrix reference common mechanism definitions instead of duplicating them.

Still MUST NOT assign **REFERENCE, BASE, REUSE, ADAPT, REIMPLEMENT or REJECT** classifications or select adoption into another project.

## 13. Architectural strengths, weaknesses and domain implications

Only now synthesize:

- **STRENGTH** = architectural advantage grounded in evidence.
- **WEAKNESS/TRADE-OFF** = a limitation material to this product's goals, supported by direct evidence or explicitly labeled structural inference.

A missing feature is not automatically an architectural weakness.

If the domain has specialized long-term correctness, describe actually applicable implications. In long-form creation these may involve character/state continuity, timeline, knowledge boundary, items/resources, relationships, plot/foreshadowing, context/revision drift, human edits and manuscript/state divergence. Other domains require their **own evidenced** correctness impacts. Label any inference STRUCTURALLY_INFERRED.

## 14. Final document and responsibility separation

Prepare the final analyzed-product report named:

**[PROGRAM]_LATEST_[VERSION]_FULL_ARCHITECTURE_TEARDOWN_[DATE]**

Use the following applicable structure; mark sections NOT_APPLICABLE as justified and avoid repeating explanations:

0. Executive Architecture Summary.
1. Identity & Evidence Boundary.
2. Product Definition / Operating Model.
3. Actual Product / Execution Surfaces.
4. UI / Menu / Control Surfaces.
5. Feature-to-Backend Ownership Matrix.
6. System Topology.
7. User Workflow.
8. Authority / Source of Truth.
9. Domain Model.
10. State / Time.
11. Context / Retrieval / Visibility, if applicable.
12. Primary Domain Workflow.
13. Candidate / Human Decision, if applicable.
14. Revision / Reconciliation / Rollback.
15. Continuity / Validation / Audit.
16. AI / Processing Runtime.
17. Persistence / Artifact / Derived Data.
18. Provenance / Trace / Observability.
19. Failure / Recovery / Resume.
20. End-to-End Execution Chains.
21. Ownership / Coupling / Architecture Properties.
22. Open Source Deep Layer / Closed Source Observable Layer / Hybrid Boundary.
23. Source / Codebase Reuse Boundary.
24. Final Mechanism Inventory.
25. Architecture Strengths.
26. Architecture Weaknesses / Trade-offs.
27. Domain-Specific Implications, if applicable.
28. Unknown / Unobservable Boundary.
29. Contradictions / Open Questions.
30. Evidence Ledger.
31. Final Product Coverage Matrix.
32. Final Completeness Matrix.

The **Feature Matrix** provides material product breadth and owner links; **Mechanism Inventory** defines mechanisms; **End-to-End Chains** prove a few deeper production paths. None replaces the others. MUST NOT shorten away important mechanisms or contracts merely to fit a summary.

## 15. Final Product Coverage Gate

Compare **all** Stage 1 material items and every new material Stage 2 item. Every final coverage row MUST include as applicable:

**SURFACE, UI/MENU/CONTROL or integration entry, FEATURE/CAPABILITY, USER ACTION, APPLICATION/DOMAIN OWNER, STATE/PERSISTENCE RELATION, FAILURE/RECOVERY RELATION, PRODUCTION PATH STATUS, EVIDENCE, FINAL COVERAGE STATUS**.

Final status is exactly **RECONSTRUCTED, PARTIAL, NOT_APPLICABLE, UNKNOWN**. An unclassified material item means full product coverage **cannot** be declared.

## 16. Final Completeness Gate

For every dimension assign **CONFIRMED, PARTIAL, NOT_APPLICABLE or UNKNOWN**:

**VERSION, EVIDENCE_BOUNDARY, ACTUAL_PRODUCT_SURFACES, UI_MENU_CONTROL, FEATURE_TO_BACKEND_MAPPING, TOPOLOGY, USER_WORKFLOW, AUTHORITY, DOMAIN, STATE_TIME, CONTEXT, PRIMARY_DOMAIN_WORKFLOW, HUMAN_DECISION, REVISION, VALIDATION, AI_OR_PROCESSING_RUNTIME, PERSISTENCE, TRACE, FAILURE_RECOVERY_RESUME, END_TO_END, OWNERSHIP, OPEN_CLOSED_LAYER, SOURCE_CODE_REUSE_BOUNDARY, MECHANISMS, STRENGTH, WEAKNESS, DOMAIN_SPECIFIC_EXTENSION, UNKNOWN, CONTRADICTIONS, EVIDENCE_LEDGER, PRODUCT_COVERAGE**.

Explicit UNKNOWN is an acceptable bounded factual result. Hidden unknowns, missing coverage or ungrounded certainty are not.

## 17. Forbidden promotion

Stage 3 MUST NOT compare/integrate competing products, mutate a target project, compose best-of-breed systems, choose a donor/base, decide REFERENCE/BASE, author implementation Architecture or code, score/rank products, or automatically promote the Teardown as a target project's canonical contract.

## 18. Final verdict and synthesis readiness

End with explicit fields:

**FULL_TEARDOWN_STATUS:** one of **COMPLETE, COMPLETE_WITH_UNKNOWNS, INCOMPLETE_PRIMARY_EVIDENCE_GAP, INCOMPLETE_PRODUCT_COVERAGE_GAP**.

**ANALYZED_VERSION**.

**EVIDENCE_LEVEL**.

**MAJOR_UNKNOWNS**.

**PRODUCT_COVERAGE_GAPS**.

**SOURCE_CODE_REUSE_BOUNDARY**.

**CROSS_SYSTEM_SYNTHESIS_READY:** **YES** or **NO**.

Set **CROSS_SYSTEM_SYNTHESIS_READY: YES** only if FULL_TEARDOWN_STATUS is COMPLETE or COMPLETE_WITH_UNKNOWNS **and** remaining unknowns are clearly bounded enough that subsequent cross-product comparison and REFERENCE/BASE/NO_USE qualification would not be materially distorted.

For INCOMPLETE_PRIMARY_EVIDENCE_GAP or INCOMPLETE_PRODUCT_COVERAGE_GAP, readiness MUST be **NO**; a NO result MUST NOT be used downstream as a basis to promote the product to REFERENCE/BASE.

Synthesis readiness is **permission to use evidence as input for later evaluation**, not a decision on system integration, donor/base choice or target-project adoption. SOURCE_CODE_REUSE_BOUNDARY is evidence of practical/legal reusability, **not** itself a BASE verdict. Stop after the final report; do not auto-start another workflow.
