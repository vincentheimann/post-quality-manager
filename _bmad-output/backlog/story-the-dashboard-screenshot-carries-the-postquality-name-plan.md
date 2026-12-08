---
title: 'Story 160 — the Dashboard screenshot carries the PostQuality name'
type: 'chore'
ticket: '160'
created: '2026-12-08'
status: done
baseline_revision: 'f0f7e57126c5690a9228db1b3675e2af4dab9244'
route: 'full'
route_source: 'pinned'
review: 'quick'
review_source: 'pinned'
lenses_ran: ['quick']
review_loop_iteration: 0
context: ['{project-root}/docs/local-verification.md', '{project-root}/docs/brand.md']
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Screenshot 3 (the Dashboard), a byte copy of postquality.com's hero `dashboard.png`, shows WP Admin's menu with the old label "Post Quality". Story 96's first live deploy would publish it to the listing.

**Approach:** Recapture the same frame from the released 4.0.9 Free build on the showcase, inside the walk (backup, switch from its 3.9.0 copy, capture, restore). Export the site's PNG and WebP by the October recipe, and make screenshot 3 a byte copy of the PNG. The records and both draft PRs go first; the pictures follow the owner's look.

**Decisions:**
1. Owner, 2026-12-08: screenshot 3 only. Screenshots 1 and 2 stay, and so do the site's `review-list` and `review`: they show no name.
2. Owner, 2026-12-08: the site's `dashboard.png` and `dashboard.webp` belong to this story, in a second, small site PR.
3. Owner, 2026-12-08: it runs now because story 96's first live deploy waits for it. Story 96's SVN password is stored only once this story is done.
4. Ticket (owner, 2026-12-08, story 96's Open Question 6): a ticket of its own. Like story 159, it sits outside the review's code freeze, because no file the zip ships changes.
5. Owner, 2026-12-08 (Open Question 1, A): the capture tool is `playwright-core` at the lockfile's version (1.65.0), alone, installed into the walk folder with npm's cache there too, and deleted with the folder.
6. Owner, 2026-12-08 (Open Question 2, A): the page is captured as it draws. If the feedback card's edge shows in the frame, a second draft is also exported with the card hidden by the capture stylesheet, and the owner picks one at the look.

## Boundaries & Constraints

**Always:**
- The frame of `docs/local-verification.md` (Rules, backup, restore, checks) on the Local site "Post Quality Showcase" only. The owner starts it.
- Demo posts only. Nothing is written to the site for the capture: the CSS goes in through the browser.
- The 3.9.0 copy is deactivated before 4.0.9 activates, so the two are never active together. The old copy is never deleted or uninstalled.
- Walk files live in `<sp>/s160/` (`<sp>` = the coordinator's scratchpad) and are deleted at the end. The cookie is never printed, and `.secrets` is never read.
- The frame stays 2048 × 1488. `screenshot-3.png` is a `cp` of the site's new `dashboard.png`, and the WebP is encoded from the same capture.
- Records are edited with the Edit tool. Commits use only `docs:`, `chore(directory):` and `chore(tickets):`, so release-please cuts nothing.
- Only the Edge this run starts is stopped, by its PID or its exact profile path.

**Never:**
- `postquality/` (every shipped file, the readme and its captions included) or `src/`.
- Screenshots 1–2, `dashboard-phone`, the banners and icons, the names and folder of the directory files, `assets/portfolio/` and `PORTFOLIO.md`, or `docs/brand.md`.
- ADR 0019, or the tickets and plans of stories 41, 86, 122, 154, 157 and 159.
- Pictures committed before the approval, a merge, a force-push, `main`, or any other Local site.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Release zip | v4.0.9 asset | sha256 `c757b8f93a73cb595fe9ceec7d6f7f2c0b45af595be1b4c27b1ed60232d4ab76`, one root `postquality/` | different → STOP, nothing installed |
| Site busy | port 8765 taken, `pq-smoke-*` users, a preview in mu-plugins, or a `postquality/` folder | — | STOP, ask the owner |
| Old copy registered | `pqm_fs()->is_registered()` true | — | STOP before deactivating: SDK 2.13.4 (3.9.0) sends `is_active=false` to Freemius (`_deactivate_plugin_hook()` L8205–8248); ask the owner |
| Switch | 3.9.0 off, 4.0.9 on, opt-in skipped | `post-quality-manager inactive 3.9.0`, `postquality active 4.0.9`, "Free build" | a fatal or both active → restore, report |
| Frame | viewport 1024 × 744, DSF 2, the Dashboard | 2048 × 1488. Menu "PostQuality" over Dashboard, Post Reviews, n8n Workflow, Settings. Tiles 68, 3, 7, 4, 12; Fix next 34, 38, 40, 52, 57. No admin bar or footer | a plugin notice or other figures → STOP, find why. WordPress's own update nag or menu count badge → hidden by the stylesheet and recorded |
| Trend | the capture day | `GET /dashboard`: 8 points, the last 68 | the owner judges it at the look |
| Bottom edge | the feedback card (story 79) under the trend card | per Open Question 2 | — |
| Export | Pillow, PNG and WebP | 2048 × 1488 RGB, each < 250,000 bytes | PNG over → 256-colour palette (story 86), told at the look |
| Restore | after the capture | plugin list, state, plugin files, `wp-config.php`: four "same"; core version unchanged | restore again, or report |
| Look | drafts beside October's | approved → task 6 | changes named → a new walk |
| Merge | PR #70 merged first | fresh branch from main, cherry-pick; L58 keeps both clauses | never a force-push |

</frozen-after-approval>

## Code Map

Lines checked on `2631e8e` and the site's `f812467`. `git diff v4.0.9 -- postquality src` is empty.

- `assets/screenshot-3.png`: replaced at task 6 only, by `cp`.
- `docs/distribution.md`:
  - L58: after "story 159 … (approval below);", insert " story 160 recaptured screenshot 3 from the 4.0.9 Free build (approval below);".
  - L65: append ". `screenshot-3.png` recaptured by story 160 (<capture date>) from the 4.0.9 Free build, its menu reading PostQuality, the site's `dashboard.png` and `dashboard.webp` replaced by the same capture".
  - After L71, at task 6: the approval paragraph.
  - L55 stays: still true, and it sits next to PR #70's L56.
- `memory/naming.md` L17: the last sentence ("…the screenshots keep the old name until story 96's recapture.") becomes "Story 160 recaptured screenshot 3 and the site's `dashboard` capture from the 4.0.9 Free build (<date>, after the owner's look), so their menu reads PostQuality; screenshots 1 and 2 show no name."
- `memory/local-verification.md`: one line after L27, the Dashboard frame's recipe: the switch, the opt-in skip, the `.example` URL, the viewport, the stylesheet, the export settings, the trend points and what the walk met.
- `_bmad-output/initiative-post-quality-manager/ux-postquality-website/EXPERIENCE.md` L227: "the home hero's Dashboard capture keeps the 4.0.8 menu label until story 96 recaptures it" becomes "story 160 recaptured the home hero's Dashboard capture (WordPress.org screenshot 3) from 4.0.9, so its menu reads "PostQuality"". The logo sentence stays.
- Site (`../postquality.com`, branch `chore/160-dashboard-capture` from its `origin/main`, as story 122 did):
  - `assets/img/dashboard.png` and `dashboard.webp`: replaced at task 6.
  - `README.md` L25: the last sentence becomes "Plugin story 160 recaptured `dashboard` from the 4.0.9 Free build (<date>), so its menu reads "PostQuality"; WordPress.org screenshot 3 is the same PNG."
  - `index.html` L41 stays: 2048 × 1488, and the alt's figures (68; 3, 7, 4, 12; led by 34) are the frame's.
- Read, unchanged: `postquality/readme.txt` L73 (caption 3 holds); `docs/brand.md` L95 and L104–106; ADR 0019 L38. `bin/directory-preview.php` L181 and `docs/local-verification.md` L264 take the file by name.
- Trend: `PostQuality_DB::get_score_trend()` (`includes/class-pqm-db.php` L448–494) gives eight week-ends ending at `time()`. Each is the average of every listed post's latest Review result by then. `Sparkline` (`src/dashboard/sparkline.js` L43–49) draws a flat series on the middle grid line.
- Bottom edge: `FeedbackCard` follows the trend card (`src/dashboard.js` L181, L283 on), with `.pqm-dash-card { margin-bottom: 16px }`. By October's layout the trend card ends at about y 721, so the feedback card's top edge would fall inside the 744 px frame.
- PR #70 (story 96) also edits `docs/distribution.md` L30, L56, L58, L106 and L111, and `docs/brand.md` L98. Only L58 collides.

## Tasks & Acceptance

**Execution:**
- [x] The walk, W0–W5 (Design Notes), after hitl step 1 -- the capture and the four "same" -- AC2.
- [x] Drafts in `<sp>/s160/draft/`, plus `look/index.html` with October's screenshot 3 and the new draft side by side (and Open Question 2's variant if made) -- AC1, AC3.
- [x] Plugin records: L58, L65, naming.md L17, the local-verification line, EXPERIENCE.md L227. Commit `docs: the screenshot records name story 160's recapture`, push, open a draft PR without pictures -- AC5.
- [x] Site: README L25. Commit `docs: the README names the Dashboard recapture (plugin story 160)`, push (`git push https://github.com/vincentheimann/postquality.com.git chore/160-dashboard-capture`), open a draft PR without pictures -- AC5.
- [x] hitl step 3: the owner's look -- AC4.
- [x] After the approval -- AC1, AC3, AC4:
  - Site: copy in the two approved drafts and commit `chore(img): the Dashboard capture reads PostQuality, approved <date> (plugin story 160)`.
  - Plugin: `cp` the site's new PNG to `assets/screenshot-3.png`, add the approval paragraph after L71, and commit `chore(directory): screenshot 3 from 4.0.9 reads PostQuality, approved <date> (story 160)`.
  - Push both, then run Verification.
- [x] hitl step 5: the owner merges the site PR first, or both together. If PR #70 merged first: a fresh branch from main, cherry-pick, keep both clauses on L58.

**Acceptance Criteria:** the ticket's criteria 1–5 as written. Checks: AC1 the look and the frame row; AC2 the walk; AC3 Verification 3–5; AC4 the picture commits dated after the approval; AC5 Verification 4.

## Implementation Notes

- Build run by hand from the workspace root, in a git worktree: the session runs from the workspace root, so the workflow steps are applied by hand, with subagents in place of the skill's dispatches. Plan phase by an Opus subagent, 2026-12-08. No site was started.
- Facts found at the plan:
  - Release v4.0.9: `postquality-4.0.9.zip`, 1,179,941 bytes, digest as in the matrix (`gh release view`).
  - Pillow 12.3.0 on the system Python reproduces both October files byte for byte from `dashboard.png`: `save(PNG, optimize=True)` gives 210,734 bytes and `save(WEBP, quality=90, method=6)` gives 137,010 bytes. No `cwebp` and no ImageMagick on this machine.
  - `screenshot-3.png` and `dashboard.png` share sha256 `9fd10ec8…b569`.
  - Edge 158.0.4370.61, Node v22.23.4. The worktree has no `node_modules/`.
  - Story 86 took the frame at a 1024 px window at 2×, admin menu included.
- Departures from the ticket's sweep:
  - L55 unchanged.
  - The `memory/local-verification.md` line is added.
  - The feedback card is new since October.
  - The walk differs from the doc on four points: a core-update guard, a checksum list over the whole plugins folder, `wp-config.php` compared by `cmp`, and debug display off.
- Skipped: a `docs/local-verification.md` section for a site still on `post-quality-manager/`. Add it when the showcase moves to `postquality/` for good.
- Skipped: a harness for the pictures, since no code reads them (story 122's precedent).
- Owner, 2026-12-08: approved, kept whole; Open Questions 1 and 2 answered (A each), now Decisions 5 and 6.
- Implementation by an Opus subagent in the worktree and the site clone; the coordinating session (Fable 5.2) set the frame, checked the plan and runs the final checks.
- 2026-12-08, implementer: Execution tasks 1–4 done; stopped at hitl step 3, the owner's look. Main had moved (PR #70, `4c6b696`), so the work is on `feat/160-dashboard-screenshot-on-main` from `4c6b696`, the plan commit cherry-picked as `b3d1e39`; the first branch stays as pushed (Plan Change Log 1). Plugin commits `f0f7e57` (the approval; step 03's baseline), `bea8677` (the records), then the `memory/local-verification.md` line and this hand-over; site commit `c3204d3`. Draft PRs: plugin #73, site postquality.com#21, both without pictures. Deviations from the step files: step 03 says "No push", and tasks 3–4 and the coordinator's brief push and open the draft PRs; the plan's own records go in `chore(tickets):` commits. The records and PRs came before the walk (the coordinator's order); the `memory/local-verification.md` line came after it, since it records what the walk met.
- The walk, 2026-12-08 on the showcase, every line as printed:
  - W0: the `wp-config.php` copy equal to the live file (`cmp`); `AUTOMATIC_UPDATER_DISABLED` absent, then added; core 7.1.5. Port 8765 free, no `pq-smoke-*` users, no mu-plugins folder, no `postquality/` folder. Plugin list `plugin-check active 2.1.0`, `post-quality-manager active 3.9.0`. `pqm_fs()->is_registered()`: not registered (anonymous). No stop.
  - W1: the plugin list; the state (13 tables, `wp_pqm_reviews` 30 rows, 1 user, no `debug.log`); the checksum list of the whole plugins folder (3,247 lines); the dump (13 `CREATE TABLE`, complete); the plugin zip (250 entries, root `post-quality-manager/`). All present and non-empty before the switch. `WP_DEBUG` updated, `WP_DEBUG_LOG` and `WP_DEBUG_DISPLAY` (false) added.
  - W2: the zip 1,179,941 bytes, sha256 equal to the matrix and to the release asset's published digest, one root `postquality/`, `Version: 4.0.9`. 3.9.0 deactivated first, then 4.0.9 installed and activated: `postquality active 4.0.9`, `post-quality-manager inactive 3.9.0`; the two never active together. Skip: anonymous false → true, registered false throughout. URL saved. "Free build". `GET /dashboard`: 200, `connected` true, average 68, 8 trend points October 20 … December 8, all 68. The reviews table renamed to `wp_postquality_reviews` by the first load.
  - W3: `playwright-core` 1.65.0 in the walk folder; `cookie: 2 written`. Capture 1 (Edge PID 20848, closed by itself): menu "PostQuality" over Dashboard, Post Reviews, n8n Workflow, Settings; tiles 68, 3, 7, 4, 12; Fix next 34, 38, 40, 52, 57; no admin bar or footer. But WordPress's own notice "You are using the auto-generated password for your account" (core's `default_password_nag`, set for user 1 in the pre-walk dump) sat above the tiles and pushed the trend card's bottom to y 804, below the frame: Plan Change Log 2. Capture 2 (Edge PID 23128, closed by itself): the same menu and figures, no notice in the frame; the stylesheet hid the notice and the menu's update badges ("1" twice, Plugin Check 2.2.0 available). Trend card bottom 720.8, the feedback card's top 736.8, inside the frame: draft B as well (Decision 6). First load 6.9 s, then 0.8 s; no SDK redirect.
  - W4: draft A (as drawn) PNG 238,742 bytes, WebP 112,232; draft B (feedback card hidden) PNG 238,261, WebP 112,154. All 2048 × 1488 RGB; each WebP equals a `quality=90, method=6` encode of its PNG.
  - W5: step 9 `212 lines, 212 of them from WP-CLI itself`, nothing after. `plugin delete postquality --skip-plugins`; the 3.9.0 zip back (`Plugin updated successfully.`); `Imported …: 13 tables dropped first, 13 tables now.`; the `wp-config.php` copy back; `debug.log deleted`. Then `plugin list: same`, `tables, reviews, users, log: same`, `plugin files: same`, `wp-config.php: same`; core 7.1.5, as at W0; the guard gone with the copy. The walk folder deleted.
  - Outbound: a WP-CLI `--require` logger in the walk folder (method, host, path) saw only api.wordpress.org's update checks: W0's `plugin list` (plugins) and each `plugin install` (core, plugins, themes). Nothing to Freemius, n8n or Anthropic from WP-CLI. The server side of the two page loads could not be logged without writing to the site; the debug log held nothing from them. The browser asked secure.gravatar.com once per capture for the hidden admin bar's avatar (refused in capture 2).
- Drafts for the look: `<sp>/s160/draft/a/` and `draft/b/` (`dashboard.png`, `dashboard.webp`); the look page `<sp>/s160/look/index.html` shows October's screenshot 3, A and B at exactly half size, each linked to its file, and capture 1 as a reference.
- Verification so far: 1 pass. 2 pass (four "same", core unchanged). 3 pass on the drafts; the committed files at task 6. 4: since `4c6b696` the Code Map's files and this plan only, `postquality src` empty, the greps find nothing; the `cmp` waits for task 6. 5: the site branch holds `README.md` only until task 6; `check_cost_copy.py` prints `NO PROBLEMS`; the Jekyll build at task 6. 6: PR #73's four checks pass on `bea8677`.
- Step 03's matrix audit: Release zip, Site busy, Old copy registered, Switch, Frame, Trend, Bottom edge, Export and Restore are covered by the walk's printed lines and Verification 1–3, all run; Merge by Plan Change Log 1; Look waits for the owner. No harness, by the plan's choice (Skipped above).
- The look, 2026-12-08 (hitl step 3), the owner's decisions:
  1. The owner looked at October's screenshot 3 and drafts A and B side by side (the look page, through Claude in Chrome) and picked draft B: the feedback card hidden by the capture stylesheet, so the frame ends on the plain admin background, as in October.
  2. The owner confirmed that hiding WordPress core's "You are using the auto-generated password for your account" notice for the showcase's user 1 by the capture stylesheet only, with nothing written to the site, is fine, like WordPress's other nags (Plan Change Log 2).
  - The approval fell on the capture day, so `memory/naming.md` L17's "(2026-12-08, after the owner's look)" stands (Plan Change Log 5): no correction.
- 2026-12-08, implementer, task 6: draft B's `dashboard.png` (sha256 `7f144c02…4306`, checked before the copy) and `dashboard.webp` (`6043eecc…44b3`) copied over the site's `assets/img/` (site commit `fa4daf1`); the site's new PNG `cp`'d to `assets/screenshot-3.png` and the approval paragraph added after `docs/distribution.md` L71 (plugin commit `2d90992`). Draft A unused. The scratchpad's drafts and look page are left for the coordinator.
- Verification at task 6:
  - 3: Pillow 12.3.0 on the committed files: the site's PNG (2048, 1488) RGB 238,261 bytes, its WebP (2048, 1488) RGB 112,154 bytes, `screenshot-3.png` (2048, 1488) RGB 238,261 bytes, each under 250,000; the WebP equals a `quality=90, method=6` encode of the PNG. Pass.
  - 4: `cmp assets/screenshot-3.png ../postquality.com/assets/img/dashboard.png` identical. `git diff --name-only 4c6b696..HEAD`: this plan, EXPERIENCE.md, `assets/screenshot-3.png`, `docs/distribution.md`, `memory/local-verification.md`, `memory/naming.md`: the Code Map's files plus this plan, nothing else. `git diff --stat 4c6b696..HEAD -- postquality src` empty. Both greps find nothing. Pass. Main has moved to `1db40f4` (story 96's records and AGENTS.md's release order); the merge base is still `4c6b696`, and none of main's three changed files is on this branch.
  - 5: `git diff --name-only origin/main...HEAD` on the site: `README.md`, `assets/img/dashboard.png`, `assets/img/dashboard.webp`. `check_cost_copy.py` with the worktree's readme and cost example: `NO PROBLEMS`. The README's local build (`C:/Ruby32-x64`, `MSYSTEM` and `MSYS` unset, `JEKYLL_ENV=production PAGES_REPO_NWO=vincentheimann/postquality.com bundle exec jekyll build --baseurl ""`) exits 0, `_site/index.html` holds `dashboard.png" width="2048" height="1488"`, and `_site/` carries the two pictures byte for byte; the working tree stays clean. Pass.
  - 6: PR #73's checks on the pushed head, read after the push (hand-over).
- Status `in-review`, not `built`: step 04's review has not run on this plan (`review` empty, `lenses_ran` empty); story 159 reached `built` only after its lens ran. The coordinator's review lenses come next, then `built`, then hitl step 5.
- 2026-12-08, review: the Quick lens found nothing (Review Triage Log), so the plan is `built`. It waits for hitl step 5 (the owner merges site PR postquality.com#21 first, or both together, then #73) and the owner's done word.

**Merges and live check (2026-12-08):**
- The owner merged site PR postquality.com#21 first (site main 91d8584), then plugin PR #73 (main 67bca58).
- Live check after the merges: `https://postquality.com/assets/img/dashboard.png` has sha256 `7f144c02850975cb38b4cd50a0f1225b7a1898aed8f3ca591358f3021ee34306`, equal to the approved draft B and to `assets/screenshot-3.png`; `dashboard.webp` has sha256 `6043eeccebc4f04326544e2cd15d7efc843964b53768f64f5da3ec99929844b3`; the home page serves the picture at width 2048, height 1488.
- The worktree `wt-160-screenshot` is removed and the site clone is back on main.
- Done on the owner's word, 2026-12-08.

## Plan Change Log

1. 2026-12-08, before the records (matrix row Merge): PR #70 merged first (main `4c6b696`). The branch starts from it with the plan commit cherry-picked; no force-push. The Code Map's lines were re-checked on `4c6b696` and sit where it says; `docs/distribution.md` L58 keeps story 96's clause, this story's goes before it. Verification 4's `2631e8e..HEAD` reads `4c6b696..HEAD`, else it lists PR #70's files.
2. 2026-12-08, W3, capture 1 (matrix row Frame): WordPress's own default-password notice for user 1 showed in the frame and pushed the trend card out of it. The matrix stops on a plugin notice or other figures; this is neither, so no stop. Amended: the stylesheet's "only when shown" list also takes `.default-password-nag`, by the matrix's rule for WordPress's own nags. Dismissing it would write user meta and take a click, so nothing on the site changed. Capture 1 stays on the look page as a reference. Known-bad state avoided: a listing screenshot with a red account notice and a cut-off trend card.
3. 2026-12-08, W0–W3, observation only, the frame unchanged: WP-CLI ran with a `--require` logger in the walk folder (method, host and path of each HTTP request); the plugin lists after W0 carry `--skip-update-check`; capture 2 refused the browser's requests to other hosts. Edge's PID was read as the Node process's own `msedge.exe` child with the exact profile path, since Playwright 1.65 gives none.
4. 2026-12-08, W4: the drafts sit in `draft/a/` (as drawn) and `draft/b/` (feedback card hidden), each as `dashboard.png` and `dashboard.webp`, so task 6 copies the picked pair by name. `wp-config.php` was copied with `cp -p` both ways (`memory/local-verification.md`, 2026-11-03).
5. 2026-12-08, the records before the walk: L65 and the site README give the capture date 2026-12-08, which the walk confirmed. `memory/naming.md` L17's "(2026-12-08, after the owner's look)" names the look's date ahead of it: task 6 corrects it if the approval falls on another day.

## Review Triage Log

**Pass 1 (quick lens, the session model, run by hand from the workspace root by the coordinator, 2026-12-08): no finding. Nothing to patch.**

What it read:
- The plugin diff `4c6b696..71edc37`: six files, the plan, `EXPERIENCE.md`, `assets/screenshot-3.png`, `docs/distribution.md`, `memory/local-verification.md` and `memory/naming.md`. Nothing under `postquality/` or `src/`.
- The site diff `origin/main...fa4daf1`: `README.md` and the two pictures.
- The committed `assets/screenshot-3.png`, viewed: draft B, the menu reads "PostQuality", the bottom edge is the plain admin background. Its sha256 `7f144c02…4306` equals the site's `dashboard.png`.
- The site's hero alt text (`index.html` L41: 68; 3, 7, 4, 12; Fix next led by 34) and the approval paragraph in `docs/distribution.md` match the frame.
- The alt text names no trend shape, so the flat trend line needs no copy change.

## Design Notes

**The walk.** Run from the worktree, with `SITE="Post Quality Showcase"; S="<sp>/s160/walk"; lwp() { python -I bin/local-wp.py --site "$SITE" "$@"; }`. Downloads go in `$S/release` and `$S/pw`; scripts in `$S/tools`.

- **W0, guard and checks, before anything loads WordPress:**
  - `cp "$(lwp config path)" "$S/wp-config-before.php"`.
  - `lwp config set AUTOMATIC_UPDATER_DISABLED true --raw` (on 2026-12-07 the showcase updated its core mid-walk), then `lwp core version`.
  - The Rules' checks: port 8765, `pq-smoke-*` users, mu-plugins.
  - `lwp plugin list --fields=name,status,version`: expected `post-quality-manager active 3.9.0` and no `postquality`.
  - `lwp --user=1 eval 'echo pqm_fs()->is_registered() ? "STOP: registered" : "not registered", PHP_EOL;'`.
- **W1, backup (doc step 1):**
  - The plugin list goes to `$S/before-plugins.txt` (with the fields above), then the state line.
  - Step 1's checksum line with `$d = WP_PLUGIN_DIR` and its `wp-config.php` line dropped.
  - `lwp db export "$S/before.sql"`, then zip `$(lwp plugin path post-quality-manager --dir)` to `$S/plugin-before.zip`.
  - `config set` `WP_DEBUG` true, `WP_DEBUG_LOG` true and `WP_DEBUG_DISPLAY` false, so no message reaches the frame.
- **W2, the switch (doc § Switching, steps 2–3):**
  - `gh release download v4.0.9 --repo vincentheimann/postquality-plugin --pattern postquality-4.0.9.zip --dir "$S/release"`, then `sha256sum` and the root check.
  - `lwp plugin deactivate post-quality-manager --user=1`, then `lwp plugin install <zip>`, then `lwp plugin activate postquality --user=1`. The first load runs story 91's renames.
  - `lwp --user=1 eval 'postquality_fs()->skip_connection( false );'`, story 154 W1/W3's Skip, before any page load shows the opt-in.
  - `lwp option patch insert postquality_settings n8n_webhook_url https://n8n.example/webhook/demo`. Story 122's placeholder; without a URL the Dashboard shows its connect card.
  - Check: the plugin list, "Free build", and `GET /dashboard` as user 1 through `rest_do_request()`, printing the status, `connected` (expected true), the average and the 8 trend values.
- **W3, capture:**
  - `npm install playwright-core@1.65.0 --prefix "$S/pw" --cache "$S/npm-cache" --no-audit --no-fund` (Open Question 1).
  - `lwp --user=1 eval-file "$S/tools/cookie.php" "$S/cookie.json"`. It writes one session token for user 1, with `wp_generate_auth_cookie()` for `auth` or `secure_auth` (by the site's scheme) and `logged_in`, their names, paths, host and the Dashboard URL. It prints only `cookie: 2 written`.
  - `TEMP="$S/tmp" TMP="$S/tmp" node "$S/tools/capture.js"` runs a persistent context in `$S/profile` on channel `msedge`, headless, viewport 1024 × 744, `deviceScaleFactor: 2`, `ignoreHTTPSErrors`, with args `--disable-lcd-text --force-color-profile=srgb --hide-scrollbars`.
  - capture.js adds the cookies and opens `admin.php?page=postquality-dashboard` (60 s timeout; it reloads once if the SDK redirects). It adds the stylesheet `#wpadminbar,#wpfooter{display:none!important}html.wp-toolbar{padding-top:0!important}`, plus `#adminmenu .update-plugins,#adminmenu .awaiting-mod,.update-nag` only when shown, and waits for `.pqm-spark-svg`.
  - It prints the URL, the menu and submenu labels, the visible notices, the tile values, the Fix next scores, the trend card's bottom and the next card's top. Then it screenshots with `clip {0,0,1024,744}` to `$S/raw.png` and closes, with no clicks and no pointer.
- **W4, export:** `python -I "$S/tools/export.py" "$S/raw.png" "<sp>/s160/draft"` converts to RGB, checks 2048 × 1488, writes the PNG with `optimize=True` and the WebP with `quality=90, method=6`, and prints the sizes.
- **W5, log, restore, checks (doc steps 9–11):**
  - Step 9.
  - `lwp plugin delete postquality --skip-plugins` (files only, no uninstall code: story 154), then `lwp plugin install "$S/plugin-before.zip" --force --skip-plugins`, `lwp import "$S/before.sql"`, the `wp-config.php` copy back, and the `debug.log` delete.
  - Checks: the plugin list, the state, the plugin-folder checksums and `cmp` on `wp-config.php` print four "same", then `core version` reads W0's.
  - `rm -r "${S:?}"`. Left behind: the drafts and the look page only, deleted once the pictures are committed.

**What could go wrong on the showcase:**
- An overdue core update: the W0 guard prevents it, and the restore does not cover core files.
- A registered 3.9.0: STOP.
- Both copies active: the order of W2 prevents it.
- The renamed table and options, the `.example` URL, the user-1 session and WP-Cron's runs: the import restores them.
- The `WP_DEBUG` constants and the guard: the `wp-config.php` copy restores them.
- A site stopped mid-walk: ask the owner to start it, then resume, since `$S` holds the backup.
- A hung Edge: by its exact profile path or PID, else ask.

**Trend:** the first point falls 49 days before the capture. Fix next's latest review is dated October 20, and story 86 seeded the reviews on 2026-10-23, none dated later. So from about 2026-12-11 the line is flat at 68; a capture earlier may show one step. EXPERIENCE.md L219 accepts a flat line.

**Owner's steps:** start the showcase in Local before W0 (hitl step 1); the look (hitl step 3); the merges (hitl step 5). After the done, story 96's hitl step 3 (the SVN password) is theirs.

## Open Questions

None open. The owner answered both on 2026-12-08: Open Question 1 (the capture tool, A) is Decision 5, Open Question 2 (the frame's bottom edge, A) is Decision 6.

## Verification

**Commands:**
1. `sha256sum` of the zip. Expected: the matrix value.
2. The W0–W5 lines as expected. Expected: the four "same" and an unchanged core version.
3. Pillow checks on the drafts and, at task 6, on the committed files. Expected: (2048, 1488) RGB, each under 250,000 bytes, and the WebP equal to a `quality=90, method=6` encode of the PNG.
4. Plugin checks:
   - `cmp assets/screenshot-3.png ../postquality.com/assets/img/dashboard.png`. Expected: identical.
   - `git diff --name-only 2631e8e..HEAD`. Expected: the files of the Code Map plus this plan.
   - `git diff --stat 2631e8e..HEAD -- postquality src`. Expected: empty.
   - `git grep -n -e "story 96 recaptures" -e "story 96's recapture" -e "4.0.8 menu label" -e "keep the old name" -- docs memory _bmad-output/initiative-post-quality-manager`. Expected: nothing.
   - The site's `git grep -n -e "story 96" -e "4.0.8 menu label" README.md`. Expected: nothing.
5. Site checks:
   - `git diff --name-only origin/main...HEAD`. Expected: `README.md` and the two pictures.
   - The local Jekyll build (README "Local build"). Expected: it builds, and `_site/index.html` holds `dashboard.png" width="2048" height="1488"`.
   - `python -I _tools/check_cost_copy.py --readme <worktree>/postquality/readme.txt --source <worktree>/docs/cost-example.md`. Expected: `NO PROBLEMS`.
6. `gh pr checks <n> --repo vincentheimann/postquality-plugin`. Expected: the four checks green.

No PHP or JS changes, so no `php -l`, `node --check` or Jest. No harness or test reads the pictures.

**Manual checks:** the owner's look (hitl step 3). Caption 3 and the site's alt text are checked by eye against the frame.
