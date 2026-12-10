---
title: "postquality.com sells Pro: every buy link opens Freemius's live checkout"
type: 'feature'
ticket: '92'
created: '2026-12-10'
status: done
route: 'oneshot'
route_source: 'auto'
review: 'quick'
review_source: 'pinned'
lenses_ran: ['quick']
review_loop_iteration: 0
baseline_revision: '91d8584175bbb80648b3d586d25e6e5e1ea4fd0e'
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The WordPress.org listing is public since 2026-12-10 (4.0.9), but postquality.com still shows its pre-launch state: the free plugin installs from GitHub and Pro is not on sale.

**Approach:** One edit to the site repository's `_config.yml` (branch `feat/92-launched`, draft PR, the owner merges): `launched: true` and the five launch values. Owner decisions (2026-12-10): route A, launch Pro and the free WordPress.org link together, not a split flag; `version: "4.0.9"`, `version_date: "2026-12-07"` (4.0.9's release date, ISO like the site's other dates), `tested_up_to: "7.1.5"` (as the listing shows), `wporg_url: "https://wordpress.org/plugins/postquality/"`, `changelog_url: "https://github.com/vincentheimann/postquality-plugin/releases/tag/v4.0.9"`. The checkout must read PostQuality (owner, 2026-12-10: criterion 2's product name is "PostQuality…", not "Post Quality Manager Pro"); the site PR is not merged before Freemius shows the new name and the owner's read of Freemius confirms 4.0.9 Released and the slugs `postquality` / `postquality-premium`. Plugin records on branch `chore/92-plan`.

</frozen-after-approval>

## Implementation Notes

- Oneshot by size (one site file, 6 values; plugin records in `docs/distribution.md`). Sessions run from the workspace root, so `bmad-build` was rendered by hand (workspace CLAUDE.md); `baseline_revision` is the site repository's main (the code change lives there); the plugin branch `chore/92-plan` starts at 4488b44d0559eff6e790ed649bdeb7d60295c116.
- Gates before the owner merges the site PR: (G1) Freemius read by the owner's browser agent: 4.0.9 Released, every other version's state, the slugs, the product title; (G2) the product title in Freemius reads PostQuality, so the checkout does.
- Site PR #22 (draft, commit 440ebee7e77dfb0ba4763411243472aabb0f62e8, `_config.yml` only): both local builds passed (nine links with their IDs and currencies, version line, JSON-LD offers, no third-party script; pre-launch build without any checkout link).
- Gap found by the builds: the flag does not reach `support.md`, which still says the plugin is not in the directory yet and links the GitHub download. Owner, 2026-12-10: fix it in story 92: the plugin's `docs/policies/support.md` rewritten for the listed state first, then copied to the site on the same PR #22.
- Review patches: site 48299a5f1b9352cc075180d62f771441489fd784 (Free support switches with the flag on the home Free card, the pricing Support row and the docs bug FAQ; site README Launch flag), plugin 3ce47e971a967e2d16c378644894379df2210f7a (README Help line, distribution.md rows Product name and Slug); pre-launch build of index, pricing and docs byte-identical to main's. Plugin policy commit eb6456dcd5e24820b72314800bfca7562b515d71, site copy 4330c5548fa99c9963f1db5ea0ea8ba65c0e4464.
- Freemius, owner's browser agent 2026-12-10: 4.0.9 Released, slugs `postquality` / `postquality-premium`, title PostQuality Content Review Manager (G1, G2 met); 4.0.8, 4.0.7, 4.0.6, 4.0.0 set to Unreleased at the owner's request. Criterion 2 passed before the merge (owner's browser agent, 2026-12-10; the links do not depend on the site): all nine show "PostQuality Content Review Manager", plan Pro, the pack's sites, annual payment, 49 / 99 / 199 in the link's currency, no sandbox marker (`isSandbox = false` read on link 9); seen besides: the 5-site discount line (kept 2026-10-28), an Unlimited upgrade offer, card only on CHF (PayPal on USD and EUR), CHF written "Fr". Store title and the two sender labels renamed Post Quality → PostQuality the same day, DKIM still verified (row Store settings).
- Merged 2026-12-10 by the owner: postquality.com#22 (site main d4e5f1f) and plugin #94. Live site read the same day after the Pages deploy: criterion 1 passed (nine buy links with their pricing IDs and currencies, 49 / 99 / 199 in USD, EUR, CHF, no interest email on the pricing page); criterion 3 passed (pricing page 49 / 99 / 199, JSON-LD offers Free 0 and Pro 1-site 49 in USD, EUR, CHF, the checkouts' amounts read from the dashboard's pricing the same day); criterion 4 passed (version line "Version 4.0.9, updated 2026-12-07, tested up to WordPress 7.1.5", What's new → the v4.0.9 release, Install from WordPress.org → the listing); support page in the listed state, Free support → the WordPress.org forum, no third-party script; no "Post Quality" with a space on any of the ten live pages.
- Criterion 5 waived by the owner (2026-12-10, "skip the purchase"): no live purchase; criterion 2's live-checkout read before the merge and story 44's sandbox purchase of 2026-10-28 stand as the proof.
- Criterion 6: the revert stays `launched: false` in the site's `_config.yml`; the pre-launch build was checked before the merge (no checkout link).
- The listing's "Tested up to" stays 7.1.5 until the next release carries main's readme (7.2) (owner, 2026-12-10); at that release the site's `tested_up_to`, `version`, `version_date` and `changelog_url` move with it.

## Review Triage Log

Quick lens (Opus, context-free), 2026-12-10, on site main..feat/92-launched (440ebee, 4330c55) and the plugin working tree. 8 findings: 3 medium, 2 low, 3 false.
- medium, patch: `docs.md` FAQ "Where do I report a bug?" sends free-plugin bugs to email, against the new support policy. Launched state: forum or GitHub issues; Pro and security by email.
- medium, patch: Free card (`index.html` ~149) and the pricing Support row (`pricing.html` ~95) promise email support for Free. Launched state: the WordPress.org forum.
- medium, patch: plugin `README.md` Help line sends free questions to email. Now the forum.
- low, patch: site README "Launch flag" says `launched: false`; now true since 2026-12-10, support page outside the flag.
- low, patch: `docs/distribution.md` row Product name still Post Quality Manager; the 2026-12-10 read gives PostQuality Content Review Manager. Row Store settings (title, email sender) not read yet: added to the owner's next Freemius read.
- false: criterion 6 broken because `support.md` stays listed after a revert. The listing exists whatever the site flag says, so the support page stays true; criterion 6 is about the pricing page, which reverts in one change (pre-launch build without a checkout link).
- false: the ticket's criterion 2 still names "Post Quality Manager Pro". bmad-build never writes to a ticket file; the owner's decision is in this plan's frozen block, and the owner's checkout read expects "PostQuality".
- false: G1 left undecided in row Slug. Recorded after the owner's second read: 4.0.8, 4.0.7, 4.0.6, 4.0.0 set to Unreleased 2026-12-10, only 4.0.9 Released.

## Verification

**Commands (site clone):**
- `JEKYLL_ENV=production PAGES_REPO_NWO=vincentheimann/postquality.com bundle exec jekyll build --baseurl ""` -- expected: builds; `_site/pricing/index.html` holds nine `checkout.freemius.com/product/41144/plan/71340/?pricing_id=…&currency=…` links with the nine IDs of `_data/pricing.yml` and no interest `mailto:`; `_site/index.html` holds the version line with the five values and the JSON-LD `offers`.
- The same build from main's `_config.yml` (`launched: false`) -- expected: no checkout link anywhere in `_site/` (criterion 6).

**Manual checks (owner):**
- Criteria 2, 3 and 5 on the live site after the merge, as listed in Implementation Notes.
