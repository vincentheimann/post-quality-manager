---
title: 'Story 160 — the Dashboard screenshot carries the PostQuality name'
type: 'chore'
ticket: '160'
created: '2026-12-08'
status: 'draft'
route: 'full'
route_source: 'pinned'
review: ''
review_source: ''
lenses_ran: []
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
- [ ] The walk, W0–W5 (Design Notes), after hitl step 1 -- the capture and the four "same" -- AC2.
- [ ] Drafts in `<sp>/s160/draft/`, plus `look/index.html` with October's screenshot 3 and the new draft side by side (and Open Question 2's variant if made) -- AC1, AC3.
- [ ] Plugin records: L58, L65, naming.md L17, the local-verification line, EXPERIENCE.md L227. Commit `docs: the screenshot records name story 160's recapture`, push, open a draft PR without pictures -- AC5.
- [ ] Site: README L25. Commit `docs: the README names the Dashboard recapture (plugin story 160)`, push (`git push https://github.com/vincentheimann/postquality.com.git chore/160-dashboard-capture`), open a draft PR without pictures -- AC5.
- [ ] hitl step 3: the owner's look -- AC4.
- [ ] After the approval -- AC1, AC3, AC4:
  - Site: copy in the two approved drafts and commit `chore(img): the Dashboard capture reads PostQuality, approved <date> (plugin story 160)`.
  - Plugin: `cp` the site's new PNG to `assets/screenshot-3.png`, add the approval paragraph after L71, and commit `chore(directory): screenshot 3 from 4.0.9 reads PostQuality, approved <date> (story 160)`.
  - Push both, then run Verification.
- [ ] hitl step 5: the owner merges the site PR first, or both together. If PR #70 merged first: a fresh branch from main, cherry-pick, keep both clauses on L58.

**Acceptance Criteria:** the ticket's criteria 1–5 as written. Checks: AC1 the look and the frame row; AC2 the walk; AC3 Verification 3–5; AC4 the picture commits dated after the approval; AC5 Verification 4.

## Implementation Notes

- Build run by hand from the workspace root, in a git worktree; plan phase by an Opus subagent, 2026-12-08. No site was started.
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

## Plan Change Log

## Review Triage Log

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

1. **Capture tool.**
   - **A (recommended):** install `playwright-core@1.65.0` alone into `$S/pw`, with npm's cache in `$S`. It is the lockfile's version, one package with no dependencies and no install script, the tool stories 100, 111 and 122 walked, and it is deleted with `$S`.
   - **B:** `npm ci` in the worktree. The whole lockfile, minutes and hundreds of MB, lasting as long as the worktree.
   - **C:** a Node 22 script driving Edge over the DevTools protocol with Node's built-in WebSocket. No download, but new tooling no walk has used.
2. **The frame's bottom edge.** The feedback card's top edge likely shows in the last ~7 CSS px.
   - **A (recommended):** capture the page as it draws. If the edge shows, also export B as a second draft, and the owner picks at the look.
   - **B:** the stylesheet also hides `.pqm-feedback`, giving October's grey edge but hiding a plugin element.
   - Not possible: a shorter frame, since the site's 2048 × 1488 must hold.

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
