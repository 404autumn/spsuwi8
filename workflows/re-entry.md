Before execution, read this entire prompt and establish current authority, scope, evidence, route and stop boundary.

# Existing Project Re-entry — Isolation and Route Selection

Use this workflow as a **pre-route entry contract** when the user may reopen a previously settled design direction in an existing project. Its purpose is to isolate legacy design commitments so they cannot become hidden prerequisites for route selection or new design decisions, then choose the applicable authored workflow route.

The current `OPERATING_MODEL.md` Re-entry definition and §4.2 Re-entry Isolation own the shared semantics. This workflow applies them; it does not redefine research, Architecture or implementation semantics owned by Project Start, Project Restart, Architecture Rebuild or another downstream workflow.

**Re-entry is READ ONLY.** It does not mutate repository, Architecture, configuration, source code or external systems.

## 1. Entry and trigger

Invoke only when the present user request or authorized caller clearly intends to reconsider previously settled design direction, for example:

- "Re-entry" or its direct equivalent.
- Reevaluate from the beginning.
- Reopen the previous design direction.
- Equivalent intent to revisit product, delivery, runtime, provider, foundation or Architecture direction.

An ordinary bug fix, implementation consistent with the current contract, already authorized bounded change or simple state resume **MUST NOT** automatically invoke Re-entry.

If the user both expresses Re-entry intent and explicitly chooses Project Restart, Project Start 01, Architecture Rebuild or another route for this invocation, apply the isolation below **first**; then verify the chosen route's current admission rather than silently substituting another route.

## 2. Prerequisite: restored current state

Restore project state and authority **before selecting the route**. At least the following must be established from current sources:

- Target project/repository.
- Current user goal/confirmed Mission.
- Applicable project-level instructions and repository-designated local instructions/rules.
- Active Architecture or equivalent authoritative source.
- Actual repository state and relevant Verified Frontier.
- Latest applicable Handoff and current Next Action, when they exist, including their applicability.

`workflows/session-start.md` or the project's equivalent existing owner controls state restoration. Re-entry does not duplicate Handoff, Memory or issue restoration procedures.

Where Re-entry intent applies, keep the restored old Next Action/route only as continuity evidence. **Do not execute it before Re-entry completes.** If state has not yet been restored, do not reimplement restoration or guess a route: return control, with intent and target preserved, to the current Session Start/equivalent restoration owner; resume Re-entry once restoration returns.

## 3. Isolation boundary

Separate the current inputs into the following roles **without** creating a new state file, classification artifact or durable record.

### 3.1 Preserve Mission/Product Intent and actual hard constraints

Unless the user explicitly reopened them, preserve by default:

- The problem being solved and its purpose.
- The intended deliverable's essential meaning and outcome.
- Target users and representative usage contexts.
- Explicitly retained product scope and non-scope.
- Currently applicable authority, permission, security, privacy, regulatory and organizational hard constraints.

If the user or current authority/evidence **explicitly prohibits omission or compression** of existing capabilities, mechanism, authority meaning, influence/dependency chain, failure/recovery boundary or human-decision boundary, or requires preservation of particular meaning during this Re-entry, retain a distinct **preservation/non-omission obligation**. This is *not* a rule that every legacy design choice must automatically be kept. It ensures the selected downstream workflow receives the exact preservation requirement and the decisive/required evidence pointers supporting it.

If the user explicitly reopens Mission/Product Intent itself, include that specified scope among reopened choices. Re-entry alone does not discard or rewrite the Mission.

### 3.2 Reopen only design-specific commitments in scope

The following earlier design/implementation choices are **not mandatory solely because they were once settled or appear in project-level instructions**, when the current Re-entry actually reopens them:

- Product/delivery surface.
- Runtime/execution environment.
- Provider/model.
- Authentication/entitlement approach.
- Implementation foundation/framework/language.
- Existing versus replacement repository.
- Component topology.
- Schemas/state/persistence.
- Workflow/validator/fallback.
- Deployment/CI/hosting.
- Phase/implementation order.
- Other Architecture/implementation-derived choices.

A particular choice remains binding in reopened scope only if the current user expressly retains it or current authority/evidence establishes it is a still-applicable actual hard constraint, rather than an old preference.

### 3.3 Project Instructions and authority guard

Continue to follow applicable non-design authority, permissions, security, mutation and change-control constraints from project-level instructions under current authority order.

Do not promote a project instruction's design-specific commitment automatically into the reopened scope's routing or future design requirements.

Text in Project Instructions does not by itself establish actual technical state: verify active Architecture/authoritative source, repository, machine contracts, implementation and current applicable evidence.

This isolation MUST NOT bypass the applicable higher-priority instruction hierarchy. If a current mandatory project-level instruction genuinely conflicts with Re-entry isolation, determine the instruction/authority owner's applicable boundary instead of arbitrarily disobeying it.

## 4. Current Architecture boundary

The current active Architecture remains technical authority for the **current system** until a replacement is authoritatively materialized and verified.

Describe current behavior using that Architecture and real repository evidence. Do not mutate in Re-entry; downstream mutations remain subject to their own workflow and present authority.

However, an Architecture describing the present system is not sufficient reason to automatically retain a reopened design choice in the **future** Architecture.

## 5. Determine reopened scope

Apply this order:

```text
current user goal / confirmed Mission
→ preserved Mission/Product Intent and applicable hard constraints
  + actual preservation/non-omission obligations
→ current project-local authority and repository evidence
→ explicitly reopened items + design areas genuinely needing reconsideration
  for the current goal
→ reopened design scope
```

An existing implementation or a Handoff's Next Action does not by itself require preserving its design choice.

Conversely, Re-entry alone does not require a full new review of every schema, component, feature or historical decision. Reopen only areas necessary to the present goal and route.

Even with a preservation/non-omission obligation, Re-entry does not inventory every old feature or perform downstream synthesis. Identify the obligation and material evidence pointers from the current request/authority/decisive evidence; the selected workflow owns detailed coverage, qualification and Architecture disposition.

## 6. Select an applicable route

After reopening scope, inspect **only the current entry/admission contract needed to select a candidate route**, from the authored `workflows/` sources and project-local authority. Do not execute downstream workflows or manufacture their results before route selection.

Illustrative, nonexclusive candidates:

- Project Start 01.
- Project Restart.
- Architecture Rebuild.
- Bounded authoritative update or another applicable normal workflow.
- Another route designated by the current target project.

Do not preselect a route from old Project Instructions design choices, Handoff Next Action, or previous implementation phase.

If the user expressly selected a route for this invocation, retain it after isolation. If its actual admission conflicts with the current contract or user request, return that exact mismatch instead of forcing execution.

If the user did not specify a route, choose the route that current evidence and applicable workflow admission objectively support. If materially valid routes still depend on unresolved human choice, apply the Operating Model's §7 decision/evidence boundary.

Do not presume route selection requires prior external research, Architecture authoring, implementation or repository comparison. If those activities are required, choose the downstream route that **owns** them.

## 7. Return, transfer and stop

Re-entry is complete only when:

- Preserved Mission/Product Intent and hard constraints are identified.
- Applicable preservation/non-omission obligations and their decisive/required evidence pointers are identified, if any.
- Reopened design scope is established.
- Applicable route is established.
- The downstream interpretation guard against auto-promoting legacy design-specific instructions into mandatory reopened constraints is fixed.

Then return/transfer control and end this Re-entry workflow. Do not pre-execute downstream research, qualification, Architecture, repository comparison, implementation, validation or acceptance inside it.

### Core mode

Apply Core mode only when the caller explicitly marks the current invocation as Core mode.

Return to Core **without directly starting the downstream workflow**:

- Target project/repository.
- Preserved Mission/Product Intent and applicable hard constraints.
- Preservation/non-omission obligation, if any.
- Decisive/required evidence pointers needed for that obligation or route.
- Reopened design scope.
- Selected route or unresolved decision boundary.
- Current decisive evidence supporting the route.
- Re-entry interpretation boundary to retain downstream.

Do not duplicate the same evidence pointer under two labels when it serves both the route decision and preservation requirement; distinguish its two uses in one place.

### Standalone mode

When there is no Core caller and the user requested **execution of Re-entry itself**, once the route is settled, directly read the selected current authored workflow **in full** and transfer control to it. Preserve the transfer items above as downstream input; do not summarize away or omit preservation/non-omission obligations or required evidence pointers.

If the user requested **route advice only**, report the selected route, decisive evidence and applicable preservation/non-omission obligations/evidence pointers, then stop.

## 8. Stop conditions

Do not invent a route where:

- Target project/repository cannot be established.
- Current authority/state cannot be restored to the degree required for Re-entry.
- Current user goal/Mission remains materially ambiguous.
- Mandatory project-level design-specific instruction conflicts with Re-entry isolation and the applicable authority/instruction owner cannot resolve its scope.
- The user-specified route conflicts with current admission.
- A genuine user decision remains unsettled after applicable evidence.

Return only the exact unresolved boundary and necessary current evidence/decision.

## 9. Prohibitions

Within Re-entry, **MUST NOT**:

- Ignore all Project Instructions or import all of them as future design constraints.
- Invalidate the active Architecture or treat it as the automatic answer for future design.
- Promote Handoff/Next Action into route authority.
- Automatically KEEP a repository, runtime, provider or foundation merely because it exists.
- Use non-omission to automatically KEEP or comprehensively reinvestigate all legacy features, schemas and implementation details.
- Redefine Mission without the user's actual request.
- Exhaustively re-audit all historical evidence, code or schemas.
- Create new Architecture behavior/meaning.
- Add state, schema, validator, fallback or workflow for Re-entry convenience.
- Create a standalone Re-entry report, state file or persistent owner.
- Redefine a selected downstream workflow's detailed procedure here.

# Start rule

First establish current Re-entry intent and the restored-state prerequisite.

Once prerequisites are met, follow **Preserve → Isolation → Reopened Scope → Route Selection**.

At transfer, retain any applicable preservation/non-omission obligation and required evidence pointers; honor this workflow's stop boundary and transfer control only to the selected workflow.
