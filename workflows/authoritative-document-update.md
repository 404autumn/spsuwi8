Before execution, read this prompt in full and re-establish the execution contract for the current step.

Do not carry forward a previous session's, prompt's, or task's tool choice, execution procedure or output/write path by default. Preserve those choices only when this current contract explicitly requires them; otherwise, follow its present route, authoritative source, target and verification boundary.

Invoke this workflow **only** when the current user request or authorized caller selects Authoritative Document Update. An entry condition belonging to some other workflow does not automatically start that other workflow.

## Core invocation

Apply Core mode only when the **current caller** explicitly identifies this invocation as Core mode. Neither a previous session nor a workflow sequence establishes it. In Core mode, complete the procedure and verification below, then return results and evidence to Core without directly invoking another workflow.

With no Core caller, standalone execution stops after post-sync verification unless the current user request expressly includes execution of a separate subsequent workflow.

An authorized Cloud agent MAY prepare or edit a scoped **work-branch candidate**, inspect it and submit a PR for Architecture or other authoritative documents. Its work and transfer do **not** grant authoritative-branch write, merge, reviewer approval or contract acceptance. An actually authorized maintainer or verified Core/Host integration must inspect the final candidate, complete applicable validation and materialize/merge it through the owning project's permitted route, then verify the authoritative source after synchronization.

When the current executor has target write permission and task authority, use its direct path. Otherwise use an authorized execution subject for the candidate and the project/provider-authorized integration path for final adoption. Local file or Cloud agent access by itself is not permission to change the authoritative baseline; do not invent an additional user approval where existing authority already covers the exact effect.

When one update request covers several targets/changes, establish their order in Precheck; complete each target's update **and its actual diff review** before moving to the next. Do not perform independent authoritative updates in parallel.

## 1. Precheck

Directly establish:

- Current active authoritative document and source (or verified absence for authorized first materialization), and the exact accessible selected project binding and permissions under Operating Model §2.4.
- For GitHub/Local Git: current authoritative branch/HEAD and working baseline. For an ordinary local folder: canonical root, exact relevant project-relative path(s), existing bytes/content digest or observed absence, and actual authority; no Git prerequisite.
- Target document's current version/path.
- Relevant stale documents, branch drift, unmaterialized changes or conflict.
- The already-confirmed purpose and minimum update scope from current request/decisions.

Use already identified/confirmed changes as the update scope. **Do not reopen or expand the decision in Precheck**: determine whether those changes apply to current source and repository state. "Authorized change" here means a change already established by current request/prior confirmed decision, not a demand for another approval step.

Read only directly affected existing contracts and their authoritative owners.

If the objective is achievable by changing, consolidating or reusing an existing contract, do not add a new rule, owner or structure.

Distinguish internal provenance, source-specific parameters and join/debug identifiers from cross-domain canonical or user-facing meanings. A value needed internally does **not** thereby become a global concept, canonical identity, schema field, mandatory output or user-visible item.

Even where an authorized scope includes a new data item/field/identifier/schema/abstraction/component/policy, materialize only the meaning actually needed in the owning authoritative source.

Prefer the smallest valid existing-contract modification/consolidation/reuse. If the active source, target file or write location is unclear, investigate only as much as needed to bind the confirmed scope.

Do not absorb unrelated findings into the current change. Report a nonblocking useful finding as a separate follow-up, and stop an affected change only where an actual blocker prevents application/verification.

If authoritative source, target or authorized scope still cannot be established after necessary checks, do not begin mutation; report the exact unknown and prerequisite.

## 2. Update the document

- For Git-backed projects, do not directly edit GitHub `main` or the project-designated Local Git authoritative baseline branch. Materialize the scoped candidate on an authorized separate work branch, against the current file/blob or Local Git working state. Inspect its actual repository diff under §3; an unmaterialized text draft alone is not that diff. If a Git target has no initial HEAD, do not bypass its first-commit/bootstrap contract.
- For an ordinary local folder, preserve the actual affected before-state and reviewed candidate, and inspect the proposed content difference before active adoption. Use existing nonactive project-local candidate paths only where the project requires them. Apply the authorized final content through native file tools under §4; reread and inspect the actual before/after difference under §§3, 5. No branch, commit, synthetic revision, staging repository or new version-control engine is required. If meaningful drift, unsafe path or missing authority prevents an exact update, stop rather than overwrite. Preserve unrelated user files; use existing supported backup/recovery mechanisms only as applicable.
- Modify, consolidate or remove existing wording **within authorized scope**; materialize only necessary contractual meaning in its existing owner.
- Do not leave two competing old/new contracts and append a second definition.
- Do not add unrelated material, improvised rules or unnecessary documentation.
- Synchronize related pointers, versions and hashes **only where contractually required** for this change.
- Where a content hash is required, settle the target document's final content/version and calculate that identity **before** updating its dependent pointer.

## 3. Inspect actual diff

Review actual diff against the baseline bound in Precheck. For ordinary folders, inspect the reviewed candidate against the actual captured before-state and complete actual diff inspection after native materialization; the planned diff alone cannot establish the effect. Check for:

- Changes outside authorized scope.
- Omissions or altered meaning.
- Unintended additions/deletions.
- Duplicate or surviving obsolete contract.
- Conflicting authority or creation of a second owner.
- Unnecessary promotion of internal-only meaning into canonical/mandatory/user-facing scope.
- Contradictions with other active Architecture sections.
- Ambiguous applicability, exceptions or stop boundary.
- Unnecessary execution steps, states, branches or exceptions.
- Explanatory text, formatting or repetition that does not improve execution by the model.
- Duplicate rule/responsibility spread across sections.
- Repeated approval/check/validation/stop gates preventing normal progress without independent justification.
- Whether simpler resolution was considered in this order: **delete → consolidate → modify existing contract/owner → reuse → minimum necessary addition**.
- Whether the actual execution contract, procedure, scope, evidence, acceptance and stop meaning are clearer than decorative prose.

Do not mechanically convert every semantic judgment into a deterministic rule. Keep necessary judgment but remove ambiguity that materially affects execution.

Simplification MUST NOT remove required authority/security boundaries, approval of irreversible action, required validation or actual evidence.

Remove/correct any change **made in this task** outside the authorized scope and recheck its diff. Do not absorb, revert or otherwise change unrelated pre-existing work. If such pre-existing work conflicts with the required update or defeats its verification, report the impact and do not force the affected update.

All related actual diff must conform to approved scope and active contract before reporting completion.

## 4. Materialize final content and authoritative source

- Establish one **reviewed final text content baseline** from the §3-inspected candidate. If its actual content already matches that baseline, **reuse the existing candidate; do not write the same text a second time**. Correct only affected candidate content and re-inspect its changed diff before acceptance.
- Materialize necessary reviewed text **directly** in the bound project path, **not** by uploading/attaching a separately generated user-facing artifact as the authoritative write source. GitHub uses the current blob SHA and work branch; Local Git uses its current file/index/working tree and work branch; an ordinary folder uses its actual confined native file path and current observed before-state, rechecked before writing. Do not delete, overwrite, stash or reset unrelated local work. For a Core ordinary-folder invocation use actual authorized native file effects; retain root and applicable `fileEvidence` before/after observations and readback as supported by the installed route. Do not invoke a Git-only protected effect with a folder target or claim Core grants permission/independently verifies all workflow evidence.
- When a user-facing file/artifact is separately required, generate it from the same final baseline. User-facing document creation is not a reason to forbid repository materialization where the request/contract requires it.
- The repository-text materialization restriction applies to using a separately produced user artifact as a file-transfer source **for the repository text document**. It is not a blanket prohibition on legitimate image, binary asset or source-code imports.
- Reread the created/updated project file and verify equality with final content. For Git-backed targets then use the project's authorized review/merge or Local Git materialization process; synchronize a remote only where required. For ordinary folders, verify the final actual native file effect and diff against the observed preimage; no artificial Git adoption.

Immediately before GitHub review/merge, verify current `main` HEAD; immediately before Local Git application, verify its designated baseline and relevant working tree; immediately before ordinary-folder application, verify the same selected root and relevant before-state. Reconcile uncertain effects before any retry.

If drift after Precheck changes the affected authoritative source or update contract, re-evaluate the relevant current diff/consistency; do not ritualistically repeat completed checks for unaffected drift.

## 5. Verify post-sync

A successful native file, GitHub/Local Git write or merge response **does not alone prove completion**.

Check the final selected project's:

- Updated authoritative document.
- Required dependent pointer documents.
- Applicable paths, versions and hashes.
- Exact blob/content or key section invariants as relevant.

The final project text MUST match the reviewed final content baseline. If there is a user-facing artifact, its text must match the same baseline.

When merged, recheck the actual authoritative branch (`main` or project-designated Local Git branch) and confirm its active pointer identifies the new final version.

Report only the approved scope and actual changed files, diff/validation performed and directly affected contractual consistency evidence. If there is no relevant out-of-scope follow-up, invent none.

Where missing project access, direct write authority or tool limitation prevents authoritative materialization, do not claim the authoritative source was updated. Deliver the achievable final content/diff and separately identify the still-unperformed file/repository write, applicable adoption and verification. A Git work-branch candidate awaiting its required adoption is not active authority.
