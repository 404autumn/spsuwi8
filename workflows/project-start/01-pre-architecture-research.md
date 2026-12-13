Read this entire prompt before execution and re-establish the execution contract for the current stage. Do not automatically inherit a preceding session's/prompt's execution method, tools or output/write path except where this contract explicitly requires it.

## Core invocation

Apply Core mode only when the current caller context expressly marks this invocation as Core mode; do not infer it from session history or workflow order.

In Core mode, follow the same research, Full Architecture Teardown/qualification, outputs and stop rules below. At completion/stop, do not independently begin Project Start 02 or declare `PROJECT_START_02` admission. Return this cycle's research/qualification results, stop boundary, actual evidence/references and only the information needed for the next decision. If synthesis-preservation reconciliation applied, also return its coverage and the required downstream evidence pointers Project Start 02 must directly read.

Proceed to Project Start 02 only after the owning workflow's prerequisites and actual evidence support the transition, with Core connecting the verified return and next invocation. Without a Core caller, preserve standalone behavior.

## Re-entry invocation

When `workflows/re-entry.md` transferred control here, retain its Preserve boundary, any applicable preservation/non-omission obligations and decisive/required evidence pointers, and the reopened scope as current input.

In an existing project, active Architecture remains authority for the **current system** until its replacement has been authoritatively materialized and verified. "Architecture direction not yet established" below means the **new/replacement target design after this research** is undecided, not that the current Architecture vanished or became invalid.

Identify existing design choices from current Architecture/implementation and actual evidence. Project-level instructions alone do not prove technical state; past design choices in reopened scope are not mandatory new-design requirements. Do not redefine the Re-entry isolation or routing contract here.

# Project Start 01 — Pre-Architecture Research

## Inputs

- **Topic:** [what the user wants to build or solve].
- **Current conditions:** [users, environment, existing systems, constraints].
- **Expected result:** [what research must establish].
- **Excluded scope:** [if any].
- **Reference material:** [if supplied].

## Objective

Prepare an **initial research report** on a topic whose new Architecture direction is not yet chosen, sufficient for the next Architecture-authoring stage to decide its direction.

"Initial" means **before Architecture** in the Project Start lifecycle; it does **not** allow shallow evidence. Investigate enough to let subsequent Architecture recover material capabilities, owner/authority, influence/dependency chains, failure/recovery and human-decision boundaries where applicable.

Do not finalize Architecture, delivery/execution surface, technology stack, or write implementation code in this phase.

## Evidence authority order

When claims conflict, apply:

1. User's explicit final goal and constraints.
2. User-supplied authoritative inputs and confirmed decisions.
3. Official documentation and primary materials.
4. Verifiable implementation and operational cases.
5. Community experience.
6. Researcher's inference and proposals.

Lower-ranked evidence does not silently change higher-ranked requirements. User goals/constraints and source authority are distinct: user preferences do not override factual evidence about laws, provider capabilities, costs or technical state. Report material contradictions and their impact.

## Execution procedure

### 1. Normalize goal and conditions

Describe:

- Problem to solve and final outcome.
- People who use the product and other affected stakeholders, their roles, when they use it and what each needs to accomplish.
- Actual place/environment where the user encounters the problem and takes the corrective action.
- Use/distribution scope: personal, internal, limited sharing, public/commercial, distinguishing established from open.
- Language, country/region, locale and other environment scope: fixed versus expandable.
- Privacy/data/regulatory boundary **where Architecture-material**: personal, sensitive or confidential data, retention/deletion, outside/cross-region transfer, applicable laws/regulations.
- Expected operating envelope and architecture-driving qualities **where material**: user/data scale, concurrency, availability, recovery, performance, offline capability.
- Confirmed requirements/constraints.
- Research hypotheses and unresolved matters.

Do not convert unsupplied assumptions into confirmed user facts. Do not mechanically force an answer for every initial field. Record only conditions that can materially alter research/design; leave others undetermined or expandable.

Treat the initial description as a starting point. If plausible interpretations would change who the product serves, its value, scope or representative journey, show the concrete difference and ask which matches the user's intent. Carry lesser uncertainties as stated assumptions.

For a confirmed bound Project Start, before substantive persistent research, establish the actual project location and management mode under Operating Model §2.4. Verify the selected client/workspace and exact real baseline needed by the installed route. Reuse a valid existing target; for Git-backed targets initialize a real HEAD only with actual authority when required for bound invocation. For an ordinary local folder do not initialize Git or fabricate a revision. Resolve location before starting bound PS01, not after PS02. In Restart use the caller's verified non-authoritative staging boundary; do not change the active project. For the general-chat planning profile or another expressly unbound planning request under Operating Model §2.4, establish the actual intent, use the matching release's complete applicable sources and preserve transferable evidence without inventing a project location, report storage or bound Core acceptance. Do not force target creation or an early coding-agent selection merely to plan.

### 2. Plan research

Divide the topic into meaningful investigation domains and state what each domain must establish. Present the plan and **continue without an extra approval pause**.

### 2.1 Close applicable existing project evidence first

Before deciding/starting new external research or a new Full Architecture Teardown of a reference candidate, complete the current Operating Model §7 existing-evidence closure. This workflow does **not** redefine required evidence sets, routing applicability or full-read criteria; those belong to Operating Model and target project routing owner.

A caller/agent/preceding workflow's statement or summary that evidence was checked does not waive this cycle. Avoid only redundant full reads actually valid under Operating Model §7 for the same current artifact in the same evidence-closure cycle.

While required existing-evidence coverage remains open, do not conclude "new research needed", "new teardown needed" or "existing evidence lacking" and do not start those operations. Stay on the current question/candidate and read remaining current required artifacts in full. If an artifact cannot be read, retain its exact unavailable/stale boundary.

When existing research already answers the present question, do not repeat it. When a completed, still-applicable canonical Full Teardown for the **same candidate/source identity** already exists, do not rerun its workflow. If that completed artifact is among current router-required evidence, directly read its **current full version** then reuse it; earlier versions, partial teardowns, historical donors or other non-normative evidence cannot waive present qualification requirements.

Only after existing-evidence closure may you research the exact remaining gap or execute an actually necessary new Full Teardown.

### 2.2 Preserve material meaning in synthesis — only if applicable

Reading all required existing evidence establishes read coverage, not that synthesis preserved its material meaning. Apply a separate reconciliation **only if** present required evidence or the Re-entry transfer actually contains any of:

- Explicit capability/feature inventory.
- Mechanism inventory or feature-to-owner map.
- Traceability/contract row.
- Influence, dependency or end-to-end chain.
- Anti-omission/coverage checklist.
- Explicit preservation/non-omission obligation.
- Present behavior surface needing KEEP/REPLACE/DEFER/EXCLUDE in rebuild/migration.

For every applicable material source item, record one disposition:

- `ARCHITECTURE_INPUT_REQUIRED` — meaning the target Architecture must own or explicitly decide.
- `OWNER_ADAPTED` — preserve necessary capability/meaning with a different suitable owner, surface or mechanism.
- `DEFERRED_CONDITIONAL` — do not activate immediately but retain its condition and revisit boundary.
- `INTENTIONALLY_EXCLUDED` — excluded from current goal with concrete reason and impact.

Do not mark coverage complete by retaining only a feature name where source material also owns its owner/authority, input, influence/dependency, output, currentness/precedence, failure/recovery or human-decision relation. Retain each **actually present and relevant** relationship; do not invent fields not owned by the evidence.

Do not repeat an item across several tables or add a permanent ledger where existing research/qualification/Architecture input already identifies its disposition and source pointer. But if a material item disappears with **no disposition**, reconciliation is incomplete.

Reconciliation does not automatically KEEP all existing implementation or turn reference evidence into new authoritative Architecture. Reevaluate design-specific choices for present goals; distinguish preserving essential meaning from copying its implementation.

### 3. Research external sources

Prefer sources from the **last six months**, extending to the **last year** where evidence is insufficient.

Use material older than one year only if it is (a) foundational official material still applicable, (b) a representative case still cited by subsequent work, or (c) historical technical context not explained by recent evidence. Explain why an older source remains relevant.

Check evidence in this order:

1. Official documents/repositories, original announcements, release notes.
2. Actual GitHub repositories, Skills, Plugins and implementations.
3. Recent GitHub issues, PRs, Discussions and commits.
4. First-hand Reddit experiences and failures.
5. Other relevant technical communities or developer material as needed.

When an external LLM offers a distinct needed research capability, use Operating Model §7's optional consultation/transfer process. Provide a single ready-to-copy research request where needed; evaluate returned source evidence, not the model's conclusion alone. Do not require external research when existing evidence suffices.

### 4. Validate sources

Do not judge GitHub material solely from README or Star counts. As applicable, inspect:

- Actual source code and Skill/Plugin declarations.
- Implemented features and actual use mechanisms.
- Recent commits and releases.
- Maintenance status.
- Recurring issues/unresolved defects.
- Material PR/Discussion disputes.
- Install, integration and operational complexity.
- License, code reuse, attribution, cost, dependencies, permissions and security **against the confirmed intended distribution scope**.
- Marketing claims versus actual implementation.

Distinguish Skills/Plugins actually available in the present environment, those requiring installation/connection, and external examples for reference only. Do not claim an unverified Skill/Plugin is usable.

Do not generalize Reddit/community experience from one post or popularity votes. Check whether independently reported cases repeat and cross-compare with official material or real implementation. Apply Operating Model §7 to each material source claim: exact applicable document/page, provision or section where relevant, date/version, conditions and exceptions; a portal homepage or unsupported citation is not enough.

### 5. Investigate delivery/execution surfaces, runtimes and lifecycle costs

Research suitable product delivery/execution surfaces and runtime models from **where the user actually encounters the problem and performs the action**.

Web App, PWA, native mobile/desktop, browser extension, standalone app, CLI, API/service, GitHub-native surface, Agent Skill, Plugin, agent-native product, background automation and hybrid are **examples**, not a checklist. Narrow to the **2–4** materially relevant choices for the present goal/context.

A visible product surface is distinct from its execution engine. A single surface can use local process, browser runtime, cloud service, external AI/API, agent runtime or combinations.

When runtime LLM/AI semantic reasoning is Architecture-material **and** repeatable workflow, validation, state, provenance or deterministic execution is needed around it, evaluate the LLM-centered deterministic-execution pattern as a **conditional starting point** for comparing delivery/runtime candidates. Examine the separation of model semantic judgment from deterministic computation and validation; authority and evidence ownership; bounded execution permissions; durable/runtime/private/secret state; failure, uncertainty, recovery, validation and cost boundaries; and the independence of user-facing surfaces from execution engines. Apply only criteria material to the current product. This pattern is **not** a preselected Architecture, provider, implementation or external-product REFERENCE/BASE requiring Full Teardown. Do not force it where AI is only a development tool or these applicability conditions are absent. The historical Workspace reference is optional provenance evidence; evaluating this pattern MUST NOT require access to a private donor repository or reference file in an installed product.

Where current official support and project needs warrant, investigate Codex SDK/App Server/Exec/CLI, Claude Agent SDK/Claude Code non-interactive/CLI, or current official successors as **potential product execution engines**. Using those tools during development does not select them as the product runtime. Check provider official documentation for embedding, third-party authentication permission, subscription entitlement, needed API/credentials, usage limits and cost.

If selection ownership materially affects the product, compare these meanings **without creating a global state/schema**:

- `FIXED` — product fixes one provider/runtime.
- `OPERATOR_CONFIGURED` — operator configures the provider/runtime.
- `USER_SELECTABLE` — product user selects within Settings or equivalent.

For each relevant candidate, investigate:

- Where/when users access and operate it.
- Installation, delivery, update and entry friction.
- Browser/device/OS/repository/external-service permissions.
- Actual local/cloud/browser/background/always-on execution engine boundary.
- Runtime/provider selection owner where applicable.
- Authentication, entitlement and account ownership.
- Credential owner, storage and transfer boundary where external provider involved.
- Canonical data, persistence and synchronization.
- User/project data sent to external providers where applicable.
- Offline/intermittent connectivity requirements.
- Platform/store/provider lock-in and deprecation/policy risks.
- Provider/runtime-specific capabilities and fallbacks where multiple permitted.
- Necessary combinations of surfaces/runtimes.
- Development and setup costs: required tools, AI development accounts/API usage, libraries, equipment and services; distinguish already-owned or included usage from additional expenditure.
- One-time distribution/deployment and recurring operation/maintenance costs: domain/store fees, hosting/server/database/storage/traffic, external APIs and other necessary services. State whether a backend or hosted service is actually required, can run locally, or is optional, and why. Distinguish the developer/operator's costs from the product user's costs.
- Which actual user operations incur cost.
- Payer: user account/API/credits, product-run service, subscription entitlement or mixture.
- Baseline usage without added payment and its limits.
- After quota/usage exhaustion: paid upgrade/credits, user-owned key, feature restriction or available alternative.
- Whether the user can anticipate costs or limits before executing.

Do **not** force a "free baseline + optional paid expansion" design. Compare its merits and functional complexity/provider dependencies where supported by evidence, including use of local/deterministic or user-owned entitlement paths.

Current prices, subscription allowances, credits and entitlement rules are mutable: check primary official sources. State the applicable currency, billing period, payer, workload assumptions, included limits and material uncertainty for any estimate. If no incremental cost is expected, explain the evidence and conditions; do not imply that free tools or a free tier guarantee cost-free development or operation. Identify unverified prices or unknown usage rather than inventing numbers. A subscription being marketed does not imply an independent third-party product can consume it.

A user-owned subscription login is a candidate only when the provider **officially supports** its third-party product use. If not supported/unclear, separately consider permitted user API keys, cloud credentials or product-managed accounts.

Separate a requirement such as "use on mobile" from a delivery decision (PWA/native) and a distinct framework/library/runtime/provider choice.

Do not settle primary/supporting surfaces, execution engine, provider/runtime selection owner or cost model in PS01. Return alternatives, trade-offs, evidenced recommendation and the lifecycle-cost/dependency evidence needed for PS02's required user consultation, including where a single option is justified. Preserve prior actual user choices and any unresolved budget or cost constraints; research conclusions are not user consent.

### 6. Development and validation infrastructure research

For a prospective executable software project, investigate the technology stack and repeatable validation needed to meet the product goal. CI is expected for Git-backed executable projects where applicable; an ordinary local folder uses direct/local validation without requiring Git or a remote merely for CI. Identify any independently required external validation and its actual supported route.

At minimum assess:

- Compare materially suitable programming languages, frameworks, runtimes, package/build tools and data/storage technologies where applicable. Use current supported stable versions, official compatibility and maintenance/security evidence; assess product/surface fit, performance needs, maintainability, ecosystem and deployment, cost, existing code and team/AI coding-tool usability. Narrow to meaningful alternatives and recommend the best supported fit. For ordinary improvements within an unchanged direction, retaining an adequate existing stack may be appropriate. When the user explicitly reopens design or technology choices, follow Operating Model §4.2: compare viable modification, partial rebuild and replacement on prospective outcomes, time, cost, maintenance and risk, without presuming that existing implementation should be retained or discarded. Distinguish stable requirements from replaceable implementation choices. Do not invent alternatives, rank by popularity alone, choose experimental/latest-only technology, or finalize a new stack in PS01.
- Repeatable deterministic validation entry point.
- Needed tests, typecheck, lint, build and schema/data checks.
- Existing repository/similar-product CI structure and operation.
- How CI binds a checked revision, commit or PR head.
- Credentials/secrets, external services or environment needed for CI.
- Differences between local and CI conditions.

Do not write CI YAML or implement CI in PS01.

If CI has no applicable repeatable executable artifact (e.g. a genuinely document/operations-only repository), retain the evidence for that conclusion as Architecture input.

### 7. Classify evidence

For each material statement distinguish:

- **Fact:** verified in official/primary source.
- **Operational case:** observed/reported by real users in a stated environment.
- **Inference:** derived from multiple sources.
- **Proposal:** suggested but not selected or verified.

Do not state weak evidence as confirmed fact. For contradictory evidence record the competing claims, conditions/environments, dates, evidentiary strength, which is more relevant here and whether more verification or a user decision is needed.

### 8. Evaluate candidates

Compare candidate products, tools, Skills, Plugins, design approaches and delivery/execution surfaces by:

- Direct relevance to final objective.
- Fit for user environment.
- Recency and maintenance.
- Real implementations and operational experience.
- Adoption/integration/operational complexity.
- Cost, licensing, permissions and security.
- Tool/platform dependence and exit risk.
- Repeatedly evidenced advantages and failure causes.

Popularity is supporting context only.

Candidate reduction and consolidation of undifferentiated approaches are for **comparison efficiency**, not loss of product semantics. A project-local capability, authority/owner, material mechanism, influence/dependency chain, failure/recovery or human-decision boundary **MUST NOT** be collapsed into a broad category unless current evidence establishes that its meaning is genuinely equivalent.

### 9. Proportional reference qualification and Full Architecture Teardown

An existing product named as a comparison or reference is **not** by itself a mandate to run a three-stage teardown. Research only the actual mechanisms, usage, source or reuse boundaries needed to answer the current architectural decision, with evidence and unknowns clearly distinguished. An incidental market comparator is not an Architecture input candidate.

A **Full Architecture Teardown** is applicable when the user/caller explicitly requests it, or material adoption requires verified product-wide architecture and end-to-end feature/owner coverage that narrower primary evidence cannot establish. For a prospective implementation `BASE`, a complete Stage 3 with `CROSS_SYSTEM_SYNTHESIS_READY: YES`, exact source identity and legally/technically reusable code are required **before** claiming BASE qualification. A bounded `REFERENCE` may rely on directly verified relevant mechanism evidence without representing unexamined product-wide behavior as reconstructed.

When Full Teardown applies, invoke its existing authored workflows in order:

1. `workflows/full-architecture-teardown-01-precheck.md`
2. `workflows/full-architecture-teardown-02-deep.md`
3. `workflows/full-architecture-teardown-03-final-audit.md`

Do not skip their ordered admission or their read-only, evidence and stop boundaries. If Stage 1 is blocked by missing primary evidence, do not claim Full Teardown completion or start Stage 2. A Stage 3 `CROSS_SYSTEM_SYNTHESIS_READY: NO` cannot qualify a BASE or be represented as a complete full-product REFERENCE teardown. A partial mechanism may still be cited as bounded evidence with its explicit unknowns.

For material candidates, classify:

- `REFERENCE` — bounded architecture/mechanism/source evidence used as an input, not the project's owner or code foundation; state its verified coverage.
- `BASE` — completed relevant full-product reconstruction **and** materially reusable source with exact version, license, build/runtime and private-component boundaries; do not silently import the original project's authority.
- `NO_USE` — evidence, legal rights or fit is insufficient for the proposed role, or the candidate adds no justified value.

Compare materially distinct candidates using evidence sufficient for **their actual role**; do not run unnecessary teardowns or delay a clear decision to equalize report length. Choose one implementation BASE by default. If several remain materially viable and the choice changes architecture/cost and cannot be resolved from evidence, return the real decision. Do not create a synthetic multi-BASE foundation. Any later user-requested full teardown remains a separately authorized workflow, not a prerequisite automatically inherited from this research.

### 10. Overengineering review

Before recommending an approach, check:

- Did a simple workflow become needlessly complex?
- Are internal text/code/config exposed to users without purpose?
- Are the same rule/responsibility scattered across owners?
- Do gates prevent normal execution without evidence?
- Did one-off patches become cumulative permanent rules?
- Has a favored tool/detail displaced the final goal?
- Could deleting/consolidating existing structure solve the issue more directly?

A complex recommendation requires evidence that simpler alternatives are inadequate.

### 11. Reconcile the user-facing product direction

At the close of the applicable research, before PS02 Architecture authoring, explain the research-informed product concept in the user's language and at their level of familiarity. Reconcile:

- The problem, intended outcome, users, stakeholders and the value the product offers each relevant role.
- The representative user journey and intended access/usage context or surface needs.
- The initial main functions and exclusions.
- Material development, deployment and operating cost constraints, including whether a required server or external service changes feasibility or affordability, and material data/privacy and other user-facing constraints.
- Any changed assumption, material contradiction or recommended adjustment revealed by research.

Make the research-informed concept inspectable: walk through a representative task from each relevant role, sketch the flow or screen sequence, compare alternative service structures, or use another representation suited to this product. Show what happens, who acts and what is outside scope. Explain consequential assumptions and interpretations so the user can correct the product or say the plan is sufficiently concrete. A correction changes the relevant scenario or representation: revise it and show the result. Reuse prior confirmation where the meaning is unchanged. Record the resulting product direction, material decisions and evidence in the existing PS01 report (§§8–10 below). Choose only representations that help; images, a UI implementation and a Blueprint are optional.

This confirms the intended product, not a technical Architecture, foundation, provider/runtime, cost implementation or final stack choice. Preserve viable technical alternatives and their evidence for PS02. No separate PRD, new PS stage or mechanical approval gate. If product direction cannot yet be confirmed, preserve available research and the exact open choice, and stop before PS02; do not mark the stage complete.

## Research exit criteria

Stop research once all applicable conditions close:

- Enough evidence to decide each material requirement.
- Official or primary support for major recommendations.
- Actual implementation/operation and significant failures investigated.
- Realistic product surface, execution runtime, principal development-stack and lifecycle-cost choices narrowed with evidence, alternatives (or evidence that only one is suitable), recommendation and constraints sufficient for PS02's user consultation.
- Reference evidence is qualified to the **actual** scope used; applicable Full Teardown follows its staged acceptance, and a claimed BASE has the required complete Stage 3 and verified source reuse boundary.
- If BASE selected, exact materially reusable source identity and reuse boundary established.
- Where §2.2 applies, each material source item has a disposition, without unexplained loss of capability/authority/chain/failure/human-decision meaning.
- Required downstream full-read evidence for PS02 identified with exact source identity/pointer and applicability, if any.
- Further searches are unlikely to materially change conclusions.
- The user can recognize the intended product and considers its current definition sufficient, including through earlier confirmation that still applies. Preserve the research and stop before PS02 if a material interpretation remains unresolved.

Search volume is **not** an objective. Do not repeat research to reconfirm an already supported conclusion.

## Report format

Use the following ordered sections.

### 1. Research subject

- Problem and final goal.
- Users and usage context.
- Use/distribution scope and target environment.
- Architecture-material data/regulation, operating envelope and quality attributes.
- Requirements/constraints.
- Hypotheses and unknowns.

### 2. Key findings

Order by importance. For each give:

- Finding.
- Material impact on this project.
- Evidence class.
- Confidence: high/medium/low.
- Direct supporting source/section, date/version and relevant conditions/uncertainty.

### 3. Ecosystem and actual cases

Include only relevant:

- Similar products/projects.
- Real GitHub repositories/implementations.
- Potentially usable Skills.
- Potentially usable Plugins.
- Related frameworks/tools.
- Reddit/other operational experiences.

Not a bare list: explain role, applicability, benefits, limitations and maintenance status.

### 4. Repeated patterns and failure causes

- Independently repeated successes.
- Recurring failures.
- Environment-dependent outcome conditions.
- False assumptions and needless complexity to avoid.

### 5. Compare approaches

Present only **2–4** materially different approaches when such comparison is applicable:

| Candidate | Core approach | Suitable conditions | Advantages | Limitations/risk | Complexity | Evidence strength |
| --- | --- | --- | --- | --- | --- | --- |

Consolidate duplicates, but not by violating §8's semantic preservation boundary.

### 6. Compare delivery, execution, runtime and cost

Compare only **2–4** materially viable options for the present goal. If a single combination clearly dominates or the choice is inapplicable, give the evidence and omit a ritual comparison table.

| Candidate | User surface | Execution runtime | Provider/runtime selection owner | Auth/entitlement | User cost | Offline/provider boundary | Advantages | Limitations/risk | Evidence strength |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

As evidence allows, distinguish free baseline, existing subscription/included usage, user-owned keys/credits, product-paid service, quota exhaustion behavior and optional paid expansion.

### 7. Reference qualification and Full Architecture Teardown — when applicable

Per material candidate record:

- Analyzed product/version and exact evidence used.
- Verified scope and material unknowns.
- Stage 1/Stage 3 qualification and `CROSS_SYSTEM_SYNTHESIS_READY` **only when** Full Teardown was actually applicable/executed; do not manufacture those results for a bounded REFERENCE.
- `SOURCE_CODE_REUSE_BOUNDARY` when actual source reuse/BASE is proposed.
- Material structure/mechanisms/trade-offs relevant to this project.
- `REFERENCE / BASE / NO_USE` decision and reason.
- For BASE: exact source identity, retained code/structure, potential REMOVE/REPLACE, license/provider/build constraints.
- For REFERENCE: applicable evidence and meanings not automatically promotable.
- For NO_USE: missing evidence or exclusion rationale.

### 8. Recommended initial direction

- Recommended approach.
- Recommended primary product surface/execution runtime and any supporting surface.
- Recommended provider/runtime selection ownership, if applicable.
- Recommended cost model, development/setup/deployment/operating commitments and product-user operations incurring costs, with payer, evidence, assumptions and uncertainties.
- Why it advances the final goal.
- Minimum necessary components.
- Excluded/deferred components.
- Assumptions to validate before adoption.
- Decisions not yet justified.
- Confidence in recommendation.
- Research-informed product concept and the scenario, flow or other representation actually used: roles, intended value, main actions, scope and material constraints, consequential interpretations or corrections, and the user's confirmed meaning or exact unresolved choice (§11 above).

### 9. Human decisions needed

Only decisions that materially change outcomes. For each:

- Exact decision.
- Alternatives and consequences.
- Evidence-backed recommendation.
- Whether the decision is needed now, at PS02 entry, or only for a later effect. Keep the semantic option meanings consistent across report and conversation; do not make every open question a PS02 prerequisite.

### 10. Inputs for Architecture

Make these recoverable for Project Start 02:

- Confirmed goals, product direction, requirements and constraints, with actual confirmation evidence and any unresolved material change.
- Preservation/non-omission obligations from Re-entry or research, when applicable.
- Dispositions from §2.2 and owner/authority, influence/dependency, failure/recovery and human-decision meaning that must survive into Architecture, where applicable.
- Exact source identities/pointers and applicability of downstream evidence that PS02 must directly read instead of relying only on PS01 summary.
- Use/distribution, target language/region/locale; material data/regulation, operating envelope and architecture-driving qualities.
- Verified design patterns.
- Delivery/execution surface candidates and trade-offs.
- Execution runtime/engine, auth/entitlement/provider boundaries.
- Provider/runtime selection ownership and credential/data boundaries where applicable.
- Lifecycle costs and dependencies for each material direction: development/setup, deployment, ongoing operation/maintenance and user execution; payer, free/included baseline or absence, cost-generating operations, quota exhaustion, paid alternatives, estimates/assumptions and unknowns; actual cost constraints and any still-unconfirmed decisions.
- Applicability/nonapplicability and reasons for using the LLM-centered deterministic-execution pattern, including material design trade-offs where relevant.
- Each reference candidate's qualification and REFERENCE/BASE/NO_USE.
- Selected BASE's reconstructed Architecture, exact source repository/tag/commit, reusable scope and SOURCE_CODE_REUSE_BOUNDARY.
- Supporting REFERENCE evidence and prohibited automatic promotion.
- Minimum necessary contractual candidates and safeguards.
- Structural patterns to avoid.
- Further validation needed.
- Recommended programming language/technology stack with relevant alternatives, supporting evidence and material constraints; development and validation environment/CI design inputs.
- Pending user decisions.

### 11. Key sources

Include only sources actually supporting conclusions; for each provide name, kind, published/modified date, direct link and the precise conclusion supported. Link primary documents rather than search-results pages.

## Completion criteria

For bound work, save and reread the actual research report in the selected project under Operating Model §6. Reuse the project's existing report location or a clear project-local docs location. Preserve the report and material open decisions even at a meaningful stop; pass its exact path and applicable file/revision evidence to PS02. For a bound ordinary folder use actual file evidence and permitted native file writes, not a Git commit prerequisite. An expressly unbound planning result may be returned as complete transferable research input under Operating Model §8.3, using native file generation where supported or complete copyable Markdown; this is not a verified project-local report or bound Core receipt.

The report MUST:

- Distinguish verified facts, real operational cases, inference and proposals.
- Reflect recent evidence and actual implementation status.
- Include material counterexamples and failure reports.
- Connect recommended direction to the final user goal.
- Present viable product surfaces, runtimes, principal development-stack alternatives and lifecycle costs with trade-offs sufficient for PS02's required user consultation and Architecture decision (or justify a single viable option).
- Fully qualify any reference candidates and record REFERENCE/BASE/NO_USE as Architecture input.
- For BASE, establish actual reusable code/source identity and reuse boundaries **in addition to** reconstructed Architecture.
- Provide clear Architecture-authoring inputs, including the confirmed research-informed product direction and material decisions; if it remains unconfirmed, preserve the partial/complete research and report the stop without PS02 admission.
- When §2.2 applies, preserve each material source item's disposition, linked meaning and required downstream evidence in §10.
- Remove redundant research logs/explanation but **not** disguise material loss of capability, authority, mechanism, chain, failure/recovery or human-decision meaning as "deduplication".
- **Not** silently finalize Architecture, delivery/execution surface, runtime, provider selection ownership, cost model or implementation.
