Read this entire prompt before execution and re-establish the present phase's execution contract. Do not automatically inherit a previous session's, prompt's or task's execution method, tools or output/write target unless this prompt expressly requires it.

## Core invocation

Apply Core mode **only** when the current caller context explicitly marks this invocation as Core mode; never infer it from session order or previous workflow.

Even in Core mode, apply the input review, Architecture authoring/review, applicable derived navigation, human-decision and materialization boundaries below without exception.

At completion/stop, do not decide repository verdict/authoritative materialization admission or start the next workflow independently. Return to Core: the finally reviewed Architecture and any required derived Blueprint content, Build Foundation plus any `KEEP / REMOVE / REPLACE / ADD`, upstream-preservation/Architecture-coverage results where applicable, unresolved decision/stop boundary, actual evidence/references and minimum next-stage input.

Only the applicable current PS02 and Project Restart workflow prerequisites, actual evidence and target-project authority permit later verdict/authoritative materialization stages; Core connects the returned next-stage identity without a second admission decision. Even when the next contract is `workflows/authoritative-document-update.md`, in Core mode **return its identity to Core; do not directly execute it**.

With no Core caller, preserve the standalone path.

# Project Start 02 — Architecture Authoring and Review

## Inputs

Use:

- User-confirmed goals, research-informed product direction from PS01, requirements and constraints, with actual confirmation evidence and any material changes.
- The actual Project Start 01 research report at its verified selected-project path, or applicable verified limited planning input, including usage/distribution, target language/region/environment, material data/regulatory boundary, operating envelope, architecture-driving qualities and recommended development stack with supporting alternatives. Reuse its evidence instead of repeating PS01.
- When PS01 performed synthesis preservation, its material-item dispositions, applicable preservation/non-omission obligations and required downstream evidence identities/pointers.
- Every reference candidate's final `REFERENCE / BASE / NO_USE` qualification and supporting evidence.
- Completed Stage 3 with `CROSS_SYSTEM_SYNTHESIS_READY: YES` for a selected BASE, or for a REFERENCE whose claimed product-wide coverage actually depends on Full Teardown. Otherwise supply scope-bounded reference evidence.
- If BASE selected: exact source repository/tag/commit/identity and `SOURCE_CODE_REUSE_BOUNDARY`.
- PS01's product delivery, execution runtime, provider/runtime selection-owner, principal development-stack alternatives and lifecycle-cost/dependency evidence, trade-offs, and existing user choices.
- Existing project authoritative design documents.
- Already-confirmed user decisions.
- Existing Architecture draft, if any.
- When authoring the **first** Architecture for a new project, **use the applicable non-authoritative `templates/architecture.md` as starting structure**. Its headings may be deleted, consolidated, renamed or expanded to fit the project; do not fill in inapplicable sections. The final project-local Architecture—not the starter template—is authority. Remove authoring-only instructions and, for target projects using spsuwi8 as a development aid, references that would make ordinary project development depend on it or its external sources. Apply the independent-project boundary in the Project continuity and durable ownership section below. If this required template is unavailable in the current verified product release/project resources, report the exact missing source instead of pretending the template exists or silently dropping its mandatory role.

## Objective

Translate PS01 findings and confirmed requirements into an **implementable Architecture contract**. Reuse its own maps or derive a non-authoritative Project Blueprint when the user/project needs a separate navigational view.

The authoritative output of this phase is one **finally reviewed Architecture text**, ready for authoritative materialization. Blueprint explains it without becoming a second Architecture.

Where PS01/required downstream evidence owns material capability, authority, mechanism, influence/dependency chain, failure/recovery or human-decision meaning, do **not** remove it merely to shorten Architecture or compress it into a generic label without disposition. Keep needed normative meaning in the single appropriate Architecture owner; leave nonessential rationale/detail with its actual evidence source.

The implementation baseline exists after active Architecture is materialized and verified post-sync, together with any separately required project-local companion. An optional derived Blueprint does not gate implementation. Do not rewrite PS01 research or prematurely implement code.

## Evidence/decision priority

When inputs conflict, apply:

1. Explicit user-confirmed goals and decisions.
2. Project-local baseline's binding contract and safeguards.
3. Official sources and verified evidence.
4. Repeated real operational cases.
5. Design inference and proposals.

Do not arbitrarily resolve conflict; record what conflicts, impact, recommended resolution and whether a human decision is needed.

## Execution procedure

### 1. Review inputs

Verify:

- Sufficient inputs to author Architecture.
- The purpose, roles, core scope and representative journeys confirmed in PS01 match the user's goal and the available research; recover the selected project and actual PS01 report location/identity for bound work, or actual accessible portable PS01 evidence for expressly unbound planning, under Operating Model §§2.4, 6. Retain confirmed decisions; distinguish an actual missing PS02 prerequisite from a choice needed only for a later effect.
- PS01 identified fixed/open usage/distribution, target environments, material data/regulation, scale and quality dimensions to the level needed for Architecture.
- Delivery/runtime/provider-selection, principal stack and lifecycle-cost/dependency candidates, trade-offs and recommendation are sufficient for the required user consultation below.
- Any PS01 synthesis-preservation map has dispositions for material items, recoverable obligations and required downstream evidence pointers.
- PS02-required evidence is accessible at current identity and its applicability clear.
- Every reference candidate has a final REFERENCE/BASE/NO_USE qualification.
- Each bounded REFERENCE claim has sufficient evidence for its stated scope; every selected BASE has completed the required Stage 3 and reuse-boundary checks.
- Selected BASE has exact source identity, reuse boundary, legal attribution/license, build/runtime/provider constraints and material unknowns.
- Any evidence gaps or conflicting major decisions.
- Existing authoritative document references that will require synchronization.

If the current PS01 product direction is not confirmed, differs materially from the user's actual intent, or lacks recoverable confirmation evidence, resolve that exact gap under PS01's product-direction reconciliation. Reuse still-valid original research and explicit unchanged user decisions, including in an older report or transferred input; do not repeat research or create a new approval merely to match a report format. If a materially changed direction remains unconfirmed or requires additional PS01 evidence, stop before authoring and return the exact prerequisite. Technical choices legitimately due within PS02 are not missing product approval; reconcile them under Conditions requiring a user decision before adopting the technical direction.

If PS01 required synthesis reconciliation but material disposition is unresolved, or a required PS02 input artifact cannot be read sufficiently to verify Architecture coverage, **stop** and return the exact PS01 input gap; do not conceal it through PS02 authoring.

If a proposed BASE lacks qualified Stage 3/reusable code evidence, do not adopt it into Architecture; return only the missing prerequisite. For a REFERENCE, exclude unsupported product-wide claims and use relevant verified mechanisms within their explicit coverage. No BASE is a valid choice.

For input gaps, ask the user only when missing information materially changes the result; otherwise continue with explicit assumptions or legitimate deferral. This does not waive the required principal technical-direction consultation below.

### 1.1 Reconcile upstream meaning into Architecture — only if applicable

Apply only where PS01 performed synthesis-preservation reconciliation or expressly transferred a preservation/non-omission obligation.

Purpose: prevent required PS01/underlying source meaning from disappearing during Architecture authoring. **Do not** repeat PS01 research/qualification or copy entire source evidence into Architecture.

Use a recoverable working map in Architecture authoring. Disposition each applicable material source item as:

- `ARCHITECTURE_CONTRACT` — necessary meaning written into one authoritative Architecture owner/section.
- `OWNER_ADAPTED` — source product/surface/implementation owner changes, but necessary behavior, authority and chain meaning is retained by the appropriate current Architecture owner.
- `DEFERRED_CONDITIONAL` — not active now, but its trigger, revisit boundary and owner remain explicit.
- `INTENTIONALLY_EXCLUDED` — out of present goal/scope with clear reason and impact.

The minimum row meaning is `source item/evidence pointer → current meaning → Architecture owner/location or disposition → whether meaning changed`. Where material, check that owner/authority, influence/dependency, failure/recovery, currentness/precedence and human-decision boundary are not collapsed into one top-level component label.

Do not map every sentence as in Architecture Rebuild's full old→new contract map. This PS02 reconciliation is lightweight evidence for items PS01 marked as Architecture material and explicit preservation obligations—not a new persistent authority, Architecture section, evidence database or project-state owner. Reuse existing report/working notes/review if they sufficiently recover coverage.

`OWNER_ADAPTED` does not mean retaining old implementation; `INTENTIONALLY_EXCLUDED` does not mean refusing to read evidence. Reconciliation is incomplete if material items disappear from final Architecture with no disposition.

Where required downstream source itself owns more detailed owner/chain/failure semantics than the PS01 summary, directly read that source. Do not substitute a shorter PS01 summary. Conversely do not canonize every evidence rationale, example or implementation detail as Architecture.

### 2. Plan Architecture and review

Use the applicable `templates/architecture.md` starting structure, organizing it into meaningful project-specific sections. Review the following domains as applicable; omit/consolidate inapplicable ones:

- Mission/scope/non-scope.
- Build Foundation: greenfield, REFERENCE evidence, selected BASE codebase.
- Product delivery/execution surface, runtime, provider/runtime selection and user access.
- Development, deployment, operating and product-user cost model and charge boundaries.
- System boundaries and major components/responsibilities.
- Data/state/control flow.
- Interfaces and contracts.
- Failure, recovery, permission and security.
- Operations, verification and acceptance.
- Project-local continuity/durable owners where the common Operating Model applies.
- Implementation sequence and Work Units.
- User-facing Architecture maps and, when needed, structure of an optional derived Blueprint.

Present the overall plan. Before authoring settled Architecture contracts, complete the principal technical-direction consultation under Conditions requiring a user decision. Continue without additional approval for unchanged confirmed decisions and other evidence-settled details; preparatory analysis or clearly provisional options may be developed without treating them as approved design.

### 3. Incremental authoring and cumulative review

For each domain:

1. Author its contract.
2. Compare to confirmed goal and actual evidence.
3. Where §1.1 applies, compare upstream item disposition/owner and necessary source chain meaning.
4. Check affected previously authored contracts and shared invariants for consistency.
5. Correct conflicts, omissions, duplication and needless complexity.
6. Advance only after review is satisfied.

Prefer correcting the root existing contract/owner/structure to adding an exception. Show the user how the proposed design handles a representative journey: who starts it, the actions and results they experience, and what the product leaves outside scope. If design changes the agreed purpose, main users, core scope, journey or confirmed principal technical direction/cost commitments, show the difference and reconcile the affected choice under Conditions requiring a user decision before adopting the changed contract or finalizing review. Carry unchanged PS01 and PS02 decisions forward.

Only after **final Architecture review** passes, derive Blueprint **from that exact final content**. If authoring Blueprint reveals needed contract meaning, change/review Architecture first and regenerate Blueprint; do not add normative decisions in Blueprint.

### 4. Bounded additional research

Do not repeat PS01 research already closed.

Apply current `OPERATING_MODEL.md` §7 Decision/Evidence Closure before another search; if the target project has an existing evidence router, inspect only artifacts relevant to the current unresolved Architecture decision.

This is **not** a second PS01 qualification process. If actual qualification is missing for a reference candidate, stop with the specific PS01 input gap instead of inventing a qualification within PS02.

Research further **only** where:

- Evidence for a critical contract is insufficient.
- Material evidence conflicts.
- Present compatibility/maintenance has changed materially.
- BASE source/license/buildability or provider entitlement could materially alter topology or cost.

Use primary/official sources first, then recent GitHub issues/PRs and implementations, then Reddit/operational examples if needed.

Verify mutable prices, subscription entitlements and usage limits from **current official materials**; separately judge whether a volatile number really deserves to be an Architecture invariant. Use Operating Model §7 for optional external LLM research/second opinion when materially useful, verify its actual sources, and retain the result in the existing stage report.

## Design decision rules

### Build Foundation — REFERENCE / BASE / greenfield

If PS01 found no reference candidates, use greenfield authoring.

A `REFERENCE` is supporting evidence, not automatic default topology, mechanism, owner, workflow, schema or implementation. Do **not** adopt its original repository/codebase as implementation foundation.

**Only if** the user explicitly requires repeated reference/teardown comparisons at particular features or milestones during implementation, capture that limited comparison duty in the project's Architecture, including the named source, affected scope and comparison timing. Do not make it a default for unrelated scopes or projects. Without that explicit user request, reference and teardown remain supporting evidence, not mandatory repeated implementation checks.

When a `BASE` is selected, the **two** starting inputs are (1) reconstructed Architecture meaning from completed teardown, and (2) actual legally/technically reusable source/codebase/repository within `SOURCE_CODE_REUSE_BOUNDARY`.

Do not confuse roles:

- `templates/architecture.md`: non-authoritative document structure for new project Architecture.
- Selected BASE teardown: verified reconstructed design evidence.
- Selected BASE codebase: non-authoritative implementation starting material.
- Final reviewed, authoritatively materialized **project-local Architecture**: current normative Architecture owner.
- Code materialized into the new project repository: its implementation.

Original BASE product/Architecture/teardown or upstream reference repository do **not** become new project authority.

With a BASE, specify exact source repository/tag/commit/identity, approved reuse scope and needed repository foundation approach in Architecture. **Do not** actually fork, import, copy or migrate source in this authoring workflow.

Perform BASE analysis in this order:

1. Compare reconstructed BASE responsibility, owners, workflows, state/persistence, failure/recovery and source structure to current goals/constraints.
2. `KEEP` code and Architecture meaning that remain needed and compatible.
3. `REMOVE` unnecessary features, owners, states, layers, provider coupling and code paths.
4. `REPLACE` contract/implementation that conflicts with new requirements.
5. `ADD` only actually needed contracts and code missing from BASE.
6. Account for license/attribution, third-party assets, private pieces and provider/runtime constraints in later bootstrap/implementation sequencing.
7. Review the entire new project Architecture as an independent, complete contract rather than a dependency on BASE authority.

If Architecture ideas can be borrowed but the material codebase cannot be reused legally/technically as a starting point, do **not** keep BASE status; return to relevant PS01 qualification if needed and classify as REFERENCE.

Other nonselected valid products may be REFERENCE only; do not compose a new second BASE from unrelated products' "good parts".

Treat BASE teardown's `UNKNOWN` or `STRUCTURALLY_INFERRED` as unknown/inferred, not established contract. If needed meaning is unsupported, choose the applicable status among `NEEDS_EVIDENCE / IMPLEMENTATION_VERIFICATION_REQUIRED / USER_DECISION_REQUIRED / DEFERRED_IN_CURRENT_SCOPE`; do not fill gaps by guesswork.

A `NO_USE` source does not reenter Architecture/implementation foundation until genuinely new evidence warrants reopening PS01 disposition.

### Product delivery, execution and cost model

Establish the **primary** product surface from actual user context and PS01 evidence. Add a supporting surface only when it carries a genuine separate responsibility.

Web/PWA/native mobile/desktop/extension/standalone/CLI/API/GitHub-native/Agent Skill/Plugin/background/hybrid are possible categories, not a compulsory selection list.

Separate the user-facing surface and execution engine. Define where applicable:

- Primary and supporting product surfaces.
- Local, browser, cloud, background and agent runtimes and their actual execution owners.
- Roles of external AI/API/providers versus deterministic local processes.
- Actual supported integration and official evidence for Codex SDK/App Server/Exec/CLI, Claude Agent SDK/Claude Code noninteractive/CLI, or another provider runtime if chosen as product engine.
- Provider/runtime selection owner, when material: `FIXED / OPERATOR_CONFIGURED / USER_SELECTABLE`.
- User access, installation, delivery and update boundaries.
- Permissions and trust boundaries.
- Authentication, account and entitlement owner.
- Credential storage/transfer ownership and boundaries, if providers used.
- Canonical data, persistence and synchronization.
- User/project data transferred to providers.
- Offline/connectivity requirements.
- Platform/store/provider dependencies and acceptable lock-in.

Provider/runtime selection is an Architecture decision describing **who chooses**, not a new global schema:

- `FIXED`: product fixes the provider/runtime.
- `OPERATOR_CONFIGURED`: installation/operator selects through configuration.
- `USER_SELECTABLE`: product user selects in settings/equivalent.

Where USER_SELECTABLE or multiple runtimes/providers are allowed, establish differences in capabilities, how provider-only functions appear, credential storage/transfer, data sent out, visibility of selection/cost, and quota/failure fallback to necessary precision.

Do not assume a third-party distributed product can consume a personal subscription: verify current official support for third-party authentication/entitlement. If unsupported/unclear, decide among permitted user API keys, cloud credentials or product-operated accounts.

Use of Codex/Claude as **development tooling** does not select it as product runtime. Conversely, a real selected runtime dependency belongs explicitly in Architecture.

Establish the developer/operator's material development, setup, distribution, deployment and ongoing operation/maintenance cost responsibilities and required infrastructure using PS01 evidence and the confirmed direction. Define product user execution cost where it affects behavior:

- Cost-incurring operations.
- Payer: user account/API/credits, product service, existing subscription allowance or combination.
- Free/included baseline, if any, and its functional scope.
- Quota/credits exhaustion behavior: restriction, paid expansion/credits, user key, supported fallback or explicit stop.
- Required user visibility/consent before cost.
- External provider pricing/entitlement changes and replacement options.

Choose "free baseline + optional paid expansion" **only where** goal and evidence favor it. Do not distort functionality or hide costs in a product owner to simulate "free".

Keep volatile price numbers, plan titles and quota values in their actual up-to-date provider owner unless proven necessary as stable Architecture invariants. Put stable responsibility, cost mechanism and fallback in Architecture.

Separate user requirements, delivery surfaces, execution runtimes and specific frameworks/libraries/providers. Select and recommend the programming language, framework, runtime and other material development stack choices using PS01's evidence, current official support/compatibility and project constraints. For ordinary work within an unchanged direction, retain an adequate existing stack. For choices the user explicitly reopens, apply Operating Model §4.2: assess viable retained, partially rebuilt and replacement designs by future user outcome, development time/cost, maintenance and risk; do not favor existing work solely because of sunk effort or presume a rewrite is necessary. Apply Conditions requiring a user decision to the principal stack and other material technical direction, even if evidence favors one candidate. Resolve interchangeable implementation details within the confirmed direction autonomously. Record chosen stack, decision evidence and rationale in the PS02 report; Architecture owns only stable constraints and decisions that materially bind its design, while exact replaceable package/tool versions belong to their actual manifests/config owners. Do not mandate a language simply because it is trendy or force a second comparison when evidence already resolves the choice.

After confirming principal stack/surface/runtime/selection/cost choices, do not silently replace them for implementation convenience; reconcile material changes under the user-decision contract below and, after authoritative adoption, the Architecture change boundary.

### Architecture navigation and optional Project Blueprint

After final Architecture review passes, make the needed product maps discoverable from Architecture. Only when a distinct navigational artifact is requested or required by the project, derive a **separate non-authoritative Project Blueprint** from the reviewed final Architecture.

Its function is to help the user understand the whole planned product and navigate implementation; it does **not** independently own Architecture contract.

At the top include at least:

- `Status: non-authoritative derived view`.
- Authoritative Architecture path, version/revision.
- Source Architecture blob/hash or equivalent provenance where available.
- Generation/update date.
- Explicit precedence: Architecture wins on conflict; Blueprint creates no new contract.

Reuse project-local documentation conventions for the path, else choose a nearby project-local docs location. Do not invent a global Workspace Blueprint path.

As applicable, provide these views:

1. Product Surface / UI / Menu / Control Map.
2. Representative User Workflow Map.
3. Feature → Application / Domain / Backend Owner Map.
4. State / Persistence / Sync Map.
5. Execution Runtime / Deployment / External Provider / Selection Owner Map.
6. User Cost Boundary: free/included baseline, cost-generating operations, payer, optional paid expansion/fallback.
7. Failure / Recovery / Resume Map.
8. With BASE: `Original BASE → KEEP / REMOVE / REPLACE / ADD → Final Product` delta map.

At least one coherent product map must connect
`USER → SURFACE → FEATURE → OWNER → STATE/PERSISTENCE → RUNTIME/PROVIDER → COST BOUNDARY → RESULT/RECOVERY`.
Use Mermaid or other diagrams only where supported reliably; otherwise use tables/maps with equal information.

When a Blueprint is produced or maintained, it MUST NOT add owners, states, features, providers, cost rules or implementation decisions absent from Architecture. Synchronize it with the relevant final Architecture after an actual source change; if no separate view is needed, do not create one as ceremony.

### Minimum sufficient design

Prefer the smallest structure/contracts that satisfy the present goal. Do not create components, abstractions, extension points, states, documents or rules for merely possible future needs.

If more complexity is necessary, establish:

- Actual requirement requiring it.
- Condition simpler design cannot meet.
- Additional cost/risk.
- Verification method.

### Minimum necessary concepts and promotion

Do not canonize a new data item, field, identifier, feature, schema, provider, validator, abstraction, component, policy or user-facing representation merely because it exists or seems useful.

Before adding/promoting a concept or changing internal meaning into a new contract, establish at least one:

- Current goal/representative use case actually fails without it.
- A downstream contract explicitly needs it.
- Existing responsibility/representation cannot preserve correctness or traceability.
- Two or more genuinely independent responsibilities must share the *same* stable meaning.

Otherwise reuse the existing responsibility/representation or defer/exclude the new concept.

Distinguish **internal provenance, source-specific parameters and join/debug identifiers** from cross-domain canonical or user-facing meaning. An internally useful value does not automatically become global, canonical, a mandatory schema field/output or user-visible.

Before adding new structure, examine deletion, consolidation, moving responsibility and reusing the current owner.

### Unambiguous contracts

State settled owners, inputs, outputs, state, errors and invariants clearly enough that implementers do not diverge.

For unsettled material choices, do not disguise unknowns with vague prose; classify as:

- User decision required.
- More evidence required.
- Implementation verification required.
- Deferred in present scope.

### Single responsibility and definition

Each responsibility, state, rule, setting and contract has **one** canonical owner. Resolve duplication by:

1. Selecting the authoritative definition.
2. Deleting duplicate meaning.
3. Referencing its owner elsewhere.
4. Adding only minimum explanatory text where a reference alone is insufficient.

### Project continuity and durable ownership boundary

The resulting project-local Architecture of a target project using spsuwi8 as a development aid MUST be complete for its own implementation, validation and operation without that aid. Preserve the actual product contracts and project-owned development rules when the target is spsuwi8 itself. Authoring with spsuwi8 does not adopt its development procedures as project authority. Do not write a mandatory external Operating Model, Session Start, Handoff, Re-entry or other workflow dependency into Architecture. While spsuwi8 is explicitly selected, apply its current authored contracts; keep only the project's own necessary stable contracts and boundaries between durable owners in Architecture. Existing project-owned safeguards and independently selected product/runtime dependencies remain binding.

Keep these roles distinct:

- **Architecture / project-local authoritative source:** stable current system/product contracts and canonical meaning.
- **Repository/runtime/external-source evidence:** actual current facts, implemented state and external effects.
- **Project-local issue owner:** unresolved durable work, blockers, contract drift and required repair.
- **Handoff:** project-local historical continuity record/archive between sessions, containing verified state and next entry, not a substitute for present evidence or Architecture.
- **Long-term Memory:** reusable already reviewed/verified project knowledge/rationale, not current state or unresolved work.

Do not make `Verified Frontier / Blocker / Next Action` live mutable Architecture fields or create `CURRENT_STATE.md`, `Current Position` or equivalent parallel persistent current-state owner solely for continuity.

Reuse existing issue/Handoff/Memory owners and project repository conventions. Do not globally hardcode path/filename/serialization. If a new project-local owner is actually needed, follow the project's own conventions. Do not duplicate Handoff format or Session Start restoration algorithms in Architecture or make their future use mandatory.

### Separate user-facing from internal mechanisms

Distinguish user-relevant capabilities, states, errors and controls from internal prompts, code, configuration and processing procedure.

Do not expose unnecessary internals in user UI or documentation.

### Minimal necessary safeguards

Add safeguards only to protect:

- Security and authority.
- Critical data.
- Established essential contracts.
- Hard-to-reverse actions.
- Evidenced serious failure.

For every safeguard, identify what it protects, its scope and operating cost; do not block normal implementation/operation unnecessarily.

### Correct root cause first

Do not add compensating follow-up rules reflexively.

1. Identify root cause.
2. Correct existing contract, owner or structure.
3. Delete/consolidate conflicting duplicates.
4. Add a rule **only if** existing mechanisms cannot solve it.
5. Re-inspect impact on the complete flow.

Prefer reducing/correcting existing rules to adding more.

### Preserve final goal

Every component, contract, rule and document must directly contribute to the user's final goal.

If the team repeatedly cycles around a detail, check whether it is necessary now, truly due, has a simpler solution, or can be deferred/dropped.

### CI and automated validation

For executable software with repeatable deterministic checks, design project-owned validation and applicable CI as default Git-backed infrastructure. An ordinary local folder must have appropriate repeatable local checks without requiring Git or remote CI merely to satisfy this workflow. Establish any independently required external validation and supported route.

CI may be omitted where there is a clear project-relevant reason, such as ordinary-folder management without a required external CI checkpoint, no executable artifact or repeatable deterministic validation target, or an inapplicable CI contract; record that reason in Architecture.

When CI applies, distinguish **bounded development validation** from **external checkpoint CI**. Define, as relevant:

- Project-owned direct/local deterministic validation entrypoint and affected-scope criterion after bounded changes.
- Meaningful external/full CI purposes requiring unique evidence: integration, protected merge, release, deployment, live acceptance, migration, security, downstream prerequisite or explicitly independent verification.
- Actual checkpoint trigger/invocation and candidate revision identity (often current/latest).
- Conditions under which locally validated linear intermediate revisions are cumulatively checked at the latest candidate.
- Exceptions requiring independent CI on exact historical revisions.
- Acceptance scope actually established by CI PASS/FAIL.
- Runtime/integration/semantic/human validation that CI cannot replace.
- Required environment, credentials and external dependencies.

A repository mutation, commit, PR update, merge, session start or Core return alone is not sufficient cause for a CI checkpoint. Even if a Git event triggers CI, its present acceptance purpose and unique evidence must be justified.

By default, when no independently required historical evidence exists, accumulate locally validated linear bounded changes and run required CI on the **current/latest applicable checkpoint revision**. Preserve separate historical SHA evidence when an earlier revision itself was a release, deployment, migration, regulatory, protected-merge or comparable acceptance target.

If a particular bounded unit needs immediate external CI, state why in Architecture. Otherwise do not replace that unit's local validation/self-inspection with CI or make future CI a pending Required Action on every unit.

Reuse project-owned test/typecheck/lint/build/validation entrypoints. CI invokes the required scope at the checkpoint; it is not a duplicate second validation implementation.

Do not canonize incidental workflow YAML structure/action versions unless their exact meaning truly belongs in Architecture. CI PASS is not full Mission completion.

### Minimize document content

Architecture MUST retain only contracts necessary for implementation, verification and operation. Remove or keep as supporting evidence:

- Repeated background explanation.
- Research records not affecting decisions.
- Rephrased duplicate contracts.
- Internal reasoning.
- Future ideas outside current scope.
- Incidental implementation details obvious from code.

If §1.1 applies, do **not** misclassify required upstream meaning as disposable research log or duplicate prose. Keep contractual meaning with its single Architecture owner; keep extra rationale, examples and long evidence ledgers in existing evidence owners.

## Where an existing Architecture already exists

Do not freeze that Architecture as an infallible design premise. Separate:

1. Content to retain.
2. Content needing additions.
3. Content needing correction/deletion.
4. Minimum newly necessary contract.

For each change, record reason, evidence, impact and directly affected companion documents.

Even when a BASE is selected for rebuilding an existing project's Architecture/implementation foundation, its **current active Architecture remains binding** until replacement content is authoritatively materialized and verified post-sync. Do not declare the previous repository/Architecture superseded inside PS02 or import BASE code as a shortcut.

Do not implement around outdated contract first. Settle revised Architecture/companion text, then use `workflows/authoritative-document-update.md` to materialize/verify before choosing implementation units.

## Required Architecture contract

Define only what this project actually needs:

- Problem, purpose and final Mission.
- Scope/non-scope.
- Use/distribution/environment, material data/regulation, operating envelope/architecture-driving quality.
- Foundation: greenfield, REFERENCE evidence, or selected BASE identity/reuse boundary.
- Primary and genuinely required supporting surfaces.
- Execution engine/runtime and local/browser/cloud/agent/provider boundaries.
- Selection ownership and credential/data boundary where applicable.
- Authentication, entitlement and account owner.
- Stable development/deployment/operating cost and infrastructure constraints, responsibilities and runtime user cost: chargeable actions, payer, free/included baseline, quota exhaustion and optional paid extension/fallback.
- User/system/external dependency boundaries.
- Authorization, deployment and data responsibility imposed by surfaces/runtimes.
- Major components and owners.
- Data/state ownership.
- Principal input → processing → output flows.
- Component interfaces.
- Invariants.
- Failure and recovery.
- Permission, security and sensitive-data handling.
- Minimum operations/observability.
- Tests, validation, acceptance and required CI.
- If common Operating Model applies, separation of stable project contract, actual evidence, unresolved issue, Handoff and Long-term Memory ownership.
- Implementation order and bounded work.
- Open questions and decisions due.

Do not fill in irrelevant categories for formality.

## Conditions requiring a user decision

For a new or materially reopened project design, before adopting a principal technical direction, the model MUST complete the following consultation in the user's language, using PS01 evidence. Reuse actual earlier informed choices where their meaning and cost/dependency assumptions remain unchanged; consult only the missing or changed scope. The model MUST:

- Present the proposed programming language and major technology stack (for executable software), delivery surface, execution/runtime and deployment model, necessary backend/hosted or local services and material external dependencies. Explain practical differences for use, installation, maintenance, data/security and cost. Show materially suitable alternatives, their trade-offs and an evidence-backed recommendation; if only one is suitable, explain why without inventing alternatives.
- Explain material development/setup, one-time distribution/deployment, recurring operation/maintenance and product-user execution costs separately, including payer, existing/included versus additional expense, mandatory versus optional services, estimated ranges or conditions with source-backed assumptions and unresolved cost uncertainties. Explicitly state whether a separate server, database, paid API or always-on process is needed or can be avoided; identify inapplicable categories rather than imply zero cost. Use PS01's cost-evidence rules and §4 for any material updated evidence. Do not promise that a free tier or existing subscription covers unsupported use.
- Obtain the user's actual selection or explicit informed delegation within the explained direction and cost/dependency bounds. The answer may cover several choices together and may reuse a still-valid prior decision. A general request to plan, proceed, create Architecture or use the best technology, silence, the model's recommendation or a written report alone is not evidence of informed choice/delegation. A single evidence-preferred option still requires the user's understanding and choice/delegation of its material implications. Delegation to select design does not authorize actual purchases, credentials or later unrelated effects.
- If material direction, cost/dependency assumptions or user choice remain unresolved, MUST stop affected settled authoring and return the exact decision or evidence needed; preserve available work as provisional and do not mark PS02 reviewed/complete or ready for normal transfer/adoption. Resume the affected scope after reconciliation. If the design subsequently changes a confirmed material choice or introduces a new cost or required service outside those bounds, explain the change and obtain the affected decision before proceeding. Do not require approval of interchangeable implementation details, or repeat valid earlier decisions.

Before stopping with `USER DECISION REQUIRED` for other choices, determine whether current authority, already known PS01 evidence and applicable project-local existing evidence objectively resolve the choice. Missing **unread** relevant evidence is not itself human preference; evidence can establish the technical recommendation but cannot waive the required consultation above.

Beyond that consultation, stop and ask the user only where:

- Alternatives materially change core behavior or scope.
- Surface/runtime choice materially changes usage, cost, security, authority, data processing or deployment dependency.
- Runtime/provider selection ownership, credential/data ownership or user-data boundaries materially change topology, UX or cost responsibility.
- Cost payer, free/included baseline, post-quota behavior or paid expansion model materially alters product structure.
- Choosing among BASE candidates, or BASE versus REFERENCE status, changes system/code foundation and evidence cannot select.
- BASE license/reuse/build/runtime limits change which codebase can be the starting foundation.
- Confirmed user requirements directly contradict evidence.
- User-specific operating preference/priority is indispensable.
- Decision is effectively irreversible.

Present the decision, concrete alternatives, impact of each, evidence-based recommendation and consequence of deferral. Keep the option meaning identical in the report and conversation; resolve the user's semantic choice rather than an isolated A/B label. Offer a second opinion under Operating Model §7 when materially useful, without making it a mandatory gate; the final genuine user choice stays with the user. Resolve all other evidence-settled details directly and proceed within the confirmed technical direction.

## Final deliverables

For bound work, save and reread a useful PS02 review/decision report in the same selected project as PS01 under Operating Model §6 (the verified Restart staging boundary where applicable). Reference the exact reviewed Architecture/required companion identity and its materialization status; preserve unresolved decisions, review evidence and chosen stack without making the report a second authoritative Architecture. Report reviewed-but-not-active separately; when the authorized caller verifies adoption, record the actual active path/content evidence or a precise pointer to the ADU result. A meaningful stop preserves available progress. For expressly unbound planning, provide the complete reviewed Architecture candidate and PS02 review report, with the actual review evidence, original PS01 inputs, source/release identity and unresolved obligations, as transferable material under Operating Model §8.3. Use supported native file generation or complete copyable Markdown. Do not label the candidate active or invent saved project paths, a repository/HEAD or an authenticated stage receipt.

### 1. Authoritative Architecture text

Using the project-tailored `templates/architecture.md` starting structure, author **one coherent final text**, ready for authoritative materialization.

### 2. Architecture navigation / optional derived Blueprint

Present or link the relevant product surface, representative workflow, owner/state, runtime/provider/cost and recovery maps from the reviewed Architecture. Produce a separate non-authoritative Blueprint **only** when requested or project-required; its views point to the owning Architecture and create no new contract.

### 3. Important decisions

For material decisions record: decision, rationale, supporting evidence, alternatives considered, reasons rejected and revisit conditions. Include how the design delivers the confirmed user experience and the disposition of any material departure from PS01.

Especially record materially decisive BASE/REFERENCE, foundation, principal stack, product surface/runtime, selection ownership and lifecycle-cost choices, including the alternatives and costs explained, actual user response or bounded delegation, its scope and any unresolved assumptions. Use the existing PS02 report and evidence pointers; do not copy full teardown or volatile pricing tables into Architecture, create a separate decision ledger, or log every trivial choice.

### 4. Unresolved/user decisions

Record question, choices/impacts, recommendation and when it becomes necessary.

### 5. Deleted/consolidated/deferred

Record removed duplicate rules, consolidated contracts, excluded/deferred features/components with reasons and, where selected BASE applies, material REMOVE/REPLACE/ADD delta.

### 6. Upstream preservation/Architecture coverage — only where §1.1 applies

Summarize in final report/Core return:

- Whether all material source items have coverage.
- Whether any ARCHITECTURE_CONTRACT/OWNER_ADAPTED/DEFERRED_CONDITIONAL/INTENTIONALLY_EXCLUDED disposition is missing.
- Whether required downstream evidence was directly checked.
- Whether material source owner/authority/chain/failure/human-decision meaning vanished without reason.

This output is not a competing persistent Architecture authority or evidence database. Normative contracts belong to Architecture; detailed evidence remains with original evidence owners.

## Final inspection

Before final delivery, inspect the **Architecture and any actually produced/required derived Blueprint together**, including:

- **User outcome and scope:** the representative journey delivers the confirmed PS01 product direction and user goal; material changes are reconciled with the user. Connect major decisions to their actual evidence; distinguish facts, inference, proposals and unknowns.
- **Inputs and foundation:** apply Inputs, Review inputs and Build Foundation — the new-Architecture starter is used without irrelevant sections; REFERENCE claims remain evidence-bounded, not an unapproved code foundation; each BASE has required Stage 3 `CROSS_SYSTEM_SYNTHESIS_READY: YES`, exact reusable source identity and `SOURCE_CODE_REUSE_BOUNDARY`. Ground KEEP/REMOVE/REPLACE/ADD in present needs; upstream products and repositories remain evidence rather than competing authority.
- **Upstream coverage:** where §1.1 applies, every material item has its applicable Architecture owner or explicit disposition; required source evidence was read and material owner, authority, dependency/chain, failure/recovery and human-decision meaning is retained. Keep supporting detail with its evidence owner rather than auto-retaining old implementation.
- **Technical direction, delivery and cost:** apply Product delivery, execution and cost model and Conditions requiring a user decision — distinct primary/supporting surface, runtime, provider/selection owner, actual credential/data/authentication/entitlement/capability/failure boundaries and dependencies. Verify the lifecycle-cost/dependency evidence and the actual informed user choice/delegation for each applicable principal direction, including any materially changed choice, against the design and PS02 report. Identify charged operations, payer, free baseline or absence, post-quota behavior and applicable paid extension/fallback. Separate stable contract from replaceable frameworks/libraries/providers and volatile pricing/plan values. If required decision evidence is absent or the design exceeds confirmed bounds, final inspection MUST NOT pass; return the missing choice/evidence, not a completed reviewed Architecture.
- **Design quality:** apply Minimum sufficient design through Minimize document content — unambiguous responsibility/data ownership, necessary implementation/verification contracts, no contradictions/duplicates/circular dependencies; separate user-facing and internal meaning. Justify safeguards and each new/promoted concept by real need, not speculative convenience; prefer deletion/consolidation/reuse over compensating rules, unnecessary documents or gratuitous complexity.
- **Continuity and authority:** for a target project using spsuwi8 as a development aid, verify the resulting Architecture stands on its own without mandatory spsuwi8 use, external workflow access or automatic invocation; for development of spsuwi8 itself verify its own product and project-owned development contracts remain intact. Where continuity owners exist or are actually needed, preserve the separate stable contract, actual evidence, issue, Handoff and Memory roles under project-local ownership; do not import spsuwi8 procedures into the project's standing contracts. The opening contract preserves behavior, authority, security and acceptance while allowing better implementations without compulsory unnecessary phases.
- **Validation and sequence:** for executable software, the opening contract identifies early repeatable validation and applicable CI; the owning validation section states actual triggers, candidate identity, checks and acceptance, or justified CI absence. After verified authoritative adoption, the active Architecture supports selection of the first required implementation dependency.
- **Navigation and output:** required product maps are available from Architecture or an existing derived view; a separate Blueprint, if produced, matches final Architecture path/version/provenance and introduces no new contract. No redundant document is required.

If review finds a problem, correct the **owning Architecture contract**, reinspect affected contracts/shared invariants and resynchronize only any required/existing affected derived view.

## Completion and authoritative-materialization boundary

Final inspection passing means the **Architecture and applicable derived view contents were reviewed**, including the required user-decision evidence, **not** that repository write or authoritative adoption occurred. An incomplete consultation permits only the existing truthful partial/early-transfer path, not reviewed-Architecture adoption or normal completion.

For the general-chat planning profile, follow Operating Model §8.3: recommend development transfer after review and explain the next step, or support continued planning or replanning when requested. Preserve the actual partial/reviewed status on any transfer. On request or assent, the caller uses Handoff's existing receiving-environment selection and complete portable-output contract. Without assent, return the reviewed planning result and stop at the recommendation. This profile does not fabricate a target, invoke Core or perform authoritative update; the following target/materialization clauses govern receiving or already bound execution. Direct bound coding-agent start continues under those clauses without preliminary Handoff.

Reuse the actual project selected before persistent PS01 under Operating Model §2.4; do not ask for a new location or management choice merely because PS02 completed. In Restart, preserve its staging/authority verdict. Before authoritative materialization verify the actual selected root, relevant file state and permission; for Git-backed targets verify the required real revision/branch baseline. If the confirmed target differs from the current client workspace, guide the user to open/select the intended project through the supported client control and re-observe it; do not fabricate Host evidence, override environment selection or substitute a standalone effect for Core acceptance. Previously unbound planning may return the exact target-selection prerequisite (`SELECT_REPOSITORY` is the existing Core identifier for selecting a durable project target, including an ordinary folder); retain review, original Mission identity and established Required Actions. `INITIALIZE_REPOSITORY` applies only to a selected Git-backed target needing actual initialization, not a non-Git folder. Do not silently change management mode. If a target/transition cannot be observed/admitted, return the precise limitation rather than force progress.

When active Architecture must be created/replaced/changed, designate `workflows/authoritative-document-update.md` as the **next execution contract** only once the actual selected project has its applicable verified file or revision baseline and prerequisites, including the Restart verdict where applicable. For ordinary folders use actual native file evidence and authorized file materialization; for Git-backed targets require real HEAD before revision-bound update, never using ADU as the first-commit shortcut. In Core mode return the next contract or prerequisite to Core; preserve reviewed bytes, PS01/PS02 evidence and Required Actions. The authorized caller materializes the reviewed Architecture and only required/maintained derived companions in that selected project, then verifies actual content/path and companion provenance. A Local Git target does not require a remote. A reviewed report is not active Architecture.

Choose Blueprint's path from project-local convention; this workflow does not establish a global Blueprint path or independent authority owner.

Do not create a second authoritative write/merge process inside PS02; stage/review content and reports under the applicable authority, but do not import BASE source or begin first implementation.

After authoritative materialization/post-sync verifies the current active Architecture and any companion explicitly required by the target project, the caller selects only the needed follow-on dependency: PS03 for project-specific AI development-environment configuration, PS04 for project instructions, or PS05 for foundation bootstrap/first implementation. PS03 and PS04 are not mandatory gates for PS05, and PS05's necessary BASE/validation foundation work may precede a configuration dependent on that foundation. None of these phases may bypass PS02's reviewed-Architecture and project authority boundary; absence of an optional Blueprint is not a follow-on entry failure.
