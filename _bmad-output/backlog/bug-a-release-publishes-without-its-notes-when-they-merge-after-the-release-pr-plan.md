---
title: 'Bug 136 — a release publishes with its notes, or stays a draft'
type: 'bugfix'
ticket: '136'
created: '2026-12-08'
status: 'draft'
route: 'full'
route_source: 'auto'
review: ''
review_source: ''
lenses_ran: []
review_loop_iteration: 0
context: ['{project-root}/memory/delivery-pipeline.md']
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** `release.yml`'s publish step reads `docs/release-notes/<version>.md` only from the checkout of the tag, and it skips a missing file without a word. So notes merged after the release PR never reach the release: 4.0.3, 4.0.4 and 4.0.6 went out without them and were completed by hand (`gh release edit`).

**Approach:** The publish step settles the notes before it attaches anything: the tag's file, else main's file as it is when the step runs (read through the GitHub API), else an error that names the file and says to re-run the failed job once the notes are on main. The release then stays a draft with no zip, and the `wporg` job never starts. The log says where the notes came from. Row 9 of the release-header harness pins these lines and their order. This is the owner's decision of 2026-11-18 (ticket Notes).

## Boundaries & Constraints

**Always:**
- Only CI, harness and docs change. Nothing under `postquality/`, `src/` or `bin/` changes, because of the code freeze during the WordPress.org review.
- Values reach the script only through `env` or the runner's own variables, never through `${{ }}` inside `run:`.
- When both copies exist, the tag's file wins. The body stays as today: release-please's text, one blank line, then the notes.
- Commits use the types `ci`, `test`, `docs` and `chore` only. A `fix:` commit would open a release PR during the freeze.

**Never:**
- No change to the `release-please` job, to the `package` steps before the publish step, or to the `wporg` job. Row 12 stays as it is, and green.
- The publish step keeps its name, its `if` and its `env`, which Row 9 pins.
- No new occurrence of the word "secrets", comments included: Row 12 counts every one in the file.
- None of the options the ticket rejected: no polling for the notes, no check on the release PR, no notes committed into release-please's branch.
- The agent triggers no workflow and creates no tag, release, secret or environment.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Notes in the tag | `<v>.md` merged before the release PR | The body is the changelog plus the tag's file. The log says "from the tag". | none |
| Notes merged after the release PR | The file is on main only when the step runs (the 4.0.3, 4.0.4 and 4.0.6 race) | The body is the changelog plus main's file, the same bytes as from a tag. The log says "from main". | none |
| Notes in both, main edited since | The file is in the tag, and a newer copy is on main | The tag's file is used. | none |
| Notes nowhere | The file is in neither | Nothing is attached, edited or published. The release stays a draft with its tag and no zip, and `wporg` is skipped. | The step goes red. An `::error::` line names the file and says to merge it to main, then re-run the failed job. |
| Re-run after the notes merge | The failed run; the file is now on main | One Freemius deployment ("already on Freemius"), one Free asset (`--clobber`), the notes once in the body, and the release published. `wporg` re-runs as a dependent and waits for the owner's approval. | none |
| Main unreadable | The API answers with an error other than 404 (a 5xx, a rate limit) | The same as "Notes nowhere", fail closed. `gh`'s own error line comes above the message. | Re-run the failed job. |
| No re-run possible | Past 30 days, or a later version is already on Freemius (`duplicate_plugin_version`) | The owner publishes by hand, notes included (`/release` step 5), then deploys to the listing by a dispatch. | owner step |
| Manual dispatch | No release | The publish step is skipped, as today. | none |

</frozen-after-approval>

## Code Map

- `.github/workflows/release.yml`
  - L296–322 is the publish step. The defect: `if [ -f "$NOTES" ]` (L313) comes after the upload (L310) and skips silently.
  - Settle the notes above L308, with `set -euo pipefail` as the other steps have.
  - Main's copy: `gh api -H 'Accept: application/vnd.github.raw+json' "repos/$GITHUB_REPOSITORY/contents/$NOTES?ref=main"`. `GH_TOKEN` is already in the step, and `package` has `contents: write`.
  - Header L19–25: add the notes rule and the re-run.
  - Untouched: L1–18, L26–295, and the `wporg` job (L324–382). The checkout (L90–92) stays the tag's.
- `tests/harness/release-header-harness.php`, Row 9 (L195–209) and its docblock (L23–25).
  - `$publish` (L201–205) ends at the next `\n      - `. Today that is the `wporg` job's first step, so the slice also holds that job's head. End it at the job's end as well, before pinning lines in it.
  - Pin exact trimmed lines with `in_array`, as Row 12 does: `set -euo pipefail`, the tag test, the main fetch, the error line and its `exit 1`, and the unconditional append.
  - Pin the order: the notes are settled before `gh release upload` and before `gh release edit`.
- `.claude/skills/release/SKILL.md`
  - Step 3 (L12) says "when present". Replace that with: notes merged late are read from main; with none, the job fails, and the fix is to merge them and re-run.
  - Step 5 (L14): the log line and the re-run. The hand publish is only for a run that a re-run cannot fix.
- `memory/delivery-pipeline.md`: L13 and L20 ("when present"). L14 gets the rule, the three releases it hit, and the facts below, dated. `memory/MEMORY.md` L18 gets one clause. L55 stays: it is still true, and story 131 edits it.
- Facts read on 2026-12-08, for memory:
  - On a 404, `gh api` (2.95.0) exits 1 and writes GitHub's JSON error to stdout. So use the copy only when `gh` exits 0. On success the raw reply equals the file byte for byte (checked on 4.0.9.md).
  - GitHub's re-run docs: "When you re-run failed jobs or a specific job, GitHub also re-runs the jobs that depend on them." Jobs that are not re-run keep their outputs. Re-runs are possible up to 30 days after the run, at most 50 times.

## Tasks & Acceptance

**Execution:**
- [ ] `.github/workflows/release.yml` -- the publish step and the header paragraph -- criteria 1–4.
- [ ] `tests/harness/release-header-harness.php` -- Row 9's new checks, each red on today's step -- criterion 5.
- [ ] `.claude/skills/release/SKILL.md` -- steps 3 and 5 -- the ticket's handoff.
- [ ] `memory/delivery-pipeline.md`, `memory/MEMORY.md` -- the rule and the facts -- durable facts.

**Acceptance Criteria:**
- Given this PR, when the harness sweep runs (CI's `php` job on 8.1 and 8.3, and locally on 8.3), then every harness is green. Each new Row 9 check goes red when its line on a copy of the file is put back as it is on `main`, one edit per check.
- Given the step extracted from the committed file and run in Git Bash with `gh` stubbed, when the three cases run, then:
  - tag gives the tag's notes;
  - main only gives main's notes;
  - nowhere gives exit 1 with the message, and no `gh release upload` or `edit` call.

  A second run of the last case, with the file now "on main", makes one upload and one edit, with the notes once.
- Given the diff, `git diff --stat main -- postquality src bin` is empty, and the `wporg` job's lines are unchanged.
- This build ends the plan `built`. The bug is `done` once a real release has published with its notes and no hand edit (Manual checks).

## Implementation Notes

- The session runs from the workspace root, so the workflow is applied by hand, subagents in place of the skill's dispatches. An Opus subagent ran the plan phase in the worktree `wt-136-release-notes` and stopped at the checkpoint.

## Plan Change Log

## Review Triage Log

## Design Notes

**The step's head, as a sketch.** The implementer finalises the wording. The existing lines follow, with `cat "$FILE"` unconditional.

```bash
set -euo pipefail
FILE="$NOTES"
if [ -f "$FILE" ]; then echo "Release notes: $NOTES from $TAG"
elif gh api -H 'Accept: application/vnd.github.raw+json' "repos/$GITHUB_REPOSITORY/contents/$NOTES?ref=main" > "$RUNNER_TEMP/notes.md"; then
  FILE="$RUNNER_TEMP/notes.md"; echo "Release notes: $NOTES from main (merged after the release PR)"
else echo "::error::$NOTES is in neither $TAG nor main, so the release stays a draft: merge it to main, then re-run the failed job"; exit 1; fi
```

**The re-run (the ticket's open question, settled by reading the job).**
- "Re-run failed jobs" runs the whole `package` job again, plus its dependents. The release-please job's outputs are kept.
- Each step before the publish step ran before, and a re-run repeats it with the same outcome:
  - The zip is rebuilt from the same tag, and its artifacts are overwritten (`overwrite: true`).
  - The Freemius step finds the version as the newest deployment and uploads nothing (L182–184). 3.10.2's re-run showed this (story 58).
  - The Free build is fetched from that same deployment and checked again.
  - The publish step uploads with `--clobber`.
- Since the notes are now settled before the upload, a failed run leaves the draft untouched. Its body holds no notes, so the re-run appends them once.
- One limit: Freemius's lookup sees only the newest deployment. Once a later version is on Freemius, the re-run stops on Freemius's refusal (matrix row "No re-run possible").

**The listing (story 96).** A release without notes cannot reach the `wporg` job:
- On a push, the job needs `needs.package.result == 'success'`, and the publish step is the last step of `package`.
- On a dispatch, the plan step refuses a draft ("not a published stable release").

Both are Row 12's lines, unchanged. After the re-run, `wporg` runs again as a dependent and waits for the owner's approval in `wordpress-org`. It stays in plan mode until the slug is set. Only a release published by hand could go out without notes and reach the listing by a dispatch (Open Question 3).

**Collisions with story 131 (sequencing).**
- This PR touches:
  - `release.yml` L19–25 (the header's publish paragraph) and L296–322 (the publish step's comment and script; its name, `if` and `env` stay);
  - the harness docblock L23–25 and Row 9 (L195–209);
  - `/release` steps 3 and 5;
  - `memory/delivery-pipeline.md` L13, L14 and L20, and `memory/MEMORY.md` L18.
- Story 131 edits the Free-check step (L239–285), and probably the header's L11–17, `/release` step 8, memory L55 and a new harness row.
- No shared hunk is expected, except textually in the header and in MEMORY.md L18.
- 136 merges first. Story 131 then starts a fresh branch from the new `main` and cherry-picks its commits; it never force-pushes.

**Records.**
- No ADR: the rule is the owner's decision of 2026-11-18 in the ticket's Notes, and it is reversible workflow logic. Memory and `/release` carry it.
- No `docs/release-notes/unreleased.md` line: nothing that sites meet changes.
- `docs/distribution.md` stays as it is: its release order does not mention the notes.

**Skipped:**
- A helper script with a behaviour harness (Open Question 1).
- Counting an empty notes file as missing: add it when an empty file ever ships.
- A CI check on release PRs: they run no CI (ticket Notes).

**Unverified until a real run:**
- The `gh api` read with the job's token on the runner.
- Whether GitHub re-runs the `wporg` job, which was skipped after a red `package`, as a dependent. The docs say dependents are re-run, but do not mention skipped ones.

## Open Questions

1. **How criterion 5's checks are made.** `release.yml` runs on no pull request, so CI can only read its text.
   - **A (recommended):**
     - Text pins in Row 9 (the exact lines and their order), each red on today's step.
     - Plus the stubbed run of the extracted step at build, recorded in Implementation Notes.
     - This is story 96's way: Row 12, its 16 stubbed cases, and its review's row 18. It needs the least code and stays inside the boundary.
   - **B:** move the notes logic into a script that the step calls, and add a harness that runs it on the three cases.
     - CI then checks the behaviour.
     - But it adds a script, under `.github/` (in `bin/` it would break the boundary).
     - And the step's glue (the API call, the order) would still be pinned only as text.
2. **How criteria 3 and 4 are shown without a real release** (the ticket's own open question).
   - **A (recommended):**
     - At build: the stubbed run, nowhere first, then the re-run with the file on main.
     - In production they show only if a release ever misses its notes. Then the owner merges the notes and re-runs the failed job, and the coordinator records it.
   - **B:** at the next real release, the owner merges the notes PR on purpose after the publish step has failed, to see criteria 3 and 4 live.
     - This proves them.
     - But it holds the first release after the directory's approval as a draft for a while, its `wporg` job too.
   - **Not offered: a dispatch against a test tag.**
     - The publish step runs only on a release.
     - A dispatch path that publishes would weaken story 96's guards and create a tag and a release.
     - A published version number is never reused.
3. **A release the owner publishes by hand** (`/release` step 5's fallback) could go out without notes, then reach the listing by a dispatch.
   - **A (recommended):** no change to the `wporg` job.
     - `/release` step 5 says that a hand publish carries the notes.
     - The hand publish is the fallback only when a re-run cannot fix the run.
     - The dispatch is the owner's own act, and the owner approves it. Row 12 stays untouched.
   - **B:** the `wporg` plan step also refuses a release whose body lacks the text of the notes file.
     - That puts a second copy of the notes rule in another job.
     - Row 12 has to grow.
     - The `wporg` job would become a second place where this PR and story 131 can collide.

## Verification

**Commands:**
- `uv run --no-project --with pyyaml python -I -c "import yaml; yaml.safe_load(open('.github/workflows/release.yml', encoding='utf-8'))"` -- expected: no error.
- `uvx --from actionlint-py actionlint .github/workflows/release.yml` -- expected: no finding. The shellcheck integration stays off, as in story 96.
- `php -l tests/harness/release-header-harness.php`, then `for f in tests/harness/*.php; do php "$f" || break; done` -- expected: all green.
- The stubbed run of the publish step (second acceptance criterion), in the scratchpad -- expected: as stated there.
- `git diff --stat main -- postquality src bin` -- expected: empty. `git diff main -- .github/workflows/release.yml` -- expected: hunks in L19–25 and the publish step only.
- `uv run _bmad/method/scripts/tickets.py --project-root . status _bmad-output/backlog` -- expected: exit 0.
- `npm run test:unit` is not run: no JavaScript changes.

**Manual checks (hitl, the owner's):**
- At the first release after the merge: the publish step's log says where the notes came from, the published body ends with the notes, and nobody edits it by hand. In practice this is the first release after the directory's approval, the signal of `/prioritize` 2026-12-08. Then the bug is `done`.
- Only if a release ever fails on missing notes:
  - the owner merges the notes;
  - the owner re-runs the failed job (the agent re-runs nothing without the owner's go);
  - the owner approves the `wporg` job;
  - the coordinator records criteria 3 and 4.
