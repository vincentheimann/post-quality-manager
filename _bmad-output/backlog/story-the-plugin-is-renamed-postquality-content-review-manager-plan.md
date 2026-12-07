---
title: 'The plugin is renamed PostQuality Content Review Manager, with the slug postquality'
type: 'chore'
ticket: '154'
created: '2026-12-07'
status: 'built'
route: 'full'
route_source: 'pinned'
review: 'quick'
review_source: 'pinned'
lenses_ran: ['quick']
review_loop_iteration: 0
context: ['{project-root}/docs/brand.md', '{project-root}/docs/local-verification.md']
baseline_revision: 'd2d1e5d82453189764f9b808076db2d37afe4e44'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** WordPress.org's pre-review of 4.0.8 (2026-11-25) judged "Post Quality Manager" too generic and will not approve the plugin under that name and slug. The slug `post-quality-manager` names the plugin folder, the main file, the text domain, the release asset and the Freemius builds, and the name appears in WP Admin, the readme, the records and the artwork.

**Approach:** Build on bug 153's tree, after it merges. Move the folder and the main file with `git mv` in a commit that changes no content. Replace the text domain and the slug with a script, and prove the result with greps. Then change the names the canon sets, the build and release pipeline, the records and the artwork. Existing 4.0.x sites switch with a documented procedure and keep their data. 153 and 154 ship in one patch release, 4.0.9 (Open Question 1).

**Decisions (owner, 2026-12-07):**
- The display name is "PostQuality Content Review Manager". The short form is "PostQuality", one word.
- The slug, plugin folder, main file and text domain are `postquality`. If the reviewers refuse it, the fallback slug is `postquality-content-review-manager`.
- Story 96 (the SVN deploy) waits on 154.
- Story 153 comes first, and both ship in the reply build.

## Boundaries & Constraints

**Always:**
- Keep the code prefixes `PostQuality_`, `postquality_`, `POSTQUALITY_` and `postquality-`.
- Keep every stored name, the `pqm` names AGENTS.md keeps, the `class-pqm-*` file names and the REST namespace `post-quality/v1`.
- Keep the Freemius product id 41144 and the public key.
- Keep the GitHub repository's name and its addresses.
- Use `git mv` for every move.
- Script the replacements, and prove them with greps.
- Release-please sets the version. The commit types decide it: no `feat`, no `!` and no "BREAKING CHANGE" text in any commit message (Open Question 1).

**Never:**
- Rewrite history: ADR texts, `_bmad-output/`, `CHANGELOG.md`, past release notes, `PORTFOLIO.md` and its PDF.
- Rename the GitHub repository, BMad's `project_name`, the initiative folder `initiative-post-quality-manager`, or the repository folder on disk.
- Change the tagline.
- Bump a version by hand.
- Hold or type a license key, the Freemius password or the WordPress.org password. Those steps are the owner's.
- Change the Freemius dashboard apart from the upload of the renamed build (Design Notes, release order).

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Fresh install | Clean WP 6.6 site, `WP_DEBUG` on. The Free build `postquality-<v>.zip` is installed and activated. | One root folder `postquality/` holding `postquality.php`. Plugins lists "PostQuality Content Review Manager". The menu reads "PostQuality". `debug.log` holds nothing from the plugin. | No error expected |
| Switch, Free | A 4.0.8 Free install with settings and reviews. The switch-over procedure runs. | The options, the reviews table, the capabilities and the Roles grants are identical to before. The old folder is gone. | Deleting the old build before the new one is active runs its uninstall. The notes forbid that order. |
| Switch, Pro | A 4.0.8 Pro install with a sandbox license and Automated Reviews on. The procedure runs, the owner enters the license, and the schedule is set again. | The license is active and the lapse option is absent. One `postquality_cron_review_posts` event exists. The data is identical to before. | Activation does not restore the schedule. Step 5 does. |
| Delete the old build while the new one is active | The administrator deletes the old plugin from Plugins (WP-CLI: `plugin uninstall --user=<admin>`). | The old files are gone and every option, table row and capability stays. SDK 2.13.5 finds no instance for the old slug: `_uninstall_plugin_hook` L9837–9876, `get_module_id()`. | The walk proves it. If it fails, use the fallback in Open Question 10. |
| Both active | The new build is activated while the old one is active. | Not supported. Freemius's dual-activation branch cannot tell two copies of the same build apart. The notes say to deactivate the old one first. | Not tested |
| Release run | The release PR is merged after the dashboard's slugs change. | The Free root is `postquality/postquality.php` and the Pro root is `postquality-premium/postquality.php`. The release is published with `postquality-<v>.zip`. | A wrong root fails the job, so the release stays a draft and Freemius keeps the version pending. |
| German fixtures | Fixtures `postquality-de_DE.l10n.php` and `postquality-de_DE-<md5('admin/build/index.js')>.json` in `wp-content/languages/plugins/`, with the de_DE locale. | `__('Settings','postquality')` returns "Einstellungen", and `load_script_textdomain('postquality-app','postquality')` returns the JSON. Without the fixtures, the strings are English. | No error expected |

</frozen-after-approval>

## Code Map

Counts were taken on bug 153's tree (`fix/153-per-post-rights`); re-count them at build time.

**The plugin, `post-quality-manager/` → `postquality/`:**
- `post-quality-manager.php` → `postquality.php`:
  - Header: Plugin Name L3, Text Domain L15.
  - Freemius init `'slug'` L40. `premium_slug` defaults to `{slug}-premium`, so it is not passed.
  - Comment L73 `post-quality-manager-premium/`.
  - The `plugin_icon` path L119.
  - Comment L187.
  - The dual-activation branch L71–81 does not change.
- `admin/img/post-quality-manager.png` → `admin/img/postquality.png`, following Freemius's `<slug>.png` convention.
- `'post-quality-manager'` literals: 421 in 9 PHP files, which are 418 translation calls, two `wp_set_script_translations` calls (`class-pqm-admin.php` L286, `class-pqm-meta-box.php` L102) and the init slug. There are 291 more in 23 `src/` files.
- Places that name the plugin (Task 5):
  - `class-pqm-admin.php`: L3–5 (comment), menu L73–74, welcome notices L159/168/178, privacy text L664 and its name L675.
  - `class-pqm-meta-box.php`: L3 and the box's title L41.
  - `class-pqm-cron.php`: the schedule label L20.
  - `class-pqm-n8n.php`: User-Agent L235, comment L723, Application Password name L1170.
  - `class-pqm-rest-api.php`: L3, the not-connected message L676, the feedback environment line L1148.
  - `admin/css/pqm-admin.css` L2 and `admin/js/pqm-admin.js` L2.
  - `readme.txt`: name L1, first sentence L17, menu paths L30, L31, L39 and L63.
  - `src/dashboard/feedback.js`: the subjects L38–39.
- Kept on purpose:
  - `class-pqm-n8n.php` `credential_names()` L1066–1068, the provisioning message L1410, and the templates' `name` fields ("Post Quality — …", "Post Quality webhook - …").
  - The two translators comments in `class-pqm-admin.php` L1999/2008, which quote those names.
  - Checked: a set-up site is matched by its stored ids (`update()` L1563–1574 maps `$setup['credentials'][role]`), the workflow keeps its current name in n8n (L1574), and the Application Password is revoked by uuid (L1193).
- No code hard-codes the plugin folder (grep), so Freemius's "I have hard-coded the plugin's folder name" box stays unticked.

**Pipeline and tooling:**
- `.gitattributes` L13 and `.gitignore` L16. Without the move of L13, `* text=auto eol=lf` normalizes the SDK's CRLF files.
- `package.json` `build` and `start` `--output-path` lines, and its description. The `name` stays (Open Question 11).
- `release-please-config.json` L12 and L16.
- `bin/zip.js`, `bin/build-free.php` (L9–10, L159–188), `bin/derive-free-template.php` L7 and L102, `bin/count-cost-example.py` L16 and L50.
- `bin/directory-preview.php` L3–4, L29–30 and L129. Its matching loop needs `$n >= 1`: today it counts only the name's first two or more words, so the one-word name `postquality` would not match.
- `.github/workflows/ci.yml`: L1, L18, L26, L81–92, L112, L132, L154–159 and L180–194. Plugin Check's slug is the basename of `build-dir` (plugin-check-action at the pinned SHA, `action.yml` L97), so no `slug` input is needed.
- `.github/workflows/release.yml`:
  - L8 and L85–96 (the zip), L167 (the readme path), L211–232 (the Free check).
  - The Pro root is only logged (L181). Add an assertion for it.
- `.github/PULL_REQUEST_TEMPLATE.md` L14 and `.github/ISSUE_TEMPLATE/bug_report.yml` L21.
- `_bmad/custom/bmad-build.toml` L10 and `bmad-code-review.toml` L38 (paths).
- `.claude/skills/release/SKILL.md`: the zip names and the root folder. `.claude/skills/lcm/SKILL.md` L13: the vendor path.

**Tests:**
- Every `tests/harness/*.php` and `tests/harness/lib/*.php` that names the folder, the main file or the hook names: `activate_post-quality-manager.php` in `free-build-harness.php` L685–686, `plugin_dir_url` L200, L717–725.
- `prefix-harness.php` L75 and L329.
- `directory-preview-harness.php` L38–80.
- `release-header-harness.php`: L33, L47, L94–95 and L100–107.
- `tests/js/settings-tabs`, `workflow-file-copy` and `workflow-status` tests (`SCRIPT`).
- `tests/i18n/`: two fixtures and `README.md`. The md5 of `admin/build/index.js` does not change.
- Name expectations:
  - The welcome notices: `render-matrix-harness.php` L1293–1295.
  - The box's title: `meta-box-harness.php` L92–93.
  - The not-connected message: `quota-harness.php` L306.
  - The environment line: `free-build-harness.php` L353 and `rest-posts-harness.php` L716.
  - The User-Agent: `lib/n8n-world.php` L224.
  - The Application Password name: `n8n-provisioning-harness.php` L71 and `n8n-managed-harness.php` L289.
  - The SDK's opt-in text: `setup-harness.php` L814.
  - The subjects and the environment line: `tests/js/dashboard-feedback.test.js` L113–165.

**Records:**
- `docs/brand.md`: L1, L9–10, L71, L80–83, L98, L107–110 and § Naming L116–143.
- `docs/distribution.md`: L5, L9, L18, L27–29, L32, L36, L83, L86, L108 and L125.
- `docs/local-verification.md`: 18 lines.
- `README.md`: 13 lines. `AGENTS.md`: 10 lines, inside the `bmad:context` block, which needs a hand-edit note.
- `CLAUDE.md`, `CONTRIBUTING.md` and `SECURITY.md`.
- `docs/policies/` (5 files), `docs/cost-example.md`, `n8n/workflow-diagram.md` and `.claude/skills/prioritize/SKILL.md` L3.
- `memory/`: `naming.md`, `MEMORY.md`, `delivery-pipeline.md`, `freemium-and-roles.md`, `admin-ui-rebuild.md`, `local-verification.md` and `workspace-layout.md`.
- `docs/release-notes/unreleased.md` (153 creates it).

**Artwork:**
- `bin/outline-wordmark.py`: `RUNS` L40–44 and `<title>` L183.
- `assets/icon.svg` `<title>`, `assets/lockup-b.svg` and `assets/lockup-b-dark.svg`.
- `assets/src/banner.html` L48–54 and the two banner PNGs.

**The SDK (2.13.5, read 2026-12-07), behind the switch-over procedure:**
- `_deactivate_plugin_hook()` L8186–8209 registers the uninstall callback for the old file.
- Core's `uninstall_plugin()` (7.1.5) includes the old main file, which returns early when the new build has loaded the SDK, and fires `uninstall_<old file>`.
- `_uninstall_plugin_hook()` L9837 calls `get_instance_by_file()` L2934, which calls `get_module_id()`. That only matches loaded instances by slug, so it returns false for `post-quality-manager` and nothing runs.
- `_activate_plugin_event_hook()` L7406–7413 unregisters only the new build's own basenames.

## Tasks & Acceptance

The tasks are written for the recommended answers. A task marked (OQn) changes with that answer.

**Execution — build session 1, PR A: the move, the slug and the pipeline.** Rebase this branch onto `main` after 153 merges.
- [ ] Commit 1, `refactor(plugin): move the plugin folder and main file to postquality`. Rationale: the commit changes no content, so history follows the files.
  - `git mv` the folder to `postquality/`, then the main file to `postquality.php`, then `admin/img/post-quality-manager.png` to `postquality.png`.
  - `git mv` the two `tests/i18n/` fixtures to `postquality-de_DE.l10n.php` and `postquality-de_DE-pqm-app.json`.
  - Change `.gitattributes` L13 and `.gitignore` L16 in the same commit.
  - Check that `git show -M --stat` shows only renames plus those two lines.
- [ ] Commit 2, `fix(plugin): the plugin is PostQuality Content Review Manager, with the slug and text domain postquality`. Rationale: this is the one changelog line; it makes the build what the directory asked for.
  - In `postquality/postquality.php`: the header's Plugin Name and Text Domain, the Freemius `slug`, the L73 comment (`postquality-premium/`) and the icon path.
  - Script `'post-quality-manager'` to `'postquality'` in `postquality/**/*.php` (vendor excluded) and `src/**/*.js`.
  - `readme.txt` L1 and L17.
- [ ] Commit 3, `build:` and `ci:` commits. Rationale: the tooling must find the new folder; the Pro assertion catches a dashboard slug left unchanged before anything is published.
  - Every path, zip name and message in the pipeline files listed in the Code Map.
  - `directory-preview.php`: its slug and name, the Plugin Name "PostQuality directory preview", and the matching loop changed to `$n >= 1`.
  - New in `release.yml`'s Freemius step, after both fetches: fail unless the Pro zip's single root is `postquality-premium/` holding `postquality.php` (Open Question 16).
  - The `release` and `lcm` skills, and the two `_bmad/custom` paths.
- [ ] Commit 4, `test:` commits. Rationale: this is AC 2 and AC 4 as a lasting check.
  - Every harness, JS test and i18n README path.
  - `release-header-harness.php` Rows 1, 4 and 5 follow the new names.
  - New Row 8: the header's Text Domain equals the plugin folder's name, `postquality`. No file in `postquality/` (vendor excluded) or `src/` contains `post-quality-manager` except a `github.com/vincentheimann/post-quality-manager` address.
  - `directory-preview-harness.php`: `postquality`, "PostQuality" and the full name match. "post quality" and "content review manager" pass through.

**Execution — build session 2, PR B: names, release notes, records and walks.**
- [ ] Task 5, copy: `fix(admin): the plugin names itself PostQuality in WP Admin`. Rationale: AC 3.
  - Change every place in the Code Map's list of places that name the plugin.
  - The menu, the box's title, the schedule label and the menu paths read "PostQuality". The welcome notices, the privacy text and its name, the feedback subjects and the environment line give the full name.
  - The User-Agent becomes `PostQuality/<version> (+https://postquality.com)` (Open Question 3).
  - The Application Password name becomes `PostQuality (n8n) <date>` (Open Question 2).
  - Comments in `src/` and `tests/` that name the box read "PostQuality meta box".
  - `bug_report.yml` L21.
  - Update the harness and JS expectations in the Code Map.
  - New `release-header-harness.php` Row 9: in `postquality/` (vendor excluded), "Post Quality" with a space occurs only in the kept n8n names: "Post Quality — ", "Post Quality webhook - " and L1410's "the Post Quality workflow".
- [ ] Task 6, `docs/release-notes/unreleased.md`. Rationale: AC 5. The notes are public, and outside Free installs from GitHub may exist.
  - Add a first paragraph under "Upgrading from an earlier version": the rename and the steps from Design Notes in public form (deactivate the old build, upload and activate the new zip, then delete the old build only once the new one is active). For Pro: the license again, and the schedule toggle.
  - 153's "Post Quality Manager now asks" becomes "PostQuality now asks".
- [ ] Task 7, records, as `docs:` commits. Rationale: AC 7.
  - ADR 0019 through `/adr`, "The plugin is renamed after the directory's review": it supersedes story 10's naming canon, with alternatives (a)–(d) in Design Notes. Add it to `docs/adr/README.md`.
  - `docs/brand.md`:
    - Rewrite § Naming: the 2026-12-07 decision; the table rows for the full name, the short form, and the slug / folder / text domain / zip root / release asset (`postquality`, `postquality-<v>.zip`, Pro root `postquality-premium`).
    - Replace the rule "submit with the full name so the directory derives the slug" with "the slug is requested from the review team; the full name would derive the fallback".
    - "Post Quality" stays only in the n8n names.
    - § Lockup and the banner composition per Open Question 7, and the icon and asset paths.
  - `memory/naming.md`: rewrite it. Keep the story 88 and 91 facts; the fixture names change. Update its `MEMORY.md` line.
  - `docs/distribution.md` rows (Code Map), including a new row "Freemius Slug / Paid version slug", read 2026-12-07.
  - `docs/local-verification.md`: the paths, `plugin check postquality`, the preview's search and slug, and a new section "Switching from a 4.0.x build", with the procedure and the walk.
  - In `memory/`: `delivery-pipeline.md` (zip names and roots, the Pro assertion), `freemium-and-roles.md` (the SDK keys a site's records by slug, so a slug change starts it over; the delete fact once walked, dated with 2.13.5 line numbers), `admin-ui-rebuild.md`, `local-verification.md` and `workspace-layout.md`. The plugin folder inside the repository is `postquality/`; the repository folder keeps its name.
  - README, AGENTS.md (hand-edit note in the context header), CLAUDE.md, CONTRIBUTING, SECURITY, `docs/policies/` (GitHub addresses stay), `docs/cost-example.md`, `n8n/workflow-diagram.md` (its credential name stays) and `prioritize` L3.
- [ ] Task 8, artwork (Open Question 7). Rationale: AC 7's second line.
  - Change `RUNS` and `<title>` in `outline-wordmark.py`, and `<title>` in `icon.svg`. Re-run the script for both lockup SVGs.
  - Re-lay `banner.html` and draft both PNGs (brand.md re-render recipe and font check).
  - The owner looks at the band and the banner draft before the PNGs are committed (hitl). The screenshots do not change (Open Question 8).
- [x] Task 9, walks W1–W4 (Verification), recorded in the Implementation Notes (W1, W3 and W4 in 82a6ae7, W2 in 5c369e3; all four passed). Rationale: AC 5 and the ticket's check outside the criteria (the owner looks at the result of W2).

**Execution — build session 3, the site (Open Question 9):** a pull request in `postquality.com`, after PR B, with the policy pages copied from `docs/policies/`.
- `_config.yml` title, `_includes/lockup.html` and `header.html`, the `<title>` in `assets/icon.svg`.
- `_tools/og-card.html`, then `assets/og-card.png` re-rendered.
- The copy in 12 files.
- `_tools/check_cost_copy.py` L24 becomes `PLUGIN / "postquality" / "readme.txt"`. `PLUGIN`, the repository folder, stays.
- The capture note in the README.

**Coordinator, outside the repository (not this build's):**
- The workspace `CLAUDE.md` table: the template path becomes `post-quality-manager/postquality/templates/…`.
- The agent-local memory mirror's naming and text-domain lines.
- The Freemius browser-agent prompt (Design Notes, step 1) and the WordPress.org display name (Open Question 6).

**Acceptance Criteria:**
- Given the branch, when the greps in Verification run, then the only lines that name `post-quality-manager` are the addresses and records in Design Notes. The counts of `'postquality'` literals equal the counts of `'post-quality-manager'` before the change, and the kept names are untouched.
- Given the reply build's release run, when its log and artifacts are read, then the Free root is `postquality/postquality.php`, the Pro root is `postquality-premium/postquality.php`, and both headers read the new name and text domain (Pro with the "Pro" suffix Freemius adds).

## Implementation Notes

Session runs from the workspace root; bmad-build applied by hand (workspace CLAUDE.md, owner rule 2026-10-16). Planner and implementer subagents on Opus 5.5 (owner delegation rule 2026-12-07); the session model (Fable 5.2) frames, decides, checks security and does the final check. Planned in a scratchpad worktree because the shared tree held bug 153's build.

**Build session 1, PR A (2026-12-07):**
- Built by the implementer subagent (Opus 5.5) in the same scratchpad worktree, on `fix/154-move-slug-pipeline` from `main` at 5715261 (153 merged) with this plan cherry-picked; that commit is the baseline. bmad-build rendered once from the worktree and step 03 followed by hand. Deviation from step 03 ("no push"): the coordinator's brief has the implementer push and open the draft PR at the end of step 03, under the project's commit rule (owner, 2026-10-29); the review (step 04) follows on that PR.
- Commits: `chore(tickets)` (the owner's decisions, status, baseline), then the plan's four: `refactor(plugin)` (217 renames at 100 %, the SDK's CRLF files untouched, plus the `.gitattributes` and `.gitignore` lines), `fix(plugin)` (header, init slug, icon path, readme; the script replaced 421 PHP and 291 JS literals, all inside translation calls apart from the two `wp_set_script_translations` and the init slug), `build:`, `ci:`, `chore:` and `test:`.
- Deviations from the plan, each small:
  - The new `release-header-harness.php` row is Row 10, not Row 8: Rows 8 (story 118) and 9 (entry 8) exist. PR B's planned "Row 9" becomes Row 11.
  - Row 10 adds one check beyond the plan: `release.yml` checks the Free root `postquality/postquality.php` and, in the Freemius step, the Pro root `postquality-premium/postquality.php`, so the I/O matrix's release row has a lasting check in the sweep.
  - Commit 3 is three commits: `build:` (bin/, `package.json`, release-please config), `ci:` (the workflows and the PR template), `chore:` (the `release` and `lcm` skills and the two `_bmad/custom` paths).
  - `/release` step 7 keeps one `post-quality-manager` on purpose: reading the previous release's readme needs the old folder up to v4.0.8.
  - The shorter text domain let prettier join 42 wrapped calls in 16 `src/` files (whitespace only, one `{ ' ' }` before a JSX expression included); folded into the `fix(plugin)` commit so it lints clean.
  - `directory-preview-harness.php` also passes the old slug, "postqualit" and "postquality content review managers" through, and drops "quality manager" and "post quality managers".
- Found: the built bundles carry webpack's chunk-loading global `webpackChunkpost_quality_manager`, derived from the `package.json` name the plan keeps (Open Question 11). It has underscores, so neither AC 4's search nor Row 10 matches it, and no user sees it. Skipped: setting webpack's `output.uniqueName` — add if the reviewers flag it.
- Left for PR B, as the plan assigns (Task 7): the records whose paths PR A makes stale (AGENTS.md, README, CONTRIBUTING, `docs/local-verification.md`, `docs/distribution.md`, `docs/brand.md`, `docs/cost-example.md`, `docs/policies/readme-external-services.md`, `n8n/workflow-diagram.md`, `memory/`), and `bug_report.yml` L21 (Task 5).
- Matrix audit (step 03): rows 1–4 and 7 are walks W1–W4, PR B's Task 9, not run yet; row 5 is not tested by design. Row 6 (release run): Row 10 checks that `release.yml` names both roots, and the Pro root lines ran locally against four made-up zips (the right root passes; the old Paid slug, the old main file and a second root fail with the error line); only the release run proves what Freemius returns. Row 7's domain side runs in Rows 4 and 5 (both script registrations and the fixtures' strings in `postquality`).
- The two replacement scripts stayed in the session scratchpad, not in the repository.
- Review fixes, 2026-12-07:
  - `.gitignore` also ignores `post-quality-manager/admin/build/`, for now. A tree checked out before the move keeps that folder. Without the line, `npm run zip` would refuse to run there, and a `git add -A` would commit the bundles. Drop the line once no tree holds the old folder.
  - `bin/zip.js`'s comment and closing line say that "Replace current with uploaded" works only on a site already on `postquality/`. A 4.0.x site switches by `docs/local-verification.md`, "Switching from a 4.0.x build" (Task 7).
  - `release.yml`: the Free check now requires the single root `postquality`, like the Pro check. Row 10 pins that line.
  - The Pro error line and `/release` step 7 now give the way out:
    - Correct the Paid version slug and re-run the job once.
    - If the re-run fails the same way, the pending version keeps the old root. The owner then chooses between deleting that pending version in Freemius before re-running, and shipping the next patch version.
    - Both places say that whether Freemius sets the root at upload or at download is unverified.
- `post-quality-manager` lines kept on purpose outside Design Notes' "Where `post-quality-manager` stays":
  - Row 10 of `release-header-harness.php`: its docblock, its label and its search string.
  - The old-slug inputs in `directory-preview-harness.php`: Rows 2 and 4, each a label and a value.
  - The "up to v4.0.8" line in `/release` step 7.
  - The transitional `.gitignore` line.
  - The 4.0.x folder that `bin/zip.js`'s comment names.
- Decision (coordinator, 2026-12-07): sessions 1 and 2 ship as one pull request, #57, and session 2 continues on this branch. Reason: `main` must never hold the moved folder while AGENTS.md, `memory/` and the release notes still describe the old one. The two sessions stay; the split into PR A and PR B is dropped. PR C for the artwork and the website's own story are unchanged. The owner is told.

**Build session 2 (2026-12-07), on the same branch and pull request #57:**
- Built by the implementer subagent (Opus 5.5) in the same scratchpad worktree, from 9bb19c9; bmad-build rendered once from the worktree and step 03 followed by hand for Tasks 5–8. The same deviation as session 1: the implementer pushes and updates the draft PR at the end of step 03.
- Commits: `fix(admin)` (Task 5: the copy, the harness and JS expectations, Row 11), `docs:` (Task 6: the release notes), `chore:` (Task 8, the script part: the icon's title and the lockup SVGs), then `docs:` for Task 7 (ADR 0019 with the index and this ticket's References; brand.md, distribution.md and naming memory; local-verification.md and memory; README, AGENTS.md and the community files and policies; three more memory lines).
- Deviations from the plan, each small:
  - Row 11 (planned "Row 9") also scans `src/`, as Row 10 does. Its allowed strings are "Post Quality — ", "Post Quality webhook - " and L1410's whole phrase "remove the Post Quality workflow and credentials in n8n by hand"; the two translators comments pass through the second.
  - The hook suffix WordPress derives from the menu title moves with it: `postquality_page_postquality-posts`, no longer `post-quality_page_…`. No code reads it (the enqueue gates capture the hook at registration; the notices match `postquality-`), so only `class-pqm-admin.php`'s comment and the stub ids in `render-matrix-harness.php` and `meta-box-harness.php` follow.
  - `setup-harness.php`'s stand-in for the SDK's opt-in text names the new Plugin Name, as the SDK would.
  - The release notes add one sentence the plan did not list: Settings → Privacy may report that the suggested policy text changed, since WordPress compares the plugin's name with its text.
  - The policies' "Last updated" lines move to 2026-12-07 in the three files whose text changed (privacy, refund, terms); support.md changed nowhere but its GitHub addresses, which stay.
  - `docs/user-paths.md`'s title follows the name too (not in the Code Map).
  - The outliner ran with the user-site fontTools 4.68 (`python -E -P`, offline), not `uv run --no-cache --with fonttools`, which needs PyPI: the previous script reproduced the committed SVGs byte for byte in that environment first. Lockup B is 425.02 × 64 at T = 32 (about 345 px wide at a 28 px tile, the clear space aside).
- Left on purpose:
  - Task 8's banner part goes to PR C: `assets/src/banner.html` and both banner PNGs keep the 2026-11-10 lockup until the owner has looked at a draft (Decision 7); brand.md says so. Decision 7's wording ("before the scripts' output is committed") could also cover the lockup SVGs; they are one commit (`chore:`), easy to drop if the owner wants to see them first.
  - Task 9, walks W1–W4, with the owner. Until W2 has run, nothing says the WP Admin delete was verified: the release notes' step 5 sentence ("With the new copy active, this removes the old copy's files and nothing else.") and local-verification step 4 ("Read in SDK 2.13.5's source, not walked yet") wait for it, and so does the delete fact in `memory/freemium-and-roles.md`.
  - The `docs:` rename of `unreleased.md` and the version are the release's (`/release` step 3).
- Kept `post-quality-manager` lines added this session, beyond Design Notes' list: the 4.0.x folder named in local-verification's "Installing a build" and "Switching from a 4.0.x build" (its WP-CLI commands target the old folder), CONTRIBUTING's switch sentence, brand.md's superseded mention, distribution.md's superseded values (slug, text domain, zip names, the Freemius slugs read today), and dated history in memory (3.0.0's and 4.0.0's assets, the 2026-10-28 SDK tag).
- Matrix audit (step 03): as session 1 left it. This session adds no row's check; rows 1–4 and 7 stay walks W1–W4 (Task 9), and Row 1's names in the shipped files now have Rows 10 and 11.
- Verification (2026-12-07, on the session's last commit): `php -l` clean on the 16 touched PHP files; 27 harness files green (26 harnesses plus `fs-stub.php`; release-header 43 passed); `npm run lint:js` clean; `npm run test:unit` 224 passed; `npm run build` writes `index.js` and `meta-box.js`; `bin/build-free.php` writes the single root `postquality/` with Plugin Name "PostQuality Content Review Manager" and Text Domain `postquality`; `npm run zip` gives `dist/postquality-fix-154-move-slug-pipeline.zip`, one root `postquality/`, 259 files, the same header. The built bundles carry no "Post Quality".

**Walks W1, W3 and W4 (2026-12-07, an Opus agent, the clean 6.6 site; W2 waits for the owner):**
- **Frame:** WordPress 6.6 (`db_version` 57155), PHP 8.1.29, MySQL 8.4.0, WP-CLI 2.12.0 as Local bundles it, Freemius SDK 2.13.5 in both builds (`class-freemius.php` identical). `AUTOMATIC_UPDATER_DISABLED` 1; `core version` 6.6 at the start and the end. Baseline: no plugin, 12 tables, 1 user, 142 options, no `debug.log`, no must-use folder, port 8765 free.
- **Builds:**
  - New Free build: `php bin/build-free.php` on 3dbf77d, zipped. One root `postquality/`, Plugin Name "PostQuality Content Review Manager", Text Domain `postquality`, `Version: 4.0.8` (release-please bumps it), no cron class; zip sha256 `4c2fdafe…eedf`.
  - Old Free build: the v4.0.8 Release asset `post-quality-manager-4.0.8.zip`, sha256 `26374a84…1151`, equal to the release digest; root `post-quality-manager/`.
- **Method:** `docs/local-verification.md`'s frame (backup verified before any change, the debug log on, restore, the three checks). Deviations:
  - No listener: no step sent a webhook. The n8n callback ran through `rest_do_request()` with the `X-PQM-Token` header and no user.
  - The site had no plugin, so the checksum list covers `wp-content/plugins/` and `wp-config.php`, and each restore first deleted the walk's plugin folders with `plugin delete` (files only).
  - Admin pages were read over HTTP with a login WP-CLI minted for user 1: status, title, PHP messages, the menu and the plugin rows. No JavaScript ran; the look stays the owner's.
  - A WP-CLI `--require` logger recorded the CLI calls' outgoing requests (method, host, path).
  - Activation and deactivation ran through WP-CLI as user 1. The opt-in's Skip was `postquality_fs()->skip_connection( false )` as user 1, what the screen's `…_skip_activation` handler calls (SDK L6907–6911).
- **Which delete runs uninstall code** (read 2026-12-07 on the site's core and WP-CLI 2.12.0):
  - The Plugins screen's Delete link (`wp_ajax_delete_plugin()`, `ajax-actions.php` L4770) and its bulk action (`plugins.php` L430) both call `delete_plugins()`, which runs `uninstall_plugin()` for an uninstallable plugin (`plugin.php` L969–970).
  - `wp plugin delete` removes the folder with `rd /s /q` and runs no uninstall code (`Plugin_Command::delete()` → `delete_plugin()`, L1362–1387, L1590–1620). `wp plugin uninstall` calls `uninstall_plugin()` like the screen, then deletes (L1204).
  - So W3's step 5 ran `delete_plugins( [ 'post-quality-manager/post-quality-manager.php' ] )` through `wp eval-file`, as user 1.

**W1, fresh install of the new Free build: pass.**

| Step | Expected | Got |
|---|---|---|
| Install, activate (user 1) | No fatal | "Plugin 'postquality' activated."; the activator ran from `postquality/`; no `debug.log` |
| Plugin row | "PostQuality Content Review Manager" | Same, links Opt In and Deactivate. Its `data-slug` is `postquality-content-review-manager`: WordPress derives it from the name |
| Opt-in | Asked once | The plugin's page shows the Freemius opt-in until Skip |
| Menu | "PostQuality" | "PostQuality" → Dashboard, Post Reviews, n8n Workflow, Settings |
| Admin pages | 200, no PHP message | 200 and 0 PHP messages on Plugins, the four plugin pages, a post's editor, the privacy guide and the WP Dashboard. No page holds "Post Quality"; the notice reads "Welcome to PostQuality Content Review Manager!" |
| Text domain | `postquality` | Header Text Domain `postquality`; on the English site nothing loads (`is_textdomain_loaded()` false); W4 proves the loading |
| REST | 200 | `GET /posts` as user 1: 200; anonymous: 401; `POST /save-review` with a wrong token: 401 |
| `debug.log` | Nothing from the plugin | None at all through W1 and W4 |
| Deactivate, uninstall (user 1) | The footprint in `memory/freemium-and-roles.md` (story 38's site gate) | "Uninstalled and deleted". No `postquality`/`pqm` option, user meta, post meta, table, capability, cron event or folder; `wp_user_roles` back to the baseline's md5. The SDK's six entries stay: `fs_accounts` (with `plugin_data[postquality]`), `fs_active_plugins`, `fs_api_cache`, `fs_debug_mode` and the two `fs_garbage_collection` site transients. No outgoing request |

- **Plugin Check 2.2.0**, installed after the `debug.log` read, run from the scratchpad on the installed build:
  - The docs' `plugin check postquality`: 0 `ERROR`, 22 `WARNING`. 21 are `WordPress.DB.DirectDatabaseQuery` (11 DirectQuery, 10 NoCaching) in `includes/class-pqm-db.php`; 1 is `PluginCheck.CodeAnalysis.AIProvider.DirectIntegration` in `includes/class-pqm-n8n.php` L1118.
  - The directory form's command (bug 125's ticket) with `--slug=postquality`: nothing.
  - The same command with `--slug=post-quality-manager`, the initial slug WordPress.org assigned at submission: 322 `ERROR_LOW_SEVERITY` `WordPress.WP.I18n.TextDomainMismatch` and 1 `WARNING` `textdomain_mismatch`. The build passes the form's scan only under the slug `postquality`. Low severity does not block an upload, but the reviewer sees it.

**W4, the German fixtures: pass.**

| Step | Expected (I/O row 7) | Got |
|---|---|---|
| Fixtures | `postquality-de_DE.l10n.php` and `postquality-de_DE-aa00a6c9d8ddb82857c6ba4f44b9853b.json` in `wp-content/languages/plugins/` | Copied; the walk created `languages/` and `languages/plugins/` |
| Locale | de_DE | `get_locale()` and `determine_locale()` de_DE |
| `__('Settings','postquality')` | "Einstellungen" | "Einstellungen" ("Post Reviews" → "Beitragsprüfungen"); `is_textdomain_loaded()` true |
| `load_script_textdomain('postquality-app','postquality')` | The JSON | 235 bytes holding "Durchschnittliche Bewertung", with the script registered at `admin/build/index.js` first, as the admin page does |
| WP Admin, with the fixtures | German labels | Submenu Dashboard, Beitragsprüfungen, n8n Workflow, Einstellungen; the Post Reviews title "Beitragsprüfungen"; "Durchschnittliche Bewertung" in the page's inline translation data; 0 PHP messages |
| Without the fixtures | English | "Settings", "Post Reviews"; `load_script_textdomain()` false; the admin labels English |

- Deviation: WordPress keeps `WPLANG` empty for a locale whose core pack is not installed (`sanitize_option()`; `wp option update WPLANG de_DE` answered "unchanged"). `tests/i18n/README.md` step 2 installs core's pack for that. The walk wrote `WPLANG` through `$wpdb` instead (no download), set it back to empty after the check, and removed the two copies and both folders by name.

**W3, the switch from 4.0.8 Free by the release notes' steps: pass.**
- **Setup:** 4.0.8 Free installed, activated as user 1, opt-in skipped. Then:
  - `postquality_settings` got the webhook URL `http://127.0.0.1:8765/webhook`, a website context, a brand voice and author quota 7 (`option patch insert`).
  - A second post, and three rows stored through `POST /save-review` with the site's token and no user: 201 three times; a wrong token: 401.
  - Free has no Roles tab (4.0.8 `class-pqm-admin.php` L600: Pro only) and no cron event of its own, so the capabilities are the activator's defaults and the cron list is core's 12 events.
- **Before-values** (option names with md5 hashes, never values):
  - Options `postquality_caps_version`, `postquality_db_version`, `postquality_names_version`, `postquality_settings` (keys `webhook_token`, `n8n_webhook_url`, `website_context`, `brand_voice`, `author_quota`) and `postquality_workflow_version_seen`.
  - `wp_postquality_reviews`: 3 rows. Capabilities: administrator 5, editor 4, author 2.
  - Core's 12 cron events; `uninstall_plugins` empty; active `post-quality-manager/post-quality-manager.php`.

| Notes' step | Done by | Got |
|---|---|---|
| 1. Back up | `db export` | B1: 13 tables, complete |
| 2. Pro only | — | Not applicable |
| 3. Deactivate Post Quality Manager; Skip a feedback form if it opens | CLI: `plugin deactivate post-quality-manager --user=1` | Deactivated. No form: 4.0.8 shows it only on a site that shares usage data. `uninstall_plugins` gains the old file → `Freemius::_uninstall_plugin_hook`; the row reads "inactive is-uninstallable"; data hashes unchanged |
| 4. Upload the new zip, Activate; Free asks again, answer as before | CLI: `plugin install <zip>`, `plugin activate postquality --user=1`, then Skip | Installed beside the old copy and activated. The plugin's page shows the opt-in again: the SDK starts `plugin_data[postquality]`, keyed by the new slug. Every plugin option hash, the table's hash, the capabilities and the cron list equal the before-values |
| 5. Delete Post Quality Manager; only the old files go | `delete_plugins()` as user 1, after the backup B2 | Check (b) below |
| 6. Pro only | — | Not applicable |
| Check (docs' step 6) | Pages, REST | Menu "PostQuality"; pages 200 without PHP messages; the n8n callback with the existing token stores a row (201), a wrong token gets 401; no `debug.log` |

- **(a) The new build reads the data: pass.** The settings read back (the webhook URL, the context, the voice, quota 7, a 36-character token). `GET /posts` 200 with both posts; `GET /reviews/1` 2 rows and `GET /reviews/8` 1 row, scores and statuses as stored; `GET /dashboard` 200. The n8n Workflow and Settings pages show the saved webhook URL.
- **(b) Deleting the old copy with the new one active keeps everything: pass.**
  - `is_uninstallable_plugin()` true. `uninstall_post-quality-manager/post-quality-manager.php` fired, and the SDK's callback ran past its user check (`WP_FS__UNINSTALL_MODE` defined).
  - `Freemius::get_instance_by_file()` found no instance: `find_slug_by_basename()` (L10319) maps the old file to `post-quality-manager` through `file_slug_map`, and `get_module_id()` (L2895) finds no loaded instance with that slug. `after_uninstall` never fired. The folder is gone; no outgoing request.
  - Against the before-values, only `active_plugins`, the folder list and the SDK's own entries differ (`fs_accounts` now holds both slugs' records, the old one stays; `fs_api_cache` appears). Every plugin option hash, `wp_postquality_reviews` (3 rows, same md5), the capabilities of all five roles and the cron list are identical. `uninstall_plugins` is empty again: core consumes the entry.
- **(c) Deleting the old copy while no copy is active loses the data: confirmed, the warning holds.**
  - On a copy of B2 (the old files reinstalled, B2 imported, the state checked equal), the new build was deactivated as user 1, then `delete_plugins()` ran for the old copy as user 1.
  - The old main file loads its own SDK instance, `get_instance_by_file()` finds it, and the plugin's uninstall runs.
  - Lost: all five plugin options, the settings with the webhook token among them (so an imported workflow's callbacks would be refused); `wp_postquality_reviews` with its 3 rows (12 tables left); the five capabilities from administrator, editor and author (`wp_user_roles` back to the baseline's md5).
  - Kept: the posts, the new build's files (inactive, now with their own uninstall entry), the SDK's `fs_accounts` records. No outgoing request: the skipped site is not registered.
- **(d) Both active: silent, recovered.**
  - On a copy of B1 (the old copy active with its data, the new build's files present but inactive), `plugin activate postquality --user=1` answered "Plugin 'postquality' activated.", exit 0: no fatal, no notice, no `debug.log`, no outgoing request.
  - Hooks in order: `activate_plugin` (new), `deactivate_plugin` and `deactivated_plugin` (old), `activated_plugin` with only the new build active.
  - Why: the old copy loads first. The new main file takes its `elseif` branch and calls `set_basename( ! is_premium(), __FILE__ )`, that is `set_basename( true, … )`, so the old instance treats the new file as its premium copy, and its `_activate_plugin_event_hook()` deactivates the "free" one (`deactivate_on_activation`, L7406–7450). Core re-reads `active_plugins` after the hooks (`plugin.php` L711).
  - The new build's own `PostQuality_Activator::activate()` does not run in that request, since the file returned early. Nothing needs it: the table, the capabilities and the token exist. Data: identical to the before-values.
  - Recovery: the opt-in showed again (Skip), then step 5 with the new build active. Data identical to the before-values; only the SDK transient `fs_plugin_post-quality-manager_activated` stays until it expires.
  - A first run of (d) was discarded: the walk's own trace hooks printed inside `activate_plugin()`'s output buffer and caused WP-CLI's "unexpected output" error. It was rerun from B1 with the trace written to a file.
- **What bears on W2 (Pro), read in the code, not walked:**
  - The SDK keys its records by slug, now seen on Free (the opt-in again), so Pro asks for the license again.
  - Step 5 on Pro: the old Pro file `post-quality-manager-premium/post-quality-manager.php` maps to `post-quality-manager` in `file_slug_map` too, so `get_instance_by_file()` should find no instance either. W2 proves it.
  - Both active on Pro: the branch calls `set_basename( false, … )` for two premium copies, so the new file becomes the old instance's free basename, and its activation should take the free branch, which deactivates the premium (old) copy. Not required by the plan.
- **`debug.log` over the walk: nothing from the plugin.** Seen and set aside per phase:
  - core's `wp_update_themes()` and `plugins_api()` warnings that WordPress could not reach WordPress.org over HTTPS (the site's update check, and WP-CLI's Plugin Check install, which then used WP-CLI's cached 2.2.0 zip);
  - 102 "Undefined variable $current" warnings from one of the walk's own `wp eval` reads of core's source.
- **Restore: done, three "same".**
  - The walk's plugin folders were deleted (files only), the clean dump imported ("12 tables dropped first, 12 tables now"), `wp-config.php` copied back (`cmp` identical), no `debug.log`.
  - "plugin list: same", "tables, reviews, users, log: same", "plugin files, wp-config.php: same".
  - The options (transients aside) are the same except core's `cron`: its hourly `wp_privacy_delete_old_export_files` fell due during the walk, and WP-Cron moved it one hour on; the same 12 events.
  - WordPress 6.6, `AUTOMATIC_UPDATER_DISABLED` 1, port 8765 free. Five `lwp import` runs: B2, B1 twice, the clean dump twice.
- **Records that the walk makes stale (not edited here, for the coordinator):**
  - `docs/local-verification.md`, "Switching from a 4.0.x build", step 4: "Read in SDK 2.13.5's source, not walked yet (story 154, walk W2)" is now walked for Free (this W3).
  - The same step 4: "Never `plugin uninstall` the old build". `plugin uninstall` runs the screen's `uninstall_plugin()`: it is as safe as the screen's Delete while the new build is active, and destroys the data like it when no copy is active. The plan's W2 uses it as its step 4.
  - The same section, step 2: "the main file's dual-activation branch does not tell two copies of the same build apart". On Free the SDK deactivates the old copy itself, silently, and the data stays.
  - The release notes: every Free step is true as written. Optional precision for the warning: "your settings, reviews and role rights included", since the capabilities go too.

**Session 2 review fixes (2026-12-07, the implementer):**
- The release notes and local-verification's switch section now hold the walked facts (W1, W3, W4) and the Pro case: no Update now or auto-update on the old Pro copy (and what to do if it ran), the Pro folders and display name, where the Pro zip comes from, deleting an inactive old Free copy too, WordPress's "and its data" confirmation, no review in flight during the switch, `--fields=next_run_gmt,schedule`, `<old folder>` for `post-quality-manager-premium`, and the uninstall/delete rule. The lapse-option sentence is gone. The workflow download is `postquality-workflow-<host>.json`. Rows in the Review Triage Log.
- Plugin Check on the new Free build (W3's install): nothing with `--slug=postquality`; 322 `TextDomainMismatch` findings with `--slug=post-quality-manager`, the slug the directory assigned at submission. The pre-review email announces that warning as expected until the reviewers change the slug, so story 38's reply must ask for `postquality` explicitly.

**Walk W2, the switch from 4.0.8 Pro (2026-12-07, an Opus agent, the clean 6.6 site; three stages around the owner's two license entries): pass.**
- **Frame:** as W1, W3 and W4. `core version` 6.6 at the start and the end, `AUTOMATIC_UPDATER_DISABLED` true. The baseline matched W1's record (no plugin, 12 tables, 1 user, 142 options, no `debug.log`, no must-use folder, port 8765 free). The backup was verified before any change: 12 `CREATE TABLE`, complete trailer.
- **Builds:**
  - Old Pro: the 4.0.8 release run's artifact `post-quality-manager-4.0.8-pro.zip` (run 45411185910, not expired), the plugin zip inside sha256 `97de288d…a043`. One root `post-quality-manager-premium/`, main file `post-quality-manager.php`, Plugin Name "Post Quality Manager Pro", Freemius slug `post-quality-manager`.
  - New Pro, a stand-in, since no Pro zip of the renamed build exists before the release: `npm run zip` on 3b9f161 (sha256 `423c0178…cb2e`), repackaged under the root `postquality-premium/` (sha256 `501ea183…e852`). Its 223 files are byte for byte the npm zip's; only the root name differs. Main file `postquality.php`, slug `postquality`, `is_premium` true, `Version: 4.0.8`.
  - How the stand-in differs from Freemius's Pro zip, read against 4.0.8's: Freemius adds " Pro" to the Plugin Name, the header `Update URI: https://api.freemius.com` and `'is_live' => true`; it drops the SDK's `README.md` and `composer.json`; it re-prints every PHP file (the same code). The release also bumps the version and builds the bundle after `npm ci`. The real row therefore reads "PostQuality Content Review Manager Pro".
- **Method:** the docs' frame (backup, the debug log on, restore, the three checks). Deviations:
  - The owner entered the sandbox license twice in their browser: on the old build between stages A and B, on the new one between B and C. The agent never saw a key; licensing was read as SDK booleans and the plan name, `fs_accounts` as key names with numeric keys masked.
  - The screens' own paths ran over HTTP with a session WP-CLI minted for user 1: the Settings form posted to `options.php` as a browser posts it, the Account page's `deactivate_license` form, the row's Deactivate link, Add New Plugin → Upload Plugin and its Activate link, and the row's Delete as core's `updates.js` sends it. The JavaScript dialogs were read in the SDK's templates and in `updates.js`, not clicked.
  - `DISABLE_WP_CRON` was on from the first Automation save to the restore, so no batch ran: a schedule set from the form is due at once.
  - No listener: the webhook pointed at 127.0.0.1:8765 with nothing on it, and no step sent one. The n8n callback ran through `rest_do_request()` with `X-PQM-Token` and no user.
  - Step 5's delete ran with a temporary must-use tracer that logged every hook whose name holds "uninstall", and `delete_plugin` / `deleted_plugin`, in that one request. The walk removed it, and the folder it created, before the restore.
  - Verification names `lwp plugin uninstall` for step 5; the walk took the screen's Delete, which runs the same `uninstall_plugin()` (W3).

**Stage A, 4.0.8 Pro before a license:**

| Step | Got |
|---|---|
| Install, activate (user 1) | "Plugin 'post-quality-manager-premium' activated."; no request to Freemius from the CLI; no `debug.log` |
| Plugins row | "Post Quality Manager Pro", Activate License \| Deactivate. Activate License opens the SDK's "Activate License" dialog (Cancel, Agree & Activate License) |
| Menu and pages | "Post Quality", no submenu. `admin.php?page=postquality-dashboard` is the license screen: "Welcome to Post Quality Manager ! To get started, please enter your license key:", the field "License key", Activate License, "Don't have a license key? Activate Free Version". Post Reviews, n8n Workflow and Settings answer 403 "Sorry, you are not allowed to access this page." |
| Notice | From the second admin page on: "Pro is installed. Enter your license key to unlock it. Activate your license" (story 65's filter) |
| State without a license | Settings by `option patch insert` (the webhook URL on 127.0.0.1, a context, a voice, quota 7), a second post, three rows through `POST /save-review` with the token: 201 three times; a wrong token: 401 |

**Stage B, the old build licensed, then the notes' steps 2–4:**
- Licensed: registered, paying, `can_use_premium_code` true, plan pro; the four plugin pages answer 200, and Account joins the menu.
- Then, through the Settings form: Automated Reviews on (event `postquality_cron_review_posts`, `daily`, due at the save's time), and the Roles tab's View reviews for Contributor.
- Before-values: the five plugin options with md5 hashes, 3 review rows (md5 and CHECKSUM TABLE), capabilities administrator 5, editor 4, author 2, contributor 1, subscriber 0, the `wp_user_roles` md5, `uninstall_plugins` empty, the lapse option absent. A mid-walk dump was taken.

| Notes' step | Done by | Got |
|---|---|---|
| 2. Account → Deactivate License | The Account page's form (`fs_action=deactivate_license`): what its link submits after the JS confirm and, for a renewing license, after "Cancel Subscription?" → "Don't cancel subscription" → Proceed | "Your license was successfully deactivated, you are back to the Free plan." Still registered, plan free, not paying. The lapse option is not written. The plugin pages stay 200; the data and the `fs_accounts` key names are unchanged |
| 3. Deactivate the old copy; Skip the form | The row's Deactivate link, which "Skip & Deactivate" follows when no reason is chosen | The form opens, since the site shares usage data: "Quick Feedback", Skip & Deactivate / Cancel. "Plugin deactivated." The `postquality_cron_review_posts` event and the SDK's sync event are gone; `uninstall_plugins` gains the old file → `Freemius::_uninstall_plugin_hook`; the data is unchanged |
| 4. Upload the new zip, Activate | Add New Plugin → Upload Plugin, then Activate Plugin | Installed to `postquality-premium/`. Activate lands on `admin.php?page=postquality-dashboard`, the license screen: "Welcome to PostQuality Content Review Manager ! To get started, please enter your license key:". Row "PostQuality Content Review Manager" (the stand-in has no Pro suffix), menu "PostQuality", notice "You are just one step away - Complete "PostQuality Content Review Manager" Activation Now": a new install for the SDK, under the new slug. Every plugin option md5, the settings and token, the reviews table, the capabilities and `wp_user_roles` equal the before-values |

**Stage C, the new build licensed, then steps 5 and 6:**

| Notes' step | Done by | Got |
|---|---|---|
| Check | Reads, the four pages | Registered, paying, plan pro. Pages 200 without PHP messages. Data equal to the before-values. `fs_accounts` holds `plugin_data`, `plugins`, `plans` and `sites` for both slugs; both `sites` records name the same Freemius install |
| 5. Delete the old copy | The row's Delete as `updates.js` sends it: `wp_ajax_delete_plugin()` → `delete_plugins()` → `uninstall_plugin()`, user 1 | Confirm: "Are you sure you want to delete Post Quality Manager Pro and its data?" Answer `success`; the folder is gone. The decisive check below |
| 6. Untick Enable, Save Changes; tick it, save again | The Settings form, twice | "Settings saved — they apply on the next command. No n8n re-import needed." twice. One event `postquality_cron_review_posts`, `daily`, its next run at the second save's time: due at once, so "the first scheduled run starts right away" holds. The daily time moves from the old schedule's to the save's |
| Callback | `POST /save-review` with the stored token, then a wrong one | 201 (a fourth row) / 401 `rest_forbidden`; rows 1–3 unchanged |

- **The decisive check (I/O row 4): pass for Pro.** With the new build active, deleting the old Pro copy through the screen removed its files and nothing else.
  - The tracer saw `pre_uninstall_plugin`, core consuming the `uninstall_plugins` entry, `uninstall_post-quality-manager-premium/post-quality-manager.php` (the SDK's `_uninstall_plugin_hook` ran past its user check: `WP_FS__UNINSTALL_MODE` is defined from then on), then `delete_plugin` and `deleted_plugin`.
  - No `fs_after_uninstall_*` hook fired, so `PostQuality_Activator::uninstall()` did not run: `get_instance_by_file()` found no loaded instance for the old slug (`file_slug_map` maps the old file to `post-quality-manager`), as W3 found for Free. At the request's end the five plugin options and the reviews table were there.
  - Against the licensed before-values only `active_plugins` differs (the new build): every plugin option md5, the settings with the token, the 3 rows (same md5 and CHECKSUM TABLE), the capabilities of all five roles (Contributor's grant included) and `wp_user_roles`; `uninstall_plugins` is empty again. The new build stayed licensed. The delete sent nothing to Freemius.
  - The old slug's entries stay in `fs_accounts`: `plugin_data`, `plugins`, `plans`, `sites`, `admin_notices` and its `file_slug_map` line. Nothing reads them; the SDK never deletes them (story 38's site gate).
- **I/O row 3 (Switch, Pro): pass.** The license is active on the new build, the lapse option is absent, one event exists after step 6, and the data is identical.
- **Not shown locally:** Freemius's activation limit (localhost activations are unlimited); the real Pro zip of the renamed build (root, Pro suffix, `Update URI`); the "Update now" path for the old copy once a version is Released; both Pro copies active at once; the docs' WP-CLI variant of step 6 (`cron event schedule … <next_run_gmt> <schedule>`), not run.
- **License cleanup (chore 81):** the license was freed on the old build (stage B) and on the new one (stage C), each time with "Don't cancel subscription"; the sandbox subscription stays. Freemius keeps one install record for this site, now without a license: the two slugs got the same install.
- **`debug.log`: nothing from the plugin.** Three warnings in stage A came from the walk's own CLI call of the SDK's `main_menu_url()` (WordPress's `$menu` is null in WP-CLI); none after.
- **Restore: done, three "same".** The walk's plugin folder was deleted (files only), `before.sql` imported ("13 tables dropped first, 12 tables now"), `wp-config.php` copied back (`cmp` identical, so `DISABLE_WP_CRON` and the debug constants are gone), `debug.log` deleted. The options equal the baseline's except core's `cron`: its events due during the walk ran after the import and moved on (as in W3). No Freemius option, no walk session, no must-use folder; WordPress 6.6; port 8765 free.
- **Records the walk makes stale (not edited here, for the coordinator):**
  - The release notes, step 2: the confirm and the "Cancel Subscription?" dialog, where "Don't cancel subscription" keeps the renewal. Step 3: the button reads "Skip & Deactivate", and on Pro the form does open. Step 4: after Activate the license screen opens by itself. Step 5: "walked on a test site with the Free build" now holds for Pro too.
  - `docs/local-verification.md`, "Switching from a 4.0.x build": the same in steps 1–3; step 2's "but Pro is not walked yet (W2)"; step 4's "Pro waits for W2"; step 5's note that the form's re-arm moves the daily time to the save's.
  - `memory/freemium-and-roles.md`, the slug bullet: "Pro waits for W2".

**After walk W2 (2026-12-07):** the release notes' steps 2–6, local-verification's switch section and the freemium memory follow W2's record (the license deactivation's dialogs, Skip & Deactivate, Pro's license screen after Activate, the delete walked for Free and Pro, the schedule's time after the re-arm).
- Not shown locally: Freemius's activation limit (localhost activations are unlimited); the real Freemius Pro zip of the renamed build (root `postquality-premium/`, the " Pro" suffix, `Update URI`); the old Pro copy's "Update now" path once a version is Released; the WP-CLI re-arm of the schedule (`cron event schedule … <next_run_gmt> <schedule>`).
- Open after this PR: the banner images, PR C, with the owner's look at a draft; the website's own story; the release-day order, where release PR #55 is merged only in the same sitting as the Freemius slug change; story 38's upload of the Free build and the reply asking for the slug `postquality`.

## Plan Change Log

## Review Triage Log

Build session 1's review, 2026-12-07: lens quick, one pass; verdicts by the coordinator.

| # | Finding | Severity | Verdict | Resolution |
|---|---------|----------|---------|------------|
| 1 | `.gitignore`'s moved line leaves the old build folder untracked in existing trees | medium | patch | fixed in bc1b031 |
| 2 | `bin/zip.js`'s install advice is wrong for a 4.0.x site | low | patch | fixed in bc1b031 |
| 3 | No documented way out after a failed Pro-root assertion; a re-run uploads nothing (unverified which way Freemius behaves) | medium | patch | the error line and `/release` step 7, b6b6cf9 |
| 4 | The Free check did not require a single root | low | patch | fixed in b6b6cf9; Row 10 pins it |
| 5 | Intentional `post-quality-manager` lines missing from Design Notes' list | low | rejected | its fix would edit this plan's criteria; listed in Implementation Notes instead, 9bb19c9 |
| 6 | AGENTS.md, memory and the release notes left stale by session 1 | medium | resolved | sessions 1 and 2 ship as one pull request (coordinator decision); this session's Tasks 6–7 |

Build session 2's review, 2026-12-07: lens quick, one pass; verdicts by the coordinator; every patch fixed by the implementer the same day.

| # | Finding | Severity | Verdict | Resolution |
|---|---------|----------|---------|------------|
| 1 | "It offers no update" is false for a licensed Pro site: once Released in Freemius the old Pro shows Update now (and can auto-update), and the SDK's updater would unpack into the old folder | medium | patch | release notes and local-verification: no Update now, auto-updates off until switched, what to do if it ran |
| 2 | The Pro steps read as if Pro looked like Free (folders, display name, where the zip comes from, an inactive old Free copy) | medium | patch | a Pro sub-line per step in the release notes |
| 3 | WordPress's delete confirmation says "and its data", against "removes the files and nothing else" | low | patch | the release notes warn of it; safe with the new copy active (walked for Free); "role rights" added to the closing warning |
| 4 | A review in flight during the switch has its callback refused and stays processing | low | patch | switch when no review runs (Pro: no scheduled batch), in both places |
| 5 | Step 0 reads `recurrence`, step 5 needs the schedule's name; the commands name only `post-quality-manager`, not `post-quality-manager-premium` | medium | patch | `--fields=next_run_gmt,schedule`; `<old folder>` and the opening line name both folders |
| 6 | "Never `plugin uninstall`" is wrong; step 4 was walked for Free | low | patch | one rule: uninstall and Delete run the same `uninstall_plugin()`, safe only with the new build active; `plugin delete` is the fallback; W3 cited |
| 7 | Three record errors: the old main file calls `set_basename()` before returning, the lapse option is not written by license deactivation, step 2's reason is inaccurate on Free | low | patch | local-verification steps 1, 2, 4 and the freemium memory bullet |
| 8 | CONTRIBUTING and the Local test zip paragraph forbid Delete outright, against the switch | low | patch | "never while no other copy of the plugin is active" |
| 9 | ADR 0019's Context says the icon and the lockup already said "postquality" | low | patch | corrected (the ADR is new in this PR) |
| 10 | brand.md § Imagery direction still gives the banners lockup B | low | patch | lockup C since story 154 |
| 11 | Stale lines: delivery-pipeline L55's zip names, MEMORY.md's meta box name; distribution.md and delivery-pipeline state as fact that Freemius names both roots after the slugs | low | patch | new names; only the Pro root is known to follow the Paid version slug, the Free root's source is first shown by the 4.0.9 run |
| 12 | The workflow download is still `post-quality-workflow-<host>.json` | low | patch | `postquality-workflow-<host>.json` |
| 13 | The privacy registration lost its space after the comma | low | patch | restored |
| 14 | The lockup SVGs were committed before the owner's look (e4c4a55) | — | rejected | false as a defect: the owner said on 2026-12-07 to keep the commit; the banner images still wait for the owner's look in PR C |

Walk W2's findings, 2026-12-07; verdict by the coordinator.

| # | Finding | Severity | Verdict | Resolution |
|---|---------|----------|---------|------------|
| W2 | W2 findings (walk, 2026-12-07): release-notes steps 2–6 and the switch section's wording (step 2: a wrong choice at "Cancel Subscription?" cancels a renewal) | medium | patch | this commit, with the docs commit 319e9d4 |

## Design Notes

**Facts settled since the ticket (2026-12-07):**
- The owner's decisions are in Intent.
- Freemius dashboard, read by the owner's browser agent (read only):
  - Settings → Information has an editable "Slug" ("If your item is listed on the WordPress.org repository, use the exact same slug.") and "Paid version slug", which is `post-quality-manager-premium` today and must differ from the free slug.
  - SDK Integration repeats "Paid version slug". The box "I have hard-coded the plugin's folder name in the code" is unticked, the title suffix is "Pro", and "WordPress.org Compliant" is ticked.
  - There is no Save button: the page may save on change. There is no separate WordPress.org slug field. Deployment lists 4.0.8, 4.0.7 and 4.0.6 as Released.
- Freemius, read in SDK 2.13.5's source and docs:
  - The release API calls use the product id.
  - `sites[slug]` and `plugin_data[slug]` are keyed by slug with no migration, so a site that was connected starts over: the opt-in is asked again, and Pro needs its license again.
  - `premium_slug` defaults to `{slug}-premium`.
  - The slug names the product folder at deployment and serves updates.
  - Freemius does not document whether the Free zip's root comes from the dashboard's slug or from the uploaded zip. The release run's assertions settle it before publishing.

**Release order (owner hitl steps marked H):**
1. 153 merges. PR A and PR B merge. The `docs:` PR renames `unreleased.md` to `4.0.9.md` (`/release` step 3), and the release PR proposes 4.0.9.
2. H: in one sitting, with a browser-agent prompt the coordinator writes and the values read back after a reload:
   - Freemius → Settings → Information: Slug `postquality`, Paid version slug `postquality-premium`, product name "PostQuality Content Review Manager". The store title and sender name follow Open Question 5.
   - Leave the SDK Integration boxes alone.
   - Then merge the release PR straight away. The slugs and the renamed build's upload never happen apart: in between, a 4.0.8 download would come out under the new root with the old main file.
3. `release.yml` uploads the build as pending and fetches both builds, then checks the Free root, the Pro root (new), the Free strip and the version. Only then does it publish the GitHub Release with `postquality-4.0.9.zip`. A red check leaves a draft, and Freemius keeps the version pending.
4. The agent reads the log, downloads both artifacts, and reports `unzip -Z1 | head` and the header's Plugin Name and Text Domain of each.
5. H: switch the production site, which runs Pro, with the procedure below, using the run's `-pro.zip` artifact. Do it before step 6: once the version is Released, the old 4.0.8 Pro would be offered an in-place Freemius update across the folder change, which leaves the old main file missing and the plugin deactivated (untested).
6. H: set the version to Released in Freemius.
7. H: story 38's steps 3 and 4: upload the Free zip and send the reply asking for the slug `postquality`.
8. If the reviewers refuse, do a second mechanical pass to `postquality-content-review-manager` (the same script and dashboard step) in 4.0.10.

**Switch-over procedure (owner's sites; Local through `lwp`, production through WP Admin or WP-CLI):**
0. Back up the database. For Pro, also note `wp cron event list --hook=postquality_cron_review_posts --fields=next_run_gmt,recurrence`.
1. Pro only: Post Quality → Account → Deactivate License. This frees the activation: Freemius's record of the site is keyed by the old slug and does not carry over, and local walks cannot show the activation limit because localhost activations are unlimited. The lapse option it writes is cleared by step 3's activation.
2. Plugins → Deactivate the old build. If the feedback form opens, choose Skip. Pro's deactivation clears the schedule; the data stays.
3. Plugins → Add New Plugin → Upload. Free uses `postquality-<v>.zip`. Pro uses the `-pro.zip` artifact, unzipped once, with root `postquality-premium/`. Then Activate. Free: answer the opt-in as before. Pro: the owner types the license key.
4. Plugins → Delete the old build. Delete it only now: with the new build active, deletion removes its files and nothing else (I/O row 4, walk W2). Fallback if W2 disproves it: `wp plugin delete <old folder>` (files only) or the host's file manager, never Delete.
5. Pro only: `wp cron event schedule postquality_cron_review_posts "<next_run_gmt>" <recurrence>`. In WP Admin, Settings → Automated Reviews: untick and Save, then tick and Save. A Save with no change reschedules nothing (`update_option` fires no `updated_option`), and the first run then starts at once.
6. Check:
   - The menu reads PostQuality, and the Dashboard and Settings are as before.
   - Pro: Account shows the license, and exactly one cron event exists.
   - `debug.log` holds nothing from the plugin.

**Where `post-quality-manager` stays:**
- `github.com/vincentheimann/post-quality-manager` and its subpaths:
  - `readme.txt` L51 and L80, `feedback.js` L34 and its test L285, `ISSUE_TEMPLATE/config.yml`.
  - The push and `--repo` lines in AGENTS.md, `bmad-build.toml` L22 and the skills.
  - README, `docs/policies/support.md`, memory, and the site's `_config.yml` and `support.md`.
- `post-quality-manager-archive`.
- `initiative-post-quality-manager`, BMad's `project_name`, and `package.json` / `package-lock.json` `name` (Open Question 11).
- The repository folder on disk: `memory/workspace-layout.md` and `bmad-setup.md` name it, and the site's `check_cost_copy.py` `PLUGIN`.
- History: ADRs 0001–0018, `_bmad-output/`, `CHANGELOG.md`, `docs/release-notes/4.*.md`, `PORTFOLIO.md` and its PDF, `memory/lessons.md`.
- The new release notes and ADR 0019, where they name the old folder on purpose.
- The record rows that state the old slug as superseded: `brand.md`, `naming.md`, and the `distribution.md` initial-slug row.
- "Post Quality" also stays in the Local site name "Post Quality Showcase", in "Portfolio - Post Quality", and in the kept n8n names.
- Script rule for the code set: replace `post-quality-manager` except after `vincentheimann/` or `initiative-`, and except before `-archive` or `.git`. Records are edited by hand.

**ADR 0019 alternatives:**
- (a) `postquality` with "PostQuality Content Review Manager": chosen.
- (b) The reviewers' `postquality-content-review-manager`: the fallback.
- (c) Keep the name and argue: rejected, because the review blocks approval.
- (d) A new brand: rejected, because the domain, the account and the artwork are all "postquality".

**Commit types (Open Question 1):** the repository merges with rebase, so every commit reaches release-please. Only commits 2 and 5 are `fix`, and they become the two changelog lines beside 153's. Everything else is `refactor`, `build`, `ci`, `test` or `docs`, which are hidden. Result: 4.0.9.

**Size:** the plan is about 9,000 tokens (5,100 words), about 5.6 times the 1,600 guideline. Each session's plan section is about 1,500–2,500 tokens.
- PR A is the folder, the slug and the pipeline. It is green alone, but it is not releasable alone: the menu still reads "Post Quality". The owner merges no release PR between A and B.
- PR B makes the reply build complete. Task 8's artwork can go in its own PR C, because the zip does not carry it; that PR is needed before story 96's first deploy.
- The site follows on its own.

## Verification

**Commands:**
- Before Commit 2, record the counts: `git grep -o "'post-quality-manager'" -- 'postquality/*.php' ':(exclude)postquality/vendor' | wc -l` (expected 421) and the same over `src` (291). Afterwards the same counts for `'postquality'` must be equal, and both old counts must be 0.
- `git grep -n post-quality-manager -- postquality src tests bin .github release-please-config.json .gitignore .gitattributes _bmad/custom .claude/skills` -- expected: only lines with `vincentheimann/post-quality-manager`.
- The counts of `PostQuality_`, `postquality_`, `POSTQUALITY_`, `post-quality/v1`, `X-PQM-Token`, `pqm` and `class-pqm-` are equal before and after the change (`git grep -c` summed). `git diff --stat main -- _bmad-output CHANGELOG.md PORTFOLIO.md docs/adr/000* docs/adr/001* 'docs/release-notes/4.*'` is empty, except the ADR index.
- `npm run lint:js`, `npm run test:unit` and `npm run build` -- expected: green, with `postquality/admin/build/index.js` and `meta-box.js` present.
- `php -l` on every touched PHP file, and `for f in tests/harness/*.php; do php "$f" || break; done` -- expected: all green, Rows 8 and 9 included.
- `php bin/build-free.php <new dir>` and `npm run zip` -- expected: root `postquality/` holding `postquality.php`, and `free-build-harness.php` green.
- `gh pr checks <n> --repo vincentheimann/post-quality-manager` -- expected: the four checks green on PR A and PR B, both Plugin Checks included.

**Manual checks (agent with `lwp`, on the clean WordPress 6.6 Local site of story 38; never production or its copy):**
- W1, fresh install: install and activate the branch's Free build. Expected: I/O row 1, then `lwp plugin check postquality` without errors.
- W2, Pro switch:
  - Set up the site: 4.0.8 Pro from the 4.0.8 release run's `-pro.zip`. The owner activates a sandbox license. Settings are saved with the capture as webhook, Automated Reviews are on, there is one review, and a Roles grant is set.
  - Record the option names with md5 hashes of their values (never print a value), the reviews row count, the capabilities per role, the cron event, `is_paying()` and the lapse option.
  - Run the procedure with the branch's `npm run zip` Pro build. Locally its root is `postquality/`; only the release produces `postquality-premium/`. Step 4 is `lwp plugin uninstall <old folder> --user=<admin>`.
  - Expected: I/O rows 3 and 4. The owner looks at the result before the release.
- W3, Free switch: 4.0.8 Free from its GitHub Release, with data. Run steps 2–4. Expected: I/O row 2.
- W4, i18n: copy the renamed fixtures into the language folder, set de_DE, run the two `lwp eval` checks, remove them. Expected: I/O row 7.
- Restore the site. List every sandbox license activation and Freemius install that W2 created, for the owner to remove (chore 81).

## Open Questions

All sixteen were answered on 2026-12-07 when the owner approved the plan, each at its recommendation; the tasks above, written for those answers, stand. Items 5–9 and 12 are recorded here only: they are no build session's code (the owner's steps, PR B's or a later story's). The technical items 11, 15 and 16, and the `directory-preview.php` match fix in the Code Map (`$n >= 1`), were accepted by the coordinator on the owner's behalf within the approval: the owner's "all nine as recommended" covered the owner-facing questions.

1. **Version and commit types.** Decision (owner, 2026-12-07): a patch, 4.0.9. Only `fix`, `refactor`, `build`, `ci`, `test`, `docs` and `chore` commits, and no "BREAKING CHANGE" text anywhere (commit messages, PR bodies). Not chosen: 4.1.0 with a `feat`; 5.0.0.
2. **The Application Password's name.** Decision (owner, 2026-12-07): `PostQuality (n8n) <date>`. The ticket's AC 3 is amended accordingly (ticket Notes, Decision 2026-12-07). Not chosen: the full name.
3. **The User-Agent.** Decision (owner, 2026-12-07): `PostQuality/<version>`. Not chosen: `PostQualityContentReviewManager/<version>`.
4. **The n8n names.** Decision (owner, 2026-12-07): unchanged, no template bump; a follow-up ticket only if the owner wants n8n to show "PostQuality". Not chosen: change them in this freeze build.
5. **The Freemius store title and sender name.** Decision (owner, 2026-12-07): "PostQuality", in release-order step 2 (owner's step, recorded only). Not chosen: keep "Post Quality".
6. **The WordPress.org account's display name.** Decision (owner, 2026-12-07): "PostQuality", changed by the owner before the reply (recorded only). Not chosen: keep "Post Quality".
7. **The lockup and banner layout.** Decision (owner, 2026-12-07): as recommended, B one line wrapping on narrow headers, C stacked in the banners beside the 64 px tile; the owner looks at a draft of the band and the banner before the scripts' output is committed, and Task 8 may be its own PR C (recorded only; not PR A). Not chosen: B on one line in the banner at a smaller size.
8. **The screenshots.** Decision (owner, 2026-12-07): no recapture here; story 96 recaptures them before its first deploy (recorded only). Not chosen: recapture now.
9. **The website.** Decision (owner, 2026-12-07): a story of its own after 154, filed through `bmad-ticket`; story 38 waits only for the plugin (recorded only). Not chosen: this story's last PR.
10. **A code guard for the switch-over.** Decision (owner, 2026-12-07): no code guard; the switch-over procedure and a release-notes paragraph, with step 4 proven by walk W2. If W2 disproves step 4, the guard (b) becomes the answer. Not chosen now: the guard in `PostQuality_Activator::activate()` and on `admin_init`.
11. **The `package.json` name.** Decision (owner, 2026-12-07; technical, accepted by the coordinator on the owner's behalf within the approval): keep `post-quality-manager`, the repository's name, which release-please's node type reads as the component. Not chosen: rename it.
12. **The Pro license on production.** Decision (owner, 2026-12-07): deactivate it on the old build first, procedure step 1 (owner's step, recorded only). Not chosen: activate on the new build and free a slot if refused.
13. **The split into sessions.** Decision (owner, 2026-12-07): three sessions, PR A, PR B (optionally with PR C for the artwork) and the site's story. Not chosen: one session.
14. **The timing.** Decision (owner, 2026-12-07): build now with `postquality`. Not chosen: wait for the reviewers' confirmation.
15. **A meta-box translation fixture.** Decision (owner, 2026-12-07; technical, accepted by the coordinator on the owner's behalf within the approval): none; the harness proves the domain of its registration and the app fixture proves the mechanism. Not chosen: add one.
16. **The Pro root assertion in `release.yml`.** Decision (owner, 2026-12-07; technical, accepted by the coordinator on the owner's behalf within the approval): add it; an unchanged Paid version slug fails before anything is published. Not chosen: log only.
