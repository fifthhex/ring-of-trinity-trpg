# RoT: work-to-main integration audit and merge prompt

## Purpose and authority

Use this reusable prompt when integrating the private `work` branch into the local `main` branch of Ring of Trinity RPG. Read the current `AGENTS.md` and `AGENTS.ja.md` first; they take precedence over this operational prompt. Report contradictions between authoritative instructions instead of choosing one silently. Do not treat the presence of this prompt, a prior audit, or a passing test as authorization to switch branches, stage changes, merge, commit, or push.

**Local integration and GitHub publication are separate approval gates.** This workflow covers local integration only. Never push or publish as part of it. Do not change `archive`.

## Decision procedure

1. **Prefer a normal merge.** Inspect every commit that would become newly reachable from `main` through a normal merge. For each commit, examine the complete file tree as it existed at that commit, not merely the changed files or the final tip. Examine commit metadata and messages, file contents, paths, deletions, permissions, dependencies, licenses, provenance, confidentiality, and consistency. If the full normal-merge scope is acceptable, return `RECOMMEND NORMAL MERGE`.
2. **If normal merge fails, evaluate squash merge.** Separately inspect the exact resulting file tree and the history that would remain reachable from `main` after squash. Identify which findings would actually be avoided and which would remain, including findings in existing `main` history. The resulting content must have no prohibited derivation, rights defect, secrets, or serious unresolved concern. Squashing cannot cure a defect that remains in the final files or in reachable history. If this scope passes, return `RECOMMEND SQUASH MERGE`.
3. **Otherwise stop.** If neither mode passes, return `BLOCK INTEGRATION` with specific evidence and remediation options. Never hide an issue by renaming, paraphrasing, deleting evidence, or rewriting history.

## Audit interpretation

- Record `PASS`, `NOT VERIFIED`, and `BLOCK` separately. Absence of complete evidence of every creative step is not, by itself, proof of a violation or an automatic reason to block integration; neither is a keyword scan proof of independent creation. Do not convert missing verification into a passing result. State whether the available evidence is sufficient for the decision's scope, and stop affected integration when prohibited reuse is established or reasonably suspected and remains unresolved, or another concrete disqualifying issue exists.
- An intermediate functional inconsistency that was corrected in a later commit does not automatically disqualify normal merge. Record the defect, its correcting commit, and its significance. Historical secrets, prohibited reuse, and other defects intrinsic to publishing that historical state require separate treatment.
- Report historical commit-message mismatches and any required owner decision on retrospective application. Record an exception only when its approval and exact scope can be verified; do not carry an exception from an earlier integration into a new one automatically. Do not rewrite old commits merely because of a formatting mismatch. Any new integration commit must follow the current rules.
- Preserve evidence needed for provenance and security investigations. Do not introduce materials from prohibited sources to create or repair content. Follow the independence restrictions in `AGENTS.md`.
- Separate local integration readiness from **GitHub pre-publication** issues (including public credits, attribution placement, public refs, and remote configuration), but never defer a known rights violation or prohibited derivation simply by labeling it a publication issue.

## Phase 1: read-only preflight

1. Read both AGENTS files and report any conflict with this prompt.
2. Check current branch, working tree and index, `main`, `work`, all merge bases, both commit differences, relevant refs, hooks, and remote/fetch/push/refspec configuration. Explicitly check `archive` ancestry and shared history with both branches. Preserve unrelated changes and do not switch branches, stage, fetch, or modify refs/configuration during the audit. A dirty repository is not permission to clean or stash it; stop before execution unless the owner supplies an explicitly scoped alternative.
3. Capture the full SHA of both tips, all merge bases, the archive tip when present, and the count/list of commits newly reachable under normal merge. Treat these as audit **fixed points**. Verify any owner-supplied expectations; stop on a mismatch rather than resetting to them. Do not assume the branches exist, share ancestry, or still have the same tips as a previous audit. Report missing refs or multiple merge bases explicitly. If no commits would be added and no integration is needed, report that fact and stop without creating an empty commit.
4. Check whether the proposed normal merge would have conflicts and record the expected resulting tree. Do not modify the repository's index, working tree, refs, or object database to find out; use genuinely read-only Git inspection or an isolated temporary copy outside the repository. Inspect commands before running them: a command such as `git merge-tree --write-tree` writes objects even though it does not update the working tree. Do not invent a conflict resolution or audit an unapproved resolution as the intended result.
5. If relying on previous audit logs, verify that they exist and identify the same commits, trees and relevant configuration. Reuse only checks whose evidence still applies; repeat missing or invalidated checks. Preserve `NOT VERIFIED` findings. Remote state that cannot be checked without unauthorized network access remains explicitly unverified.

Suggested read-only commands (adapt to the actual environment):

```sh
git status --porcelain=v1
git branch --show-current
git rev-parse main
git rev-parse work
git merge-base --all main work
git rev-list --count main..work
git rev-list --reverse main..work
git rev-list --count work..main
git rev-list --reverse work..main
git for-each-ref --format='%(refname) %(objectname)'
git merge-base --all archive main
git merge-base --all archive work
git log --graph --oneline --decorate --all -n 80
git remote
git config --name-only --get-regexp '^(push\.|remote\.|branch\.)'
```

The graph display is orientation only, not a substitute for the complete commit list. Run archive-specific commands only if that ref exists; distinguish a missing ref from unrelated histories. Inspect remote URL, credentials, refspecs, fetch/mirror settings, and branch configuration locally, and redact protected identity values and credentials before any tool output or report. Do not print raw `git remote -v` or identity-bearing configuration. Owner-approved public names remain valid in their approved roles; matching a Git username alone is not grounds to reject them.

## Phase 2: normal-merge audit

1. Enumerate **all** newly reachable commits. Do not sample.
2. For each commit, enumerate its **complete** file tree (for example, `git ls-tree -r -z --full-tree <commit>`), inspect all contents and relevant metadata, and assess the tree as a whole. Deduplicate identical blobs by object ID, but do not skip per-commit file composition, links, dependency, license, and configuration checks. Account for modes, symlinks, submodules, LFS pointers and external dependencies when present; an unavailable required object or payload is `NOT VERIFIED`, not inspected content. Do not follow links outside an isolated audit directory or execute unreviewed code merely to obtain test results.
3. Examine changes and deletions across commit transitions, including content that no longer exists at `work` tip and changes relative to each parent of merge commits. Inspect commit messages and author/committer metadata without exposing private identity values in reports. Identify existing `main` history that remains reachable and any relevant existing findings; those findings do not disappear through either integration mode.
4. Check RoT independence/provenance rules, licensing and attribution, secrets, personal information, prohibited assets, code/data correctness, and relevant tests. Evaluate licenses by content type, use Japanese-authoritative policy documents as specified in AGENTS, and preserve exact required SRD attribution. Inspect each historical state with its own configuration, dependencies, scripts, inputs and generated artifacts; do not substitute current tooling for the historical state. Record test failures separately from environment failures and check generated equality independently of a command's exit status. Use temporary directories outside the repository for historical builds/tests. Preserve audit manifests, logs and investigation evidence outside the public repository; remove only disposable temporary artifacts after confirming that no required evidence will be lost. Distinguish automated checks from human/provenance verification.
5. Assess the expected merged result and any conflicts against approved design specifications, preserving intentional RoT departures from reference systems. A normal merge is recommended only if no disqualifying issue remains; explicitly identify the verification limits and any owner decision still required instead of issuing an unconditional pass.

## Phase 3: squash fallback (only if needed)

1. State the precise reason normal merge did not pass.
2. Determine the actual resulting squash tree **without performing a merge in the working repository**. Do not assume it equals `work` unless ancestry and merge semantics establish that fact.
3. Audit the complete resulting tree for independence, licensing, confidential data, and consistency.
4. Audit the existing `main` history and the actual publication reachability implications of other branches, tags, private refs, previous pushes and remote/refspec configuration. Determine which history would remain after squash and which refs are outside the authorized publication scope. A squash commit does not import `work` ancestry merely by squashing, but it also cannot erase previously published history. Do not fetch, push, change refs or contact a remote as an implicit part of this audit; report unavailable remote-state evidence as `NOT VERIFIED` and leave verification for an authorized publication audit.
5. Recommend squash only when its independent audit passes; otherwise block integration.

## Phase 4: report and stop

Report:

- `RECOMMEND NORMAL MERGE`, `RECOMMEND SQUASH MERGE`, or `BLOCK INTEGRATION`.
- If a recommendation still depends on an owner decision, label it conditional with `OWNER DECISION REQUIRED` and identify the condition; do not present it as an unconditional pass or execution authorization.
- Full `main`/`work` SHA, merge base, commit counts, worktree/index state.
- Coverage: number of commits, historical trees, unique blobs, tests and limitations.
- Per-commit tree inventories and results, findings with evidence, corrected intermediate defects, historical-message exceptions and their exact approval scope, and `NOT VERIFIED` items. Keep protected information out of the report and preserve necessary supporting evidence outside the public repository.
- Why the selected mode passes and why any fallback was needed.
- Separate **GitHub pre-publication checklist** of unresolved rights (including B/X-derived names and numbers), exact SRD attribution and its placement in deliverables, public names/credits and their permission scope, art/logos/fonts, remote and refs, provenance matters, and references to nonredistributable local audit/source materials. This is a handoff, not a publication pass or permission to defer a known violation.
- Explicit statement that no merge, commit, push, fetch, rebase, reset, staging, or history rewrite was performed.

**STOP. Do not integrate based solely on the audit recommendation.** Obtain the owner's explicit authorization for the chosen integration and its commit(s).

## Phase 5: execute only after separate explicit authorization

This phase is **not authorized** by a request to run the audit. Execute it only after the owner has expressly approved the specific integration, branch tips, method, and resulting commit.

1. Recheck the owner-authorized starting branch, clean index/worktree, exact fixed-point SHAs, ancestry, expected commit set and relevant configuration; stop if they differ. Preserve `archive` and unrelated refs. Do not create a commit when the audited changes are already integrated.
2. Prepare a fresh message file outside the repository and validate that exact file against current AGENTS requirements before using it, including ASCII/LF, imperative subject, explanatory body, and exactly one required AI attribution trailer with a verified identity. Inspect installed hooks and use them normally; do not invent identity values, modify global Git configuration, disable hooks, or use `--no-verify`. Missing identity settings require the applicable AGENTS procedure.
3. For approved normal merge, switch to `main`, recheck both tips and cleanliness, and use a non-fast-forward merge with the validated message (`git merge --no-ff -F <message-file> work`). For approved squash, use only the separately approved squash workflow, inspect the complete staged result against the audited tree, and create only the authorized commit. Do not add unrelated changes, substitute fast-forward for normal merge, or silently change modes.
4. If a conflict, hook failure or unexpected condition occurs, stop and report the actual branch, index/worktree and merge state; do not silently resolve, retry a failed hook by bypassing it, roll back, rewrite history, or create an extra commit. If the expected integration commit was not created, do not report success.
5. Verify that the current branch is `main` and HEAD is the new authorized integration commit with a compliant message. For normal merge, require exactly two parents: the recorded original `main` first and the audited `work` second, with every audited commit retained. For squash, verify the recorded original `main` as the sole parent and that no `work` ancestry was imported unintentionally. In both cases compare the resulting tree with the **audited expected result**; compare directly with `work` only when ancestry establishes that equality. Verify worktree/index cleanliness, unchanged `work`/`archive` refs, hook results, applicable tests and `git diff --check`. Distinguish an environment failure from a passing test and preserve evidence of any failure.
6. **Return to `work`.** After the verification in step 5, switch back with `git switch work` so that work does not continue on `main`. Switch only when no merge, conflict or other in-progress operation remains and the worktree/index are clean; do not stash, clean, reset or discard anything to make the switch possible. If those conditions are not met or the switch fails, stay where you are and report the actual branch and state. After switching, confirm that the current branch is `work` and that the `main`, `work` and `archive` refs are unchanged from step 5. Do not fast-forward, merge or otherwise update `work` to `main`.
7. Report success or failure, the full new commit and parent SHAs, tree equality, preserved-history checks, worktree/index state, message validation, hooks and tests, the final current branch, remaining issues, and the absence of push/publication. **Stop after verification. Never push.** GitHub publication requires a separate pre-publication audit and explicit owner approval.

## Project-specific safeguards

- `work` is the private development branch; `main` is the local integration branch and eventual public branch; `archive` is private historical preservation.
- Only `main` may be pushed under the repository policy, and even that requires separate approval.
- Follow the current AGENTS restrictions on prohibited source reuse, Git identity, hooks, licensing, and commit permissions. This prompt grants no exception to those restrictions.
