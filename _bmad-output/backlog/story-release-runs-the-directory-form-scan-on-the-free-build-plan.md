---
title: 'Story 131 — a release stops before it publishes when the directory''s scan finds anything in the Free build'
type: 'feature'
ticket: '131'
created: '2026-12-08'
status: 'draft'
route: 'full'
route_source: 'auto'
review: ''
review_source: ''
lenses_ran: []
review_loop_iteration: 0
context: ['{project-root}/memory/delivery-pipeline.md', '{project-root}/docs/distribution.md']
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Freemius re-prints every PHP file of the Free build, and only `release.yml`'s `package` job holds that re-print. CI's two Plugin Check jobs scan trees that keep every comment, so 4.0.0 shipped 32 findings the directory's form showed and CI did not (bug 125).

**Approach:** One step in the `package` job runs WordPress.org's scan on the Free build Freemius generated, after the existing Free build check and before the publish step. A finding stops the job: the release stays a draft with no zip, and the `wporg` job never starts. The log names each finding's file, line and code, and the Plugin Check version. Release-header harness Row 13 pins the step.

## Boundaries & Constraints

**Always:**
- Only CI, harness and docs change. Nothing under `postquality/`, `src/` or `bin/` changes (code freeze during the WordPress.org review). A finding in shipped code is recorded for a ticket, never fixed here.
- Commits use the types `ci`, `test`, `docs` and `chore` only; a `feat:` or `fix:` would open a release PR during the freeze.
- The scan reads the folder the Free build check unzipped. Its slug is that folder's name, `postquality`, the one the `wporg` job requires the listing's slug to be.
- Every `uses:` is pinned by a 40-hex commit.

**Never:**
- No change to the "Check the Free build Freemius generated" script (its comparison with `bin/build-free.php`), the Freemius step and its re-run guard, the publish-last order, or what a red step leaves (a draft, its tag, no zip).
- No change to the `wporg` job; Row 12 (story 96's guards) stays as it is, and green. No new occurrence of the word "secrets" in `release.yml`.
- No change to `ci.yml`'s Plugin Check jobs or their arguments, and no CI `strict` (owner, 2026-11-16).
- The agent triggers no workflow by hand and creates no tag, release, secret or environment; nothing runs against wordpress.org or Freemius.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Clean build | Release run; the scan finds nothing in the Free build | The scan passes; the log shows the Plugin Check version; the release publishes and `wporg` follows, as today | none |
| `ERROR` | A finding of type `ERROR` | The step goes red. Annotations give file, line and code. The publish step is skipped, so the release stays a draft with its tag and no zip, and `wporg` is skipped. The Free build artifact is kept | Fix in the source, ship as the next patch (`/release` step 8) |
| `ERROR_LOW_SEVERITY` only | 4.0.0's case: 32 low-severity findings | As `ERROR` | As `ERROR` |
| `WARNING` only | A warning of severity 6 or more | Per Open Question 1 | Per Open Question 1 |
| Free check red | The existing check fails | The scan does not run; as today | As today |
| Scan cannot run | wp-env, Docker or the Plugin Check download fails | The step goes red, as `ERROR` | Re-run the failed job: Freemius uploads nothing twice, and the scan reruns on the same build |
| Manual dispatch | No release | The scan is skipped, as the Free build check is | none |

</frozen-after-approval>

## Code Map

- `.github/workflows/release.yml` (main f2caffd)
  - L239–285 "Check the Free build Freemius generated": untouched. It unzips into `$RUNNER_TEMP/freemius-free` and asserts the single root `postquality/` (L251–255), so the scan reads `${{ runner.temp }}/freemius-free/postquality`.
  - L287–294 "Upload the Freemius Free build": untouched. The new step goes right after it, before L296 (the publish step's comment), so a red scan keeps the build for reading.
  - L11–17 header paragraph: one sentence on the scan.
  - `wporg` job L324–382: untouched. Its `if` needs `needs.package.result == 'success'` (L330), so a red scan skips it.
- `.github/workflows/ci.yml` L157 and L192: the action pin to reuse, `wordpress/plugin-check-action@10857da14b6c2246d15402b3e69f777edcf8c12e # v1.1.9`. Untouched.
- `tests/harness/release-header-harness.php`
  - Docblock L20–46; Row 9 L195–209 (bug 136 rewrites it: leave it alone); Row 12 L259–341 (story 96's guards: unchanged).
  - New Row 13 after Row 12. Reuse `$release` (L198) and Row 12's slicing: one step per `^      - ` split (L260–263); exact trimmed lines with `in_array` (L280–303).
- Records: `.claude/skills/release/SKILL.md` step 8 (L17); `docs/distribution.md` L108 (Release order); `memory/delivery-pipeline.md` L55; `memory/MEMORY.md` L18; `memory/lifecycle.md` L13 (the action is also used by `release.yml`); `AGENTS.md` L30 (release.yml's order), with a hand-edit note in the marker comment (L4), as stories 96 and 154 did.
- Third-party sources, read 2026-12-08:
  - **WordPress.org** (`WordPress/wordpress.org@002769eddedc48ab04a49e3c01ca8830f56ddb58`, under `plugin-directory/`):
    - `jobs/class-plugin-scan.php` L435–442 is the command, with a 45 s timeout. By L595, only type `ERROR` fails the form.
    - The SVN release scan: `cli/class-import.php` L676–695 sets the version live first, then fires `wporg_plugins_imported`. `jobs/class-plugin-scan.php` L26–60 and L89–151 then scan trunk, the new tags and the stable tag with the same command. `ERROR`s go only to the reviewers' Slack; the email to committers is commented out (L145, "TODO: Enable").
    - `shortcodes/class-upload-handler.php` `process_upload()` L204–571: the form's checks, in order (Open Question 4).
  - **Plugin Check Action** (`WordPress/plugin-check-action@10857da…`, v1.1.9, still the latest):
    - `action.yml` L110–129: wp-env on Docker, latest WordPress. L94–98: the slug is the build directory's folder name. It sets up Node 24 for the rest of the job.
    - `action.yml` L153–157: it installs the latest Plugin Check (there is no version input). L161–166: the "Debugging information" group prints `wp plugin list`, which carries that version. L189: the command.
    - `src/main.ts` L30–49: without `strict`, only `ERROR` fails. With `strict`, any result fails. Each result is annotated with code, file and line.
  - **Plugin Check** (`WordPress/plugin-check@6991fc474cefbc9867470ae272596be4ae9d1cbd`, 2.2.0, the latest):
    - `includes/CLI/Plugin_Check_Command.php` L945–955: the severity filter. L432–440: the exit code is 0 even when it finds something.
    - `includes/Utilities/Plugin_Request_Utility.php` L165–182: `vendor` is ignored by default.

## Tasks & Acceptance

**Execution:**
- [ ] `.github/workflows/release.yml` -- add the step "Scan the Free build as WordPress.org does" after "Upload the Freemius Free build". It has the Free check's `if`, uses the pinned action, and passes `build-dir: ${{ runner.temp }}/freemius-free/postquality`, `categories: plugin_repo`, `exclude-checks: prefixing`, `error-severity: 7`, `warning-severity: 6`, `include-low-severity-errors: true` and the failure input of Open Question 1. It passes no `slug` and no `exclude-directories`. Add a two-line comment naming story 131 and the memory file, plus the header sentence -- criteria 1–3.
- [ ] `tests/harness/release-header-harness.php` -- Row 13 and its docblock lines. Pin that the step:
  - exists once;
  - comes after the Free check and the Free artifact upload, and before the publish step;
  - carries the `if` exactly;
  - has a `uses:` equal to `ci.yml`'s Plugin Check pin;
  - carries exactly the `with:` lines above.

  Each check goes red on a copy with its line altered -- the guard.
- [ ] AC4's proof, as Open Question 3 decides -- criterion 4.
- [ ] Records -- the release skill's step 8 (the log lines, what a red scan means); `docs/distribution.md` L108; `memory/delivery-pipeline.md` L55 and a dated facts line (the scans above, with their SHAs); `memory/MEMORY.md` L18; `memory/lifecycle.md` L13; `AGENTS.md` L30 and its marker note.

**Acceptance Criteria:**
- Given this PR, when the harness sweep runs (CI on 8.1 and 8.3, locally on 8.3), then every harness is green, and Row 12 is unchanged.
- Given the diff, when it is read against main, then:
  - `git diff --stat main -- postquality src bin` is empty;
  - the Free check step, the Freemius step, the publish step and the `wporg` job are byte-identical;
  - `ci.yml` is unchanged at merge.
- Given 4.0.0's and 4.0.9's Free assets, when the scan runs as the step runs it (Open Question 3), then 4.0.0's fails with the 32 findings of bug 125 and 4.0.9's passes, and both logs name the Plugin Check version. If 4.0.9's asset does not pass, its findings go to a ticket and the owner decides before the merge, because a red scan would hold the next release.
- This build ends `built`. The story is `done` after the first release run past the merge shows the scan's version line and its verdict (hitl).

## Implementation Notes

- The session runs from the workspace root, so the workflow is applied by hand, subagents in place of the skill's dispatches. An Opus subagent ran the plan phase in the worktree `wt-131-directory-scan` and stopped at the checkpoint. Two Opus subagents read the third-party sources, which are pinned in the Code Map.
- Sequencing: bug 136 touches `release.yml` too and merges first. 131's build starts on a fresh branch from the new main, cherry-picking this plan's commit; never force-push. The two share no hunk by design, but some sit next to each other:
  - the header: 136 edits L19–25, 131 edits L11–17;
  - the new step sits just above 136's publish step;
  - the harness docblock;
  - `memory/MEMORY.md` L18.
  Resolve these at the replay.

## Plan Change Log

## Review Triage Log

## Design Notes

**What the scan adds beyond today's CI** (read from the sources above):
- **The tree.** Only the release job holds Freemius's re-print. `reprint-comments-harness.php` models two known re-print behaviours on the source; the scan covers any others.
- **The shipped commit and its date.** The release PR runs no CI, and main's pushes skip both Plugin Check jobs (ticket Notes), so the version-bumped tree that ships has no Plugin Check run of its own. Plugin Check can also change between the last PR and the release.
- **Not the arguments.** On the same tree, CI's defaults are stricter than the form's:
  - all categories, `prefixing` included;
  - no severity option, so a low-severity finding stays `ERROR`;
  - the same slug, the folder's name.
- **After approval.** The directory runs this same command on every SVN release, but only once that release is live, and only its reviewers see the `ERROR`s. Nothing at the directory stops a release. Until approval, each patch is re-uploaded through the form (story 38, Q5 A), and the scan's verdict covers the form's.

**The slug.** The step passes the build's folder name, `postquality`. The directory's assigned slug is still `post-quality-manager` (the rename was asked on 2026-12-08). Scanning with that slug gives 322 `ERROR_LOW_SEVERITY` text-domain mismatches and 1 `WARNING` (story 154's run). If the listing ends with another slug, the `wporg` job refuses the build anyway, and the rename is its own ticket.

**A red scan.** It leaves the same state as a red Free check: a draft with its tag, Freemius's pending deployment, `wporg` skipped. A transient failure is re-run. A real finding is fixed in the source and ships as the next patch, after the freeze ends; the drafted version number is never reused.

**Skipped:**
- CI `strict` (owner, 2026-11-16).
- The SVN import's own checks (`Update URI`, `Requires Plugins`): the header carries neither. Add them when it does.

## Open Questions

1. **How the scan runs, and what fails it** (the ticket's first open question).
   - **A (recommended): the pinned action with the form's arguments and `strict: true`.**
     - Fails on everything the form lists: `ERROR`, `ERROR_LOW_SEVERITY`, and `WARNING` of severity 6 or more. That is the ticket's title, "finds anything".
     - About 12 YAML lines, and the pin CI already trusts.
     - It is a separate `uses:` step after the check: an action cannot run inside the check's `run:` script, which the Boundaries keep untouched. The decision of 2026-11-16 put the scan in that step itself.
     - wp-env adds about 2–3 minutes.
   - **B: as A, plus `ignore-warnings: true`.** Fails on the two error types only, exactly as criterion 1 says. Warnings then vanish from the log, and the command is no longer the form's exact one.
   - **C: our own step.**
     - WP-CLI, WordPress and MySQL on the runner run the form's exact command; a parser fails on `ERROR*` and lists warnings without failing.
     - It can sit inside the check step, as decided on 2026-11-16, and it prints the version explicitly.
     - It costs about 40 lines of shell, plus a harness for the parser.
   - Story 154 ran the form's command with `--slug=postquality` on a local Free build of the renamed code, and it found nothing. No one has yet scanned Freemius's re-print of that code; criterion 4's run on 4.0.9 is the first. A and C differ only when a severity-6 warning appears.
2. **Plugin Check version** (the ticket's second open question).
   - **A (recommended): the latest, as the directory and CI's jobs use.**
     - The log's plugin list names it.
     - A release can fail on a check added since the last PR; the same check would turn the next PR red anyway.
   - **B: pinned.** This needs option 1C (the action has no version input), and `/lcm` bumps it. The release then lags what the directory runs.
3. **How criterion 4 is shown.**
   - **A (recommended): a throwaway job in this story's PR.**
     - It runs the same action with the same inputs on v4.0.0's and v4.0.9's Free release assets, downloaded with `gh release download`. v4.0.0's root, `post-quality-manager/`, gives the slug bug 125 scanned with.
     - It is removed before the PR leaves draft, and both logs are recorded in the plan.
     - It costs about 6 Actions minutes and two commits, and it proves, on the runner, what the first release after approval would otherwise be the first to show.
   - **B: a Local replay.** The form's exact command runs on both assets through `bin/local-wp.py` (Plugin Check installed for the run only), and the action's verdict is taken from its source.
     - No Actions minutes.
     - But the action's own mount and install are first seen on a real release.
4. **The upload handler's other checks** (the idea recorded for this story).
   - **A (recommended): out of scope.**
     - After approval, no release goes through the form.
     - Until then, the form's offline content checks are pinned on the source: Row 1 (the URIs), Row 6 (Version), Row 7 (readme, License) and Row 10 (slug, Text Domain).
     - The Free check ties the build to the source byte for byte outside PHP, so a blocked file type or a VCS folder cannot appear in the Free build alone.
     - The one gap: the header comment's fields after the re-print, because the PHP comparison drops comments. Only `Version` is checked there.
   - **B: in scope.** A check of `process_upload()`'s offline content checks on the Free build: no `.git`/`.svn` folder, no `.sh`/`.zip`/`.phar` file, Plugin Name, Description, a digits-and-dots Version, different URIs, readme present with a License. It widens the story by a step and a harness row.

## Verification

**Commands:**
- `uv run --no-project --with pyyaml python -I -c "import yaml; yaml.safe_load(open('.github/workflows/release.yml', encoding='utf-8'))"` -- expected: no error.
- `uvx --from actionlint-py actionlint .github/workflows/release.yml` -- expected: no finding (shellcheck off, as in story 96).
- `php -l tests/harness/release-header-harness.php`, then `for f in tests/harness/*.php; do php "$f" || break; done` -- expected: all green; each Row 13 check red on its mutated copy.
- `git diff --stat main -- postquality src bin` -- expected: empty.
- `uv run _bmad/method/scripts/tickets.py --project-root . status _bmad-output/backlog` -- expected: exit 0.

**Manual checks (hitl, the owner's):**
- Merge the PR, after 136's.
- At the first release past the merge (in practice the first after the directory's approval), the agent reads the `package` log: the Plugin Check version, the scan's verdict, then the publish. The `wporg` job then waits for the owner's approval, as story 96 set it.
