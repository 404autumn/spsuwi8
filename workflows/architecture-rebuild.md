# Architecture Rebuild — Reorganize an Existing Active Architecture

Read this entire workflow before execution. Establish the current target, authority, Mission, scope, evidence, output, and stop boundary.

Use **Architecture Rebuild** only when a project's **active Architecture requires broad structural reorganization** while its established Mission, product scope, repository, and implementation foundation remain valid. This is neither Project Restart nor new-project Architecture authoring. Preserve current normative contracts and verified implementation evidence; keep structural and behavioral changes distinct.

**Other authored owners:** Document Inspection owns document-quality/Architecture inspection; Mid-project Audit owns cumulative implementation evidence when needed; Decision Research owns objectively resolvable uncertainty; Project Restart owns product/foundation/repository re-opening; Authoritative Document Update owns actual document writes, diff review and post-sync verification. Architecture Rebuild MUST NOT redefine their procedures.

Project Start 02 owns Architecture authoring **within the Project Start/Restart lifecycle**. Rebuild alone MUST NOT invoke it, recreate Project Start 01 research or qualification, require a Start template, or invent a new Blueprint obligation.

## 0. Invocation and execution authority

Use Core mode only when the **current caller explicitly invokes Core**. Prior workflow or session state does not imply Core mode. In Core mode, this workflow owns Rebuild-specific semantics and phase boundaries while Core connects the protected caller/return transition without independently deciding workflow admission. At the boundary to any other canonical workflow, return the exact identity, phase, evidence, unresolved obligations and return target to Core. Do not independently invoke a successor workflow.

Without a Core caller, proceed through phases only if the current user's request explicitly covers the entire Architecture Rebuild. Otherwise return the bounded result and next authorized route. This workflow itself does not grant repository write permission.

## 1. Read-only precheck

Directly confirm only what is relevant:

- Selected target project/repository, current main or designated default-branch HEAD.
- Current **active Architecture**, its file/version/blob and the project's active-reference/pointer convention.
- Applicable project-level instructions and repository-designated project-local rules.
- Established Mission, product scope, repository, implementation foundation and Verified Frontier.
- Relevant current Handoff/issue/decision/validation evidence needed for the Rebuild decision.
- Applicable current authored workflow contracts, read completely before invoking them.

Historical Handoffs, prior messages, reports and superseded Architecture versions MUST NOT substitute for the current active source. Precheck is READ ONLY.

### 1.1 Preserve historical Architecture evidence without forcing a second file

Freeze the old active Architecture's exact commit/blob/content identity as the immutable comparison baseline. A Git commit already preserves its historical bytes; do **not** create an extra Architecture file or pointer merely to retain the old text.

Use an isolated work branch to propose a replacement, normally at the **existing authoritative path** with a version/content change. If the target project's actual versioned-file/active-reference contract requires a separate new file and pointer, preserve and use that existing convention instead. Never change the active default-branch Architecture before authorized materialization and post-sync verification.

The reviewed candidate is non-authoritative until the owning project approves and verifies the materialized revision. If the old baseline cannot be recovered reliably or an actual project versioning rule conflicts with the proposed update, report that specific evidence/contract conflict before mutation.

### 1.2 Architecture-only admission

Continue as a Rebuild candidate only if all are true:

1. The current Mission/product scope remain in force.
2. Fundamental product surface/runtime/provider/foundation research does not need restarting.
3. The target repository's retention or replacement is not being re-decided.
4. REFERENCE/BASE/greenfield qualification and implementation foundation are not being reopened.
5. The issue is the Architecture's structure, ownership, duplication, scope or contract organization.

Return **PROJECT_RESTART_REQUIRED** if Project Start 01-level investigation, product/provider/runtime/cost-model reassessment, REFERENCE/BASE/NO_USE requalification, foundation choice, repository replacement or temporary restart comparison is necessary. A large Architecture version increase alone is not Project Restart.

### 1.3 Apply Document Inspection

Apply the complete current **Document Inspection** contract to the **full current active Architecture** as Review Target. Document Inspection is READ ONLY and returns its own verdict, findings and any Frozen Update Scope.

- **NO_CHANGE:** if no independent approved Architecture evolution, material contract drift or other Rebuild-driving evidence exists, stop as NO_REBUILD. Otherwise examine that independent evidence; NO_CHANGE does not negate it.
- **UPDATE_READY:** use only the applicable Frozen Update Scope and separately already-authorized current document changes. If bounded edits/consolidation suffice without a whole-Architecture preservation map, return LOCAL_UPDATE to Authoritative Document Update and stop Rebuild. Continue considering full Rebuild only if broader section/owner changes would otherwise risk contract omission, duplication or meaning drift.
- **BLOCKED_NEEDS_EVIDENCE:** classify the missing owner. Missing current repository/implementation/validation evidence goes to §1.4; objectively researchable external evidence to §1.5. If the active authority or target itself is missing, stop at Precheck.
- **BLOCKED_NEEDS_DECISION:** return NEEDS_DECISION when current authority cannot decide.

Do not implement another Document Inspection in this workflow or create findings merely to justify Rebuild.

### 1.4 Implementation/repository evidence

Document Inspection's minimal repository reality check suffices unless additional verified evidence is **necessary for correctness**, for example:

- Material Architecture-to-implementation drift or an approved Architecture evolution not yet materialized.
- Unclear existing owner of current behavior, state or validation.
- A proposed contract deletion that might invalidate merged required behavior.
- Current Verified Frontier or required validation whose applicability affects Rebuild.

Reuse unchanged valid evidence. If narrow source readback is insufficient, use **Mid-project Audit only for the affected contract/implementation scope**. Do not mandate a full repository audit.

### 1.5 External evidence/decision

Use **Decision Research** for a material technical/product question where current source evidence is insufficient but objective evidence can settle the choice. If materially valid alternatives still require genuine user choice, cost/risk judgment or irreversible approval, return NEEDS_DECISION. An external example never automatically becomes project authority.

## 2. Rebuild admission verdict

Return exactly **one workflow-local verdict**:

| Verdict | Consequence |
| --- | --- |
| **NO_REBUILD** | No qualifying Rebuild need; retain active Architecture; create no Rebuild plan. |
| **LOCAL_UPDATE** | Bounded existing-document change suffices; return frozen applicable update scope to Authoritative Document Update; create no Rebuild plan. |
| **ARCHITECTURE_REBUILD** | Current Mission/product/foundation/repository retained; broad old-to-new contract mapping needed. |
| **PROJECT_RESTART_REQUIRED** | Product, foundation or repository boundary is reopened; route to Project Restart. |
| **NEEDS_EVIDENCE** | Necessary current or external evidence is unavailable. |
| **NEEDS_DECISION** | Material behavior/ownership choice lacks authorized decision. |
| **BLOCKED** | No permitted route to required target, authority or proof; identify exact blocker. |

These verdicts MUST NOT become new global Core states. A change of workflow returns to the caller/Core with evidence, not independent dispatch of the next workflow.

## 3. Freeze the Rebuild baseline

Only for ARCHITECTURE_REBUILD, freeze the exact:

- Old active Architecture path/version/blob and current project HEAD.
- Project-local authority/instructions and established Verified Frontier.
- Relevant approved decision, exception, Architecture evolution, implementation and validation evidence.
- Applicable Document Inspection findings and necessary Mid-project Audit evidence.

The old Architecture stays active and **untouched** until replacement materialization and source verification finish. The replacement's proposed path/version MUST be distinguishable even while it is only an artifact.

Read previous Architecture versions solely to resolve suspected omitted earlier contracts, lineage of authorized evolution, or a necessary comparison of prior versus current meaning. Previous versions never override the active Architecture.

## 4. Rebuild Plan — no mutation

Before authoring, map **all materially changed, moved or removed normative contracts** and behavior-sensitive text against the frozen active Architecture. Do not generate a ceremonial row for unchanged contracts already covered by source identity and actual diff. Preserve proof of any unchanged material obligations that would otherwise be lost by restructuring.

### 4.1 Proposed new structure

Set the intended version/content identity and project-designated authoritative path (a distinct file only when required by local versioning), plus proposed sections/responsibilities. For each owner/section, specify what it owns, excludes and references. MUST NOT create a second authoritative owner for the same meaning.

### 4.2 Old-to-new mapping

Each affected map row MUST identify:

- Old location/contract and its actual currently authoritative meaning.
- New location/owner and **classification**.
- Meaning changed: YES/NO.
- Behavioral impact: NO/APPROVED/REQUIRES DECISION.
- Evidence or decision authority.
- Implementation/validation impact and needed pointer/companion updates, where applicable.

Allowed classifications:

| Classification | Interpretation |
| --- | --- |
| **PRESERVED CONTRACT** | Meaning, behavior and authoritative responsibilities unchanged. |
| **STRUCTURAL MOVE** | Contract or owner placement changes without changing actual behavior. |
| **DELETED DUPLICATION** | Remove duplicate language while retaining one genuine owner. |
| **OBSOLETE RULE DELETION** | Rule was already superseded/invalidated by current applicable authority or approved evolution. Implementation drift alone **cannot** make a valid rule obsolete. |
| **DE-MATERIALIZATION / SCOPE REDUCTION** | Remove unsupported global/canonical/mandatory/user-facing status; preserve necessary internal/local meaning. |
| **BEHAVIORAL CHANGE — APPROVED** | Actual changed execution meaning is already authorized by current owner. |
| **BEHAVIORAL CHANGE — REQUIRES DECISION** | Actual changed execution meaning is not yet authorized. |

A changed item labeled STRUCTURAL MOVE, OBSOLETE RULE DELETION or DE-MATERIALIZATION MUST still report APPROVED or REQUIRES DECISION **behavioral impact** if runtime/state/validation/ownership/user-visible results actually change. A structural label does not erase a behavioral change.

### 4.3 Behavioral boundary

Treat changes in state/transitions, workflows, validation/completion, failure/recovery, persistence authority, actual executor, user flow, required I/O, product surface, runtime, provider or cost ownership as **behavioral**, never as wording-only.

If unapproved behavioral choices affect candidate correctness, **STOP candidate authoring**. Use Decision Research for researchable evidence, or return the genuine human decision boundary.

### 4.4 Plan acceptance

The Rebuild Plan is complete only when:

1. All changed normative/behavior-relevant contracts are mapped without silent omission, and unchanged obligations are preserved by the exact baseline/diff.
2. Structural versus behavioral impact is explicitly classified and any changed behavior authorized.
3. Affected implementation, validation and required companion/pointer synchronization are identified.
4. No hidden Project Restart dependency or unresolved decision blocks candidate correctness.

A complete Plan **does not** authorize repository mutation.

## 5. Replacement Architecture candidate

Only after Plan acceptance, author the **non-authoritative work-branch candidate** using the map as its scope. The existing file path may be edited **on that work branch**, while its old default-branch commit/blob remains the immutable comparison baseline.

For each meaningful section/owner unit, check:

1. Every affected old contract is preserved or explicitly classified, and unchanged required meaning survives in the candidate.
2. PRESERVED CONTRACT, STRUCTURAL MOVE and DELETED DUPLICATION do not silently change meaning or normative strength.
3. No unapproved behavior/authority change, duplicate owner or unexplained contradiction with current implementation evidence has appeared.

Prefer **delete → consolidate → modify/move existing owner → reuse → minimal addition**. Resolve the mapping/root cause before adding state, validators, exception routes or schemas. Source-specific/debug identifiers and implementation conveniences do not automatically become canonical, mandatory or user-visible.

Candidate authoring MUST NOT restart Project Start 01 research, qualify REFERENCE/BASE/NO_USE, initialize a temporary repository/foundation, force repository promotion or invent new Project Start Blueprint duties. Synchronize an already-required project-local Blueprint/companion only when this candidate actually changes its source identity or contract.

**Do not implement** code, schema, workflow, Runtime or validator changes during candidate authoring. Record actual downstream impacts for subsequent Next Task after successful authoritative materialization.

## 6. Candidate inspection and full diff

Before authoritative adoption (the candidate may already be present on an isolated work branch):

1. Submit the **entire work-branch candidate** with stable artifact identity/hash and target project context to **Document Inspection**. The old active Architecture is the authority/comparison baseline; the candidate is not yet normative.
2. Document Inspection returns READ-ONLY findings. For UPDATE_READY, the authorized Rebuild caller applies only its Frozen Update Scope and reinspects the affected meaning. Standalone execution without full Rebuild authorization returns that scope instead of editing it. Avoid unbounded repeated inspection.
3. Final candidate Document Inspection MUST return **NO_CHANGE** before REBUILD_READY.
4. Compare the frozen old Architecture with the complete candidate. Every **materially changed** normative/behavioral difference MUST match a map row and classification. Pure rationale/example adjustments may be unmapped only when execution meaning cannot change.
5. Reject: unmapped old obligation deletion, unmapped new rule, unclassified or mislabeled behavior change, unapproved change, unexplained implementation/validation contradiction, duplicate owner or unjustified global/mandatory/user-facing materialization.
6. Recheck only **relevant drift** after Precheck. Reuse unaffected valid evidence; if current authority/revision drift invalidates the frozen map, reopen the affected mapping rather than the entire audit.

Set **REBUILD_READY** only if the Plan is accepted, final Document Inspection is NO_CHANGE, changed material contract differences are mapped, no unresolved behavioral decision exists, implementation/companion impacts are identified, the work-branch candidate has its version/identity and the historical baseline remains recoverable.

REBUILD_READY **does not** mean repository sync or active Architecture replacement is complete.

## 7. Materialization through Authoritative Document Update

Once REBUILD_READY, **Authoritative Document Update** owns the candidate's actual repository diff review, any necessary correction, authorized review/merge and authoritative post-sync verification. Reuse the matching work-branch candidate already materialized and inspected under §§5–6; do not write the same content again. Rebuild supplies the protected **historical-commit/blob-preservation invariant** and exactly scoped targets.

### 7.1 Required ordered transition

1. Keep the old active Architecture commit/blob recoverable and its default-branch contents unchanged until authorized adoption.
2. Reuse the already inspected matching candidate on its authorized work branch at the existing path or project-required new versioned path. If correction/materialization is still necessary, use Authoritative Document Update's branch-and-diff procedure and re-inspect any affected change before adoption.
3. Read back actual candidate bytes/version and verify the diff and required checks.
4. Update a project-designated active pointer **only if** the actual project contract uses one; synchronize only affected required companions.
5. After authorized review/merge, verify the new active Architecture in the source system. Do not claim successful adoption from a branch write or a candidate's own declaration.

If the project explicitly requires immutable versioned Architecture files, retain the old file unchanged and create the required new file/pointer. Otherwise rely on Git history instead of creating a second authority file or speculative registry.

### 7.2 Handoff data to Authoritative Document Update

Return the frozen historical Architecture commit/path/version/blob as **read-only**, intended active path/version, reviewed complete candidate, affected Rebuild Plan/contract map, necessary pointer/companion targets, approved behavioral changes, implementation/validation impacts and invariant **HISTORICAL_BASELINE_PRESERVED**.

Follow Authoritative Document Update's existing ordered multi-target rule. In Core mode, return to Core at its dispatch boundary rather than directly invoking the next workflow.

### 7.3 Post-sync verification

Confirm in the **actual repository**:

- Historical old Architecture commit/blob remains recoverable.
- Current active Architecture content matches the final inspected candidate at the intended path/version.
- Any project-required active pointer/reference resolves to the new exact version.
- Every required companion or Blueprint source identity matches the active version.
- No required post-sync proof remains unresolved.

Until these pass, the old active Architecture remains authoritative and this workflow cannot claim successful replacement. Do not start downstream implementation in the same Rebuild cycle; return affected implementation/validation work for later Next Task selection.

## 8. Output

Return only results for phases actually reached:

- **Precheck:** target, HEAD, old active Architecture, Architecture-only boundary, Document Inspection verdict, necessary further evidence and one local admission verdict.
- **Rebuild Plan, only ARCHITECTURE_REBUILD:** proposed structure, old-to-new map, behavioral/decision boundaries, implementation/validation impacts and pointer/companion targets.
- **Candidate:** stable work-branch identity, final inspection verdict, affected old-to-new diff audit, unresolved items and REBUILD_READY YES/NO.
- **Materialization, only after sync:** preserved old identity, new active identity, changed files, post-sync proof, remaining implementation impact, Verified Frontier and next route.

A plan, candidate, inspection PASS or file-write acknowledgment does not establish a new active Architecture.

## 9. Stop boundary and execution discipline

Stop and return the exact blocker/owner/evidence/next route on NO_REBUILD, LOCAL_UPDATE, PROJECT_RESTART_REQUIRED, NEEDS_EVIDENCE, NEEDS_DECISION, BLOCKED, unresolved behavioral change, unmapped material candidate difference, an unrecoverable historical baseline, or failed/incomplete authoritative materialization.

Only when the standalone request explicitly covers the whole Rebuild and all applicable admissions are closed MAY it progress through the remaining phases.

Do not duplicate Document Inspection, Mid-project Audit, Project Restart, Project Start 02 or Authoritative Document Update procedures. Do not turn rollback into a new special mode: a meaning-preserving removal is structural, while a real behavior rollback needs the same authorization classification as other behavioral changes. Do not restart a project merely because its Architecture is complex, invent findings for a desired rewrite, repeat unchanged accepted work or demand duplicate approval.
