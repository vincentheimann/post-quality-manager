---
title: 'Build 1: the site reads 4.1.0, the launched state is the only one, and the home page has five blocks'
type: 'feature'
ticket: '166'
created: '2026-12-11'
status: 'draft'
route: 'full'
route_source: 'pinned'
review: ''
review_source: ''
lenses_ran: []
review_loop_iteration: 0
context: ['{project-root}/_bmad-output/initiative-post-quality-manager/ux-postquality-website/simplify-brief.md', '{project-root}/_bmad-output/initiative-post-quality-manager/ux-postquality-website/DESIGN.md', '{project-root}/docs/brand.md']
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The home page holds 687 words in seven blocks, its main button jumps to a requirements block instead of installing, nothing on it shows what Pro does, and the site still reads 4.0.9.

**Approach:** In the site repository: set the four 4.1.0 values, keep only the launched branch of every template, point "Get the free plugin" at the WordPress.org listing, cut the header to three links, and rebuild `index.html` as the brief's five blocks with its copy. One draft PR.

## Boundaries & Constraints

**Always:** the copy of simplify-brief.md § 4 as written, and its decisions S1, S4 to S8; DESIGN.md's tokens and components only (reuse existing classes before adding one); no script, no third-party request; every capture keeps its alt, caption, `width` and `height`; the h3 "Your own AI bill" and its figures stay as `_tools/check_cost_copy.py` reads them; every external button says where it goes in its accessible name; work on a branch of `postquality.com`, push with the explicit repository URL, draft PR with `--repo vincentheimann/postquality.com`; Opus subagents; any headless browser runs on its own throwaway profile in the scratchpad and is stopped by its PID only.

**Never:** change `pricing.html`, `features.md` or `docs.md` beyond removing their launch-flag branches (S4); change the policies, `_data/pricing.yml` or the plugin's code; a new colour, font size or icon; a claim about other users; start before the owner has ruled on S4 to S9 in the story's Notes (a refused decision changes the task it names: report, do not guess).

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| First screen, desktop | `/` at 1280 × 800 | headline, both buttons, the note, the top of the Dashboard capture | too tall: reduce the hero's vertical padding within DESIGN.md's spacing scale, report |
| First screen, phone | `/` at 390 × 844 | headline, both buttons stacked, the note | — |
| Narrow | every page at 320 px | no horizontal scroll, header on two rows as today | — |
| Old anchors | `/#need` (the plugin and the documentation link to it) | still lands on What you need | — |
| Launch flag gone | a build with no `launched` key | identical output to today's launched build outside the changed blocks | a leftover `site.launched` or `interest` reference fails the review |

</frozen-after-approval>

## Code Map

Site repo `postquality.com/` (baseline `d4e5f1f`):
- `_config.yml` -- l.17-25: `github_release_url`, `launched`, `version`, `version_date`, `tested_up_to`, `wporg_url`, `changelog_url`.
- `index.html` -- hero l.7-37 (launched branch l.13-19, ticks l.27-35); Dashboard include l.41; pillars l.45-59 (`.pillars`, two columns with the `review` include, the layout blocks 2 and 3 reuse); need l.61-101 (`.need`, `.need-item`, chips, fit, `.install`); how it works l.103-134 (leaves); plans and assurance l.136-196 (leave); closing l.198-217; author l.219-223.
- `_includes/site-action.html` -- the header button, to `/#need` today. `_includes/header.html` -- the `hd_from` case l.1-12 (only `interest-href` used it) and the two link lists l.17-22, l.28-33.
- `_includes/interest-href.html` -- pre-launch only; removed with S4. `_includes/head.html` -- JSON-LD `offers` behind `site.launched`.
- Other `site.launched` uses: `pricing.html` l.21-57, l.95; `features.md` l.13; `docs.md` l.36-47, l.88, l.125. S4 touches these files for the flag only: keep the launched branch byte for byte.
- `assets/css/site.css` -- `.hero`, `.req-line`, `.version-line`, `.action-note`, `.ticks`, `.pillars`, `.need`, `.steps`, `.flow`, `.plans`, `.assure`, `.closing`, `.on-dark`.
- `features.md` l.49 -- the `feature-sources` include (alt, caption, size) block 3 copies.
- `README.md` -- the Launch flag paragraph and the file list describe what this build removes.

## Tasks & Acceptance

**Execution:**
- [ ] `_config.yml` -- `version: "4.1.0"`, `version_date: "2026-12-10"`, `tested_up_to: "7.2"`, `changelog_url` to `/releases/tag/v4.1.0`; first check that the release page and the listing answer with 4.1.0 -- AC7.
- [ ] every template with `site.launched` -- keep the launched branch, drop the other and the flag test; remove `launched`, `github_release_url`, `_includes/interest-href.html`, the `hd_from` case and the unused `from` parameter -- S4.
- [ ] `_includes/site-action.html`, `_includes/header.html` -- the button to `{{ site.wporg_url }}` with a visually hidden " on WordPress.org"; Support out of both link lists -- S1, S6.
- [ ] `index.html` -- the five blocks of the brief § 4, in order, with its copy; `id="need"` and `id="pro"`; the version line once, under the What you need button -- S5, S7, S8.
- [ ] `assets/css/site.css` -- the hero note line; the dark two-column Pro block (from `.pillars` and `.on-dark`); remove the rules no page uses after this build (check each class against all pages first).
- [ ] `README.md` (site) -- the file list and the Launch flag paragraph say what is true now.
- [ ] Verify: local build per the README; word, h2 and button counts of `main`; screenshots at 1280 × 800, 390 × 844 and 320 px (a plain headless window narrower than about 500 px clips: emulate the device as `memory/local-verification.md` describes); every link answers; `python -I _tools/check_cost_copy.py`; the brief § 5 rows for `/`.
- [ ] Draft PR in the site repository with the before and after counts and the three screenshots; the owner reviews and merges.

**Acceptance Criteria:**
- Given the built home page, when `main` is measured, then 350 words or fewer, 4 h2, 6 buttons, five blocks in the brief's order.
- Given any page, when "Get the free plugin" is followed, then it opens the WordPress.org listing.
- Given the built site, when it is searched for "4.0.9", "launched" and "Tell me when", then none is found.
- Given `pricing.html`, `features.md` and `docs.md` built before and after, when compared, then they differ only by the version values and the header.

## Implementation Notes

- Planning (2026-12-11): the plan was written by the session model from the workspace root, in the house format, without `bmad-build`'s step files rendered; the building session runs `bmad-build` from its plan checkpoint.

## Plan Change Log
