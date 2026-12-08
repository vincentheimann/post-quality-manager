---
title: 'Story 131 — a release stops before it publishes when Plugin Check finds an error in the Free build, or prints nothing'
type: 'feature'
ticket: '131'
created: '2026-12-08'
status: 'in-review'
baseline_revision: 'b1ffba132b825d1364e4ff56979cb3b4d196ff41'
route: 'full'
route_source: 'pinned'
review: ''
review_source: ''
lenses_ran: []
review_loop_iteration: 0
context: ['{project-root}/memory/delivery-pipeline.md', '{project-root}/docs/distribution.md']
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Freemius re-prints every PHP file of the Free build, and only `release.yml`'s `package` job holds that re-print. CI's two Plugin Check jobs scan trees that keep every comment, so 4.0.0 shipped 32 findings the directory's form showed and CI did not (bug 125).

**Approach** (adjusted 2026-12-08 for Decision 1's renegotiation; the earlier wording, "runs WordPress.org's scan" and "A finding stops the job", is in `fcd48e4`): One step in the `package` job runs Plugin Check on the Free build Freemius generated, with the configuration CI's "Free build Plugin Check" job proves on every PR, after the existing Free build check and before the publish step. A guard step follows it. An error, or a scan that prints nothing, stops the job: the release stays a draft with no zip, and the `wporg` job never starts. Warnings do not stop it. The log names each finding's file, line and code, and the Plugin Check version. Release-header harness Row 13 pins both steps.

**Decisions (owner, 2026-12-08, at the plan's checkpoint, through the coordinating session: "both approved as recommended"; Decision n answers the checkpoint's Open Question n, each with option A):**
1. ~~The scan runs through the action CI already pins, `wordpress/plugin-check-action@10857da14b6c2246d15402b3e69f777edcf8c12e` (v1.1.9), with the form's exact arguments and `strict: true`, as a separate `uses:` step after the Free build check. Any result fails the step: `ERROR`, `ERROR_LOW_SEVERITY`, and a `WARNING` of severity 6 or more.~~ The owner was told this differs from the literal wording of the 2026-11-16 decision (the scan inside the "Check the Free build Freemius generated" step) and approved it. Not chosen: `ignore-warnings: true`; an own WP-CLI step.
   **Renegotiated 2026-12-08** (owner, through the coordinating session: "option 1", after the proof and the diagnosis were put to them), superseding the struck text:
   - The release scans the Free tree Freemius built with the configuration CI already proves on every PR. The scan step mirrors `ci.yml`'s "Free build Plugin Check" job exactly, as read from that file: its action pin and every `with:` line but `build-dir`. `build-dir` points at the Free check's folder.
   - An `ERROR` fails the release; a `WARNING` does not (no `strict`).
   - A guard step right after the scan fails the release when the scan printed nothing.
   - The action gets `repo-token: ''`.
   - The reason, accepted by the owner: the form's command returns a silent empty first run in a fresh wp-env (runs 48092246208 and 48094864505). CI's defaults find bug 125's 32 errors on their first run. "Any finding fails" is unusable under the defaults, because 4.0.0 carries 40 warnings.
   - Not chosen: the form's arguments run twice; parking the story.
   - So Decision 3's "if the job finds anything there" reads "if the job finds an `ERROR` there". Warnings in 4.0.9 are recorded (count and codes), and the step passes. The proof adds a leg where an empty results file turns the guard red.
2. Plugin Check is the latest release, as the directory and CI take it; the action's plugin list in the log names its version. Not chosen: a pinned version.
3. Criterion 4 is shown by a throwaway job in this story's PR. It runs the same action with the same inputs on the v4.0.0 and v4.0.9 Free release assets, downloaded from the public releases with no secret and no environment, after checking each asset's sha256 against the release's recorded digest. Its own commit adds it, and a later commit removes it before the PR leaves draft (about 6 Actions minutes). Freemius's re-print of the renamed 4.0.9 code has never been scanned: if the job finds anything there, the findings (file, line, code, severity) are recorded in this plan, the build stops, nothing in shipped code is fixed, and the owner decides before the merge. Not chosen: a Local replay.
4. The upload form's other checks are out of scope. Its one gap stays a known gap, recorded in Design Notes, with no ticket: the header comment's fields after the re-print, where only `Version` is checked. Not chosen: a check of `process_upload()`'s offline content checks on the Free build.

## Boundaries & Constraints

**Always:**
- Only CI, harness and docs change. Nothing under `postquality/`, `src/` or `bin/` changes (code freeze during the WordPress.org review). A finding in shipped code is recorded for a ticket, never fixed here.
- Commits use the types `ci`, `test`, `docs` and `chore` only; a `feat:` or `fix:` would open a release PR during the freeze.
- The scan reads the folder the Free build check unzipped. Its slug is that folder's name, `postquality`, the one the `wporg` job requires the listing's slug to be.
- Every `uses:` is pinned by a 40-hex commit.
- The scan step's pin and inputs equal `ci.yml`'s "Free build Plugin Check" job's, `build-dir` aside, read from that file (Decision 1 as renegotiated).

**Never:**
- No change to the "Check the Free build Freemius generated" script (its comparison with `bin/build-free.php`), the Freemius step and its re-run guard, the publish-last order, or what a red step leaves (a draft, its tag, no zip).
- No change to the `wporg` job; Row 12 (story 96's guards) stays as it is, and green. No new occurrence of the word "secrets" in `release.yml`.
- No change to `ci.yml`'s Plugin Check jobs or their arguments, and no CI `strict` (owner, 2026-11-16).
- The agent triggers no workflow by hand and creates no tag, release, secret or environment; nothing runs against wordpress.org or Freemius.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Clean build | Release run; the scan finds nothing in the Free build | The scan prints its Success line and passes; the guard passes; the log shows the Plugin Check version; the release publishes and `wporg` follows, as today | none |
| `ERROR` | A finding of type `ERROR` | The step goes red. Annotations give file, line and code. The guard and the publish step are skipped, so the release stays a draft with its tag and no zip, and `wporg` is skipped. The Free build artifact is kept | Fix in the source, ship as the next patch (`/release` step 8) |
| Bug 125's findings | 4.0.0's case: 22 translator notes, 10 escapes | Reported as 32 `ERROR` (no severity options), so as `ERROR` | As `ERROR` |
| `WARNING` only | Warnings, any severity | The scan passes, each warning annotated in the log; the guard passes (the results file holds them); the release publishes (Decision 1 as renegotiated) | none: read them in the log |
| Scan prints nothing | The results file is empty (a silent run, as runs 48092246208 and 48094864505 showed) | The guard step goes red; the publish step and `wporg` are skipped; the draft stays | Re-run the failed job; a second empty run is reported to the owner |
| Free check red | The existing check fails | The scan does not run; as today | As today |
| Scan cannot run | wp-env, Docker or the Plugin Check download fails | The step goes red, as `ERROR`; the guard is skipped | Re-run the failed job: Freemius uploads nothing twice, and the scan reruns on the same build |
| Manual dispatch | No release | The scan and the guard are skipped, as the Free build check is | none |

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
    - `shortcodes/class-upload-handler.php` `process_upload()` L204–571: the form's checks, in order (Decision 4).
  - **Plugin Check Action** (`WordPress/plugin-check-action@10857da…`, v1.1.9, still the latest):
    - `action.yml` L110–129: wp-env on Docker, latest WordPress. L94–98: the slug is the build directory's folder name. It sets up Node 24 for the rest of the job.
    - `action.yml` L153–157: it installs the latest Plugin Check (there is no version input). L161–166: the "Debugging information" group prints `wp plugin list`, which carries that version. L189: the command.
    - `src/main.ts` L30–49: without `strict`, only `ERROR` fails. With `strict`, any result fails. Each result is annotated with code, file and line.
  - **Plugin Check** (`WordPress/plugin-check@6991fc474cefbc9867470ae272596be4ae9d1cbd`, 2.2.0, the latest):
    - `includes/CLI/Plugin_Check_Command.php` L940–959: the severity filter (L945–955 before the build re-read it). L432–440: the exit code is 0 even when it finds something.
    - `includes/Utilities/Plugin_Request_Utility.php` L165–182: `vendor` is ignored by default.

## Tasks & Acceptance

**Execution:**
- [x] Rebuild for Decision 1 as renegotiated (2026-12-08), on the branch `feat/131-directory-scan-after-136` (`2ac31b8`, `b145eab`, `4efd698`):
  - `.github/workflows/release.yml`: the scan step mirrors `ci.yml`'s "Free build Plugin Check" step (its pin, and its `with:` lines but `build-dir`), with `build-dir: ${{ runner.temp }}/freemius-free/postquality` and `repo-token: ''`, and no `strict`. Right after it comes the guard step "The scan printed something", with the same `if:`, running `test -s "$RUNNER_TEMP/plugin-check-results.txt"` else `::error::` and exit 1.
  - Row 13 reads `ci.yml`'s Free build job and pins both steps. The publish step's `if` check is dropped, because bug 136's Row 9 pins that `if` exactly.
  - The records say what the step is now.
- [x] (Superseded by the rebuild above; kept as built first.) `.github/workflows/release.yml` -- add the step "Scan the Free build as WordPress.org does" after "Upload the Freemius Free build". It has the Free check's `if`, uses the pinned action, and passes `build-dir: ${{ runner.temp }}/freemius-free/postquality`, `categories: plugin_repo`, `exclude-checks: prefixing`, `error-severity: 7`, `warning-severity: 6`, `include-low-severity-errors: true` and `strict: true` (Decision 1). It passes no `slug` and no `exclude-directories`. Add a two-line comment naming story 131 and the memory file, plus the header sentence -- criteria 1–3.
- [x] `tests/harness/release-header-harness.php` -- Row 13 and its docblock lines. Pin that the step:
  - exists once;
  - comes after the Free check and the Free artifact upload, and before the publish step;
  - carries the `if` exactly;
  - has a `uses:` equal to `ci.yml`'s Plugin Check pin;
  - carries exactly the `with:` lines above.

  Each check goes red on a copy with its line altered -- the guard.
- [x] AC4's proof, as Decision 3 sets it: the throwaway job in its own commit, its results recorded here, then its removal in a later commit -- criterion 4. **Not met (2026-12-08):** the job ran and was removed, but 4.0.0's asset passed; see Implementation Notes, "Criterion 4's proof". **Re-proven with the final step (2026-12-08, run 48100210914): not met.** 4.0.0's asset fails with bug 125's 32 findings, and the guard goes red on an empty scan. 4.0.9's asset shows no `ERROR` other than the readme's `Tested up to` behind WordPress 7.2. The coordinator ruled that ERROR external and known (2026-12-08), so criterion 4 is shown. See Implementation Notes, "The final step's proof".
- [x] Records -- the release skill's step 8 (the log lines, what a red scan means); `docs/distribution.md` L108; `memory/delivery-pipeline.md` L55 and a dated facts line (the scans above, with their SHAs); `memory/MEMORY.md` L18; `memory/lifecycle.md` L13; `AGENTS.md` L30 and its marker note.

**Acceptance Criteria:**
- Given this PR, when the harness sweep runs (CI on 8.1 and 8.3, locally on 8.3), then every harness is green, and Row 12 is unchanged.
- Given the diff, when it is read against main, then:
  - `git diff --stat main -- postquality src bin` is empty;
  - the Free check step, the Freemius step, the publish step and the `wporg` job are byte-identical;
  - `ci.yml` is unchanged at merge.
- Given 4.0.0's and 4.0.9's Free assets, when the scan runs as the step runs it (Decision 3), then:
  - 4.0.0's fails with the 32 findings of bug 125, reported as `ERROR` under CI's configuration;
  - 4.0.9's passes, with warnings allowed and recorded by count and code;
  - both logs name the Plugin Check version;
  - and a leg whose results file is empty goes red on the guard.

  If 4.0.9's asset shows an `ERROR`, it is recorded here (file, line, code, severity), the build stops and the owner decides before the merge, because a red scan would hold the next release. The one exception is an `ERROR` the coordinator rules external and known, which is recorded apart. On 2026-12-08 that was the readme's `Tested up to: 7.1` once WordPress 7.2 was out.
- This build ends `built`. The story is `done` after the first release run past the merge shows the scan's version line and its verdict (hitl).

## Implementation Notes

- The session runs from the workspace root, so the workflow is applied by hand, subagents in place of the skill's dispatches. An Opus subagent ran the plan phase in the worktree `wt-131-directory-scan` and stopped at the checkpoint. Two Opus subagents read the third-party sources, which are pinned in the Code Map.
- Sequencing: bug 136 touches `release.yml` too and merges first. 131's build starts on a fresh branch from the new main, cherry-picking this plan's commit; never force-push. The two share no hunk by design, but some sit next to each other:
  - the header: 136 edits L19–25, 131 edits L11–17;
  - the new step sits just above 136's publish step;
  - the harness docblock;
  - `memory/MEMORY.md` L18.
  Resolve these at the replay.
- Checkpoint (owner, 2026-12-08, through the coordinating session): the plan is approved and kept whole (size gate: keep the full plan). The four Open Questions are answered with option A each; the answers are Decisions 1–4 in the frozen block, and the Open Questions section is gone (its reasoning stays in `4784713`, the plan at its checkpoint, cherry-picked as `01f252b`).
- Implementation (2026-12-08) by an Opus subagent acting as step 03's implementer, directly from this plan (the coordinator's dispatch stood in for step 03's own; the subagent did not dispatch another). Step 03 says "no push"; the coordinator's brief overrides it (push and a draft PR), as in stories 96 and 160.
- Commits on `feat/131-directory-scan-on-main`:
  - `b1ffba1` `chore(tickets)`: the checkpoint's Decisions;
  - `7e5d523` `ci(release)`: the step and the header sentence;
  - `a16df29` `test`: Row 13;
  - `558d965` `ci`: the throwaway proof job, alone in its commit;
  - `43bf273` `docs`: the records;
  - `c85b633` `chore(tickets)`: the status and the ticked tasks;
  - draft PR #78.
- `release.yml`: two hunks against `adfa961`, the header line (L16 becomes L16–18) and a pure insertion after L295. So the Free check, the Freemius step, the publish step and the `wporg` job are byte-identical, and `ci.yml` is unchanged. The step's `uses:` is spelled as `ci.yml` spells it, lowercase `wordpress/`, so Row 13 compares the two strings exactly.
- Row 13 checks one thing beyond the task's list: the publish step's `if` holds no status function (`always`, `failure`, `cancelled`, `success`). That check is what covers the matrix rows "`ERROR`" and "Scan cannot run" (a red scan skips the publish step). It finds the publish step by its `--draft=false`, not by its name, so bug 136 can rename it.
- Verification (2026-12-08):
  - **YAML.** PyYAML parses `release.yml`: jobs `release-please`, `package`, `wporg`; the new step's `with` reads as written.
  - **actionlint** 1.7.12 (`uvx --from actionlint-py`, shellcheck off): no finding on `release.yml`, `ci.yml` or the throwaway workflow.
  - **Harness sweep** on PHP 8.3.32: all 27 files green. `release-header-harness.php` has 83 checks, 76 before; Row 13 adds 7, and Row 12 is unchanged.
  - **Row 13, mutation-tested.** Fourteen edits to `release.yml` or `ci.yml` each turned their target check red, and both files were restored byte for byte (same sha256 before and after). The edits:
    - a second mention of the step's name;
    - the step renamed;
    - the step moved before the Free build's upload;
    - `continue-on-error` added;
    - the `if` loosened with `always()`;
    - another commit in the step's `uses:`;
    - `ci.yml`'s first pin moved;
    - `strict: false`;
    - a `slug` added;
    - `exclude-directories: vendor` added;
    - `include-low-severity-errors` dropped;
    - `error-severity: 5`;
    - `build-dir: ./postquality`;
    - the publish step's `if` with `always()`.
  - **`git diff adfa961 HEAD -- postquality src bin`**: empty. **`git diff --check`**: clean. **`tickets.py status`**: exit 0, story 131 `in-progress`.
- **Criterion 4's proof (2026-12-08): the throwaway job contradicts the plan, and the build halts here.**
  - **The run.** Workflow `story-131-scan-proof.yml`, run 48092246208 on PR #78's head `c85b633`; jobs 147568726845 (v4.0.0) and 147568726015 (v4.0.9). The job had `permissions: {}`, no secret and no environment. Each asset matched its release's recorded digest (`sha256sum -c`: OK):
    - `post-quality-manager-4.0.0.zip`, `776cd175f513597c0282cdaaedd47a6a6b9f320c29710c3a28c1bc28d1b14c3b`, root `post-quality-manager/`;
    - `postquality-4.0.9.zip`, `c757b8f93a73cb595fe9ceec7d6f7f2c0b45af595be1b4c27b1ed60232d4ab76`, root `postquality/`.
  - **Plugin Check version.** 2.2.0 on both legs (the "Debugging information" group's plugin list: `plugin-check active none 2.2.0`), in wp-env with WordPress latest, PHP 8.3.37 and WP-CLI 3.0.1.
  - **The command.** Both legs ran `wp plugin check <slug> --format=json --exclude-checks=prefixing --categories=plugin_repo --exclude-files=.wp-env.json --error-severity=7 --warning-severity=6 --include-low-severity-errors --require=./wp-content/plugins/plugin-check/cli.php`, and the action processed the results with `STRICT: true`. The slugs were `post-quality-manager` and `postquality`.
  - **Verdict per asset.**
    - v4.0.0: the step is green, but the plan expected red with bug 125's 32 `ERROR_LOW_SEVERITY` findings. The scan took 0.635 s, and its results file (`plugin-check-results` artifact 16181896562) is 0 bytes.
    - v4.0.9: the step is green. The scan took 0.487 s, and its results file (artifact 16182262691) is 0 bytes.
    - The only annotation on each job is a warning, "Failed to post/update comment: … Resource not accessible by integration": the action's PR comment, refused for lack of permission.
  - **What the empty file means** (sources at the pins of the Code Map):
    - Plugin Check prints "Success: Checks complete. No errors found." to stdout when it finds nothing (`Plugin_Check_Command.php` L332–335). An empty stdout therefore means it found something, but the severity filter (applied at L344–391, defined at L940–959) removed every result. Only a `WARNING` below severity 6 is dropped, because `--include-low-severity-errors` keeps every `ERROR`.
    - So on 4.0.0's asset, in this environment, Plugin Check reported none of the `ERROR`s bug 125 recorded (22 `WordPress.WP.I18n.MissingTranslatorsComment`, 10 `WordPress.Security.EscapeOutput.OutputNotEscaped`).
    - The action's `main.ts` (L21–49) parses an empty file as no results and sets no failure: only a missing file fails (L21–23). So the step passes whenever Plugin Check prints nothing.
  - **Against CI on the same PR** (run 48092245876, job 147569532293 "Free build Plugin Check"): the same action and wp-env, on CI's own Free tree inside the workspace, with CI's arguments (all categories, `--exclude-directories=vendor`, no severity options). That scan took 8.808 s and printed 20 `WARNING`s.
  - **The cause is not established.** The two runs differ in the arguments (the form's category, exclusion and severity options) and in where the plugin folder sits: `$RUNNER_TEMP`, outside the workspace where wp-env's config lives, against `build/free/` inside it. The sub-second scan suggests the PHPCS-based checks (`i18n_usage`, `late_escaping`, `plugin_review_phpcs`) ran on no file or did not run, but nothing in the log shows which. Reading the CLI and the runner at the pin (`get_checks_to_run()`, `Check_Categories::filter_checks_by_categories()`, the argv parsing) showed nothing that would drop them.
  - **Consequence.** As built, the release step could pass a Free build that carries bug 125's findings: matrix rows "`ERROR`" and "`ERROR_LOW_SEVERITY` only" are not shown, and may not hold. Per step 03's matrix audit, an expectation is never edited to match, so the build halts here for the owner's decision.
    - Nothing was changed to make the proof pass. The step, Row 13 and the records stay as built.
    - The throwaway job was removed by its own commit after this record, as Decision 3 says.
    - Possible next moves, for the owner: a diagnostic throwaway run that separates the two differences (the form's arguments on CI's own Free tree in the workspace; CI's arguments on the extracted 4.0.0 asset); a guard that fails the step on an empty results file; or Decision 1's option C (the command run directly, its output parsed).
- Matrix audit (step 03), row by row:
  1. Clean build: Row 13 (the step and its place). A clean verdict looked the same as the empty results above, so this row is not shown either.
  2. `ERROR`: not shown, see the proof.
  3. `ERROR_LOW_SEVERITY` only: not shown; 4.0.0's case passed.
  4. `WARNING` only: Row 13 pins `strict: true`; `main.ts` L30–33 fails on any result with `strict`. Not run.
  5. Free check red: Row 13 pins the `if` with no status function and the order after the check.
  6. Scan cannot run: Row 13's keys check (no `continue-on-error`) and the publish step's `if`.
  7. Manual dispatch: Row 13 pins the `if` on `release_created`.
- Status (at that point): `in-progress`, halted before step 04, with criterion 4 not met. Superseded by the rebuild below.
- **The diagnosis (2026-12-08, the coordinator's request under Decision 3).**
  - **The action's source first.** `action.yml` L94 resolves `build-dir` with `realpath` and L114 maps that absolute path into `.wp-env.json`. Nothing joins it to `GITHUB_WORKSPACE`, so the source did not rule out a folder in `$RUNNER_TEMP`.
  - **The run.** Throwaway workflow `story-131-scan-diagnosis.yml` (commit `f758f05`, removed by its own later commit), run 48094864505 on head `f758f05`. Four matrix legs on v4.0.0's Free asset, sha256 `776cd175…1c3b`, `sha256sum -c` OK. Each leg had `permissions: {}`, `repo-token: ''`, no secret and no environment.
  - **After each scan,** a step with `if: always()` read the action's results file and counted the PHP files the cli container sees. It then ran six probes in the same wp-env, each with one argument group: the form's full set; `--categories=plugin_repo`; `--exclude-checks=prefixing`; the three severity options; `--checks=i18n_usage`; and none.

  | Leg | Arguments | Folder | Action's scan | Results file | Types | PHP files seen in the container |
  |---|---|---|---|---|---|---|
  | 1 (job 147578110596) | form | `$RUNNER_TEMP` | 0.691 s | 0 bytes | none | 160 |
  | 2 (job 147578110629) | form | workspace | 0.629 s | 0 bytes | none | 160 |
  | 3 (job 147578110552) | defaults | `$RUNNER_TEMP` | 9.625 s | 20,824 bytes | 32 `ERROR`, 40 `WARNING` | 160 |
  | 4 (job 147578110105) | defaults | workspace | 8.134 s | 20,824 bytes | 32 `ERROR`, 40 `WARNING` | 160 |

  - Legs 3 and 4 found the same codes:
    - 22 `WordPress.WP.I18n.MissingTranslatorsComment` and 10 `WordPress.Security.EscapeOutput.OutputNotEscaped`: the 32 `ERROR`s, bug 125's;
    - and the `WARNING`s: 17 `WordPress.DB.DirectDatabaseQuery.DirectQuery`, 16 `…NoCaching`, 2 `…SchemaChange`, 1 `WordPress.DB.SlowDBQuery.slow_db_query_meta_key`, 2 `WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound`, 1 `WordPress.Security.NonceVerification.Recommended`, 1 `PluginCheck.CodeAnalysis.AIProvider.DirectIntegration`.
  - Legs 3 and 4 went red (the action fails on `ERROR` without `strict`), as expected for 4.0.0.
  - **The probes,** identical within each pair of legs:
    - Legs 1 and 2 ran them after an empty form scan. The form's full set took 4.6 s and 5.9 s and printed 32 `ERROR_LOW_SEVERITY` (13,125 bytes). Categories alone: 32 `ERROR` and 38 `WARNING`. Exclusion alone: the same. Severity options alone: 32 `ERROR_LOW_SEVERITY` and 2 `WARNING`. `i18n_usage`: 22 `ERROR`. None: 32 `ERROR` and 40 `WARNING`.
    - Legs 3 and 4 ran them after a full default scan. The form's full set took 0.8 s and 0.7 s with 0 bytes, and the five other probes printed the same as in legs 1 and 2.
  - **Outcome: neither of the brief's two branches.**
    - The folder's place is not the cause: legs 1 and 2 match, legs 3 and 4 match, and the container saw all 160 PHP files in every leg.
    - The form's arguments are not the cause as such: the identical command found bug 125's 32 on a second run in the same environment.
    - What the data shows is that **the first run of the form's command in a wp-env exits 0 with no stdout and no stderr in under a second**, whether it is the first scan in that environment (legs 1, 2) or follows a full default scan (legs 3, 4). The release step runs once in a fresh wp-env, so it always gets that silent run.
    - By the brief, "anything else" stops the build.
  - **Not established: the mechanism.** Plugin Check's `cli.php` copies its `object-cache.php` drop-in on `after_wp_config_load` and removes it in `after_invoke`. The drop-in hooks the runner's `prepare()` on `muplugins_loaded` (`Plugin_Request_Utility::initialize_runner()` L110–129), and `prepare()` sets up the runtime environment only when the check set holds a runtime check (`Abstract_Check_Runner.php` L383–425). A silent exit that skips `after_invoke` would leave the drop-in in place for the next run, which fits the data, but nothing here proves it.
  - **For the owner, unbuilt:**
    - a guard that fails closed on an empty results file, as (a) below;
    - the scan run twice in the step, keeping the second (a workaround of unknown cause);
    - Decision 1's option C, the command run directly and its output parsed;
    - a report to Plugin Check upstream.
- **(a) Fail-closed on an empty results file, for the coordinator's decision (unbuilt).**
  - The action writes its results to `${{ runner.temp }}/plugin-check-results.txt` (`action.yml` L189) and leaves the file there. Run 48094864505's following step read it (0 and 20,824 bytes), so a later step of the same job can read it.
  - The action has no input that fails on empty output: `main.ts` L21–23 fails only on a missing file.
  - The smallest guard is one step right after the scan:
    ```yaml
          - name: The scan printed something
            if: needs.release-please.outputs.release_created == 'true'
            run: test -s "$RUNNER_TEMP/plugin-check-results.txt" || { echo "::error::Plugin Check printed nothing: the scan did not report (story 131)"; exit 1; }
    ```
  - A clean scan prints "Success: Checks complete. No errors found.", so a clean build still passes. An empty file also arises when every result is a `WARNING` below severity 6, which the form shows as clean, so the guard is stricter than the form there.
  - With today's behaviour, it would turn every release red until the silent first run is fixed. Row 13's keys check would need the step named and pinned.
- **(b) No write token for the action (built).**
  - Every diagnosis leg passed `repo-token: ''`. The composite received it empty (`INPUT_REPO_TOKEN:` empty in the "Process results" env), the action logged "No GitHub token provided, skipping PR comment", and the scans behaved as with the token (legs 1 and 2 as run 48092246208).
  - So the step now passes `repo-token: ''` (`85daa84`), and Row 13's exact `with:` list pins it (`ec24979`).
  - (On `feat/131-directory-scan-after-136` these two commits are `6dbd8c2` and `b58dd6e`.)
  - Two more mutations went red: the line dropped, and `repo-token: ${{ github.token }}`. That makes 16, and the harness still has 83 checks (Row 13 compares the whole list).
- **The rebuild (2026-12-08, Decision 1 as renegotiated), on `feat/131-directory-scan-after-136` from main `e8a39ca`, draft PR #81** (PR #78 is superseded; its body says so, and closing it is the owner's):
  - `2ac31b8` `ci(release)`:
    - The scan step is renamed "Scan the Free build with Plugin Check, as CI does". Its `with:` is `repo-token: ''`, `build-dir: ${{ runner.temp }}/freemius-free/postquality` and `exclude-directories: vendor`, which is `ci.yml`'s Free build step with `build-dir` swapped and the empty token added.
    - The guard step "The scan printed something" follows it. The guard's run is a block scalar, because the line's `": "` is not valid in a plain YAML scalar.
    - The header sentence and the step comment say the same.
  - `b145eab` `test`: Row 13 rewritten, 8 checks (7 before; the publish step's `if` check is dropped because bug 136's Row 9 pins that `if` exactly), so the harness has 94 checks.
    - The checks: both names once; the order Free check → upload → scan → guard (directly) → publish; the scan's keys and the guard's keys (no `continue-on-error`); the Free check's `if` on both; the guard's one-line script; the scan's `uses:` equal to `ci.yml`'s Free build step's; its `with:` equal to that step's, `build-dir` aside, plus the folder and the empty token (so no `strict`).
    - 17 mutations each turned their target check red, and both files were restored byte for byte. The edits:
      - the scan's name repeated;
      - the guard renamed;
      - the scan moved before the upload;
      - a step between the scan and the guard;
      - `continue-on-error` on the scan;
      - `continue-on-error` on the guard;
      - `always()` in the scan's `if`;
      - `always()` in the guard's `if`;
      - `test -f` for `test -s`;
      - a trailing `true` line;
      - another commit in the scan's `uses:`;
      - `ci.yml`'s Free build pin moved;
      - `strict: true` added;
      - the empty token dropped;
      - `exclude-directories` dropped;
      - `ci.yml`'s Free build step gaining an input;
      - `build-dir: ./postquality`.
    - All 27 harness files pass on PHP 8.3.32; actionlint and PyYAML report nothing.
  - `4efd698` `docs`: the records.
  - **The guard's `if`.** It holds no status function, so GitHub applies `success()` (GitHub docs, `expressions.md`, as read for story 96): a red scan skips it, and it never runs after a failure. The action writes the results file through a `>` redirect (`action.yml` L189), so the file exists, possibly empty, whenever the scan ran.
- **The final step's proof (2026-12-08): criterion 4 is shown, with one external ERROR recorded apart.**
  - **The run.** Throwaway `story-131-final-proof.yml` (`c4387f1`, removed by its own later commit), run 48100210914 on PR #81's head `4efd698`. Each leg ran in a fresh wp-env, with `permissions: {}`, no secret and no environment, and each asset matched its release's sha256. Plugin Check was 2.2.0 on every leg, under wp-env's latest WordPress, which is 7.2 since 2026-12-08: api.wordpress.org's version check offers 7.2.
  - **Leg 1, v4.0.0, the final step** (job 147597192109):
    - The scan took 10.307 s, and its results file is 21,328 bytes: 33 `ERROR` and 40 `WARNING`. The step went red, and the guard was skipped.
    - The `ERROR`s are bug 125's 32 (22 `WordPress.WP.I18n.MissingTranslatorsComment` and 10 `WordPress.Security.EscapeOutput.OutputNotEscaped`, each severity 5) plus 1 `outdated_tested_upto_header` (`readme.txt`, line 0, severity 7).
    - The `WARNING`s: 17 `WordPress.DB.DirectDatabaseQuery.DirectQuery`, 16 `…NoCaching`, 2 `…SchemaChange`, 1 `WordPress.DB.SlowDBQuery.slow_db_query_meta_key` and 1 `WordPress.Security.NonceVerification.Recommended` (all severity 5); 1 `PluginCheck.CodeAnalysis.AIProvider.DirectIntegration` (severity 5); 2 `WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound` (severity 6).
  - **Leg 2, v4.0.9, the final step** (job 147597191946):
    - The scan took 8.194 s, and its results file is 4,998 bytes: **1 `ERROR`** and 22 `WARNING`. The step went red, and the guard was skipped.
    - **The `ERROR`, exactly:** file `readme.txt`, line 0, code `outdated_tested_upto_header`, severity 7. The message: "Tested up to: 7.1 < 7.2. The "Tested up to" value in your plugin is not set to the current version of WordPress. This means your plugin will not show up in searches, as we require plugins to be compatible and documented as tested up to the most recent version of WordPress."
    - The `WARNING`s: 11 `WordPress.DB.DirectDatabaseQuery.DirectQuery`, 10 `…NoCaching` and 1 `PluginCheck.CodeAnalysis.AIProvider.DirectIntegration`, each severity 5.
    - No re-print finding: none of bug 125's codes and no other code error.
  - **Leg 3, v4.0.0, the form's arguments as a first run** (job 147597191447): the scan took 0.624 s, its results file is 0 bytes, and the step went green. Then **the guard went red**, with "Plugin Check printed nothing: the scan did not report (story 131)". So the guard is seen working.
  - **Criterion 4, per asset.** The external `ERROR` is counted apart from the rest:
    - v4.0.0: bug 125's 32 errors, plus the `Tested up to` error.
    - v4.0.9: 0 errors other than the `Tested up to` one.
    - Leg 3: the guard red on an empty scan.
    - Both logs name Plugin Check 2.2.0.
  - **The coordinator's ruling (2026-12-08), after the first report of this proof:**
    - The `Tested up to` ERROR is external and known: the build does not stop for it, and nothing is fixed. `postquality/readme.txt` is a shipped file under the freeze, and the owner decides on it separately.
    - The stop rule applies only to v4.0.9 ERRORs other than this one, and there are none. So criterion 4 is shown.
    - The ticket's literal "passes on the later one" does not hold while the readme says 7.1; the coordinator has the ticket amended.
  - **WordPress 7.2, a real case for the new step.**
    - On 2026-12-08, api.wordpress.org's version check (`/core/version-check/1.7/`) offers 7.2 (`upgrade` and `autoupdate`), with 7.1.5 still listed as an `autoupdate`.
    - The last green Plugin Check runs were PR #78's at 15:40 UTC. From the proof run on (48100210914, 15:59 UTC), wp-env's latest WordPress is 7.2, and `postquality/readme.txt` L5, `Tested up to: 7.1`, is an `ERROR` of severity 7 (`outdated_tested_upto_header`).
    - The directory's form flags it too, since severity 7 is not below its threshold.
    - **A release cut today would be stopped by the new step on it,** before the publish step: the step doing its job on a real case.
    - The same `ERROR` turns CI's own two Plugin Check jobs red on every PR until the header moves. On PR #81 that is run 48100210723 (jobs 147598078681, 147598078809) and, on the final head `599102b`, run 48101508928 (jobs 147602576708, 147602576755), each with the one line "Tested up to: 7.1 < 7.2. …". The coordinator saw the same on PR #80 (run 48100703614).
- Status: `in-review`, the state work awaiting step 04 carries (step 04 sets it at its start), as in story 96. The build stops before step 04's lenses, which the coordinating session runs.
- **Upstream report, a draft for the owner to send (not sent).** To WordPress/plugin-check, issues:

  > **`wp plugin check` with severity, category and exclusion options prints nothing on its first run in a fresh wp-env, then reports on a second identical run**
  >
  > Plugin Check 2.2.0 (`6991fc474cefbc9867470ae272596be4ae9d1cbd`), run by `WordPress/plugin-check-action` v1.1.9 (`10857da14b6c2246d15402b3e69f777edcf8c12e`): wp-env on Docker, WordPress latest (the 7.1 branch in the first two runs, 7.2 in the third), PHP 8.3.37, WP-CLI 3.0.1, on GitHub's `ubuntu-latest`.
  >
  > Command (the one WordPress.org's upload form runs, plus the action's `--exclude-files`):
  > `wp plugin check <slug> --format=json --exclude-checks=prefixing --categories=plugin_repo --exclude-files=.wp-env.json --error-severity=7 --warning-severity=6 --include-low-severity-errors --require=./wp-content/plugins/plugin-check/cli.php`
  >
  > Observed, on a plugin with 22 `WordPress.WP.I18n.MissingTranslatorsComment` and 10 `WordPress.Security.EscapeOutput.OutputNotEscaped` errors (severity 5):
  > - The first run of this command in a fresh environment exits 0 in about 0.4–0.6 s, with nothing on stdout or stderr. We saw this seven times in three workflow runs.
  > - The identical command run again in the same environment takes 4.6–5.9 s and prints the 32 findings as `ERROR_LOW_SEVERITY`.
  > - The first run is silent even when a full `wp plugin check <slug> --format=json` ran just before it in the same environment (that one reports 32 `ERROR` and 40 `WARNING`).
  > - Each argument group alone (`--categories=plugin_repo`; `--exclude-checks=prefixing`; the three severity options) reports normally on a later run.
  > - The plugin folder's location (inside or outside the workflow's workspace) makes no difference, and the container sees every PHP file.
  >
  > Expected: the first run reports the 32 findings, or the "Success" line when there are none. A silent exit 0 reads as a clean result to wrappers such as plugin-check-action, which passes on an empty results file.
  >
  > Workflow runs (public repository vincentheimann/postquality-plugin): 48092246208, 48094864505, 48100210914.

## Plan Change Log

- 2026-12-08, the base moved. The plan's commit `4784713` sits on `feat/131-release-runs-the-directory-scan`, cut from `f2caffd`; main moved to `adfa961` (records only: `docs/user-paths.md`, `memory/MEMORY.md` L20, `memory/user-paths.md`, the initiative files, ticket 119). By the house rule (never rebase, never force-push), the build runs on a fresh branch `feat/131-directory-scan-on-main` from `adfa961`, with the plan's commit cherry-picked as `01f252b`; the first branch stays as pushed. Every Code Map line number was re-read on `adfa961` and holds: none of the mapped files changed.
- 2026-12-08, the base moved again: bug 136 merged (PR #79), and main is `e8a39ca`. By the house rule, a fresh branch `feat/131-directory-scan-after-136` was cut from it in the same worktree, and story 131's commits were cherry-picked without the two throwaway add-and-remove pairs (`558d965`/`006a87a`, `f758f05`/`1de13e0`, which stay on `feat/131-directory-scan-on-main`):

  | Old commit | New commit |
  |---|---|
  | `01f252b` | `8524ba8` |
  | `b1ffba1` | `944ff6f` |
  | `7e5d523` | `2f44ed5` |
  | `a16df29` | `8c38340` |
  | `43bf273` | `b0c18f6` |
  | `c85b633` | `76cd55f` |
  | `a19d222` | `ec7a427` |
  | `a9e53a7` | `cfc54d6` |
  | `85daa84` | `6dbd8c2` |
  | `ec24979` | `b58dd6e` |
  | `2b0b7d2` | `08a052b` |
  | `49fa5e8` | `fcd48e4` |

  - One conflict: `memory/MEMORY.md` L18. Bug 136's line is kept whole, with story 131's insertion applied to it.
  - `release.yml`, the harness and the other records merged without conflict next to bug 136's hunks. After the replay the sweep is green: 93 checks in `release-header-harness.php`.
  - `baseline_revision` keeps its value (`b1ffba1…`), as step 03 says to preserve it. On this branch the matching replayed commit is `944ff6f53fcc4a87a74fbed6f8bbb0fc55ab4ad1`, the base for the review's diff. Diffing from `b1ffba1` would show bug 136's changes as well.
- 2026-12-08, Decision 1 renegotiated by the owner (frozen block). The scan step is rebuilt to mirror `ci.yml`'s "Free build Plugin Check" step, with no `strict`. The guard step is added, Row 13 is reworked, and criterion 4 is re-proven with the final step.
- 2026-12-08, the coordinator's request (b) after the diagnosis: the scan step also passes `repo-token: ''`. This adds a `with:` line beyond the form's arguments and `strict`, and Row 13 pins it. The action uses the token only to post pull-request comments, and the package job's token has `contents: write`. The step's comment grew from two lines to three to say why.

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

**Known gap (Decision 4):** the upload form's header checks run on the Free build only through the Free check's comparison, which drops PHP comments. So the header comment's fields after the re-print are not checked there, apart from `Version`. Before approval each patch goes through the form, which checks them; after approval no release does.

**Skipped:**
- CI `strict` (owner, 2026-11-16).
- The SVN import's own checks (`Update URI`, `Requires Plugins`): the header carries neither. Add them when it does.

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
