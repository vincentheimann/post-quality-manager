---
title: 'Chore 162 — the readme says Tested up to 7.2, after a walk of the released build on WordPress 7.2'
type: 'chore'
ticket: '162'
created: '2026-12-08'
status: 'ready-for-dev'
route: 'full'
route_source: 'auto'
review: ''
review_source: ''
lenses_ran: []
review_loop_iteration: 0
context: ['{project-root}/docs/local-verification.md']
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** WordPress 7.2 came out on 2026-12-08, and the readme still says `Tested up to: 7.1`. Plugin Check now fails both of its jobs on every pull request, and `main`'s required checks block every merge but an admin's bypass.

**Approach:** Update the showcase to WordPress 7.2 for good, then walk the released 4.0.9 Free build there. Only after a clean walk does the readme line become `7.2`. Commit it with a type that cuts no release, then open the pull request.

**Decisions:**
1. Owner, 2026-12-08 ("option 1"): a freeze exception for one readme line and no code. The line changes after a real check on 7.2. The showcase stays on 7.2. No build goes to the directory's reviewers unless they ask, and the line ships with the next release.
2. The walk installs the released 4.0.9 Free build, checked by its sha256: `main`'s shipped code is identical to v4.0.9, and the directory hosts the Free build.
3. No Pro walk. Pro is not on sale before the launch (the site's `launched: false`), so no Pro user reads the line. The Pro build's extra WordPress surfaces (WP-Cron, the pattern picker, the block serializer) appear nowhere in 7.2's field guide. A licensed walk would also add an owner step.
4. The readme commit is `chore(readme):`. Release-please 17.6.0 (release-please-action v5) has no `changelog-sections` here, so the conventionalcommits 6.1.0 defaults apply: `chore`, `docs`, `test`, `build`, `ci`, `style` and `refactor` are hidden. A release with only hidden commits has an empty changelog and is skipped ("No user facing commits found", `src/strategies/base.ts` L331–337). The package is `.`, the whole repository, so a path under `postquality/` does not matter: only the type decides. Evidence: over the `chore`, `docs`, `test` and `ci` commits merged since v4.0.9, Release run 48097567833 logged "No user facing commits found since 68bed0221a76d89d645bd3c18468a28bc88c9d5a - skipping".
5. Owner, 2026-12-08 (Open Question 1, A): the showcase's Plugin Check goes from 2.1.0 to 2.2.0 in W2, after core and before the backup, so it stays like core.

## Boundaries & Constraints

**Always:**
- The frame of `docs/local-verification.md` (Rules, backup, restore, checks) on the Local site "Post Quality Showcase" only, with story 160's adaptations for a site whose copy lives in `post-quality-manager/` (3.9.0). The owner starts the site.
- The core update happens before the backup, so the restore lands a 7.2 database on 7.2 core.
- The 3.9.0 copy is deactivated before 4.0.9 activates. It is never deleted or uninstalled.
- Walk files live in `<sp>/s162/walk/` (`<sp>` is the coordinator's scratchpad). They are deleted at the end. The cookie and `wp-config.php` are never printed.
- Only the Edge and the listener this run starts are stopped, each by its PID or its exact profile path.
- The readme commit comes after the commit that records the walk. The pull request opens only after that.

**Never:**
- Any other change under `postquality/` or `src/`, the code comments that name 7.1 included. No version bump, no release-notes line, no upload to WordPress.org.
- A `fix:`, `feat:`, `perf:` or `revert:` commit, a merge, a force-push, a workflow dispatch, `main`.
- Any other Local site or the production site. Never `wp cron event run --all`.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Site busy | port 8765, `pq-smoke-*` users, a preview in mu-plugins, a `postquality/` folder | — | STOP, ask the owner |
| Old copy registered | `pqm_fs()->is_registered()` true | — | STOP before any change (story 160) |
| Core update | 7.1.5 → 7.2 | version 7.2, the database upgraded, checksums verify, the 3.9.0 copy still active | failed → the rollback (Design Notes), ask the owner; not a plugin defect |
| Release zip | v4.0.9 asset | sha256 `c757b8f93a73cb595fe9ceec7d6f7f2c0b45af595be1b4c27b1ed60232d4ab76`, 1,179,941 bytes, one root `postquality/` | different → STOP, nothing installed |
| Switch and activation | 3.9.0 off, 4.0.9 on | `Success`, "Free build", the opt-in skipped | fatal, notice, or both active → defect path |
| REST smoke | four roles, one trigger | 200, 200, 200, 403 `rest_forbidden`; trigger 200 and one capture line with `X-PQM-Token` | different → defect path |
| Screens | the six of W6 | each shows its content; menu icon drawn; no plugin script error | blank root, error state or plugin script error → defect path; a core-only console message → recorded |
| Meta box pane | collapse and expand once | the box's content is still there | lost → defect path |
| Deactivate, reactivate | WP-CLI as user 1 | both `Success`; options and review rows unchanged | fatal or data changed → defect path |
| Log | `debug.log` | only WP-CLI's own lines | a plugin line → defect path; a core or other-plugin line → recorded, the coordinator decides before the readme commit |
| Restore | after W8 | four "same"; core 7.2 | restore again, or report |
| Defect path | any row above | bug ticket via `bmad-ticket` (reproduction, cause hypothesis, no fix); plan `blocked`; line stays 7.1; restore still runs | — |

</frozen-after-approval>

## Code Map

Checked on `e8a39ca`. `git diff v4.0.9 -- postquality src` is empty.

- `postquality/readme.txt` L5: `Tested up to: 7.1` → `7.2`. This is the only shipped line that changes.
- `docs/distribution.md` L41: the value becomes "7.2 (WordPress 7.2 current on api.wordpress.org, 2026-12-08; walked on the showcase <date>, chore 162)". The CHECK sentence stays.
- `memory/lifecycle.md`, WordPress row: "In use" becomes `Tested up to: 7.2` (walked <date>, chore 162). This branch's `/lcm` commit already records 7.2 and this ticket.
- `memory/local-verification.md`: one line after L29 records that the showcase runs WordPress 7.2 since <date>, plus what the walk met.
- `memory/admin-ui-rebuild.md` L23: after "Open until the showcase walk: whether the React root survives the 7.1 pane opening and closing.", add the 7.2 answer with its date.
- Found by grep, unchanged:
  - `tests/harness/release-header-harness.php` L177 checks only that the value is major.minor, and `7.2` passes.
  - `ci.yml` L13 and L30–32, `memory/delivery-pipeline.md` L8 and L47, ADR 0017 and the `/lcm` skill describe the mechanism, not the value.
  - The code comments that name 7.1 or 7.1.x (`class-pqm-meta-box.php` L11, `class-pqm-rest-api.php` L272, `src/meta-box/editor.js` L8, `src/post-reviews/style.css` L315) and the harness comments say where a fact was read. They are frozen.
- Site: `postquality.com/_config.yml` has `tested_up_to: ""`, and the version line renders only when `launched: true` (its README L17). The site states no version today, so it needs no PR. The value is set at the launch.
- References for the look: `assets/screenshot-1.png`, `screenshot-2.png` and `screenshot-3.png` (Post Reviews, Details, Dashboard), from the showcase on 7.1.4 and 7.1.5.

## Tasks & Acceptance

**Execution:**
- [x] hitl step 1: the owner starts "Post Quality Showcase" in Local.
- [ ] The walk, W0–W9 (Design Notes): AC1, AC3, AC6.
- [ ] The plan's Implementation Notes record every walk line as printed. Commit `chore(tickets): chore 162, the walk on WordPress 7.2 recorded`. On a defect: file the bug, set the plan to `blocked`, commit, push, stop.
- [ ] `docs/distribution.md`, `memory/lifecycle.md`, `memory/local-verification.md`, `memory/admin-ui-rebuild.md` as the Code Map says. Commit `docs: the records name Tested up to 7.2 and the showcase on WordPress 7.2 (chore 162)`: AC7.
- [ ] `postquality/readme.txt` L5. Commit `chore(readme): Tested up to 7.2, walked on WordPress 7.2 (chore 162)`: AC2, AC5.
- [ ] Push, open the draft PR, run Verification: AC4.

**Acceptance Criteria:** the ticket's criteria 1–7 as written. AC5 is read after the owner's merge, from the Release run's log.

## Implementation Notes

- The session runs from the workspace root, so the workflow is applied by hand, with subagents in place of the skill's dispatches. Plan phase on 2026-12-08, in the worktree `wt-lcm-wp-7.2`. No Local site was touched.
- `/lcm` on 2026-12-08, the whole checklist: WordPress moved; n8n's latest GitHub release is now 3.5.4 (story 119 still covers n8n 3); everything else is the same as on 2026-12-07 (`memory/lifecycle.md`). The skill's step 8 draft PR is deferred: this branch's Plugin Check would be red until the readme line is in.
- The id is 162: `tickets.py status` tops out at 160 on `main`, and PR #80 (unmerged) holds 161.
- Sources read on 2026-12-08:
  - wordpress.org/news/2026/12/wordpress-vince/ (the release post; its body did not come through the fetch)
  - make.wordpress.org/core/7-2/ (release date 2026-12-08)
  - make.wordpress.org/core/2026/11/20/wordpress-7-2-field-guide/
  - the dev notes on SVG admin icons (2026-11-05), editor components (2026-11-10) and miscellaneous developer changes (2026-11-19)
  - developer.wordpress.org/news/2026/11/whats-new-for-developers-november-2026/ (the Secrets API, Emotion's removal, the script concatenation, React 19 only in the Gutenberg plugin)
  - CI run 48100703614's log: Plugin Check 2.2.0, `WP_VERSION: null` (the latest WordPress), "Plugin 'postquality' activated."
- Plan length is about 3,700 tokens, above the scope standard's 1,600. It is one goal; the walk's steps make up the length, as in story 160's plan. Recommended: keep the full plan.
- Owner, 2026-12-08, through the coordinator ("plan approved as recommended"): approved and kept whole, over the scope standard's 1,600 tokens (accepted). Open Question 1 answered A, now Decision 5. The freeze exception of Decision 1 ("option 1") stands. hitl step 1 done: the owner started "Post Quality Showcase" in Local on 2026-12-08.

## Plan Change Log

## Review Triage Log

## Design Notes

**What 7.2 changes that the walk looks at** (field guide 2026-11-20, its dev notes, developer.wordpress.org's November 2026 roundup):
- Admin menu and admin bar icons are now inline SVG. A base64 SVG such as `MENU_ICON` "renders exactly as before", so the walk checks the menu icon.
- `@wordpress/components` moves from Emotion to SCSS Modules. Eight components are deprecated for 7.4, and none of the plugin's 16 imports is among them. The kit's CSS targets `.components-button`, `-notice`, `-base-control`, `-tab-panel__tabs-item`, `-snackbar-list`, `-card__body` and `-input-control__label`, so the walk compares the layout with the three screenshots.
- Admin scripts are no longer concatenated, and some now print in the footer (trac #57548). The walk watches for script errors on Settings and n8n Workflow (`pqm-admin.js`) and on the React pages.
- The editor's Options menu, the DataForm inspector and the Panels submenu are listed; the meta box area is not. The walk looks at the meta box in the block editor and toggles its pane once, which also settles story 109's open item for 7.2.
- jQuery Migrate 3.6.0: the plugin has no jQuery, and the Freemius SDK's screens use it. The walk loads the Plugins screen once.
- Unchanged for this plugin: the REST changes (revisions, comments `status`, CORS) do not touch `post-quality/v1`; 7.2 requires PHP 7.4 (floor 8.1). The WordPress AI Client (`wp_ai_client_prompt()`, WordPress 7.0) is not in the field guide, so Plugin Check's one AI-provider warning per job stays as accepted. New in 7.2 but not a compatibility change: the Secrets API (`wp_set_secret()`, trac #66187) and `WP_DEBUG` defaulting to true on `local` sites.

**The walk** runs from the worktree: `SITE="Post Quality Showcase"; S="<sp>/s162/walk"; lwp() { python -I bin/local-wp.py --site "$SITE" "$@"; }`.
- **W0, guard and checks (before anything loads WordPress):** `cp -p` `wp-config.php` to `$S`; `config set AUTOMATIC_UPDATER_DISABLED true --raw`; `core version` (7.1.5 expected); the Rules' checks; the plugin list (`post-quality-manager active 3.9.0`, `plugin-check active 2.1.0`); `pqm_fs()->is_registered()` as user 1.
- **W1, rollback dump:** `db export "$S/pre-core.sql"`. It is used only if W2 fails.
- **W2, core to 7.2 (lasting):** `core update --version=7.2`, `core update-db`, `core version` (7.2), `core verify-checksums`, the plugin list. Rollback if any of these fails: `core update --version=7.1.5 --force`, `import "$S/pre-core.sql"`, then ask the owner. Then `plugin update plugin-check --version=2.2.0` (Decision 5) and the plugin list again.
- **W3, backup (doc step 1, story 160's W1):** the plugin list, the state, a checksum list of the whole plugins folder, `db export "$S/before.sql"`, a zip of `post-quality-manager/`. Then `WP_DEBUG` true, `WP_DEBUG_LOG` true and `WP_DEBUG_DISPLAY` false.
- **W4, switch (story 160's W2):** download v4.0.9 into `$S/release` and check it. `plugin deactivate post-quality-manager --user=1`, `plugin install <zip>`, `plugin activate postquality --user=1`, `postquality_fs()->skip_connection( false )` as user 1. Check "Free build" and the plugin list.
- **W5, REST smoke (doc steps 3–7):** the listener on 8765 in the background, the webhook URL, four role users, `GET /posts` per role, one `POST /trigger-review` and its capture line.
- **W6, screens:** `playwright-core` 1.65.0 in `$S/pw` (story 160's Decision 5), headless Edge, a WP-CLI session cookie for user 1, console and page errors collected, one screenshot per screen, which the agent views:
  1. Plugins: the row is active.
  2. Dashboard: the tiles, Fix next and the trend; the menu reads PostQuality with its icon.
  3. Post Reviews: the list, then Details on one reviewed post.
  4. Settings: each tab of `.pqm-tabs` in turn.
  5. n8n Workflow: the status block and both React islands.
  6. A demo post in the block editor: the box `postquality-review` shows its content, then its pane is collapsed and expanded once. Close the welcome guide if it opens.
- **W7:** `plugin deactivate postquality --user=1` then `plugin activate postquality --user=1`. Option and review-row counts are taken before and after.
- **W8:** doc step 9, `debug.log`.
- **W9, restore (story 160's W5):** stop the listener. `plugin delete postquality --skip-plugins`, then reinstall the 3.9.0 zip with `--force --skip-plugins`, `import "$S/before.sql"`, `cp -p` the W0 copy of `wp-config.php`, delete `debug.log`. Checks: plugin list, state, plugin-folder checksums and `cmp` on `wp-config.php`, four "same". Then `core version` 7.2 and `core verify-checksums`. Then `rm -r "${S:?}"`.
- The core update may add 7.2's new bundled theme. It stays with core.

**CI states:**
- Now: the branch is pushed with no pull request, so no CI runs. `ci.yml` runs only on pull requests and on pushes to `main`.
- During the walk: nothing is pushed.
- With the readme commit, the draft PR runs for the first time. Expected: all four checks pass. Each Plugin Check job shows 0 errors and run 48100703614's 22 warnings: 11 DirectQuery, 10 NoCaching, 1 AIProvider. Opened before that commit, both Plugin Check jobs would be red.
- After the owner merges: `main`'s Release run opens no release PR (AC5). PRs #78, #80 and #81 stay red until they get a new run on top of `main`. "Re-run jobs" reuses the original merge commit (GitHub docs).

## Open Questions

None open. The owner answered Open Question 1 (Plugin Check on the showcase) on 2026-12-08 with A: Decision 5.

## Verification

**Commands:**
- `git diff --stat origin/main...HEAD -- postquality src`: expected `postquality/readme.txt` alone, one line changed, at L5.
- `for f in tests/harness/*.php; do php "$f" || break; done`: expected all green; `release-header-harness.php` Row 7 passes on `7.2`.
- `gh pr checks <n> --repo vincentheimann/postquality-plugin`: expected four passes, and the annotations as in CI states.
- After the merge: the Release run's log says "No user facing commits found", and `gh pr list --repo vincentheimann/postquality-plugin` shows no release PR.

**Manual checks:** the agent views each W6 screenshot against the three reference screenshots.
