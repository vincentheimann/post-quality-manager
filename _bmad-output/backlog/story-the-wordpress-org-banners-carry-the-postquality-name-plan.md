---
title: 'Story 159 — the WordPress.org banners carry lockup C with the PostQuality name'
type: 'chore'
ticket: '159'
created: '2026-12-08'
status: done
baseline_revision: 'c3026ab8308713a80a9d7b4b2b0f45f636ee5fc5'
route: 'full'
route_source: 'pinned'
review: 'quick'
review_source: 'pinned'
lenses_ran: ['quick']
review_loop_iteration: 0
context: ['{project-root}/docs/brand.md']
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Story 154 renamed the plugin and chose the banners' new layout, lockup C beside the 64 px tile, but no ticket re-laid them. `assets/src/banner.html` and both banner PNGs still show "Post Quality Manager" in the 2026-11-10 lockup, and story 96's first deploy would put them on the listing.

**Approach:** Set lockup C in the banner source: a two-line wordmark in T-units beside the unchanged tile, everything else as it is. Render both sizes by the brand recipe, and prove from core's CSS and the pixels that the label, now carrying the longer name, still covers nothing. The source and the records go into a draft PR first; the PNGs follow the owner's look at the drafts (hitl).

**Decisions (owner, ticket Notes):**
1. 2026-12-07: lockup C stacked beside the 64 px tile; the owner looks at a draft before the PNGs are committed. Not chosen: B on one line at a smaller size.
2. 2026-12-08: a ticket of its own. The owner looks at the banner drafts in one sitting with story 157's header band and sharing card. Whichever of 157 and 159 merges second rewrites the rest of brand.md's Lockup paragraph.
3. 2026-12-08: outside the review's code freeze, since no file the zip ships changes.

## Boundaries & Constraints

**Always:**
- The render recipe of `docs/brand.md` § Imagery: a fresh throwaway `--user-data-dir` per run, and the font check. Renders and drafts go only into the coordinator's scratchpad, folder `s159/`. Every Edge run exits by itself; a hung one is stopped by its own PID, never by name or pattern.
- Story 122's rules: the content at the top, the tagline verbatim at 20 px over 692 px, 16 px under the lockup, nothing at or below y 170.
- Records edited with the Edit tool. Commits are `chore(directory):` and `docs:` only, so release-please cuts nothing.

**Never:**
- `postquality/` (every file the zip ships) or `src/`; the icon and its files; the screenshots (story 96); the lockup SVGs; the tagline's words; the sharing card and the website (story 157); where the directory files live (story 96).
- The PNGs in a commit before the owner approves; brand.md L87 and L118 (story 157's lines); a merge.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Label, DPR 1 | `banner-772x250.png` under core's 7.1.5 label rules, the full name | label top 174.00, one line; lowest non-band row 167 (text ends at y 168); 0 non-band pixels from y 170 down | a pixel at or below y 170 → re-lay, never the tagline under 20 px |
| Label, DPR 2 | `banner-1544x500.png`, the same | top 174.00; lowest row 337 (CSS y 169); 0 from y 170 down | the same |
| Re-render | the recipe twice, fresh profiles | `cmp`: identical bytes | different → find the cause (Edge version, the source) before committing |
| Font check | a copy with `font-family: Inter, monospace` | `cmp`: identical | different → STOP: Inter did not resolve |
| Size | both PNGs | under 4 MB (plan drafts: 25,802 and 59,893 bytes) | — |
| Owner's look | the drafts and the label mock | approved → step 3 | changes named → re-lay, render, look again |
| Merge order | story 157 merged first | rebase; L76 resolved to the Code Map's second sentence | — |

</frozen-after-approval>

## Code Map

Lines checked on `40f07ee`; the ticket's sweep holds line for line.

- `assets/src/banner.html` (T = 64 px):
  - L45 `.lockup` drops `font-size: 40px`; its comment becomes `/* T = 64 px; 0.375 T */`. L46 `.tile` stays.
  - After L46: `.wordmark { display: flex; flex-direction: column; gap: 10.88px; } /* lockup C: 0.17 T between the lines */`
  - L47–48: `.name { font-size: 29.44px; font-weight: 600; color: #ffffff; } /* 0.46 T */` and `.manager { font-size: 19.84px; font-weight: 400; color: #c3ccd9; } /* 0.31 T */`, then `.name, .manager { text-box: trim-both cap alphabetic; } /* cap top to baseline, the pair centred on the tile */`
  - L54: the wordmark becomes `<span class="wordmark"><span class="name">PostQuality</span><span class="manager">Content Review Manager</span></span>`. The tile SVG and L55 stay.
  - Comment L3–5: "(story 41, re-laid by story 122, lockup C since story 159) … lockup C beside a 64 px tile ("PostQuality" 600 over "Content Review Manager" 400, both lines within the tile's height)". L10–11 add that the label is one line, whatever the name's length (`white-space: nowrap`). The render lines stay.
- `assets/banner-772x250.png`, `assets/banner-1544x500.png`: replaced at step 3 only.
- `docs/brand.md`:
  - L76: "; the owner looks at a draft of the band and the banners before their images are committed (the artwork PR); the site follows in its own story." becomes "; the WordPress.org banners carry C since story 159; the site follows in its own story."
    - If 157 merged first, the line conflicts on rebase. Resolve it to "…; the WordPress.org banners carry C since story 159; postquality.com carries it since story 157."
    - If 159 merges first, 157's rebase keeps this clause (its plan, Decision 6).
  - L110: the last sentence ("Until the artwork PR … the old name.") becomes "The label is one line whatever the name's length (core's `white-space: nowrap`, WordPress 7.1.5): the full name widens it to about x 588 and never moves its top. Story 159 re-laid the banners with lockup C."
- `docs/distribution.md`:
  - L58: after story 122's clause, "story 159 re-laid the banners with lockup C and the PostQuality name (approval below);".
  - L64: append "Re-laid by story 159: lockup C beside the 64 px tile; the tagline and the clearance unchanged".
  - After L69, at step 3 only: the approval paragraph (Tasks). L69 stays as story 122's dated record.
- `memory/naming.md` L17, its last sentence: since story 159, after the owner's look, the banners and `assets/src/banner.html` carry lockup C and the new name; the screenshots keep the old name until story 96's recapture.
- Read, unchanged: `bin/directory-preview.php` L221–224 and `docs/local-verification.md` L264 take the banners by file name; `release-header-harness.php` L164 reads only brand.md's tagline (L11); no CI step reads `assets/`; story 96's `after` already holds 159 (its L7, L91); brand.md L81 and L95 already name C; ADR 0019 L38 is history.

## Tasks & Acceptance

**Execution:**
- [x] `assets/src/banner.html` -- the Code Map's CSS, markup and comment; `chore(directory): the banner source sets lockup C with the PostQuality name (story 159)` -- AC1, AC5.
- [x] The records -- brand.md L76 and L110, distribution.md L58 and L64, naming.md L17; `docs: the banner records name lockup C (story 159)` -- AC5.
- [x] Drafts in `s159/`, by the recipe -- both sizes, a second render of each, the font check, Verification 1–2. For the sitting: `banner-772x250.png`, `banner-1544x500.png`, and the label mock at DPR 2 as `more-details-1544.png` -- AC1–AC3.
- [x] Push, then open the draft PR. Its body says the PNGs follow the owner's look and that L76 is shared with story 157. `gh pr checks` green, then hand over with status `in-progress` -- hitl step 1.
- [x] Step 3, after the approval -- AC3, AC4:
  - Copy the approved drafts into `assets/`, re-render from the branch, and `cmp` both.
  - After distribution.md L69, add the approval paragraph: the date, the sitting, text ending at y 168 (169 at 2x), and the label 26, 174 → 588, 224.
  - If 157 merged first, rebase and resolve L76.
  - Commit `chore(directory): the banner pair with lockup C, approved <date> (story 159)`, then push.

**Acceptance Criteria:** the ticket's criteria 1–5, as written there. Checks: AC1 the owner's look and Verification 1; AC2 the CSS proof (Design Notes) and Verification 1–2; AC3 Verification 3–4; AC4 the PNG commit after the approval's date; AC5 Verification 5.

## Implementation Notes

- Build run by hand from the workspace root (BMad skills not registered there), in a git worktree (`wt-159-banners`) because story 157 was being built in the clone at the same time; plan phase by an Opus subagent, 2026-12-08. Step 02 found no Open Questions.
- Plan-phase drafts (scratchpad `s159/r/`, Edge 158.0.4370.61): `draft.html` holds the Code Map's CSS and markup; its renders hash `982fca10…` (772) and `296d4cfb…` (1544), identical on a second render and under the font check. On this Edge the current source still reproduces both committed banners byte for byte. One of 13 Edge runs wrote its PNG and did not exit; it was stopped by its PID after 90 s.
- Owner, 2026-12-08: approved as written, kept whole.
- Implementation by an Opus subagent in the worktree; the coordinating session (Fable 5.2) set the frame, checked the plan and its drafts, and runs the final checks.
- 2026-12-08, implementer: Execution tasks 1–4 done; stopped at hitl step 2. Commits `c3026ab` (the approval), `2889001` (task 1), `5a7c4f5` (task 2), pushed; draft PR #67. Step 03's baseline is `c3026ab`; its status `in-progress` was set in the working tree before task 1 and is committed with these notes at the hand-over. Deviations: (a) step 03 says "No push", and the plan's task 4 pushes and opens the draft PR for hitl step 1 (the coordinator's brief); (b) the plan's own records go in `chore(tickets):` commits, as every build's do, beside the Boundaries' `chore(directory):` and `docs:`; release-please cuts nothing for them either; (c) the comment's L10–11 addition ends one line short (L14), so the lines after it stay as they were. Plan Change Log: no entry, every edited line is in the Code Map.
- Drafts in the coordinator's scratchpad, `s159/build/` (Edge 158.0.4370.61), rendered from the committed source (`assets/src/banner.html` at `5a7c4f5`, clean against HEAD). 12 Edge runs, each with its own fresh profile; each exited by itself, none was stopped. For the sitting: `banner-772x250.png`, `banner-1544x500.png`, `more-details-1544.png` (and `more-details-772.png`). For comparison, the line spacing not chosen (plain line boxes, Design Notes): `variant-notrim-772.png`, `variant-notrim-1544.png`.
- Verification, 2026-12-08:
  1. Measure: pass. Lowest non-band row 167 (772) and 337 (1544, CSS y 169); 0 non-band pixels from CSS y 170 down in both. Boxes as in Design Notes: tile 40–104; "PostQuality" x 129–293, y 47–77; "Content Review Manager" x 128–364, y 80–100; tagline x 40–666, y 123–168.
  2. Label mock through `--dump-dom`, the full name: pass. DPR 1: 26.00, 174.00 → 587.78, 224.39; DPR 2: 26.00, 174.00 → 587.77, 224.40. Top 174.00, height 50.4, one line.
  3. Second render and font check: pass. 772 `982fca10…`, 1544 `296d4cfb…`, each byte-identical on a second render and under `font-family: Inter, monospace` (run at both sizes), and identical to the plan phase's drafts. The step 3 comparison against `assets/banner-*.png`: not run yet (step 3).
  4. Sizes: pass. Drafts 25,802 and 59,893 bytes. `wc -c assets/banner-*.png` reads the unchanged committed pair until step 3 (26,404 and 60,883).
  5. The three greps: pass, nothing for each.
  6. `php tests/harness/release-header-harness.php`: 43 passed, 0 failed. `gh pr checks 67`: Build admin app, Free build Plugin Check, PHP lint and harness sweep, Plugin Check, all pass.
- Step 03's diff since `c3026ab`, read whole: the Code Map's lines and this plan's records only. Matrix audit: the rows Label DPR 1, Label DPR 2, Re-render, Font check and Size are covered by Verification 1–4, all run and passing; no harness, by the plan's choice (Design Notes, Skipped). Owner's look (hitl step 2) and Merge order (at the merge) cannot be checked before them.
- The owner's look, 2026-12-08 (hitl step 2): the two banner drafts, the More Details label mocks at DPR 1 and 2, and the line-spacing variant. The owner's words: "banners approved, image 6". Image 6 on the look page was `banner-772x250.png`, the cap-trimmed line spacing as built; the looser variant is not chosen.
- Review (step 04): the Quick lens, run by a read-only subagent on Fable 5.2 that the coordinating session launched. Three low findings, all patched (Review Triage Log); no unmet criterion, no broken rule, no bug. The coordinator confirmed deviation (b): the `chore(tickets):` commits touch only this plan.
- Step 3, 2026-12-08, implementer: the patches `d9f9d2b` (`chore(directory):`, R1 and R2) and `58120f3` (`docs:`, R3). Main fetched: FETCH_HEAD is `40f07ee`, this branch's base, so no rebase (story 157's #66 is not merged). `8c59fe5` commits the approved pair, byte copies of the drafts, with the approval paragraph after distribution.md L69, in one commit as the task words it. 6 more Edge runs, each with its own fresh profile; each exited by itself, none was stopped.
- Step 3 Verification, 2026-12-08:
  - After the comment patch: both sizes re-rendered from `d9f9d2b` give `982fca10…` and `296d4cfb…`, byte-identical to the approved drafts.
  - 1 on the committed files: lowest non-band row 167 (772) and 337 (1544); 0 non-band pixels from CSS y 170 down. Pass.
  - 3: a re-render from the branch at both sizes `cmp`-identical with the committed `assets/banner-772x250.png` and `assets/banner-1544x500.png`, and the font check at both sizes identical too. Pass.
  - 4: `wc -c assets/banner-*.png`: 25,802 and 59,893 bytes. Pass.
  - 5: the three greps find nothing; since `40f07ee` nothing changed under `postquality/`, `src/`, the icon, the lockup SVGs or the screenshots. Pass.
  - 6: `release-header-harness.php` 43 passed, 0 failed; `git diff --check 40f07ee HEAD` clean. `gh pr checks 67` on `8c59fe5`: the four checks pass; this commit's own checks are read after its push.

2026-12-08, merge order: story 157's PR #66 merged first, so this story's commits were replayed on a fresh branch from main (`feat/159-banners-on-main`, no force-push) and `docs/brand.md` L76 resolved to carry both clauses; the banner files are unchanged (same hashes). The replacement PR supersedes #67.

**Merge (2026-12-08):** the owner merged PR #68, the replay of this story on main, and closed #67 unmerged. Done on the owner's word, 2026-12-08.

## Plan Change Log

## Review Triage Log

**Pass 1 (quick lens, Fable 5.2, a read-only subagent launched by the coordinating session, 2026-12-08): 3 findings — high 0, medium 0, low 3, false 0, maybe-false 0; 3 → patch, verified by the coordinator and applied by the implementer. No unmet criterion, no broken rule, no bug.**

| # | Finding | Verdict | Route | Evidence / action |
|---|---|---|---|---|
| R1 | `assets/src/banner.html` L53: the wordmark's spacing relies on `text-box: trim-both cap alphabetic`; an engine without it (Chromium before 133) renders the looser line boxes without a word, the font check cannot notice, and neither the comment nor the recipe names the dependency | low | patch | The variant render (plain line boxes) moves only the two wordmark lines, so only a compare with the committed files sees it. One sentence in the source's comment names the dependency and that check (`d9f9d2b`); no `@supports`, the recipe unchanged. |
| R2 | `assets/src/banner.html` L13–15: the comment's re-wrap left a short line | low | patch | The comment's first two paragraphs re-wrapped (`d9f9d2b`). Comment only: both sizes re-rendered from `d9f9d2b` are byte-identical to the approved drafts. |
| R3 | `docs/brand.md` L110 names the wider label but not that its faint glow (10 % white) now runs along the tagline's second line, to about x 618 | low | patch | Design Notes measured x 618 (x 393 with the old name). The half sentence added to L110 (`58120f3`). distribution.md L64's "clearance unchanged" stays true (the text ends at y 168, the label's box starts at 174), so L64 is unchanged. |

## Design Notes

**Criterion 2, the label, the story's main risk, is settled.** Core's rules are in WordPress 7.1.5 `wp-admin/css/common.css`, read on the showcase's disk:
- `#plugin-information-title h2` (L2849–2857) sets `white-space: nowrap; overflow: hidden; text-overflow: ellipsis`.
- `.with-banner h2` (L2859–2874) adds `display: inline-block; max-width: 100%; margin-top: 174px; font-size: 30px; line-height: 1.68`.
- So the label is always one line, with its top 174 px below the banner's top, for any name. A longer name widens it up to the 720 px content box (772 − 2 × 26), then an ellipsis cuts it. It cannot wrap at 792 px or wider.
- The narrow view (`max-width: 771px`, L3184–3194) is out of scope (owner, 2026-11-10).

Measured in headless Edge, core's rules copied verbatim over the draft:
- Label with "Post Quality Manager": 26, 174 → 362.75, 224.39, story 122's real-dialog record exactly, so the mock is calibrated. With "PostQuality Content Review Manager": 26, 174 → 587.78, 224.39, at DPR 1 and 2 (Arial standing in for Helvetica Neue).
- Draft content (CSS px): tile 40–104 × 40–104; "PostQuality" x 129–293, y 47–77; "Content Review Manager" x 128–364, y 80–100; tagline x 40–666, y 123–168 (169 at 2x). 0 non-band pixels from y 170 down in both files: 6 px of band above the label, as in story 122.
- The label's faint glow (30 px, 10 % white) now reaches x 618 over the tagline's second line (x 393 before); the label mock shows it to the owner.

Not chosen: story 70's preview walk on the showcase (backup, Free build, restore). The CSS proof, with a calibrated mock, settles the criterion (ticket Assumption), and KISS applies (lessons 2026-11-19).

**Lockup C:**
- `text-box: trim-both cap alphabetic` follows the spec's mock (`ux-postquality-website/.working/logo-lockups.html` L107–113). The 0.17 T gap then runs from line 1's baseline to line 2's cap top, and the pair is centred on the tile, like the lockup SVGs' cap-centred wordmark.
- Not chosen: plain line boxes. Rendered, their lines sit at y 44–74 and 83–103, a looser pair.
- The lowest text stays at y 168, because the lockup's row is still the tile's 64 px.

Skipped:
- A harness for the images: no code reads them (story 122's precedent).
- A memory line for core's label rule: brand.md L110 already holds core's label layout. Add one if another consumer appears.

## Verification

**Commands** (scratch scripts in `s159/tools/`; Pillow through `uv run --no-cache --with pillow python -I`):
1. Measure each render -- expected: lowest non-band row 167 (772) and 337 (1544); 0 non-band pixels from CSS y 170 down; boxes as in Design Notes.
2. The label mock through `--dump-dom`, at DPR 1 and 2, with the full name -- expected: top 174.00, height 50.4, one line.
3. A second render and `cmp`, then the font check copy and `cmp` -- expected: identical bytes. At step 3, the same against `assets/banner-*.png` on the branch.
4. `wc -c assets/banner-*.png` -- expected: each under 4,000,000.
5. Three greps -- expected: nothing for each:
   - `git grep -n -e "artwork PR" -e "2026-11-10 lockup" -- docs memory assets`
   - `git grep -n "Post Quality" assets/src`
   - `git diff --stat 40f07ee -- postquality src assets/icon* assets/lockup* assets/screenshot*` (the branch base)
6. `php tests/harness/release-header-harness.php` -- expected: 43 passed, 0 failed. `gh pr checks <n> --repo vincentheimann/postquality-plugin` -- expected: the four checks green. No PHP or JS changes, so no `php -l`, `node --check` or Jest.

**Manual checks:** hitl step 2, the owner's look at the two drafts and the label mock. It runs in the coordinator's one Claude in Chrome prompt, together with story 157's header band and card.
