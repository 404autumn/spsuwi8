Read this entire prompt before execution and re-establish the contract for the current phase. Do not carry forward the preceding session's/prompt's work method, tool choice or write target by default unless this prompt explicitly requires it.

# Project Start 05 — First Execution

This workflow retains the original PS03 first-implementation, selected BASE foundation and CI/validation bootstrap responsibilities. After verified active Architecture it runs only when the current Mission needs initial implementation or its actual foundation dependency. PS03 AI development configuration and PS04 project instructions are not universal prerequisites: when a specific configuration or instruction is genuinely needed for the selected first work, the caller routes that dependency to its existing owner; when a necessary BASE/source/validation bootstrap must precede dependent PS03 configuration, PS05 handles that bounded foundation first and returns for the remaining configuration. Do not create a new mandatory setup gate, duplicate permission owner or second bootstrap workflow.

Use the rules below to plan the work, identify the first dependency's execution subject/route and actually handle that dependency.

First, verify that the Architecture authored/reviewed in Project Start 02 has been **materialized in the selected project as current active authority and verified post-sync**. Use only that verified active Architecture as the implementation baseline.

Reuse the relevant PS01/PS02 reports, chosen development stack and any actually executed PS03/PS04 results; verify actual inputs and toolchain compatibility rather than repeating setup or relying on a report as active authority. Apply Operating Model §10.1 implementation quality to new/changed code within the selected stack.

Check any separately required or existing derived Blueprint only for its actually affected Architecture path/version/provenance. A missing optional navigation file is not an implementation-entry blocker; Architecture is always authoritative.

If Architecture authoring/review is incomplete, do not begin this phase. If reviewed Architecture still needs authoritative materialization, return `workflows/authoritative-document-update.md` as the next contract and stop. If the target explicitly requires a derived companion and it is absent/stale, resolve that specific contract gap; otherwise continue from the active Architecture without manufacturing a document prerequisite.

## Initial Implementation Traceability Reconciliation — where common Operating Model applies

After active Architecture materialization/post-sync is confirmed, reuse an existing project-owned Implementation Traceability Checklist or initialize one **only when** the actual project requires it or it materially improves contract-to-evidence coverage under `OPERATING_MODEL.md` §8.1. Its absence otherwise does not prevent choosing the first implementation dependency.

If an existing project-owned checklist is still usable at current authoritative baseline, reuse/reconcile it rather than creating another. Do not globally dictate the project's path, filename or serialization. The existing non-authoritative `templates/implementation-traceability-checklist.md`, where available, may be used as a starting structure; the actual project repository's checklist remains its own owner.

Initial reconciliation supplies traceability for the entire **relevant** current authoritative implementation-contract surface and checks enough actual implementation/verification evidence to assess each row. It is **not** a census of all code, tests and history or an order to implement all Architecture content immediately.

A checklist row tracks an actual authorized capability/implementation obligation. Do not add speculative features or invented normative meaning as ordinary rows. If new meaning is necessary, use the Architecture change boundary below.

The checklist must recover at least contract source, applicability, implementation status, verification status, supporting evidence, authority/repository baseline and currentness as defined by Operating Model §8.1 and the applicable starter template. Record actual `NOT_IMPLEMENTED`, `PARTIAL`, `NOT_VERIFIED`, `CONDITION_NOT_MET` or `UNKNOWN` when appropriate; do not fabricate completion.

Materializing the checklist is not backlog or first-task selection. A missing row implementation, row order, incomplete count or checklist status **does not itself select the first dependency**. Apply the first-work rules below, using Mission, authority, evidence and current state independently.

If a checklist is actually required by project authority and its absence would prevent a specified acceptance, resolve that narrow evidence gap. Otherwise proceed with existing project sources. Re-evaluate only materially stale rows of an existing checklist without blocking unrelated work.

## Project continuity readiness — where common Operating Model applies

Before the first feature/product implementation mutation, check only that the continuity ownership boundary settled in Project Start 02 is achievable in the selected project. Do not pre-create a new current-state management system or durable artifact merely for readiness.

Confirm at least:

- Active Architecture/project-authoritative source owns stable technical meaning, not live task state.
- Actual current state can be established from repository, runtime and external source-system evidence.
- Where unresolved durable work exists, identify its existing project-local issue owner.
- When a session ends/transfers and Handoff is needed, current authored Handoff plus project-local convention can preserve a continuity record/archive.
- Existing project-local Long-term Memory, if any, is not used to duplicate current state, unresolved work or Architecture contract.

Reuse existing owners and repository conventions. Do not add `CURRENT_STATE.md`, `Current Position` or a resume database as first-execution prerequisites. Create an actual Handoff only when continuity requires it, not a fake startup Handoff. Do not pre-create Long-term Memory because first implementation is about to start; initialize it in the normal Handoff path when genuinely needed. If no unresolved durable work exists, absence of a dedicated issue artifact/convention alone must not block the first feature.

If actual unresolved durable work exists **and no project-local owner can preserve it**, close only that necessary recording gap in the smallest existing-compatible owner; do not invent global paths, schema or formats.

If Architecture duplicates detailed Handoff/Session Start procedure or wrongly treats Handoff as a live repository-evidence database, and this conflicts directly with Project Start 02's continuity boundary, treat it as an Architecture gap/change rather than quietly bypassing it in code.

Do not generally reopen Architecture for research. Consider an **affected** Architecture gap/change only when the first-execution evidence newly establishes:

- Current real evidence materially contradicts an existing contract.
- Reproduced failure cannot be handled correctly within the contract.
- Current repository reality conflicts with Architecture assumptions or owners.
- An approved representative path cannot be built/validated as specified.
- Required behavior, meaning or ownership is genuinely absent from Architecture.
- Current evidence shows a material Mission-related improvement/risk reduction not achievable by an interchangeable implementation choice inside the current contract.

A familiar/faster implementation, convenient alternative framework/surface/provider or generic outside example alone does not justify reopening a settled decision.

Use Architecture's surface/workflow/owner/runtime/cost map or an existing derived Blueprint for navigation; **never** implement behavior/state/owner/provider/cost rules absent from Architecture.

Before declaring an Architecture gap/change or starting outside research to validate it, apply the current `OPERATING_MODEL.md` §7 decision/evidence closure to the applicable project-local existing evidence. Existing evidence identifying behavior already in Architecture or a simple implementation defect must not be escalated into new Architecture meaning; conversely historical teardown/reference alone does not create a new contract. Preserve a real missing meaning when evidence confirms it.

Research only what is needed for the above Architecture change trigger, using Architecture's defined investigation contract or else:

1. Official documentation and primary materials.
2. Recent GitHub issues/PRs and actual implementations.
3. Relevant first-hand Reddit/operational experience when needed.

Where change is truly needed, distinguish: (1) unchanged active Architecture, (2) needed correction/addition, and (3) minimum contract for current implementation.

If new meaning is not yet decided and must precede implementation, report required contract/evidence/impact and stop without implementing. If a confirmed approved change only awaits authoritative materialization, identify `workflows/authoritative-document-update.md` as next contract and stop.

## Select the first work item

### Project foundation bootstrap — only if a BASE was selected

If Architecture selected an external BASE source/codebase as implementation foundation, first check whether that **exact approved foundation** is already materialized in the selected project.

If not, choose **BASE project foundation bootstrap** ahead of feature work or CI bootstrap.

Base it on Architecture's evidence:

- Exact BASE repository/tag/commit or source identity.
- Material reusable scope and `SOURCE_CODE_REUSE_BOUNDARY`.
- License, attribution and notice requirements.
- Excluded private components, proprietary assets, personal/user data, secrets and other nonreusable material.
- Only foundation-relevant `KEEP / REMOVE / REPLACE / ADD` delta.
- Build/runtime/provider/platform prerequisites.

Do not silently replace the qualified BASE identity because upstream has newer commits; use the Architecture/evidence change path if a different revision is necessary.

Do not wholesale copy the BASE repository. Import only approved reusable/KEEP foundation; exclude REMOVE and prohibited material. Include REPLACE/ADD in the first bootstrap **only** to the minimum extent required for the foundation to build and validate; defer the remainder to subsequent units.

If the current project already matches the approved BASE foundation, do not reimport/fork/copy it.

If required source disappeared, legal reuse conditions conflict with Architecture or missing private components prevent reproducing the foundation, stop to address an Architecture gap/change rather than code around it.

Do not import REFERENCE/NO_USE candidate code into the foundation for convenience. If no reference candidate or foundation is greenfield, skip this subsection.

### Project validation bootstrap

If BASE bootstrap was needed, finish it before assessing current project validation.

For a new executable software project where Architecture requires CI/automated validation but the selected project lacks a path satisfying that contract, choose this infrastructure dependency **before feature implementation**. For an ordinary folder, establish the selected stack/toolchain and minimal repeatable local validation without Git/remote CI unless an independently required external checkpoint actually applies. For Git-backed projects keep the required revision-bound CI contract. Do not silently change management mode to obtain CI.

If existing CI exists, verify and reuse it when it satisfies Architecture rather than adding parallel workflows.

If required CI is absent, configure the minimum CI around Architecture's project-owned validation entry point; inspect its real results on an actual repository revision/commit/PR head.

If Architecture's minimum repeatable deterministic validation entry point is uninitialized, create the necessary minimal validation harness in this initial infrastructure unit; configure CI with it only when CI is independently required by the applicable contract. Do not add unrequired validators/quality gates.

A CI file's existence or triggered workflow does not prove bootstrap complete. Verify required results at the actual target revision.

Do not advance Verified Frontier on pending/failed required CI as though it had passed.

The overall plan may distinguish later work, but the **first execution unit** is exactly the minimum dependency necessary to the established final Mission from current verified state.

Do not choose adjacent features merely because a field/identifier/data type already exists or Architecture mentions it.

If a proposed first unit adds a data item, feature, identifier, schema, provider, validator, abstraction, component or policy, first check:

- Is a representative path/downstream contract actually failing or blocked without it?
- Can its meaning be represented within an existing owner/responsibility/structure?
- Is its meaning internal-only, cross-domain canonical or user-facing?
- What actual evidence warrants making it global/canonical/mandatory?
- Would deletion, consolidation, ownership movement, reuse, DEFER or DROP be smaller?

Do not choose an unproved item as the first implementation dependency.

For an actual failure, define the unit as `reproduce → classify root cause → find existing owner → minimum fix → regression`.

Do not decide behavior/meaning/ownership absent from Architecture through implementation; report it as a gap/change requirement.

Do not substitute an easier surface/runtime/provider/owner for Architecture's fixed primary/supporting product surfaces, execution runtime, runtime/provider-selection owner, credential/data/user-access boundary, and permission/deployment/cost responsibility without the Architecture change boundary.

Selecting an agent SDK/App Server as **product execution engine** in Architecture is different from selecting `AGENT` as a **development execution subject**; infer neither from the other.

If selecting `AGENT`, write a directly actionable first-work instruction with explicit non-goals preventing adjacent data/future features/convenience abstractions.

Partition the overall work into meaningful units, select the first due unit within current scope, and determine its execution subject/route **only if no preceding Architecture change/materialization is required**.

Under the common Operating Model, use current `OPERATING_MODEL.md` §9 Execution Subject, subject to project-local rules specifying an executor. Use `GPT DIRECT` for actual present tools, repository write permission and authority; use `AGENT` only for a bounded implementation/build/test/reproduction or other segment genuinely requiring a separate capable executor. Do not delegate solely because agents exist.

If `GPT DIRECT`, perform that unit in the current session. If `AGENT`, prepare the minimally sufficient immediately transferable first-work instruction.

If Architecture change is necessary, do not implement around the old contract. Return the needed meaning/evidence or specify Authoritative Document Update as next contract, then stop. Do not perform Architecture repository sync and first implementation together under this prompt.

Do not duplicate procedures/guards/validation already owned by Architecture.

After the first implementation mutation/validation, update affected rows of an existing or project-required traceability checklist where it genuinely tracks the changed contract/evidence. Do not initialize an optional checklist for this step or invent normative meaning in it.

Carry any necessary Architecture/authoritative update obligations into the work plan and each work unit's verification/Handoff so they are not lost.

Save and reread the useful PS05 report under Operating Model §6 in the same selected project, referencing actual chosen stack, foundation/toolchain, first bounded work, effect/diff and validation evidence, and outstanding dependencies or executor transfer. Use project-local file evidence without synthetic revisions for non-Git work. A plan or dispatched instruction is not completed implementation; record the actual stop boundary and complete only the verified scope.
