---
title: 'The GitHub repository, the workspace and the plugin''s clone carry the PostQuality name'
type: 'chore'
ticket: '156'
created: '2026-12-08'
status: done
route: 'full'
route_source: 'auto'
review: ''
review_source: ''
lenses_ran: []
review_loop_iteration: 0
context: []
baseline_revision: '765aa1ad37435843e0bc3075fd77ee65c949c892'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Story 154 renamed the plugin, but the GitHub repository and the folders on disk still say `post-quality-manager`. The owner renames the repository to `vincentheimann/postquality-plugin`, the clone to `postquality-plugin\` and the workspace to `C:\Git\PostQuality\`. Both repositories' records and agent commands must follow.

**Approach:** This build is hitl step 1: two draft PRs, one per repository, each pushed before the rename. Every listed line gets the new address or folder. Steps 2–7 belong to the owner and the coordinating session (Design Notes).

**Decisions (owner, 2026-12-08):**
1. The coordinator removes the archive clone's three allow rules that name the old address, at step 3.
2. The archive keeps its names: both the folder and the GitHub repository stay `post-quality-manager-archive`.
3. The ignored leftover folder `post-quality-manager/` in the clone was deleted today by the coordinator. It is confirmed gone. `.gitignore` L18 stays.
4. The website's own rename is a separate story, filed separately. This chore's site PR goes first.
5. The three links the zip ships stay as they are, together with their test and the harness exemption. A separate follow-up ticket covers them.
6. No new allow rules for read-only `gh` commands.

## Boundaries & Constraints

**Always:**
- Edit only the lines in the Code Map, with the Edit tool.
- Until step 3, push and open PRs at the current address: `git push https://github.com/vincentheimann/post-quality-manager.git <branch>` and `--repo vincentheimann/post-quality-manager`. The new address answers only after step 2, and the allow rules name only the old one until step 3.
- Commit with `docs:`, `test:` or `chore:` only, so release-please cuts no release.

**Never:**
- Touch `postquality/`, `src/`, `tests/js/` or the code of `release-header-harness.php` (only its comments change).
- Change anything Design Notes keeps, or anything outside the two repositories: allow rules, `origin`, folders, the project store, `.secrets\`, the root CLAUDE.md and README.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Old link after step 2 | One of the three links in the 4.0.9 zip (repository, releases, new issue) | 301 to the new address, then 200 | A 404 means a repository took the old name: stop and tell the owner |
| Agent push after step 3 | `git push https://github.com/vincentheimann/postquality-plugin.git <b>`, then `gh pr create --repo vincentheimann/postquality-plugin` | No permission prompt | A prompt means a rule was not changed; the coordinator fixes it |
| Cost-copy check with no arguments | The site clone beside `postquality-plugin\`, after step 5 | `NO PROBLEMS` | Before step 5 it reports `..\postquality-plugin\…` not found, which is expected. The build passes the paths explicitly |

</frozen-after-approval>

## Code Map

Line numbers are checked against `091d420`; `<new>` = `vincentheimann/postquality-plugin`.

**Plugin repository, the commands (criterion 2):**
- `AGENTS.md`:
  - L13: the push URL becomes `https://github.com/<new>.git`, and `gh pr create` takes `--repo <new>`.
  - L40: `--repo <new>`.
  - L4, the managed block's header: append "Hand edit 2026-12-08 (chore 156, approved in its plan): the push URL and the two `--repo` lines name `<new>`, replacing story 154's line that the GitHub addresses keep `post-quality-manager` (the initiative folder still does); keep them on the next refresh."
- `_bmad/custom/bmad-build.toml` L22: the push URL and `--repo`.
- `.claude/skills/lcm/SKILL.md` L17–18: `--repo <new>`.
- `memory/local-verification.md` L24: `gh release download … --repo <new>`.

**Plugin repository, the links and records (criterion 3):**
- `README.md` L50 (releases/latest) and L58 (issues/new/choose).
- `.github/ISSUE_TEMPLATE/config.yml` L4.
- `docs/policies/support.md` L7, L9 and L19. Its "Last updated" date stays, because no term changes.
- `docs/distribution.md` L118: `github.com/<new>` (`post-quality-manager` until chore 156).
- `docs/brand.md` L133 becomes two rows:
  - The GitHub repository and the clone's folder: `postquality-plugin`, `github.com/<new>`. Note: owner, 2026-12-08, chore 156; the old address redirects only while no repository on the account takes that name.
  - The kept names: `package.json`, the initiative folder and `project_name` keep `post-quality-manager`; the archive keeps `post-quality-manager-archive` (owner, 2026-12-08).
- `docs/adr/0019-…`:
  - After L4, add `- Amended: 2026-12-08 (repository and clone folder renamed, see the Decision)`.
  - Under L28, add an italic amendment in ADR 0014's form: the owner renamed the repository `<new>` and its clone's folder `postquality-plugin` (chore 156); the `package.json` name keeps the old name.
- `memory/naming.md` L11:
  - The repository leaves the kept list.
  - Add: since chore 156 (owner, 2026-12-08) the repository is `<new>`, cloned as `postquality-plugin\`. GitHub redirects `vincentheimann/post-quality-manager`, which the 4.0.9 zip's links use, only while no repository on the account takes that name. Never give a repository that name again.
- `memory/delivery-pipeline.md` L66: append "Renamed `<new>` in chore 156 (owner, 2026-12-08); the old address redirects (`memory/naming.md`)."
- `memory/workspace-layout.md`:
  - L3, L8 and L9: `C:\Git\PostQuality\` and `postquality-plugin\` (repository `<new>`), each marked once "until chore 156" with the old name, and the template path. Drop "which keeps its name".
  - L13: `postquality-plugin\`, plus decisions 1 and 2.
- `memory/bmad-setup.md` L8: `postquality-plugin\` (`post-quality-manager\` until chore 156).
- `memory/MEMORY.md` L7: mirror workspace-layout's new description.
- `tests/harness/release-header-harness.php` L31–32 and the L211 comment: the old address is the one mention allowed, because the 4.0.9 zip's links use it and GitHub redirects it since chore 156.

**Site repository (`bebf262`):**
- `_config.yml` L19: `github_release_url` becomes `https://github.com/<new>/releases/latest`. It drives the Download buttons in `docs.md` L44 and `index.html` L96.
- `support.md` L12, L14 and L24: the same three links. Its body from L8 on equals `docs/policies/support.md` from L3 on (checked).
- `README.md` L19, the drift note: `postquality/readme.txt` replaces `post-quality-manager/readme.txt`, and the defaults assume `../postquality-plugin/`.
- `_tools/check_cost_copy.py`:
  - L10, the docstring: the same paths as the README.
  - L20: `PLUGIN = SITE.parent / "postquality-plugin"`.
  - L24: `PLUGIN / "postquality" / "readme.txt"`. This default has been broken since story 154: today a run with no arguments fails, and a run with the right `--readme` prints `NO PROBLEMS`.

## Tasks & Acceptance

**Execution:**
- [ ] Plugin repository, on this branch:
  - `docs: agents push to and query vincentheimann/postquality-plugin` (the commands)
  - `docs: links and records name the renamed repository and folders`
  - `test: the release-header harness explains the old address it allows`
  - Push, open the draft PR and wait for CI green. Criteria 2 and 3.
- [ ] Site repository, branch `chore/plugin-repo-renamed` from `main` fetched by URL:
  - One `chore:` commit.
  - Push with `git push https://github.com/vincentheimann/postquality.com.git <b>`.
  - Open with `gh pr create --repo vincentheimann/postquality.com --draft`. The body says it merges after the plugin PR. Criteria 5 and 6.
- [ ] Record the commits, the PR links and the Verification results in Implementation Notes, then hand over.

**Acceptance Criteria:** the ticket's criteria 1–6, Given/When/Then as written there. Each one's check, and who runs it:
- AC1. Owner: step 2. Coordinator, at steps 3 and 7:
  - `git ls-remote` on both addresses shows the same `main`.
  - `gh repo view <new>` works.
  - `gh api repos/<new>/rulesets` lists both rulesets.
  - `gh release list --repo <new>` lists the releases.
  - `curl -sI` on the three shipped links matches the matrix.
- AC2:
  - Build: the Verification greps.
  - Coordinator: the rules and `git remote set-url` at step 3, then `git remote -v` and `git fetch origin`.
  - The first push after step 3 shows no prompt.
- AC3:
  - Build: the greps, plus a read of the ADR amendment and the `naming.md` rule.
  - Coordinator: `curl -sI` on the new links after step 2.
- AC4: owner and coordinator at steps 6–7, outside this build.
- AC5:
  - Build: the site grep and the body diff.
  - Coordinator: the live buttons and links after step 4.
- AC6:
  - Build: the check run with explicit paths, and the docstring and README naming the same paths.
  - Coordinator at step 7: a run with no arguments prints `NO PROBLEMS`.

## Implementation Notes

The build ran by hand from the workspace root (owner rule 2026-10-16): the skill was rendered once and followed step by step; subagents stand in for the skill's dispatches.

An Opus 5.5 subagent planned this for the coordinating session. At plan time, the ticket's six open questions became dated Decision lines, on the owner's word of 2026-12-08. That follows story 154's precedent (7501e20), not Ticket resolution's "never write to a ticket file".

**Approval (owner, 2026-12-08):** "approve and continue"; the plan is kept whole despite its size.

**Build (2026-12-08):**
- Built by the implementer subagent (Opus 5.5) in the plugin clone on `chore/156-repo-and-folders-renamed`, checked out at the remote's 765aa1a (the baseline), and in the site clone on `chore/plugin-repo-renamed` from `main` fetched by URL (bebf262). bmad-build rendered once more and step 03 followed by hand. The same deviation as story 154: step 03 says "no push", and the coordinator's brief has the implementer push and open both draft PRs. Step 04 (review) is the coordinator's, so the status stays `in-progress` until then, as story 154's did.
- Plugin commits: d0de2fc `docs: agents push to and query vincentheimann/postquality-plugin`, 0e6fca0 `docs: links and records name the renamed repository and folders`, 2929f1e `test: the release-header harness explains the old address it allows`, then this `chore(tickets)` record. Draft PR: https://github.com/vincentheimann/post-quality-manager/pull/63.
- Site commit: aea9a77 `chore: links and the cost-copy check follow the renamed plugin repository` (4 files). Draft PR: https://github.com/vincentheimann/postquality.com/pull/19; its body says it merges after #63 and after the GitHub rename.
- The ticket's two decision lines name the follow-ups by id: story 157 (postquality.com carries the PostQuality name) and chore 158 (the shipped links name the renamed GitHub repository), both filed in PR #62, which merged during this build (on `main` as 71896b0 and 824d6b8); this branch does not carry them, and the PR shows no conflict.
- Deviations from the plan, each small:
  - `docs/brand.md`: the dated note sits in the Surface column of the new row; the kept row's example is `initiative-post-quality-manager`, since the old address is no longer a kept name.
  - `memory/workspace-layout.md` L13 states decision 1 as what step 3 does before this chore merges, since the rules are removed after this build.
  - The harness's comment grew by one line, so the `str_replace` exemption is now L213 (its comment L212).
- Verification (2026-12-08):
  - Grep 1 (`vincentheimann/post-quality-manager`, history excluded): exactly the expected hits: `postquality/readme.txt` L51 and L80, `src/dashboard/feedback.js` L34, `tests/js/dashboard-feedback.test.js` L285, the harness's `str_replace` (L213), the `-archive` lines (`MEMORY.md` L18, `delivery-pipeline.md` L67, `workspace-layout.md` L13), `delivery-pipeline.md` L66 and the redirect rule in `naming.md` L11.
  - Grep 2 (`post-quality-manager` in the records): every hit is a kept name (the initiative folder and `project_name`, the old slug and zips up to 4.0.8, story 154's notes, the archive, the directory-preview inputs, Row 10's label and search string) or dated "until chore 156".
  - `git diff --stat 765aa1a -- postquality src tests/js package.json CHANGELOG.md PORTFOLIO.md docs/release-notes _bmad/config.toml`: empty; against the branch base 091d420, `postquality/` and `src/` show no change.
  - `php -l tests/harness/release-header-harness.php`: no syntax errors (PHP 8.3.32). Harness loop: all 27 files exit 0 (release-header 43 passed, 0 failed). No JS touched, so `node --check` and `npm run test:unit` were left to CI.
  - Read back: ADR 0019's `Amended:` line and its italic amendment under the Decision's kept-names bullet; `naming.md`'s rule that no repository on the account takes the old name again.
  - Site: `git grep -n post-quality-manager` is empty; the support page from L8 equals `docs/policies/support.md` from L3 on this branch (no diff); `python -I _tools/check_cost_copy.py --source ../post-quality-manager/docs/cost-example.md --readme ../post-quality-manager/postquality/readme.txt` prints `NO PROBLEMS`; with no arguments it prints `PROBLEM: C:\Git\Post Quality\postquality-plugin\docs\cost-example.md not found`, matrix row 3's expected state before step 5.
  - `gh pr checks 63` on 2929f1e: the four checks pass (Build admin app, PHP lint and harness sweep, Plugin Check, Free build Plugin Check). The site repository has no CI.
  - Matrix audit (step 03): rows 1 and 2 run only after steps 2 and 3 (coordinator, AC1 and AC2); row 3 is half run here (explicit paths and the expected failure) and finishes at step 7.

**Review and hitl steps 2–4 (2026-12-08):**
- Review (step 04, the coordinator's): the coordinating session read both diffs, plugin #63 and site postquality.com#19, before the rename. No findings. Only addresses, folder names and records change; nothing under `postquality/` or `src/`.
- Step 2 (owner, through Claude in Chrome): the repository is renamed `postquality-plugin` on GitHub. GitHub showed "postquality-plugin is available", no redirect notice and no other dialog. The archive repository was not touched.
- Step 3 (coordinator):
  - The three allow rules (the push URL, `gh pr create --repo`, `gh release edit --repo`) name the new address in the workspace's and the plugin clone's local settings.
  - The archive clone's three rules are removed (owner's word, Decision 1).
  - The plugin clone's `origin` is `https://github.com/vincentheimann/postquality-plugin.git`.
  - Checks:
    - `git ls-remote` returns the same `main` on the new and the old address.
    - `gh repo view` shows the repository public, not archived.
    - `gh release list` shows v4.0.9 as Latest.
    - `curl -sIL` on the old repository address, its `/releases` and its `/releases/latest`: 301, then 200; `/releases/latest` goes on to the v4.0.9 tag.
    - The old `/issues/new/choose`: 301 to the new address, then 302 to GitHub's sign-in for a signed-out visitor.
    - Together these cover the three links the 4.0.9 zip ships (`readme.txt` L51 and L80, `feedback.js` L34); none answers 404 (matrix row 1).
- Step 4 (owner): #63 merged, then postquality.com#19.
- AC5, the repository side (2026-12-08): the site's `main`, fetched by URL, is cd786a9, the merge of #19 (aea9a77).
  - `_config.yml` L19 sets `github_release_url` to `https://github.com/vincentheimann/postquality-plugin/releases/latest`; the Download buttons print it (`docs.md` L44, `index.html` L96).
  - `git grep post-quality-manager` on it is empty.
  - The support page from L8 equals `docs/policies/support.md` from L3 on the plugin's `main` (40d391c): no diff, 17 lines each. Its three GitHub links (L12, L14, L24) name the new address.
  - The live buttons and links stay the coordinator's check.
- Steps 5–7 are recorded below. The owner said done on 2026-12-08.
- Status `built` (bmad-build step 05, after the review), set with `tickets.py mark`, as story 154's plan was at 047a969 with its release-day steps still open. `done` stays the owner's.

**Hitl steps 5–7 (2026-12-08):**
- Step 3 sitting, two checks not recorded above: `gh api repos/vincentheimann/postquality-plugin/rulesets` lists both rulesets, active; the first push and `gh pr create` at the new address ran without a permission prompt (AC1, AC2).
- Step 5 (owner): ran the prepared script with VS Code closed. The workspace is `C:\Git\PostQuality`, the clone `postquality-plugin\`; `postquality.com\` and `post-quality-manager-archive\` moved with it.
- Step 6 (the same script, plus the coordinator before it):
  - Claude's project store moved to the key `c--Git-PostQuality`.
  - `.secrets\pqm-site.sh` and `.secrets\ssh_config` name `C:/Git/PostQuality/`, and every file those path lines name exists. One comment line in `ssh_config` still named the old path after the script; the coordinator corrected it.
  - The `pqm-site.sh` allow rule in the plugin clone's and the archive clone's `settings.local.json` names `/c/Git/PostQuality/`.
  - The workspace's and the plugin clone's settings carry the three allow rules at the new address; the archive clone's carry none.
  - The workspace's `CLAUDE.md` and `README.md` name the new folders; the old names appear only in CLAUDE.md's "before:" clause.
- Step 7 (a new session started from `C:\Git\PostQuality`), AC4:
  - The session loaded its project memory (the MEMORY index and notes).
  - The session-start ritual ran from inside `postquality-plugin\`: `memory/MEMORY.md` and `memory/lessons.md` are present, and `tickets.py status _bmad-output/backlog` answered.
  - `git remote get-url origin` is `https://github.com/vincentheimann/postquality-plugin.git`; `git fetch origin` succeeded with `main` up to date at 1b0c4e2.
  - `git worktree list` shows only the main worktree in both clones; the site clone's `origin` is unchanged.
  - `sh .secrets/pqm-site.sh 'echo reachable'`, by its absolute path, answered `reachable` (exit 0) with no path given at run time.
  - The one file the repository reads through `../.secrets/` (`anthropic-key.txt`) is found.
- Step 7, AC6: in the site clone, `python -I _tools/check_cost_copy.py` with no arguments printed `NO PROBLEMS` (exit 0), so matrix row 3 is closed.
- Deviation: the checks were run by the coordinating session by hand from the workspace root (sessions run from there; BMad skills are not registered); the records were written by a Sonnet subagent.
- Left:
  - The owner's done word for chore 156: given on 2026-12-08.
  - The owner deletes `C:\Git\rename-postquality-folders.ps1`.
  - The agent-local memory notes' relative folder mentions are tidied outside the repository.

## Plan Change Log

## Review Triage Log

The coordinator's review, 2026-12-08 (#63 and postquality.com#19, read before the rename): no findings.

## Design Notes

**What stays, and why:**
- The three shipped links, their unit test and the harness exemption (`str_replace`) stay as they are (decision 5). Plugin code is frozen during the WordPress.org review, and the redirect keeps them working.
- The `package.json` name stays, because release-please's branch is keyed to it.
- These keep `post-quality-manager`, because history cites them: `project_name` and the `initiative-post-quality-manager` folder.
- Story 154's old-slug text stays: `bin/zip.js`, CONTRIBUTING, `.gitignore`, `docs/local-verification.md` and `directory-preview-harness.php`.
- History stays as written: CHANGELOG, `docs/release-notes/`, `_bmad-output/` (this plan and the ticket's Notes aside), the ADR texts, `PORTFOLIO.md`, `memory/lessons.md`, and the archive and 2026-11-11 lines.
- The site's own name copy is left to the website story.
- Release-please takes compare links from the run's repository, so the next CHANGELOG entry gets the new address by itself.

**Handover (ticket hitl):**
- Step 2, owner: rename the repository.
- Step 3, coordinator:
  - Update the allow rules (push URL, `gh pr create`, `gh release edit`) in the workspace's and the clone's local settings.
  - Remove the archive clone's three rules.
  - Set `origin` to the new address, in the plugin clone only.
  - Run the AC1 checks.
- Step 4, owner: merge the plugin PR, then the site PR.
- Step 5, owner: close all sessions, then rename both folders.
- Step 6, owner or a session outside the workspace: update the project store, the agent-local memory, `.secrets\pqm-site.sh` and `ssh_config`, the local settings' path rules, and the root CLAUDE.md and README.
- Step 7: from a new session, run the checks for AC4 and AC6.

**Skipped:**
- A harness row that bans the old address: add one if it drifts back.
- A local Jekyll build: the buttons print `site.github_release_url` verbatim.

## Verification

**Commands:**
- `git grep -n "vincentheimann/post-quality-manager" -- . ':(exclude)_bmad-output' ':(exclude)CHANGELOG.md' ':(exclude)PORTFOLIO.md' ':(exclude)docs/release-notes' ':(exclude)memory/lessons.md'` -- expected: only these hits:
  - `postquality/readme.txt` L51 and L80.
  - `src/dashboard/feedback.js` L34 and its test L285.
  - The harness's `str_replace`.
  - The `-archive` lines.
  - `delivery-pipeline.md` L66, the 2026-11-11 record.
  - The redirect rule in `naming.md`.
- `git grep -n "post-quality-manager" -- AGENTS.md README.md .github .claude/skills _bmad/custom memory docs/brand.md docs/distribution.md docs/policies tests/harness ':(exclude)memory/lessons.md'` -- expected: every hit is either kept (Design Notes) or a dated "until chore 156".
- `git diff --stat FETCH_HEAD -- postquality src tests/js package.json CHANGELOG.md PORTFOLIO.md docs/release-notes _bmad/config.toml` -- expected: empty.
- `php -l tests/harness/release-header-harness.php`, then the harness loop -- expected: all green.
- `gh pr checks <n> --repo vincentheimann/post-quality-manager` -- expected: the four checks green.
- Site:
  - `git grep -n post-quality-manager` -- expected: empty.
  - `diff <(sed -n '8,$p' support.md) <(sed -n '3,$p' ../post-quality-manager/docs/policies/support.md)` -- expected: empty.
  - `python -I _tools/check_cost_copy.py --source ../post-quality-manager/docs/cost-example.md --readme ../post-quality-manager/postquality/readme.txt` -- expected: `NO PROBLEMS`.
