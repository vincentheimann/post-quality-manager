---
title: 'postquality.com carries the PostQuality name'
type: 'feature'
ticket: '157'
created: '2026-12-08'
status: done
route: 'full'
route_source: 'pinned'
review: 'quick'
review_source: 'pinned'
lenses_ran: ['quick']
review_loop_iteration: 0
context: ['{project-root}/docs/brand.md']
baseline_revision: '40f07ee9114e0eea7e78263ce8b8faf37543409f'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** postquality.com still names the plugin "Post Quality Manager" and "Post Quality": in its title, its lockups, its icon's title, its sharing card and its interest email, in every page's copy and description, and in the four policies. The 4.0.9 it offers reads "PostQuality". With the new name, lockup B is 331 px wide at the phone tile. It runs under the Menu button from 360 to about 470 px, and at 320 px the page scrolls sideways.

**Approach:** Two draft PRs, in this order:
1. The plugin repository: the support policy's subject, `docs/brand.md`, `docs/distribution.md` row L, and the design spine's live lines.
2. The site, on `feat/157-postquality-name`: the copy, title, lockup, icon and interest email; header CSS that lets B wrap; the card's source at a 91 px tile; the README.

The card PNG and the record lines that depend on the tile follow the owner's look at the drafts (ticket hitl step 2).

**Decisions (owner, 2026-12-07/08, ticket Notes):**
1. **Naming.**
   - The first mention is the full name, PostQuality Content Review Manager; after that, PostQuality; one name per sentence.
   - The site's title is the full name, so every tab title, the sharing tags and the product data carry it.
2. **Interest email.**
   - The subject everywhere: "Tell me when PostQuality Content Review Manager is available".
   - The include's body: "Please tell me once when PostQuality Content Review Manager is on WordPress.org.", then the page line.
   - The support policy and the support page carry the subject only.
   - Row L names the old and the new subject.
3. **Card.**
   - Lockup B on one line, at the largest tile inside the 60 px margins: measured 91 px.
   - The tagline and the domain stay.
   - The PNG is committed only after the owner's look.
4. **Header and captures.** The header wraps B on narrow screens. The capture pictures stay as they are (story 96 recaptures them).
5. **Records.** The spine's live naming, lockup and capture lines change in the plugin PR; its history files stay.
6. **`docs/brand.md` L76.** This story removes the site's clause; whichever of 157 and 159 merges second rewrites the rest.
7. **Support policy date.** Its "Last updated" stays: only an address changes.
8. **Header below 400 px** (owner, 2026-12-08, at the look after the review; replaces the checkpoint answer below): below 400 px the Menu goes to a second row; the header is 120 px high there.
   - Why: the review found that between 380 and about 402 px the wrapped lockup is wider than the area the 112 px margin reserves, so its clearance from the Menu depended on the system font. With a face about 7 % wider than Segoe UI (Inter, measured), the wordmark touched the Menu at 380 px and sat inside the lockup's 14 px clear space at 390 and 393 px.
   - Superseded, the checkpoint answer (owner, 2026-12-08; was Open Question 1, option a): below 380 px the Menu goes to a second row, as it does below 360 px today; the header is 120 px high there. Not chosen then: B on three lines.
9. **Card render** (owner, 2026-12-08, at the plan's checkpoint; was Open Question 2, option a): the card is rendered with `--disable-lcd-text` and `--force-color-profile=srgb` (`docs/brand.md` § Imagery), and the site README's render command gains both flags. Not chosen: README's command as written.

## Boundaries & Constraints

**Always:**
- Edit only the Code Map's lines, with the Edit tool. The icon and the card PNG are byte copies.
- Re-check `docs/policies/` for stories 127 and 150 before the site copy; if either landed, the site carries its text too (criterion 5).
- Commit types: `docs:` only in the plugin; `feat`, `fix` or `docs` in the site.
- Push to `https://github.com/vincentheimann/<repo>.git <branch>`, with `<repo>` = `postquality-plugin` or `postquality.com`. Open PRs with `gh pr create --repo vincentheimann/<repo> --draft`.
- Headless Edge:
  - Each run uses its own `--user-data-dir` under the session scratchpad, and exits by itself.
  - Builds, renders and measurements go to the scratchpad, except the approved card.
  - Stop only a PID this session started.

**Never:**
- Change the capture pictures, the WordPress.org banners or their source (story 159), or the lockup SVGs.
- Change the GitHub addresses, the Download targets, `_tools/check_cost_copy.py`, the launch flag and its values, the domain, the mailbox, the tagline, the prices or the checkout.
- Touch `postquality/`, `src/` or `tests/`.
- Change site layouts or styles beyond the lockup's needs, or the site repository's name or folder.
- Rewrite history: ADR 0019, story 154's and earlier site stories' tickets and plans, or any spine file other than DESIGN.md and EXPERIENCE.md.
- Merge or force-push.

</frozen-after-approval>

## Code Map

Lines were checked on 2026-12-08 against plugin `40f07ee` and site `cd786a9230aade6f8f6cadb8e1d0d12176753ef3`.

**Plugin repository.** Everything here goes in before the site PR, except the tile lines.
- `docs/policies/support.md` L7: the subject becomes `Tell%20me%20when%20PostQuality%20Content%20Review%20Manager%20is%20available`. The date on L3 stays.
- `docs/brand.md`:
  - L76: "; the site follows in its own story" becomes "; postquality.com carries it since story 157". The "artwork PR" clause stays for 159, unless 159 merged first (Decision 6).
  - L118: "the website follows in its own story" becomes "story 157 applied them to postquality.com".
  - Tile line: L87, "sharing card 96 px".
- `docs/distribution.md` L149 (row L): the message goes to every address that wrote with the old or the new subject; the owner searches for both.
- Spine `_bmad-output/initiative-post-quality-manager/ux-postquality-website/`, `DESIGN.md`:
  - L3 and L376: the full name.
  - L403 and L405: "Content Review Manager" in B and C.
  - L483–485:
    - B: "PostQuality" 600 + "Content Review Manager" 400.
    - C: "PostQuality" 0.46 T over "Content Review Manager" 0.31 T.
    - D: "PostQuality" 600.
  - L495 (not in the ticket's sweep): B needs about 331 px at a 28 px tile in the system sans (345 in Inter). The header wraps it beside the Menu, and below 400 px the Menu goes to a second row (Decision 8; 380 px at the checkpoint).
  - Tile lines: the front matter's `sharing-card.tile: 96px` (L367, not in the sweep), L494's "sharing card 96 px", and L530, the Sharing card row.
- The same folder's `EXPERIENCE.md`:
  - L16: the full name.
  - L53: the subject and body, URL-encoded.
  - L71: Naming, with Decision 1's title rule; its example becomes "PostQuality Content Review Manager Pro pricing".
  - L112: `aria-label="PostQuality Content Review Manager, home"`.
  - L224: the alt example "PostQuality Dashboard: …".
  - L227: a capture must read "PostQuality", and the home hero's Dashboard capture keeps the 4.0.8 menu label until story 96 recaptures it.
- These stay:
  - ADR 0019 L38.
  - `distribution.md` L29, L83 and L86: the WordPress.org and Freemius rows, which are the owner's.
  - `memory/`: no line there says the site is pending.

**Site repository** (`feat/157-postquality-name` from `main`, fetched by URL):
- `_config.yml` L1 and `index.html` L3 `title:` both become the full name, exactly equal (Design Notes).
- The full name replaces "Post Quality Manager" in:
  - `index.html` L4 and L11;
  - `docs.md` L4 and L8;
  - `features.md` L4 and L13;
  - `pricing.html` L4 and L13 (the h1);
  - L4 (`description:`) of `privacy.md`, `refund.md`, `support.md` and `terms.md`.
- The short form replaces "Post Quality" in:
  - `index.html` L64;
  - the alt texts at `index.html` L41 and L124 and `docs.md` L54;
  - `docs.md` L32 and L119;
  - `docs.md` L49, which becomes **PostQuality → n8n Workflow** (the 4.0.9 menu path).
- The policy bodies:
  - `privacy.md`, `terms.md` and `refund.md` from L8 on equal `docs/policies/` from L3 on. Today they differ only in the name and the "Last updated" line: privacy L8; terms L8 and L12; refund L8 and L10.
  - `support.md` L12 takes the plugin PR's L7.
  - The front matter stays.
- The includes:
  - `_includes/header.html` L15: the `aria-label`.
  - `_includes/lockup.html` L2, the comment, and L9: `.name` reads "PostQuality" and `.manager` reads "Content Review Manager". The class names stay.
  - `_includes/interest-href.html` L7: the subject and the body.
- `assets/icon.svg` becomes a byte copy of the plugin's `assets/icon.svg`, from which it differs today only in `<title>`.
- `assets/css/site.css`: L230, L937 and L1017–1021 (Design Notes).
- `_tools/og-card.html`:
  - L5–6: the spec comment names the new tile.
  - L26: `gap: 34px; font-size: 57px;`.
  - L27: `.tile` becomes 91 px.
  - L38: the two spans.
- `assets/og-card.png`: the approved draft, after the look.
- `README.md`:
  - L3: the full name.
  - L25: the capture check reads "PostQuality". It also says that the home hero's `dashboard` capture keeps the 4.0.8 menu label until story 96, without quoting the old name.
  - L23: the render command gains `--disable-lcd-text` and `--force-color-profile=srgb` (Decision 9).
- These follow without an edit:
  - footer lockup D;
  - the card's alt text (`head.html` L11 = title + description);
  - the JSON-LD `name` (L31);
  - the tab titles, `og:site_name` and the feed.
- Captures, all 24 read on 2026-12-08:
  - Only `dashboard.png` (the home hero, desktop) shows the old menu label.
  - These do not show it: its phone crop, `review`, `setup` and its phone crop, `review-list` (Docs), and all 18 Features crops (cropped to the panel or tab, menu folded).

## Tasks & Acceptance

**Execution:**
- [x] Plugin, this branch (criteria 5 and 6):
  - Every Code Map line except the tile lines goes in one commit: `docs: the support policy, the brand canon and the site's design spine name PostQuality for the website`.
  - Push and open the draft PR.
  - `gh pr checks` green.
- [x] Site, `feat/157-postquality-name` (criteria 1–6). Commits:
  - `feat(site): every page names the plugin PostQuality Content Review Manager` (copy, title, includes, icon, policies);
  - `fix(header): lockup B wraps its longer name and keeps clear of the Menu`;
  - `feat(card): the sharing card's source sets the new name at a 91 px tile`;
  - `docs:` for the README.

  Then:
  - Build locally and run the Verification.
  - Render the card draft to the scratchpad only.
  - Push and open the draft PR. Its body says the PR merges after the plugin PR, and that the card PNG follows the owner's look.
- [x] Hand over for hitl step 2, with status `in-progress`:
  - In the scratchpad: the header at 1280, 390 and 360 px (Menu closed and open at 360) and the card draft.
  - They are for the coordinator's single Claude in Chrome prompt; story 159's banner draft joins it.
- [x] After the look:
  - Site: commit the approved draft as `assets/og-card.png`, under 250 KB.
  - Plugin: one `docs:` commit with the tile lines.
  - If the owner names another tile: re-render, then look again.
- [x] The owner merges the plugin PR, then the site's (step 3). After Pages deploys, the live checks run (step 4).

**Acceptance Criteria:** the ticket's criteria 1–6 as written there. Their checks:
- AC1 (build): the greps, the built titles and tags, and the icon's blob equal to the plugin's.
- AC2:
  - Build: the width measurement, the one `aria-label`, and footer D's text.
  - The owner's look.
- AC3:
  - Build: the card measurement and `og:image:alt`.
  - The owner's look.
- AC4 (build): one distinct `mailto:` subject; the body.
- AC5 (build): the four policy diffs.
- AC6 (build): the record greps; README L25.
- Step 4 re-checks AC1, AC3 and AC4 live.

## Implementation Notes

Run by hand from the workspace root (owner rule 2026-10-16), since BMad skills are not registered there. bmad-build was rendered once and its steps followed in order. An Opus 5.5 subagent ran the plan phase (steps 01–02) and did the investigation itself, since it has no dispatcher.

Plan-phase checks (scratchpad only; the site clone stayed unchanged):
- The local Jekyll 3.10.0 build works (Ruby 3.2.2 at `C:/Ruby32-x64`, vendored gems).
- The widths and the card figures in Design Notes are headless Edge measurements with the new name.
- The cost-copy check prints `NO PROBLEMS`.

Checkpoint (owner, 2026-12-08): the plan approved and kept whole (step 02's "Keep full plan"). The owner answered both Open Questions at the checkpoint, (a) each; the answers are Decisions 8 and 9 in the frozen block, and the Open Questions section is gone.

Implementation by an Opus subagent; the coordinating session (Fable 5.2) set the frame, read the plan and runs the final checks.

Build, Execution tasks 1–3 (2026-12-08):
- Re-check before the site copy: `docs/policies/` on main (`40f07ee`) has no commit after chore 156, and stories 127 and 150 have no plan yet. The site carries today's source.
- Plugin: `9d60eef` (the approval), `61d5cea` (every Code Map line except the tile lines); draft PR #66.
- Site, `feat/157-postquality-name` from main `cd786a9`: `3cafa0e` (copy, title, includes, icon, policies), `9b688fe` (header), `c366338` (card source), `6b62087` (README); draft PR postquality.com#20, which merges after #66. `assets/og-card.png` is unchanged until the look.

Verification results. The build, renders and measurements are in the session scratchpad; the clone's ignored files did not change.
- Jekyll build: exit 0, no error.
- `Post Quality|Post%20Quality`: no hit in the site source, the built site, DESIGN.md, EXPERIENCE.md or `docs/policies/`.
- Titles: home "PostQuality Content Review Manager | AI content reviews for WordPress"; the other eight pages "Pricing | PostQuality Content Review Manager" and so on, 404 included.
- Home page: `og:site_name`, `og:title`, the JSON-LD `name` and the feed's title are the full name; `og:image:alt` and `twitter:image:alt` start with it; one `aria-label="PostQuality Content Review Manager, home"`; footer D reads "PostQuality".
- `mailto:` subjects: one distinct, the new one (five links: home 2, pricing, docs, support). The include's body is Decision 2's, then "Sent from the …".
- `git hash-object assets/icon.svg`: `26071afc1a5cd80d4941a54adc87d9dc01c691e5`, the committed blob too.
- Policy diffs (privacy, terms, refund, support): empty.
- Widths: 198 frames (nine pages, the eleven widths, Menu closed and open).
  - `scrollWidth` equals `clientWidth` in every frame, and B is whole in view.
  - B's text never overlaps the Menu button. Closest: 13.5 px at 380 px (23.5 at 390).
  - From 1000 px the nav shows and the Menu does not: 6.4 px spare beyond the 24 px gap at 1000.
  - Header 64 px from 380 px up; 120 px at 320–379, the Menu on the second row. B on two lines from 320 to 480 px, one line from 500.
- Card draft, 1200 × 630, with both flags:
  - B on one line: tile 91 px, text 57 px, gap 34 px, right edge x 1,128.5.
  - Segoe UI: the draft equals, byte for byte, a copy forced to "Segoe UI", and differs from a monospace copy.
  - 62,079 bytes; no tinted pixels in the tagline.
  - Not passed: "everything inside the margins". The domain's descenders reach y 572, 2 px into the bottom margin. The committed story-86 card has the same 37 pixels, and the domain stays (Decision 3). Named for the owner's look.
- `python -I _tools/check_cost_copy.py`: `NO PROBLEMS`.
- `git diff --check`: clean in both clones.
- `git diff --stat 40f07ee -- postquality src tests`: empty.
- `tickets.py status`: exit 0.
- `gh pr checks 66`: Build admin app, PHP lint and harness sweep, Plugin Check and Free build Plugin Check pass (at `61d5cea`).
- Look material for hitl step 2, in the scratchpad's `s157/look/`: the header at 1280, 390 and 360 px (Menu closed), at 360 px with the Menu open, and the card draft. Headless Edge clamps a window narrower than about 500 px, so the phone shots are exact-width iframes, cropped.

Review (step 04, 2026-12-08): the Quick lens, run at the session model (Fable 5.2) by a read-only subagent the coordinating session launched. Two findings, both patches (Review Triage Log).

Font measurements for finding 1 (headless Edge, the wordmark forced to each face, the Menu button left at 100 px):
- The wordmark inherits `system-ui, -apple-system, "Segoe UI", …` (site.css L74), which Edge on Windows renders in Segoe UI. Installed stand-ins: Inter (for San Francisco), Arial (for Roboto), Tahoma and Verdana; Roboto and SF Pro are not installed here.
- Clearance of wrapped B from the Menu at 380/390/393/412/430 px: Segoe UI 13.5/23.5/26.5/45.5/63.5; Inter (7.1 % wider) −0.4/9.6/12.6/31.6/49.6; Verdana (13 % wider) −12/−2/1/20/38. A face 6.9 % wider than Segoe UI touches the Menu at 380 px, 12 % at 390.
- Letting the Menu wrap by itself (Option B) failed in its simplest form: the button and its full-width panel are one `<details>` box, so the open panel narrowed at 760–999 px and the button jumped rows on opening at 500 px.

The look (owner, 2026-12-08), at the header at 1280, 390 and 360 px and the card draft: "header fine, breakpoint 400, card approved".
- The header is approved, with the row break at 400 px (Decision 8 replaced).
- The card is approved as rendered (91 px tile, both flags). The domain's descenders, 2 px inside the bottom margin as on the previous card, are known and accepted; no ticket.

After the look and the review:
- Site: `95ed28a` (the breakpoint, `fix(header)`), `893179e` (the approved card, `feat(card)`).
- Plugin: `a5ca91b` (the tile lines, DESIGN.md L495 and EXPERIENCE.md L194, `docs:`).
- `assets/og-card.png`: a byte copy of the approved draft, 62,079 bytes, sha256 `1e1235e597930f7e36a203284da3e580ec366f9498ce55529d0e48f2933f0e8a` (blob `ce9aa47`). Before the commit, the committed `_tools/og-card.html` (working tree and blob) was rendered again with the README's command: byte-identical to the draft.

Verification re-run on a fresh build of `95ed28a` (scratchpad; the clone's ignored files did not change):
- Jekyll build: exit 0.
- Widths: 288 frames (nine pages; 320, 360, 379, 380, 390, 393, 399, 400, 412, 430, 480, 500, 760, 999, 1000 and 1280 px; Menu closed and open), no failure.
  - No sideways scroll; B whole and never under the Menu; the nav from 1000 px.
  - From 320 to 399 px the Menu is on the second row (header 120 px); B is on two lines up to 380 px and on one line from 390 px in Segoe UI, above the Menu row.
  - From 400 px the Menu is beside B (header 64 px): 33.5 px clear at 400, 45.5 at 412, 63.5 at 430.
- Old-name searches: no hit in the site source, the build, DESIGN.md, EXPERIENCE.md or `docs/policies/`.
- Titles, `og:site_name`, `og:image:alt`, the JSON-LD `name` and the home link's label: as before.
- One distinct `mailto:` subject, the new one; the body as Decision 2.
- Policy diffs: empty. Icon blob: `26071af`.
- `python -I _tools/check_cost_copy.py`: `NO PROBLEMS`.
- `git diff --check`: clean in both clones.
- `git diff --stat 40f07ee -- postquality src tests`: empty. `tickets.py status`: exit 0.
- `gh pr checks 66` runs again after the push of this commit; its result goes to the coordinating session's report.

**Merges and live checks (2026-12-08):**
- The owner merged plugin PR #66, then site PR postquality.com#20 (site main f812467).
- Live checks after GitHub Pages built f812467 (hitl step 4), run by a Sonnet subagent and spot-checked by the coordinating session:
  - Titles: the home page's tab title reads "PostQuality Content Review Manager | AI content reviews for WordPress"; the other seven pages and the missing-page page read "<page> | PostQuality Content Review Manager" (the Features page lives at `/docs/features/`).
  - No page's HTML holds "Post Quality" or "Post%20Quality".
  - `og:site_name`, the JSON-LD `name` and the one home-link `aria-label` carry the full name, and `og:image:alt` starts with it.
  - One distinct interest-email subject across the site, the new one, with the body on the home, pricing and documentation pages naming the plugin and the sending page, and the subject alone on the support page.
  - The live `assets/og-card.png` is 62,079 bytes with sha256 `1e1235e597930f7e36a203284da3e580ec366f9498ce55529d0e48f2933f0e8a`, equal to the committed file.
  - The live icon's title is the full name.
  - The live stylesheet carries the 400 px row break (`max-width: 399.98px`).
  - The Download button and the GitHub links name `vincentheimann/postquality-plugin`.
- Done on the owner's word, 2026-12-08.

## Plan Change Log

- 2026-12-08, review finding 2 (Quick lens). Trigger: `EXPERIENCE.md` L194, the `{spacing.min-viewport}` row of the breakpoint table, said lockup B and the Menu share one row at the 360 px design target. The header change makes that false, and the line was not in the Code Map. Amended: the row now says that B wraps onto two lines and that below 400 px the Menu takes a second row, two rows of 120 px from 360 px up to the 390 and 393 px phones. Known-bad state avoided: the spine contradicting the built header. KEEP: every other Code Map line as built; the frozen intent changed only in Decision 8, by the owner.

## Review Triage Log

Quick lens, 2026-12-08: 2 findings. High 0, medium 1, low 1, false 0, maybe-false 0. Both routed `patch`.

| # | Finding | Verdict | Route | Evidence |
|---|---|---|---|---|
| 1 | Site `assets/css/site.css` L231, L938, L1018–1022: between 380 and about 402 px the wrapped lockup overflows the area the 112 px margin reserves, so its clearance from the Menu depends on the system font | medium | patch | Measured: wrapped B is 234.5 px in a 212 px area at 380 px; 13.5 px clear in Segoe UI, −0.4 in Inter, and 9.6 and 12.6 px at 390 and 393 in Inter, inside the 14 px clear space. The fix moves the breakpoint, which changed Decision 8, so it went to the owner, who chose 400 px at the look; patched in site `95ed28a`. |
| 2 | Plugin `EXPERIENCE.md` L194: says lockup B and the Menu share one row at the 360 px design target | low | patch | Since the change the Menu sits on the second row at 360 px (measured, header 120 px). The line was outside the Code Map (Plan Change Log); reworded in `a5ca91b`. |

## Design Notes

**Title rule.** jekyll-seo-tag writes "title | tagline" only when the page title equals the site title; otherwise it writes "page title | site title". Results:
- Home: "PostQuality Content Review Manager | AI content reviews for WordPress" (69 characters).
- Other pages: e.g. "Pricing | PostQuality Content Review Manager".

**Header CSS** (measured in headless Edge, Segoe UI, new name):

```css
.lockup { …unchanged, without white-space: nowrap; }                /* L224–231 */
.lockup .name, .lockup .manager { white-space: nowrap; }            /* B wraps only between its two parts */
.lockup-text { line-height: 1.2; }                                  /* two lines get room; one line looks the same */
/* in @media (max-width: 999.98px), L937: */
.home-link { …; margin-right: 112px; }                              /* clear of the Menu button (100 px) */
/* L1018–1022, was 359.98 px: below 400 px (Decision 8; 379.98 px at the checkpoint), B on the first row, the Menu on the second */
@media (max-width: 399.98px) { .home-link { margin-right: 0; } /* + the block's two rules, unchanged */ }
```

| Width | With this CSS (today's CSS with the new name in brackets) |
|---|---|
| ≥ 1000 | One row: B (378 px) and the nav, 6 px to spare at 1000 |
| 500–999 | B on one line beside the Menu |
| 400–499 | B on two lines ("PostQuality" over "Content Review Manager"), at least 33 px from the Menu, header 64 px (B under the Menu up to about 470) |
| 320–399 | The Menu on a second row, header 120 px, no sideways scroll (347 px of content at 320). B on two lines up to 380 px, on one line from 390 px (Segoe UI) |

**Card.**
- At a 91 px tile, B measures 1,068 px (57 px text, 34 px gap), right edge at x 1,128. At 92 px it is 1,086 px, more than the 1,080 px measure.
- The band shrinks by 5 px.
- Render the draft at 1200 × 630 with README's command and the two flags (Decision 9).
- Check:
  - the font is Segoe UI;
  - the right edge is at most x 1,140;
  - the PNG is under 250 KB.

**Line endings.** The site clone has `core.autocrlf=true` and no `.gitattributes`; its blobs are LF. The Edit tool keeps the working tree's endings. The icon is written as bytes, and its blob must equal the plugin's, `26071af`.

**Tests.** There is no plugin code and no input handling, so no harness or Jest test applies and there is no I/O matrix. The checks are greps, diffs, the local build and headless measurements.

**Skipped:**
- A rule for a wider system font: it may wrap the nav under B between 1000 and about 1030 px. Add one if the owner's look on a Mac shows it.
- `dashboard.png`'s recapture: story 96's ticket does not name it yet, and that is a `bmad-ticket` edit, not this build.

## Verification

**Commands.** These run in the site clone unless noted. `PATH` holds `C:/Ruby32-x64/bin`; `MSYSTEM` and `MSYS` are unset.
- `JEKYLL_ENV=production PAGES_REPO_NWO=vincentheimann/postquality.com bundle exec jekyll build --baseurl "" --destination <scratch>/site`
  - Expected: no error, and nothing written into the clone.
- Search for `Post Quality|Post%20Quality` (`git grep -n -E` in the source, `grep -r -l -E` in `<scratch>/site`, and in the plugin clone over DESIGN.md, EXPERIENCE.md and `docs/policies/`).
  - Expected: no hit.
- The built `<title>` of the home page and the pricing page.
  - Expected: as in Design Notes.
- `og:site_name`, `og:image:alt` and the JSON-LD `name` on the built home page.
  - Expected: the full name; the alt starts with it.
- The distinct `mailto:` subjects across `<scratch>/site`.
  - Expected: exactly one, the new subject. The include's body is Decision 2's.
- `git hash-object assets/icon.svg`
  - Expected: `26071afc1a5cd80d4941a54adc87d9dc01c691e5`.
- `diff --strip-trailing-cr <(sed -n '8,$p' <p>.md) <(sed -n '3,$p' ../postquality-plugin/docs/policies/<p>.md)`, for privacy, terms, refund and support.
  - Expected: empty.
- The width measurement (headless Edge, `--allow-file-access-from-files`).
  - Setup: scratch copies of the built pages, with their `/assets/` paths rewritten to file URIs, sit as iframes in a wrapper page. Their boxes are read on load and dumped with `--dump-dom`.
  - Coverage: all nine pages at 320, 360, 379, 380, 390, 480, 500, 760, 999, 1000 and 1280 px, with the Menu closed and open.
  - Expected: `scrollWidth` equals `clientWidth`. Below 1000 px, B's text never overlaps the Menu button. From 1000 px up, the nav shows.
- The card, measured the same way on a scratch copy of `_tools/og-card.html`.
  - Expected: the right edge at most x 1,140, everything inside the margins.
- `python -I _tools/check_cost_copy.py`
  - Expected: `NO PROBLEMS`.
- `git diff --check`, in both clones.
  - Expected: clean.
- In the plugin clone: `git diff --stat 40f07ee -- postquality src tests`.
  - Expected: empty.
- In the plugin clone: `tickets.py status`.
  - Expected: exit 0.
- `gh pr checks <n> --repo vincentheimann/postquality-plugin`
  - Expected: green.

**Manual checks:**
- The owner (step 2): the header at a desktop width and a phone width, Menu open and closed, and the card draft.
- Step 4, live: each page's tab title, description, sharing tags and interest link, and the live card's hash against the committed PNG.
