---
id: 166
type: story
title: "postquality.com says less, installs in one click and shows what Pro does"
parent: none
covers: [UV7, O9]
after: [92, 100]
assignee: ""
refined: true
hitl: true
risk: medium
---

# postquality.com says less, installs in one click and shows what Pro does

## Description

The owner finds the site overloaded: a visitor is lost in the amount of information (2026-12-11). The site's purpose is to present what the plugin is for; its commercial goal is to sell Pro. This story cuts the home page to five short blocks, makes "Get the free plugin" install in one click, turns the Features page into the page that sells Pro, gives the pricing page a default pack with the guarantee beside the buttons, and brings the site to 4.1.0. The look, the URLs, the prices and the policies stay.

The analysis, the decisions (S1 to S9), the nudges, each page's structure and its copy are in the simplification brief. Three builds, one draft PR each in the site repository; the owner reviews and merges each (hitl), and refuses or accepts S4 to S9 before build 1 starts.

## Acceptance Criteria

1. **The home page is short**
   **Given** the built home page
   **When** its `main` is measured
   **Then** it has five blocks in the brief's order, 350 visible words or fewer, 4 h2 and 6 buttons, and at 1280 × 800 the first screen shows the headline, both buttons, the requirement note and the top of the Dashboard capture
2. **The main button installs**
   **Given** any page of the site
   **When** a visitor clicks "Get the free plugin"
   **Then** the WordPress.org listing opens, from the header, the hero, What you need and the closing action alike
3. **The home page shows what Pro does**
   **Given** the home page
   **When** a visitor reaches the Pro block
   **Then** they read three outcomes, see one Pro capture, the price from 49 a year and the guarantee, and can open the pricing page or the Features page
4. **The Features page sells Pro**
   **Given** `/docs/features/`
   **When** it is read
   **Then** a Free section and four Pro sections each lead with an outcome and a capture, the details sit behind disclosures, the page ends with "See Pro pricing" as its primary button, and it makes no claim the documentation's reference does not carry
5. **The reference is in the documentation**
   **Given** `/docs/`
   **When** the section "Commands and settings" is compared with the plugin
   **Then** every fact sentence is found word for word in its source and every bold label is one of the plugin's own strings, as the site README's drift rule asks
6. **Pricing has a default and its reassurance**
   **Given** `/pricing/`
   **When** it loads
   **Then** the 1-site pack is the one dark card with the primary button, the three ticks (guarantee, cancel any time, nothing deleted) sit directly under the packs, the renewal and tax facts are in one line, the table's rows read as outcomes, and every checkout link is unchanged
7. **The site reads 4.1.0**
   **Given** the built site
   **When** the version line and the documentation are read
   **Then** they show version 4.1.0, 2026-12-10, tested up to WordPress 7.2, the changelog link of v4.1.0, and "Using it" names the Could not complete status
8. **Nothing honest is lost**
   **Given** every page
   **When** it is checked
   **Then** the requirements (own n8n, own Anthropic key, own AI bill) are stated before the install button of What you need and in one line under the hero buttons; no script, cookie, third-party request, invented proof or scarcity is added; the cost copy check prints NO PROBLEMS; no page scrolls sideways at 320 px; the Lighthouse accessibility score is no lower than before

## Boundaries

- Must not change:
  - prices, pricing IDs, checkout addresses, the policies, the FAQ answers;
  - the URLs;
  - the documentation's setup steps;
  - the design tokens of DESIGN.md;
  - the plugin's code.
- Out of scope:
  - new captures (one exception in Notes);
  - translations;
  - analytics;
  - a testimonial or rating block before the listing has ratings.

## References

- design — _bmad-output/initiative-post-quality-manager/ux-postquality-website/simplify-brief.md (wins over EXPERIENCE.md and build-brief.md where they differ)
- design — _bmad-output/initiative-post-quality-manager/ux-postquality-website/DESIGN.md
- rules — docs/brand.md; docs/user-paths.md; the site repository's README (drift rule, local build, captures)
- related — docs/release-notes/4.1.0.md

## Notes

- Decision: owner, 2026-12-11 — the site is to be hugely simplified, with good UX practice and subtle nudges; it presents the plugin's purpose and its commercial goal is to sell Pro. The analysis and the plans are written by the session model; the builds run on Opus or lower.
- Decision: owner, 2026-12-11 — S1: "Get the free plugin" leads straight to WordPress.org. S2: the 1-site pack is the highlighted default. S3: the Features page becomes the sales page for Pro, the Settings reference moves to the documentation, the URL stays.
- Decision: owner, 2026-12-11 — S4 to S9 of the brief accepted as proposed (the pre-launch state removed; five home blocks; Support out of the header; the hero lead says "PostQuality"; one fact once per page; reference sentences in the documentation). The owner merged #112 and said "go with the implementation plan"; the session read that as accepting all six, and said so.
- Decision: owner, 2026-12-11 — delegation: subagents run on Haiku or Sonnet for every task they can do; the session model (Opus 5.5) keeps the framework, the decisions, security and the final checks. This replaces the plans' "Opus subagents" for this story.
- Fact (2026-12-11): measured on the live site: home 687 words, 7 blocks, 7 buttons; pricing 652; Features 820 words in 12 sections with no button; documentation 1,066.
- Fact (2026-12-11): 4.1.0 made no sentence of the site wrong. Four `_config.yml` values are behind, and the `feature-ai` capture lacks the hint line "Claude Fable 5.2 costs more than the other models and can take longer to answer." under Default Model.
- Open question: recapture `feature-ai` now (a showcase walk, the owner starts the site) or with the next capture walk? Default: the next walk; until then the picture differs from the screen by that one line.
- Fact (2026-12-11): the plugin's `readme.txt` at 4.1.0 still links the repository's old name in "Where is the source code?" and under Changelog. GitHub redirects it. Not part of this story.
- Built 2026-12-11, in review: site draft PRs #23 (build 1), #24 (build 2, stacked on #23) and #25 (build 3, stacked on #24); the owner merges them in that order. Done once merged and live.
