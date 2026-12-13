# Architecture Template

> Status: non-authoritative starter template.
>
> New project Architecture authoring must use this file as its starting structure under `workflows/project-start/02-architecture-authoring-review.md`. The selected project owns the resulting Architecture and may remove, rename, merge, or extend sections as required by project-local authority. Do not fill non-applicable sections for completeness.
>
> Authoring workflow: `workflows/project-start/02-architecture-authoring-review.md`
>
> This preamble and the template use rules are authoring guidance only; omit them from the resulting project Architecture. The project owns its own change procedure. When the user explicitly selects spsuwi8 for an authoritative update, use that operation's applicable `workflows/authoritative-document-update.md`.

## Template use rules

- Start from this structure for a new project Architecture, then delete, merge, rename, or extend sections to match actual project needs.
- Delete sections that do not apply. Do not fill sections for completeness.
- Keep one authoritative owner for each semantic contract. Reference rather than duplicate. For projects using spsuwi8 as a development aid, the resulting Architecture must stand independently of that aid, its source repository and its workflows; include only actual project-owned requirements and independently selected product/runtime dependencies. Preserve spsuwi8's own active product contracts and project-owned development rules when it is itself the development target.
- Keep stable architectural constraints here; keep current factual state in current repository/runtime/external evidence, unresolved durable work in the project-local issue owner, session continuity in Handoff, reusable verified knowledge/rationale in project-local Long-term Memory, and implementation progress outside Architecture.
- Do not promote implementation choices, internal-only values, source-specific parameters, debug identifiers, libraries, vendors, or products into Architecture invariants without demonstrated need.
- Reuse existing project structures and owners before introducing new state, schema, abstraction, policy, workflow, document, or management layer.
- Keep rationale, research evidence, long migration history, and detailed operational logs in existing project-local evidence/history owners when those details are not required to state the active contract.
- Prefer testable or otherwise verifiable contracts over aspirational language.
- Diagrams and summaries must not become second semantic owners that conflict with the normative text.

---

# [Project Name] System Architecture

**Version:** [version]

**Status:** [draft / active / superseded]

**Last architectural revision:** [date]

**Authoritative path:** [project-relative path]

## 0. Document Contract & Authority

### 0.1 Purpose

[State what this Architecture governs and why it exists.]

**Development interpretation:** The active Architecture governs current development but does not freeze past plans, prototypes, technical demonstrations, code, tests or technology choices. Preserve required behavior, authority, security and acceptance boundaries. Reuse technical evidence within its verified scope; revise the existing authoritative owner when a contract change is justified, or make the minimum implementation change within the current contract. Implement and validate needed functions incrementally; do not invent features, owners, gates or mandatory standalone prototype, implementation or deployment phases without a real dependency.

**CI and validation (executable software):** Establish repeatable project-owned validation and applicable CI early. Use affected-scope checks during development and external/full CI at actual project-required integration, protected-merge, release or other acceptance checkpoints, not merely because a commit or PR update occurred. Define detailed checks, invocation/trigger, candidate revision, exceptions and PASS scope in the validation section. Do not skip due checks or treat a skipped run as CI PASS. If CI is inapplicable, state the reason in that section.

### 0.2 Normative language

[Define the meaning of MUST / SHOULD / MAY or the project-local equivalent if normative language is used.]

### 0.3 Authority boundary

This Architecture owns:

- [stable system contracts owned here]

This Architecture does not own:

- [runtime/config values owned elsewhere]
- [live task/progress/current-state records]
- [implementation details that are not architectural invariants]
- [research/rationale/history owners, if separate]

### 0.4 Authoritative owners and references

| Concern | Authoritative owner | Architecture relationship |
|---|---|---|
| [example: runtime config] | `[path]` | [constraint / reference / not owned] |
| [example: schema] | `[path]` | [constraint / reference / not owned] |
| [example: tests] | `[path]` | [verification evidence] |

Where the project has or actually needs continuity records, keep the following roles separate and adapt them to existing project-local owners rather than creating parallel state documents:

- Architecture / project-local authoritative source → stable current system/product contract and canonical meaning.
- Current repository/runtime/external evidence → current factual state.
- Project-local issue owner → unresolved durable work, blocker, contract drift, or required repair.
- Handoff → session-to-session continuity transfer/archive; it records the verified state and continuation entry relevant at handoff time but does not replace newer current evidence or Architecture.
- Project-local Long-term Memory → reusable verified project knowledge/rationale; not current state, unresolved work, or a copy of Architecture.

Do not store `Verified Frontier / Blocker / Next Action` as Architecture live state or create `CURRENT_STATE.md`, `Current Position`, or an equivalent parallel current-state owner merely for continuity. Do not copy external development-tool procedures into Architecture or require their continuing use; follow the project's own conventions. Do not hard-code a global Handoff/Memory/issue path when the project already has a valid owner.

### 0.5 Conflict and precedence

[Define how conflicts between Architecture meaning, machine-readable contracts/config, implementation, generated artifacts, or external sources are resolved. Do not create a second owner; identify which existing owner decides the intended meaning.]

[Keep intended normative meaning and current factual state distinct. The active Architecture remains binding until an authorized replacement/update is materialized, so implementation must not silently override it. Conversely, if verified repository/runtime/provider/validation evidence materially contradicts an architectural assumption or stable contract, do not force the factual evidence to fit the document or automatically classify it as an implementation defect. Use the project's change-admission/decision boundary to determine whether the root cause is implementation, stale/incorrect Architecture meaning, an evidence-backed evolution candidate, insufficient evidence, or a genuine human decision.]

## 1. Purpose, Goals, Scope & Non-Goals

### 1.1 Problem and final goal

[Describe the user or system problem and the intended end state.]

### 1.2 Goals

- [goal]

### 1.3 Scope

- [in-scope responsibility]

### 1.4 Non-goals

- [explicitly excluded responsibility]

## 2. System Context & Boundaries

### 2.1 Users and actors

- [actor]: [responsibility / interaction]

### 2.2 System boundary

[Define what is inside the system and what is outside it.]

### 2.3 External dependencies

| Dependency | Why required | Contract boundary | Failure implication |
|---|---|---|---|
| [dependency] | [reason] | [owned interface/assumption] | [effect] |

### 2.4 Trust boundaries

[Identify boundaries where identity, privilege, data sensitivity, or external trust changes.]

### 2.5 Human and automated decision authority

[When correctness depends on who may decide, approve, accept, override, or cause side effects, define that authority boundary. Distinguish user/human judgment, deterministic program validation, AI/semantic judgment, and external-system authority where applicable.]

### 2.6 Delivery / Execution Surface

**Primary surface:** [Web App / PWA / native mobile / desktop / browser extension / CLI / API·service / GitHub-native surface / Agent Skill / Plugin / background automation / other]

**Supporting surface(s):** [only when a separate responsibility is actually required]

[State why the selected surface matches where and how users perform the work. Record only alternatives whose rejection is important to prevent semantic drift.]

Define the architectural consequences that actually apply:

- [user access / installation / distribution / update boundary]
- [required browser / device / OS / repository / external-service permissions]
- [local / cloud / background runtime boundary]
- [authentication, canonical data and persistence responsibility]
- [offline / intermittent-connectivity requirement]
- [store / platform / provider dependency and accepted lock-in]
- [responsibility split between primary and supporting surfaces]

Do not equate a user requirement with a surface or a surface with a concrete technology. For example, mobile access does not by itself require a native app, and selecting a PWA does not automatically make a specific framework or library an Architecture invariant.

## 3. Quality Attributes & Constraints

Only include attributes that materially constrain design or acceptance.

| Attribute / constraint | Required behavior or threshold | Why architectural | Verification |
|---|---|---|---|
| [latency / durability / availability / offline / cost / compatibility / etc.] | [measurable or decidable requirement] | [impact] | [evidence] |

Do not add generic goals such as “fast”, “scalable”, or “reliable” without a decision-relevant meaning.

## 4. Core Invariants

List stable rules that must remain true across implementations.

- **INV-01:** [invariant]
- **INV-02:** [invariant]

For each invariant, ensure there is one semantic owner and a practical verification path where possible.

## 5. Components & Responsibilities

### 5.1 Component model

| Component | Responsibility | Owns | Must not own |
|---|---|---|---|
| [component] | [responsibility] | [state/contracts] | [excluded responsibility] |

### 5.2 Responsibility boundaries

[Describe shared boundaries only where the table is insufficient. Avoid repeating the same contract in multiple sections.]

## 6. Data, State & Contract Ownership

### 6.1 Canonical data

[Define only genuinely canonical project concepts.]

### 6.2 Internal and derived data

[Identify internal/source-specific/debug/provenance data that must not be promoted to canonical or user-facing meaning without need.]

### 6.3 State ownership

| State | Owner | Persistence / lifetime | Readers / writers | Invariant |
|---|---|---|---|---|
| [state] | [owner] | [scope] | [actors] | [rule] |

### 6.4 Identity, time, provenance and revision semantics — when required

[If correctness depends on stable identity, observation/effective/retrieval time, source lineage, version/revision identity, or replay/snapshot boundaries, define those meanings here or point to their single owner. Do not add timestamps, provenance fields, or revision objects merely because the template lists them.]

### 6.5 Schema and contract ownership

[Point to existing schema/config/API owners where exact values or shapes are already owned outside Architecture.]

## 7. Primary Flows & Interfaces

### 7.1 Primary flow

1. [input]
2. [processing responsibility]
3. [state or contract transition]
4. [output]

### 7.2 Interfaces

| Interface | Producer | Consumer | Contract owner | Failure semantics |
|---|---|---|---|---|
| [interface] | [producer] | [consumer] | [path/section] | [behavior] |

### 7.3 Secondary / exceptional flows

[Include only flows with distinct architectural behavior.]

## 8. Failure, Recovery & Degraded Operation

### 8.1 Failure classes

| Failure | Detection | Required response | Recovery owner |
|---|---|---|---|
| [failure] | [signal] | [behavior] | [owner] |

### 8.2 Recovery invariants

- [what must remain true during retry/recovery/rollback]

### 8.3 Degraded operation

[Define supported degraded modes only if they are part of the contract.]

## 9. Security, Privacy & Access

### 9.1 Authentication and authorization semantics

[State required security semantics. Avoid fixing a concrete provider/library unless it is itself a system invariant.]

### 9.2 Sensitive data and secrets

[State handling boundaries and identify the project-local owner of exact secret/config values.]

### 9.3 Privileged operations

[Define operations requiring stronger controls, confirmation, isolation, or audit evidence.]

## 10. Runtime, Deployment & External Environment

Use only when runtime/deployment constraints materially affect the Architecture.

### 10.1 Runtime boundary

[Supported runtime environments and architectural assumptions. Do not duplicate the user-facing delivery surface contract from §2.6. Record the principal programming language and major stack constraints when architecturally binding, consistently with the user's informed technical direction. Reference the actual project-local decision evidence and rationale; do not claim an unconfirmed choice as settled. Keep replaceable library/tool versions in the actual manifests/config owners; do not freeze an entire dependency list.]

### 10.2 Deployment model

[Stable deployment topology and required local/hosted services, ownership and lifecycle constraints; material confirmed development/deployment/operating cost boundaries, including payer and required versus optional services where they bind design. Refer to the actual project-local cost and decision evidence; keep volatile prices and exact versions with their actual owners.]

### 10.3 Environment/config ownership

[Reference the exact config owner rather than duplicating concrete values here.]

## 11. Validation, Observability & Acceptance

### 11.1 Deterministic validation

[Identify project-owned repeatable validation entry points for bounded development feedback: test, typecheck, lint, build, schema validation, fixtures, etc. State which affected-scope checks can close an intermediate unit without remote CI.]

### 11.2 CI / automated validation checkpoint boundary

- Checkpoint purpose: [integration / protected merge / release / deployment / live acceptance / migration / security / downstream prerequisite / explicit independent verification / other]
- Trigger / invocation: [how the checkpoint is actually initiated; do not default to every PR update or push without evidence need]
- Revision identity: [what exact current/latest candidate or independent revision is validated]
- Candidate-chain rule: [whether earlier locally validated revisions are covered by the latest checkpoint candidate, and which revisions require independent evidence]
- CI PASS proves: [bounded claim]
- CI PASS does not prove: [runtime / integration / semantic / human evidence still required]

[Default to affected-scope direct/local deterministic validation for intermediate bounded changes. External/full CI should add unique evidence at a meaningful project-local checkpoint, not merely react to every repository mutation, commit, PR update, merge, session start, or Core return.]

[When a linear candidate chain accumulates multiple locally validated bounded changes and earlier revisions are fully included in the current/latest checkpoint candidate, use the latest applicable checkpoint revision unless an earlier revision itself has an independent release, deployment, migration, regulatory, protected-merge, or equivalent acceptance requirement.]

[If a specific unit truly requires immediate external CI, state that independent reason explicitly. Preserve any required exact-head, merged-main, release, deployment, or equivalent checkpoint evidence; local/direct validation does not substitute for CI that is actually due.]

If CI is intentionally not applicable (including an ordinary local folder without required external CI), state the reason and the appropriate repeatable local validation rather than inventing a Git/remote prerequisite.
### 11.3 Runtime / integration / semantic validation

[State non-CI evidence required for correctness.]

### 11.4 Observability

[Include only signals needed to operate, detect contract violation, or verify required behavior.]

### 11.5 Definition of Done

[State architectural completion evidence. Do not use live project progress as Architecture content.]

## 12. Architecture Views / Diagrams — Optional

Use only views that materially improve understanding.

Possible views include:

- system context
- container/service boundary
- component responsibility
- sequence/data flow
- deployment/runtime boundary
- trust boundary

Prefer repository-maintainable source formats when practical, but do not require a specific notation or tool without project need.

A diagram summarizes or visualizes the normative contracts; it must not define a competing version of them.

## 13. Change Admission & Architecture Boundary

This section should be the single semantic owner for deciding whether a proposed change requires an Architecture change.

The active Architecture remains binding until an authorized replacement/update is materialized. Evidence-backed evolution is still allowed: when verified current evidence shows that a stable contract or assumption is stale/incorrect, or shows a Mission-relevant material benefit or risk reduction that cannot be achieved as a replaceable implementation choice inside the current contract, evaluate an Architecture change instead of silently deviating in implementation. A merely newer, more familiar, more elegant, or more convenient option is not sufficient reason for Architecture churn.

### 13.1 Architecture change required when

- [stable responsibility or system boundary changes]
- [primary/supporting delivery or execution surface, or its user/runtime/permission/distribution responsibility changes]
- [canonical/user-facing/cross-component contract changes]
- [security, failure, recovery, or quality invariant changes]
- [verified current evidence materially invalidates an architectural assumption or demonstrates a Mission-relevant improvement/risk reduction that cannot remain a replaceable implementation choice]
- [other project-specific admission criteria]

### 13.2 Architecture change not required when

- [implementation detail changes within an existing contract]
- [config-owned exact value changes within an existing Architecture constraint]
- [internal-only representation changes without contract impact]

### 13.3 New concept / materialization admission

Before adding or promoting a new data field, identifier, state, schema, abstraction, component, policy, provider, validator, or user-visible concept, demonstrate at least one current need such as:

- a representative use case cannot be satisfied without it;
- a downstream contract explicitly requires it;
- existing responsibility/representation would break correctness or traceability;
- independent responsibilities must share the same meaning as a stable contract.

Otherwise reuse the existing responsibility/representation or defer the concept.

## 14. Implementation & Evolution Constraints

### 14.1 Required sequencing

[Include only ordering that is necessary for correctness, migration safety, or verification.]

### 14.2 Compatibility / migration constraints

[State active compatibility constraints. Keep long historical migration narrative in the existing history owner.]

### 14.3 Replaceable implementation choices

[List concrete technologies/providers/libraries that are intentionally implementation-owned rather than architectural invariants, if clarification is useful.]

## 15. Open Decisions / Evidence Needed

Only unresolved architectural questions belong here. Do not use this as a general task list.

| Item | Classification | Why unresolved | Required evidence / decision owner |
|---|---|---|---|
| [question] | [USER DECISION / MORE EVIDENCE / IMPLEMENTATION VALIDATION / DEFERRED] | [reason] | [owner/evidence] |

Remove resolved items from this section when the active Architecture is updated; preserve historical reasoning in an existing project-local decision/history owner if needed.

## 16. Current Revision Delta

Record only the architectural delta needed to understand the current revision.

### [previous version] → [current version]

- Added: [architectural contract]
- Changed: [architectural contract]
- Removed: [architectural contract]
- Preserved: [important unaffected contract, only when useful to prevent semantic drift]

Do not accumulate a full migration or release history here.

## 17. Decision, Evidence & Authoritative References

Reference existing owners rather than copying their content into Architecture.

| Reference | Role | Authority |
|---|---|---|
| `[path/link]` | [rationale / evidence / schema / config / tests / ADR / history] | [authoritative / supporting] |

Do not create a new ADR, evidence database, changelog, or management structure solely because this template has a reference section. Reuse the project’s existing owner when one exists.
