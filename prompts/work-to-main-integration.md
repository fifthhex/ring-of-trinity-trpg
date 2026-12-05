# RoT: work-to-main integration audit and tree-copy prompt

## Purpose and authority

Use this reusable prompt when integrating the private `work` branch into the local `main` branch of Ring of Trinity RPG. Read the current `AGENTS.md` and `AGENTS.ja.md` first; they take precedence over this operational prompt. Report contradictions between authoritative instructions instead of choosing one silently. Do not treat the presence of this prompt, a prior audit, or a passing test as authorization to switch branches, stage changes, commit, or push.

**Local integration and GitHub publication are separate approval gates.** This workflow covers local integration only. Never push or publish as part of it. Do not change `archive` or `archive-main`.

## Mandatory integration method

- **Always use the tree-copy method.** On `main`, copy the audited `work` tree into the index and create one commit whose only parent is the current `main`. The resulting tree must equal the audited `work` tip tree.
- **Normal merge is prohibited.** Never run `git merge work` or any merge that makes `work` commits reachable from `main`. `work` holds private history that must not be published.
- **Squash merge is prohibited.** Never run `git merge --squash`, with or without `--allow-unrelated-histories`.
- Do not use rebase, cherry-pick, fast-forward, or any other method that imports `work` commits or their ancestry into `main`.

`main` and `work` do not share ancestry: `main` started as an orphan root commit built from an audited tree. A missing merge base is expected and is not an error.

## Decision procedure

1. Identify the **sync point**: the `work` commit whose tree equals the current `main` tree. If none exists, report that and compare the `main` tree with the `work` tip tree directly.
2. Audit the tree difference from `main` to the `work` tip and the complete resulting tree (Phase 2).
3. If the audit passes, return `RECOMMEND TREE COPY`. Otherwise return `BLOCK INTEGRATION` with specific evidence and remediation options. Never hide an issue by renaming, paraphrasing, deleting evidence, or rewriting history.

## Audit interpretation

- Record `PASS`, `NOT VERIFIED`, and `BLOCK` separately. Absence of complete evidence of every creative step is not, by itself, proof of a violation or an automatic reason to block integration; neither is a keyword scan proof of independent creation. Do not convert missing verification into a passing result. State whether the available evidence is sufficient for the decision's scope, and stop affected integration when prohibited reuse is established or reasonably suspected and remains unresolved, or another concrete disqualifying issue exists.
- Only the resulting tree and the new commit's metadata and message become reachable from `main`. Intermediate `work` commits and their messages are not published by a tree copy, so their history is outside the publication scope; a defect that remains in the resulting tree is not.
- Any new integration commit must follow the current commit-message rules.
- Preserve evidence needed for provenance and security investigations. Do not introduce materials from prohibited sources to create or repair content. Follow the independence restrictions in `AGENTS.md`.
- Separate local integration readiness from **GitHub pre-publication** issues (including public credits, attribution placement, public refs, and remote configuration), but never defer a known rights violation or prohibited derivation simply by labeling it a publication issue.

## Phase 1: read-only preflight

1. Read both AGENTS files and report any conflict with this prompt.
2. Check current branch, working tree and index, `main`, `work`, relevant refs, hooks, and remote/fetch/push/refspec configuration. Preserve unrelated changes and do not switch branches, stage, fetch, or modify refs/configuration during the audit. A dirty repository is not permission to clean or stash it; stop before execution unless the owner supplies an explicitly scoped alternative.
3. Capture the full SHA of both tips, the `main` tree, the `work` tip tree, the sync point, and the list of `work` commits after the sync point. Treat these as audit **fixed points**. Verify any owner-supplied expectations; stop on a mismatch rather than resetting to them. If the `main` tree already equals the `work` tip tree, report that no integration is needed and stop without creating an empty commit.
4. Record the expected resulting tree, which is the `work` tip tree, and the changed, added, and deleted paths between the `main` tree and it.
5. If relying on previous audit logs, verify that they exist and identify the same commits, trees and relevant configuration. Reuse only checks whose evidence still applies; repeat missing or invalidated checks. Preserve `NOT VERIFIED` findings. Remote state that cannot be checked without authorized network access remains explicitly unverified.

Suggested read-only commands (adapt to the actual environment):

```sh
git status --porcelain=v1
git branch --show-current
git rev-parse main work main^{tree} work^{tree}
git log --format='%H %T' work          # find the commit whose tree equals main^{tree}
git log --oneline <sync-point>..work
git diff --name-status main work
git diff --stat main work
git for-each-ref --format='%(refname) %(objectname)'
git remote
git config --name-only --get-regexp '^(push\.|remote\.|branch\.)'
```

Inspect remote URL, credentials, refspecs, fetch/mirror settings, and branch configuration locally, and redact protected identity values and credentials before any tool output or report. Do not print raw `git remote -v` or identity-bearing configuration. Owner-approved public names remain valid in their approved roles; matching a Git username alone is not grounds to reject them.

## Phase 2: tree-copy audit

1. Inspect every changed, added, and deleted path between the `main` tree and the `work` tip tree. Do not sample.
2. Check the complete resulting tree for file composition, modes, symlinks, submodules, LFS pointers, and external dependencies. An unavailable required object or payload is `NOT VERIFIED`, not inspected content.
3. Check RoT independence/provenance rules, licensing and attribution, secrets, personal information, prohibited assets, references to nonredistributable local materials, and relevant tests. Evaluate licenses by content type, use Japanese-authoritative policy documents as specified in AGENTS, and preserve exact required SRD attribution. Distinguish automated checks from human/provenance verification.
4. Assess the changes against approved design specifications, preserving intentional RoT departures from reference systems. Identify the verification limits and any owner decision still required instead of issuing an unconditional pass.
5. Use temporary directories outside the repository for any builds or tests. Remove only disposable temporary artifacts after confirming that no required evidence will be lost.

## Phase 3: report and stop

Report:

- `RECOMMEND TREE COPY` or `BLOCK INTEGRATION`. If a recommendation still depends on an owner decision, label it conditional with `OWNER DECISION REQUIRED` and identify the condition.
- Full `main`/`work` SHAs, both trees, the sync point, the `work` commits after it, and worktree/index state.
- Coverage: changed paths, checks performed, tests, and limitations.
- Findings with evidence and `NOT VERIFIED` items. Keep protected information out of the report.
- A draft commit message for the integration commit.
- Separate **GitHub pre-publication checklist** of unresolved rights (including B/X-derived names and numbers), exact SRD attribution and its placement in deliverables, public names/credits and their permission scope, art/logos/fonts, remote and refs, provenance matters, and references to nonredistributable local audit/source materials. This is a handoff, not a publication pass or permission to defer a known violation.
- Explicit statement that no commit, push, fetch, rebase, reset, staging, or history rewrite was performed.

**STOP. Do not integrate based solely on the audit recommendation.** Obtain the owner's explicit authorization for the integration commit.

## Phase 4: execute only after separate explicit authorization

This phase is **not authorized** by a request to run the audit. Execute it only after the owner has expressly approved the specific integration, branch tips, and resulting commit.

1. Recheck the starting branch, clean index/worktree, and exact fixed-point SHAs; stop if they differ. Preserve `archive`, `archive-main`, and unrelated refs.
2. Prepare a fresh message file and validate that exact file against current AGENTS requirements before using it, including ASCII/LF, imperative subject, explanatory body, and exactly one required AI attribution trailer with a verified identity. Use installed hooks normally; do not invent identity values, modify global Git configuration, disable hooks, or use `--no-verify`.
3. Switch to `main` and copy the tree:

   ```sh
   git switch main
   git checkout work -- .
   git diff --name-only --diff-filter=D main work   # paths deleted in work
   git rm -- <each path listed above>
   git diff --cached --quiet work                   # must succeed: index equals the work tree
   git commit -F <message-file>
   ```

   Do not add unrelated changes or change methods. If the index does not equal the `work` tree, stop before committing.
4. If a hook failure or unexpected condition occurs, stop and report the actual branch and index/worktree state; do not silently resolve, retry a failed hook by bypassing it, roll back, rewrite history, or create an extra commit. If the expected commit was not created, do not report success.
5. Verify that HEAD on `main` is the new commit with a compliant message, that its only parent is the recorded original `main`, that its tree equals the audited `work` tip tree, and that `git merge-base main work` still finds no common ancestor. Verify worktree/index cleanliness, unchanged `work` and archive refs, hook results, applicable tests, and `git diff --check <original-main> main`.
6. **Return to `work`.** Switch back with `git switch work` only when no in-progress operation remains and the worktree/index are clean; do not stash, clean, reset or discard anything to make the switch possible. If the switch fails, stay where you are and report the state. After switching, confirm that the `main`, `work`, and archive refs are unchanged from step 5. Do not update `work` to `main`.
7. Report the new commit and parent SHAs, tree equality, the absence of imported `work` ancestry, worktree/index state, message validation, hooks and tests, the final current branch, remaining issues, and the absence of push/publication. **Stop after verification. Never push.** GitHub publication requires a separate pre-publication audit and explicit owner approval.

## Project-specific safeguards

- `work` is the private development branch with full history; `main` is the public branch built by tree copies; `archive` and `archive-main` are private historical preservation.
- Only `main` may be pushed under the repository policy (`refs/heads/main:refs/heads/main` with `--no-tags`), and even that requires separate approval.
- Follow the current AGENTS restrictions on prohibited source reuse, Git identity, hooks, licensing, and commit permissions. This prompt grants no exception to those restrictions.
