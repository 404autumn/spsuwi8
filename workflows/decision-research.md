Read this entire prompt before execution and re-establish its execution contract for the current step.

Do not inherit a previous session's, prompt's, or task's execution method, tool selection, or output/write path by default.

Carry forward such choices only where this prompt expressly requires it. Otherwise, follow its current route, authoritative source, output/write target, and verification boundary.

## Core invocation

Apply Core mode only when the caller explicitly identifies the **current invocation** as Core mode. Do not infer it from a prior session or workflow sequence.

In Core mode, follow the evidence-check order and research criteria below without alteration. For one decision-research cycle, examine the evidence required by the current decision and report separately whether:

- The evidence converges on a sufficiently supported answer within current authority.
- Materializing the answer requires an authoritative document sync.
- Materially valid alternatives or human authority remain after research.
- Required evidence is pending an external result already dispatched.
- No currently permitted evidence route can establish a conclusion.

Research MUST NOT force a single answer. If the evidence leaves a human product, scope, cost, risk trade-off, or authorization decision, preserve that fact and the material differences among the alternatives.

After reporting the one research cycle in Core mode, return control to Core. Do not start another workflow or repeat the same research within this invocation.

When no Core caller is specified, report the standalone result and stop. A conclusion that authoritative sync is needed, or that another workflow's entry conditions are met, does not itself authorize starting that workflow. Only when the current user request explicitly includes executing a subsequent workflow may the executor freshly read and execute that workflow's current contract.

Before concluding that external research is needed or starting it, complete the current `OPERATING_MODEL.md` §7 Decision/Evidence Closure contract. This workflow does not redefine the required evidence set, routing applicability, or full-read requirements: the current Operating Model and project-local routing source own those meanings.

A caller, agent, or preceding workflow's assertion that the same decision's existing evidence was already checked does not waive the present evidence-closure cycle. Avoid only the duplicate full reads that the current Operating Model recognizes as complete reads of the same current artifact within the same cycle.

While existing-evidence coverage is incomplete, do not conclude that external research is necessary, existing evidence is missing/insufficient, or no permitted evidence route can resolve the question. Continue the same decision/dependency and directly read the remaining required evidence. If a required current source cannot be read, preserve its exact unavailable/stale boundary.

If existing evidence sufficiently answers the question, do not initiate external research. If a gap remains after evidence closure, investigate **only the exact remaining gap**, in the following order, then report the result. Historical, reference, and donor materials retain their project-local authority/applicability status; do not promote them to the current Architecture or a selected BASE.

1. Official documentation, official repositories, original announcements, and release notes.
2. Actual GitHub repositories, Skills, Plugins, and implementation examples.
3. Recent GitHub issues, PRs, Discussions, and commits.
4. First-hand Reddit usage experience and failure cases.
5. Other developer communities and technical material only where needed.

Apply Operating Model §7 for precise material claim evidence and optional external LLM research or a second opinion. Use a single analysis-only request where user-mediated consultation is useful, verify returned evidence and keep genuine human decisions open until actually decided. Reuse the applicable existing stage report/evidence owner; do not introduce a separate consultation workflow or mandatory approval gate.
