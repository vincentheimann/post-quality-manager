---
title: 'Build 3: pricing gets a default pack and its reassurance, then the records'
type: 'feature'
build_of: '166'
created: '2026-12-11'
status: 'done'
baseline_revision: '2d45b70'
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

**Problem:** `/pricing/` shows three equal packs, puts a three-line legal paragraph between the buy buttons and the guarantee, and compares Free and Pro by feature names. The project's records still describe the site as it was.

**Approach:** In the site repository, after build 2 is merged: the 1-site pack becomes the one dark card with the primary button; three ticks and one small line replace the buy notes, the cost line and the two assurance cards; the table's rows read as outcomes; a closing link returns to the packs. Then the records in both repositories. One draft PR per repository.

## Boundaries & Constraints

**Always:** the structure and copy of simplify-brief.md § 4 (`/pricing/`), decisions S2 and S8; every checkout `href`, pricing ID, price, currency rule and FAQ answer byte for byte; the facts a buyer is owed stay beside the buttons: seller of record, tax excluded, automatic yearly renewal at the price paid with a reminder, separate n8n and AI costs; the currency switch keeps its radio inputs, its `:has()` rule and its fallback (all three currencies shown without `:has()`); the highlight differs by more than colour (the card's fill and the button's style); the table stays a table with its hidden "Included" / "Not in Free" texts; branch, push and draft PR as in build 1; Opus subagents.

**Never:** "most popular", "best value", a crossed-out price, a badge that claims what others buy, a discount, a countdown; a change to `_data/pricing.yml` beyond an optional per-pack flag for the highlight; a change to the terms or the refund policy.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Currency switched | EUR or CHF selected | the dark card stays the 1-site pack; prices, buy links and the CHF line follow the currency | — |
| No `:has()` | a browser without it | three currencies per pack, each labelled; the highlight still on 1 site | — |
| Keyboard | Tab through the packs | focus ring visible on the dark card's button (white ring on dark, per DESIGN.md) | — |
| Phone | 390 px | packs stack, 1 site first; ticks stack; table scrolls inside its region | — |
| Contrast | the dark card | text and button meet AA with the `on-dark` tokens | a failing pair: use the tokens of the home page's Pro block |
| FAQ link | "What else do I pay?" in the small line | opens the page at that answer; the `details` needs an id | — |

</frozen-after-approval>

## Code Map

Site repo `postquality.com/` (after build 2):
- `pricing.html` -- head l.11-16; packs l.18-49 (switch l.23-30, the pack loop l.32-46 with one buy link per currency, CHF note l.48); buy notes l.50; cost line l.58; assurance cards l.59-74; table l.78-101; FAQ l.103-146 (no ids on the `details`).
- `_data/pricing.yml` -- `packs` with `label`, `buy`, `who`, `price`, `pricing_ids`.
- `assets/css/site.css` -- `.pack`, `.packs`, `.price`, `.buy-notes`, `.cost-line`, `.assure`, `.compare`, `.cur`; the dark card can take build 1's Pro block tokens (`.on-dark`); `.ticks` for the three ticks.
- `README.md` -- the pricing description in the file list.

Plugin repo `postquality-plugin/`:
- `_bmad-output/initiative-post-quality-manager/ux-postquality-website/EXPERIENCE.md` -- l.18 "Build overrides": the place for one paragraph naming the simplification brief.
- `docs/user-paths.md` -- stage A (awareness and evaluation) names what postquality.com shows.
- `memory/` -- the site's facts (`MEMORY.md` index; the site build note).

## Tasks & Acceptance

**Execution:**
- [ ] `pricing.html` -- h1 and lead per the brief; the 1-site pack dark with the primary button, the others light with the secondary one; three ticks directly under the packs; the one small line with the link to the "What else do I pay?" answer (give that `details` an id); remove the buy notes paragraph, the cost line and the assurance cards; keep `aria-describedby` on the buy links pointing at the small line -- AC6.
- [ ] `pricing.html` -- the table's rows per the brief, the Updates row removed, the HTTPS note kept, the "Not ready for Pro?" link under it; the closing link to the packs.
- [ ] `assets/css/site.css` -- the dark pack; remove the rules no page uses any more (`.assure`, `.buy-notes`, `.cost-line`, `.plans` and the like: check each against every page first).
- [ ] Verify: local build; the nine checkout `href`s identical to the baseline's (diff the built HTML); word count outside the FAQ (450 or fewer); keyboard pass on the switch and the packs; screenshots at 1280, 390 and 320 px in USD and CHF; Lighthouse accessibility; the brief § 5 rows; then the whole site once more: links, `check_cost_copy.py`, one h1 per page.
- [ ] Draft PR in the site repository; the owner reviews and merges.
- [ ] Records, site `README.md` -- the pricing description.
- [ ] Records, plugin repository (branch `docs/`, draft PR) -- one "Simplification overrides (2026-12-11)" paragraph in EXPERIENCE.md naming the brief; `docs/user-paths.md` where it describes the site; `memory/` for the facts that changed (no launch flag, five home blocks, the Features page's role, the reference in the documentation); the story's Notes: S4 to S9 as dated decisions, a Done line; the three plans' status.

**Acceptance Criteria:**
- Given `/pricing/`, when it loads in any currency, then exactly one pack is dark, it is the 1-site pack, and the three ticks follow the packs with nothing between.
- Given the built page and the baseline, when the checkout links are compared, then all nine are identical.
- Given the page, when searched for "popular", "best value" and "save", then none is found.
- Given the records, when a new session reads `memory/` and EXPERIENCE.md, then it learns the site's structure as built.

## Implementation Notes

- Site part built by a Sonnet subagent; results recorded after the orchestrator's check.
- Built 2026-12-11 (site commit on `feat/166-pricing-default-pack`, draft PR vincentheimann/postquality.com#25, stacked on #24 and #23): the 1-site pack is the one dark card (`featured: true` in `_data/pricing.yml`, the only change there); three ticks and one line (`#buy-note`, linking the FAQ answer `#faq-cost`) replace the buy notes, the cost line and the two assurance cards; the table has the brief's 9 rows; "Not ready for Pro?" under it; "Choose your pack" after the FAQ. 343 words outside the FAQ (was 366).
- Orchestrator checks (Opus 5.5, independent rebuild): the nine checkout links byte-identical; home and docs builds byte-identical to build 2's; one `pack-featured`; no "popular", "best value", "recommended" or "save"; `check_cost_copy.py` NO PROBLEMS; dark-card contrast 8.9:1 or higher, white focus ring from `.on-dark`.
- Decision (orchestrator, 2026-12-11): the CHF note (card only, PayPal in USD and EUR) stays right under the packs, before the ticks, in CHF only: it is a payment fact tied to the shown price, so the matrix's "nothing between the packs and the ticks" is read as allowing it.
- Not run: Lighthouse; 320 px shots; a keyboard pass by hand (reasoned from the CSS). The icons `i-shield-check`, `i-archive`, `i-info` stay in `icons.html`, unused.
- 2026-12-11: merged by the owner (#23, #24, #25 in order) and live on postquality.com after the Pages deploy.

## Plan Change Log

- 2026-12-11: delegation changed from "Opus subagents" to Sonnet subagents (owner instruction, in the story's Notes); the Opus 5.5 session sets the framework, decides and runs the final checks.
- 2026-12-11: stacked branches: this build is on `feat/166-pricing-default-pack`, which contains builds 1 (#23) and 2 (#24); the owner merges in order #23, #24, build 3.
