---
id: 157
type: story
title: "postquality.com carries the PostQuality name"
parent: none
covers: [O9]
after: [156]
assignee: ""
refined: false
hitl: true
risk: low
estimate: ""
---

# postquality.com carries the PostQuality name

## Description

Story 154 renamed the plugin PostQuality Content Review Manager, short form PostQuality, and left the website to a story of its own (story 154's plan, Open Question 9). postquality.com still says "Post Quality Manager" and "Post Quality": in its title, the header and footer lockups, the icon's title, the sharing card, the interest email, each page's copy and description, and the four policy pages. The free plugin it offers for download, 4.0.9, already reads "PostQuality" in WP Admin. This story renames the site per `docs/brand.md` § Naming. The policy source in the plugin repository changes first, then the site follows in its own pull request. The owner looks at the header and at the sharing card before the card's image is committed, and merges both pull requests (Notes, hitl).

## Acceptance Criteria

1. **Every page names the plugin by the canon**
   **Given** postquality.com after its pull request
   **When** a visitor opens any page: home, Features, Pricing, Docs, the four policies or the missing-page page
   **Then** its visible text, its browser-tab title, its description and its sharing tags name the plugin "PostQuality Content Review Manager" at first mention and "PostQuality" after it, one name per sentence, as `docs/brand.md` § Naming says (the tab titles and the product data: Notes, Open question)
   **And** no page's text, attribute or link address carries "Post Quality" with a space, plain or URL-encoded (`Post%20Quality`); only the pixels of the captures still show the old name (Boundaries)
   **And** the site's icon is identical to the plugin repository's icon, whose title is the full name
2. **The lockups carry the new name at every width**
   **Given** any page at any window width from 320 px up
   **When** it loads
   **Then** the header shows lockup B whole: the icon, "PostQuality" 600 and "Content Review Manager" 400, on one line where it fits and wrapped where it does not; the Menu or the main navigation stays reachable, and no page scrolls sideways
   **And** a screen reader announces the home link once, as the full name and "home", and the footer shows lockup D, the icon and "PostQuality"
3. **The sharing card shows the new lockup**
   **Given** a link to any page, shared where its sharing card is shown
   **When** the card renders
   **Then** it shows the lockup with the new name in the layout the owner chose (Notes, Open question), the tagline verbatim and the domain, all inside the card's 60 px safe margin, and its alt text starts with the full name
4. **The interest email names the plugin the same way everywhere**
   **Given** the interest email link wherever the site shows it, the support page included
   **When** a visitor opens it
   **Then** its subject names the plugin in the wording the owner chose (Notes, Open question), with one subject for every placement
   **And** where the link also carries a body (the site's include), the body names the plugin the same way and still names the page it was sent from
5. **The policy pages match their source**
   **Given** the privacy, terms, refund and support pages, and `docs/policies/` after the plugin repository's pull request
   **When** each page's body is compared with its source below the source's title line
   **Then** they are equal, the "Last updated" lines included
6. **The records name the site as renamed**
   **Given** the plugin repository and the site's README after both pull requests
   **When** a reader opens `docs/brand.md` § Lockup and § Naming, the site's design spine as the owner decides (Notes, Open question), and the README's lines on the site and on the captures
   **Then** no line says that the website still follows in its own story or that the site names the plugin "Post Quality Manager"
   **And** the README's capture check asks for screens that read "PostQuality"

## Boundaries

- Must not change: the pictures of the captures. They keep the old menu label until story 96 recaptures them before its first deploy (Notes, Decision). Their alt texts and captions are copy and follow criterion 1.
- Must not change: the WordPress.org banners and their source in the plugin repository, which story 154's artwork pull request re-lays after the owner's look at a draft (Notes, Open question); the lockup SVGs, which story 154 regenerated.
- Must not change: the GitHub addresses, the target of the Download buttons and the site's cost-copy check, which chore 156 changes first; the launch flag and its five values; the domain, the mailbox, the tagline, the prices and the checkout.
- Must not change: the plugin and every file it ships; the site's layouts and styles beyond what the longer lockup needs; the site repository's name and its clone's folder.
- Must not change: the records that are history: ADR 0019's text, the tickets and plans of story 154 and the earlier site stories, and, in the spine's folder, the reviews, the triage, the validation report and the build brief.
- Owner only: the look at the header and the sharing card, and the merges.

## References

- parent — none
- story — `_bmad-output/backlog/story-the-plugin-is-renamed-postquality-content-review-manager.md`, criterion 8 (the website part this story takes over, less the cost-copy check, which chore 156 takes) and Notes (the lockup, the captures)
- plan — `_bmad-output/backlog/story-the-plugin-is-renamed-postquality-content-review-manager-plan.md`, § Open Questions 7, 8 and 9, Task 8 (the artwork) and "Execution — build session 3, the site"
- story — `_bmad-output/backlog/chore-the-repository-and-its-folders-carry-the-postquality-name.md` (chore 156: its site pull request goes first)
- naming canon — `docs/brand.md`, § Naming, § Lockup, § Imagery and the WordPress.org assets
- decision — `docs/adr/0019-plugin-renamed-after-directory-review.md`, § Consequences ("The website follows in its own story")
- design spine — `_bmad-output/initiative-post-quality-manager/ux-postquality-website/DESIGN.md`, § Lockup and the Sharing card row; `_bmad-output/initiative-post-quality-manager/ux-postquality-website/EXPERIENCE.md`, § Voice and Tone (Naming), the Lockup row of § Component Patterns, and § Screenshots
- policy — `docs/policies/` (the source of the four policy pages)
- website — https://github.com/vincentheimann/postquality.com (README: Sharing card, Captures, Documentation drift)

## Notes

- Decision (owner, 2026-12-07, story 154's plan, Open Question 9): the website's rename is a story of its own after 154, filed through `bmad-ticket`; story 38 waits only for the plugin. Not chosen: story 154's last pull request.
- Decision (owner, 2026-12-08): this story is filed now. Chore 156's site pull request (the GitHub address, the cost-copy check) goes first, since it is mechanical, and this story follows on it. Both change the site's support page (its L12) and README, so 156 is in `after`.
- Decision (owner, 2026-12-07, story 154's plan, Open Question 7): lockup B is one line, wrapping on narrow headers, and the owner looks at a draft of the band and the banner before the scripts' output is committed. The WordPress.org banners belong to story 154's artwork pull request (its Task 8), not here; the plan's site session (`_tools/og-card.html`, then `assets/og-card.png`) puts the sharing card here.
- Decision (owner, 2026-12-07, story 154's plan, Open Question 8): no recapture in story 154; story 96 recaptures the pictures before its first deploy. The site's home and Docs captures show the old menu label (story 154's Notes); which of the Features page's crops show it, taken with WP Admin's menu folded, is checked at the plan. Handoff: story 96's own ticket does not name the recapture yet.
- Open question: the interest email's wording. Today the subject reads "Tell me when Post Quality Manager is available" and the body "Please tell me once when Post Quality Manager is on WordPress.org.", in the site's include; the support policy and the site's support page carry the same subject, with no body. Recommendation: the full name in both, "Tell me when PostQuality Content Review Manager is available" and "Please tell me once when PostQuality Content Review Manager is on WordPress.org.", since `docs/brand.md` gives the full name to first mentions and to the feedback email's subjects. Emails sent before the change keep the old subject, so on the listing day the owner searches the mailbox for both; the plugin repository's pull request names both subjects in `docs/distribution.md`'s launch plan row L.
- Open question: the sharing card's layout. Lockup B on one line at the card's 96 px tile measures about 1,140 px in Segoe UI, the system sans headless Edge renders the card with (about 1,180 px in Inter, scaling `docs/brand.md` § Lockup's 345 px at a 28 px tile), wider than the 1,080 px inside the card's 60 px margins. Recommendation: keep B on one line, as `docs/brand.md` § Imagery says the sharing card keeps B, at the largest tile that fits that width (about 90 px), with the tagline and the domain as they are; the owner looks at the draft before the PNG is committed, as for the banners (Decision above). Not recommended: B wrapped onto two lines, or lockup C, which the site does not use.
- Open question: the artwork pull request has no ticket. Story 154 is done, but its plan's Task 8 (the banners re-laid with lockup C, after the owner's look at a draft) is still open, and no open ticket owns it. It and this story both rewrite `docs/brand.md` L76, the Lockup paragraph that names "the artwork PR" and says the site follows in its own story. Recommendation: file it as a ticket of its own, since the banners reach WordPress.org through story 96, not the site; the owner looks at the band, the sharing card and the banner draft in one sitting, and whichever pull request merges second rewrites the rest of L76. Not recommended: folding the banners into this story.
- Open question: the site's design spine. DESIGN.md § Lockup (B, C and D), its two muted-text token lines and its Sharing card row, and EXPERIENCE.md's Interest email line, Naming line, Lockup row (the home link's label) and capture check (§ Screenshots) still give the old name. `docs/brand.md` § Lockup cites DESIGN.md as the source of the lockup's specs, and the site's earlier pull requests kept the spine current (a017a25). Story 154 left `_bmad-output/` as history. Recommendation: update those live lines in the plugin repository's pull request, with the new name and the card's layout; leave the reviews, the triage, the validation report and the build brief as written.
- Open question: the browser-tab titles. The site's title is the plugin's name: it starts the home page's tab title and ends every other page's, fills the sharing tags and names the home page's product data. Recommendation: the full name, as the first-mention rule gives. The home page's tab title then reads "PostQuality Content Review Manager | AI content reviews for WordPress", 69 characters, so a search result may cut "AI content reviews for WordPress" but not the name. Not recommended: the short form, which would make the product data's name differ from the plugin's Plugin Name.
- Assumption: risk low. A wrong word shows at once on the page, and a revert is clean. Platforms cache the sharing card, so a wrong card can show for some days after a fix.
- Assumption: the support policy's "Last updated" date stays. The name changes only inside the interest link's address, not in visible text, as with chore 156's link changes; story 154 moved the date only where visible text changed.
- Assumption: the plugin repository's pull request goes first, as story 154 and chore 156 ordered theirs, because the site's support page copies `docs/policies/support.md`.
- Assumption (collision check, 2026-12-08): stories 127 and 150 share with this story only the site's "Last updated" lines of privacy (127) and terms (150); story 63 may replace the include whose L7 this story rewords; story 92 switches the site to its launched state on other lines. None is in `after`. If 127 or 150 lands in `docs/policies/` first, this story's site pull request carries its text to the site (criterion 5); if this story lands first, theirs carries it later.
- hitl, in order:
  1. Agent (the build): the plugin repository's pull request (the support policy's subject, `docs/brand.md`'s lines, `docs/distribution.md`'s row L, and the spine as the owner decides), draft and green; the lines that depend on the card's tile (`docs/brand.md`'s sizes line, the spine's sizes and Sharing card lines) follow step 2. Then the site's pull request, draft (the site has no CI), with a local build checked for sideways scrolling at 320 and 360 px, which a desktop browser window cannot show, and the sharing card rendered as a draft.
  2. Owner: looks at the header at a desktop and a phone width and at the sharing card draft, in one Claude in Chrome prompt or in the pull request's images, before the card's PNG is committed.
  3. Owner: merges the plugin repository's pull request, then the site's.
  4. Agent or coordinating session, once GitHub Pages has deployed: reads each live page's tab title, description, sharing tags and interest link, and the live card.
- Scope found by a read-only sweep on 2026-12-08 (site `bebf262`, plugin `091d420`), line numbers to re-check at the plan:
  - The site: `_config.yml` L1 (the title), which `index.html` L3 must equal exactly, or jekyll-seo-tag writes the home page's tab title as "page title | site title" instead of "title | tagline"; `_includes/header.html` L15 (the home link's label); `_includes/lockup.html` L2 and L9 (the comment and the name text); `_includes/interest-href.html` L7 (the subject and the body, URL-encoded); `assets/icon.svg` (its title, which the plugin's `assets/icon.svg` carries since story 154); `_tools/og-card.html` L38, and its spec comment L5–6 if the tile changes, then `assets/og-card.png`; `assets/css/site.css` L230 (the lockup's `nowrap`) and the header's rows below 1000 px; `index.html` L3, L4, L11, L41, L64 and L124; `docs.md` L4, L8, L32, L49 (the menu path, "PostQuality → n8n Workflow" in 4.0.9), L54 and L119; `features.md` L4 and L13; `pricing.html` L4 and L13; the descriptions of `privacy.md`, `refund.md`, `terms.md` and `support.md` (L4 each); the bodies of privacy, refund and terms, which differ from `docs/policies/` only in the name and the "Last updated" line since story 154; `support.md` L12 (the subject, URL-encoded); `README.md` L3 and L25.
  - The plugin repository: `docs/policies/support.md` L7 (the subject); `docs/brand.md` L76 and L118 (the site follows in its own story), and § Lockup's sizes line (L87) if the card's tile changes; `docs/distribution.md` L149 (row L) if the subject changes; for the spine question, DESIGN.md L3, L376, L403, L405, L483–485, L494 and L530, and EXPERIENCE.md L16, L53, L71, L112, L224 and L227.
