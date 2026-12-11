---
title: 'Build 2: the Features page sells Pro and the reference moves to the documentation'
type: 'feature'
build_of: '166'
created: '2026-12-11'
status: 'done'
baseline_revision: '4a99127'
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

**Problem:** `/docs/features/` is a reference manual: twelve sections in the order of the plugin's menus, 13 captures and no button. No page shows what Pro does next to a way to buy it.

**Approach:** In the site repository, after build 1 is merged: rebuild `features.md` as one Free section and four Pro sections, each an outcome with a capture and a disclosure, ending on "See Pro pricing"; move today's reference sentences word for word into a new "Commands and settings" section of `docs.md`, with the three Settings captures; add the 4.1.0 status sentence to "Using it". One draft PR.

## Boundaries & Constraints

**Always:** the structure and copy of simplify-brief.md § 4 (`/docs/features/` and `/docs/`), decisions S3, S8, S9; the reference sentences move unchanged, each still paired with its source in the plugin at v4.1.0 (the site README's drift rule); every sentence on the Features page is carried by a reference sentence in `docs.md`; bold labels are the plugin's own strings; every capture keeps its alt, caption, `width`, `height` and phone crop; images below the first screen load lazily; disclosures are native `details`, closed on load, no heading inside a `summary`; the permalink `/docs/features/` and `title: Features` stay; branch, push and draft PR as in build 1; Opus subagents.

**Never:** a new capture or an edited picture; a claim about results, time saved or other users; change `index.html`, `pricing.html`, the setup sections of `docs.md` or the plugin's code; a second primary button on the page.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Old anchors | `/docs/features/#review`, `#rewrite`, `#automation`, `#agent-specific-overrides` and the other ten ids (the plugin or a search result may link them) | each id still exists on the Features page, on the section or disclosure that now covers it | an id that fits nowhere: keep it on the nearest section, report |
| Reference anchors | the same ids are wanted in `docs.md` | prefixed there (`ref-review`, …), so no id exists twice on the site's two pages with different meaning | — |
| Disclosure closed | a visitor does not open "How it works" | the outcome, one capture and the path to pricing are all visible | — |
| No `:has()` or old browser | — | disclosures and layout still work (HTML only) | — |
| Phone | 390 px | sections stack, capture under the text, phone crops where they exist | — |
| A sentence fails its fact check | a shortened sentence says more than its reference | the reference wins; shorten differently and list it in Implementation Notes | — |

</frozen-after-approval>

## Code Map

Site repo `postquality.com/` (after build 1):
- `features.md` -- front matter l.1-6 (`layout: page`, permalink); the Pro chip capture l.11; twelve h2/h3 sections l.33-113, each one or two sentences and a `screenshot.html` include; ids `review`, `takeaways`, `sources`, `seo`, `audit`, `rewrite`, `insert-into-post`, `pattern-to-use`, `connection`, `ai`, `agent-specific-overrides`, `automation`, `usage-and-limits`, `roles`. A Markdown file may hold HTML blocks; switching to `layout: default` means the page writes its own sections, as `index.html` does.
- `docs.md` -- contents list l.10-21; "Using it" l.75-84 (its last bullet links the Features page); FAQ from l.100. The new section goes between "Using it" and "Upgrade to Pro".
- `index.html` (build 1) -- the two-column blocks (light and dark) and the closing block the Features page reuses.
- `_includes/screenshot.html` -- parameters `src width height phone phone_width phone_height alt caption variant priority`; fails the build without `width` and `height`.
- `assets/css/site.css` -- `.chip`, `.chip-link`, `.faq` (the disclosure style to reuse), `.toc`, `.text-page`, `.ticks`.
- `README.md` -- the Features page, Documentation drift and Captures paragraphs.
- Plugin repo, read only: `docs/release-notes/4.1.0.md` l.5 (the Could not complete sentence); the sources the README's drift rule names.

## Tasks & Acceptance

**Execution:**
- [ ] `docs.md` -- add "Commands and settings": the twelve sections' sentences word for word, Pro chips kept, ids prefixed `ref-`, the captures `feature-connection`, `feature-ai`, `feature-usage` with their includes unchanged, and for each command a link to its picture on the Features page; add it to the contents list; one sentence on the Could not complete status in "Using it"; reword the last "Using it" bullet for the new Features page -- AC5, AC7.
- [ ] `features.md` -- rebuild per the brief: h1, lead, the Free section with **Get the free plugin** as a secondary action, four Pro sections (outcome h2, one or two sentences, lead capture, "How it works" disclosure with the group's other captures and a link to the reference), the closing with the three ticks and **See Pro pricing** as the page's one primary button; keep every old id -- AC4.
- [ ] `assets/css/site.css` -- only what the page needs beyond build 1's blocks (the disclosure inside a section); remove `.toc` or `.text-page` rules only if no page uses them.
- [ ] `README.md` (site) -- the Features page's description, and the drift rule as S9 states it: `docs.md` word for word, `features.md` no claim beyond `docs.md`.
- [ ] Drift check: pair every sentence of "Commands and settings" with its source at v4.1.0 and every Features sentence with its reference; list the pairs' count and any mismatch in Implementation Notes.
- [ ] Verify: local build; word count outside disclosures (450 or fewer); every old id resolves; screenshots at 1280, 390 and 320 px; links; Lighthouse accessibility on both pages; the brief § 5 rows.
- [ ] Draft PR in the site repository with the counts and screenshots; the owner reviews copy and merges.

**Acceptance Criteria:**
- Given the Features page, when read without opening a disclosure, then each of the five sections shows an outcome, a capture and, for Pro, a link to pricing, and the page ends with "See Pro pricing".
- Given `docs.md`, when its new section is compared with today's `features.md`, then every sentence is there unchanged.
- Given the 14 old ids, when each is opened on `/docs/features/`, then the browser lands on the matching content.

## Implementation Notes

- Built (2026-12-11): site commit 2d45b70, draft PR vincentheimann/postquality.com#24, by a Sonnet subagent; the Opus 5.5 session ran the final checks. Branch `feat/166-features-sells-pro` is stacked on build 1.
- Result (2026-12-11): the Features page has 269 words outside its 4 disclosures (was 820), one primary button (See Pro pricing) and 4 Pro chips linking `/pricing/`. The four Pro sections alternate tint and light; the dark block was not used, because the navy Pro chip would vanish on navy.
- Result (2026-12-11): `docs.md` "Commands and settings" carries the 33 reference sentences word for word, ids prefixed `ref-`, with the Connection, AI and Usage & Limits captures. "Using it" names Could not complete. All 14 old anchors resolve.
- Wording (2026-12-11): the Free section's line reads "The Dashboard shows the posts to fix next." (the documentation sentence carries it) instead of the brief's "ranks what to fix next". The "Make it yours" sentence reads "Give each agent its own Model and Additional Instructions, and choose the Pattern to use for inserted Takeaways and Sources. Roles sets what each WordPress role can do in the plugin." For Rewrite and Automated Reviews the disclosure holds the remaining reference sentences, not more captures.
- Open: the `feature-ai` capture still lacks the Fable 5.2 hint line (story Notes, open question; default: the next capture walk).
- 2026-12-11: merged by the owner (#23, #24, #25 in order) and live on postquality.com after the Pages deploy.
