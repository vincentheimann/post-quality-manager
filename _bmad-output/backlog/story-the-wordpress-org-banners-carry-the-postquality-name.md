---
id: 159
type: story
title: "The WordPress.org banners carry the PostQuality name"
parent: none
covers: [UV7]
after: [154]
assignee: ""
refined: false
hitl: true
risk: low
estimate: ""
---

# The WordPress.org banners carry the PostQuality name

## Description

Story 154 renamed the plugin PostQuality Content Review Manager and set the banners' new layout, lockup C beside the 64 px tile, but left their re-lay to an artwork pull request of its own (its plan's Task 8). Story 154 is done, no ticket owns that pull request, and the banners and their source still show the 2026-11-10 lockup with the old name. This story re-lays the banner source with lockup C, renders both banner files, and brings the records in line. The owner looks at the draft in the same sitting as story 157's header band and sharing card, before the images are committed (Notes, hitl).

## Acceptance Criteria

1. **The banners carry the new name in lockup C**
   **Given** the new banner pair, 772 × 250 and 1544 × 500
   **When** anyone opens either file
   **Then** it shows the band, lockup C beside the 64 px tile ("PostQuality" over "Content Review Manager", both lines within the tile's height) and, under it, the tagline verbatim, laid out as `docs/brand.md`'s banner composition says, and nothing else
   **And** neither file shows the old name
2. **The name label covers no banner text**
   **Given** the new pair in the directory's More Details view, in a window at least 792 px wide, at a device pixel ratio of 1 and of 2
   **When** WordPress lays the plugin's full name in its dark label over the banner's lower left
   **Then** the label covers no text or mark of the banner, and a strip of the band shows between the label and the banner's lowest line of text
3. **The source reproduces the files**
   **Given** the banner's source page and the render recipe in `docs/brand.md` § Imagery and the WordPress.org assets
   **When** both files are rendered again by that recipe, font check included
   **Then** the renders are pixel-identical to the committed files, and each file is under 4 MB
4. **The owner approves the draft before the images are committed**
   **Given** a draft of both banners
   **When** the owner looks at it
   **Then** the banner files are committed only after the owner approves the draft, and `docs/distribution.md` records the approval with its date
5. **The records describe the banners as they are**
   **Given** `docs/brand.md`, `docs/distribution.md`, `memory/naming.md` and the banner source's own comment after this story
   **When** a reader looks up the banners' lockup and state
   **Then** `docs/brand.md` and the source's comment name lockup C with the new name, and no record says that the banners still show the 2026-11-10 lockup or the old name, or that an artwork pull request is still to come

## Boundaries

- Must not change: the icon and its files; the screenshots, which story 96 recaptures before its first deploy (story 154's plan, Open Question 8); the lockup SVGs, which story 154 regenerated; the tagline's words; story 122's banner rules (the content at the top, clear of the name label).
- Must not change: the plugin and every file its zip ships; the sharing card and the website (story 157); where the directory files live in the repository (story 96's Assumption moves them).
- Owner only: the look at the draft, and the merge.

## References

- plan — `_bmad-output/backlog/story-the-plugin-is-renamed-postquality-content-review-manager-plan.md`, Task 8 (the artwork), § Open Questions 7 and 8, and Implementation Notes, "Left on purpose" (the banner part goes to a pull request of its own)
- naming canon — `docs/brand.md`, § Lockup (variant C) and § Imagery and the WordPress.org assets (the banner composition, the render recipe and the font check)
- decision — `docs/adr/0019-plugin-renamed-after-directory-review.md`, § Consequences (the banners need a new layout)
- story — `_bmad-output/backlog/story-postquality-com-carries-the-postquality-name.md` (story 157: the header band and the sharing card, looked at in the same sitting; Notes, Decision 2026-12-08)
- story — `_bmad-output/backlog/story-directory-banner-and-screenshot-2-read-right-in-the-listing.md` (story 122: the layout clear of the name label, and its approval)
- data sheet — `docs/distribution.md`, the assets line, the banner row and the approval line under the assets table
- recipe — `docs/local-verification.md`, § Add Plugins preview (story 70)
- freeze — `_bmad-output/backlog/story-wordpress-org-directory-listing-plan.md`, Implementation Notes, Decision (owner, 2026-11-24)
- next — `_bmad-output/backlog/story-each-release-reaches-the-wordpress-org-listing.md` (story 96: its deploy puts the banners on the listing)

## Notes

- Decision (owner, 2026-12-07, story 154's plan, Open Question 7): lockup B is one line on headers, and lockup C stacks beside the 64 px tile in the banners. The owner looks at a draft before the output is committed, and the artwork may be its own pull request. Not chosen: B on one line in the banner at a smaller size.
- Decision (owner, 2026-12-08, story 157's Notes): the banner artwork is a ticket of its own, this one, since the banners reach WordPress.org through story 96, not the site. The owner looks at the header band, the sharing card and the banner draft in one sitting. Whichever of this story's and story 157's pull requests merges second rewrites the rest of `docs/brand.md`'s Lockup paragraph. Not chosen: folding the banners into story 157.
- Fact (2026-12-08): story 154 is done, and its Task 8 is not ticked. Its script part is on `main` (8bafd51: the icon's title and the outlined lockup B). Its banner part is not: `assets/src/banner.html` and both banner PNGs still show "Post Quality Manager" in the 2026-11-10 lockup, and `docs/brand.md` § Imagery says so.
- Fact (2026-12-08): the icon is not part of this story. Task 8 asks of the icon only its `<title>`, which is on `main`; the mark carries no name.
- Fact (2026-12-08): how the banners ship. `bin/zip.js` and the release zip carry only `postquality/`, so no banner is in the build the reviewers read. The release workflow has no SVN step yet. The banners reach the listing only through its SVN `assets/` folder after approval, by story 96's deploy (story 96's Notes: the Decision of 2026-10-29 that gives it the deploy, and its "Records at done"). `docs/brand.md` § Imagery ("Where") and `docs/distribution.md`'s assets line still say story 38 until story 96 renames them.
- Open question: the review freeze. The owner's decision of 2026-11-24 (story 38's plan) reads: "the plugin code stays frozen while the review runs, so a reply build is 4.0.8 plus only what the reviewers ask for." This story changes no file the zip carries, so the freeze as written does not reach it. Recommendation: treat it as outside the freeze and build it now, for story 157's sitting; story 38 stays out of `after`. Not recommended: holding it until the approval, which would split the owner's one sitting.
- Handoff (story 157): both stories rewrite `docs/brand.md`'s Lockup paragraph, which names "the artwork PR" and says the site follows in its own story. This story removes the banners' part and the Imagery line on the old lockup; story 157 removes the site's part; whichever merges second rewrites the rest (Decision above).
- Handoff (story 96): story 96 deploys the eight directory files (and, per its Assumption, moves them), so its first deploy must carry the renamed banners (story 154's plan, Size: the artwork pull request "is needed before story 96's first deploy"). This story joins story 96's `after` (dependency check, 2026-12-08).
- Assumption: criterion 2 is checked in story 70's preview on the showcase, as story 122 did. If core's CSS shows that the label's top edge does not depend on the name's length, the renders suffice: no banner pixel from y 170 down differs from the band (story 122's record: the label's box starts at y 174, the banner's text ends at y 168).
- Assumption: risk low. A wrong image shows at once in the draft, and a revert is clean. No file in the zip changes, and the listing reads the banners only at story 96's deploy.
- Assumption (collision check, 2026-12-08): story 158 edits `memory/naming.md` L11 and this story L17, different lines, so neither needs the other in `after`; story 38's open records share no line with this story. Chore 156's hitl step 5 renames the clone's folder with every session in the workspace closed, so this build runs after 156's step 7, not between its steps 4 and 5.
- hitl, in order:
  1. Agent (the build): the banner source re-laid, both drafts rendered by the recipe with the font check, criterion 2's check (Assumption above), and the records' lines; a draft pull request that holds the source and the records, the two PNGs kept out until step 3.
  2. Owner: looks at both drafts in the same sitting as story 157's step 2 (the header band and the sharing card), in that sitting's one Claude in Chrome prompt, the drafts shown from their files or as images in the pull request's conversation.
  3. Agent: commits the approved PNGs and records the approval with its date.
  4. Owner: merges.
- Scope found by a read-only sweep on 2026-12-08 (`40d391c`), line numbers to re-check at the plan: `assets/src/banner.html` L3–5 (the comment says lockup B), L45–48 (the lockup's styles) and L54 (the name); `assets/banner-772x250.png` and `assets/banner-1544x500.png`; `docs/brand.md` L76 (the Lockup paragraph) and L110 (the banner composition's last sentence); `docs/distribution.md` L58 (the assets line), L64 (the banner row) and L69 (the approval line); `memory/naming.md` L17 (the banners wait for "the artwork PR").
