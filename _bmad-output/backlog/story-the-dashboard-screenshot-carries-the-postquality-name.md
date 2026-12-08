---
id: 160
type: story
title: "The Dashboard screenshot carries the PostQuality name"
parent: none
covers: [UV7, O9]
after: [154, 157]
assignee: ""
refined: false
hitl: true
risk: low
estimate: ""
---

# The Dashboard screenshot carries the PostQuality name

## Description

Story 154 renamed the plugin, and the 4.0.9 admin menu reads "PostQuality". Screenshot 3 of the WordPress.org listing, a byte copy of postquality.com's home hero capture `dashboard.png`, still shows WP Admin's menu with the old label "Post Quality", and story 96's first live deploy would publish it at once. This story recaptures that Dashboard frame from the released 4.0.9 Free build on the showcase, replaces both copies (the site's WebP too) after the owner looks at a draft, and brings the records in line. It gates story 96's first live deploy, not its build (Notes, hitl).

## Acceptance Criteria

1. **No directory screenshot shows the old name**
   **Given** the three directory screenshots after this story
   **When** anyone opens them
   **Then** none shows "Post Quality" or another earlier name of the plugin
   **And** the Dashboard screenshot's admin menu reads "PostQuality"
2. **The Dashboard screenshot shows the released 4.0.9 Free build**
   **Given** the 4.0.9 Free build from its GitHub Release, its checksum equal to the release's, installed on the showcase
   **When** its Dashboard is captured
   **Then** the new screenshot 3 shows that Dashboard with WP Admin's menu open on the plugin, from the showcase's demo posts only
   **And** the readme's caption 3 and the site's alt text and size attributes describe it
3. **The site and the directory carry the new capture**
   **Given** both repositories' `main` after this story
   **When** screenshot 3 and the site's `dashboard.png` and `dashboard.webp` are opened and compared
   **Then** all three show the new capture, and screenshot 3 is the same bytes as the site's new `dashboard.png`
   **And** each of the two site files is under 250 KB
4. **The owner approves the draft before the pictures are committed**
   **Given** a draft of the new capture
   **When** the owner looks at it
   **Then** the pictures are committed only after the owner approves the draft, and `docs/distribution.md` records the approval with its date
5. **The records describe the screenshots as they are**
   **Given** `docs/distribution.md`, `memory/naming.md`, the design spine's capture check (EXPERIENCE.md § Screenshots) and the site README's "Captures" after this story
   **When** a reader looks up what the screenshots show
   **Then** they name this story's recapture of screenshot 3 and of the site's Dashboard capture from 4.0.9
   **And** no record says that a capture keeps the old menu label or that story 96 recaptures it

## Boundaries

- Must not change: the plugin and every file its zip ships, `readme.txt` and its captions included (frozen while the review runs, Notes). Screenshots 1 and 2, and the site's `review-list` and `review` captures they copy (Notes, Assumption). The site's phone crop `dashboard-phone`, which shows no menu. The banners and the icons. The names and the folder of the eight directory files, which story 96's deploy copies by name. The portfolio's Dashboard picture (`assets/portfolio/`, `PORTFOLIO.md`).
- Must not change: the records that are history: ADR 0019's text, and the tickets and plans of stories 41, 86, 122, 154, 157 and 159.
- Captures come only from the showcase: no real post, blog, user or domain, no admin bar and no third-party logo in the frame (`memory/lessons.md` 2026-10-24). The capture runs inside the walk (backup, build, restore): the showcase ends as it was, its plugin included.
- Owner only: starting the showcase in Local, the look at the draft, and the merges.

## References

- parent — none
- plan — `_bmad-output/backlog/story-the-plugin-is-renamed-postquality-content-review-manager-plan.md`, § Open Questions 8 (no recapture in story 154)
- decision — `docs/adr/0019-plugin-renamed-after-directory-review.md`, § Consequences (the screenshots are recaptured before story 96's first SVN deploy)
- story — `_bmad-output/backlog/story-each-release-reaches-the-wordpress-org-listing.md` (story 96: its deploy, its Decision of 2026-12-08 on Open Question 6, its hitl step 3)
- story — `_bmad-output/backlog/story-postquality-com-carries-the-postquality-name.md` (story 157: Boundaries and Notes on the captures)
- story — `_bmad-output/backlog/story-directory-banner-and-screenshot-2-read-right-in-the-listing.md` (story 122: screenshot 2 recaptured, the site's copy replaced in the same change)
- canon — `docs/brand.md`, § Imagery and the WordPress.org assets (the screenshots are the site's captures, copied; the Captions line)
- data sheet — `docs/distribution.md`, § WordPress.org plugin directory: the readme's Screenshots row, the assets line, the screenshots row and the approval lines under the assets table
- recipe — `docs/local-verification.md`, § Rules, § Installing a build, § Switching from a 4.0.x build and § The walk; `memory/local-verification.md` (captures on the showcase, the review frame's recipe)
- site captures — https://github.com/vincentheimann/postquality.com/blob/main/README.md, "Captures" (how the site's pictures are taken, cropped and exported)
- design spine — `_bmad-output/initiative-post-quality-manager/ux-postquality-website/EXPERIENCE.md`, § Screenshots (the capture check)
- freeze — `_bmad-output/backlog/story-wordpress-org-directory-listing-plan.md`, Implementation Notes, Decision (owner, 2026-11-24)

## Notes

- Decision (owner, 2026-12-07, story 154's plan, Open Question 8): no recapture in story 154; story 96 recaptures the pictures before its first deploy. ADR 0019 (§ Consequences), story 157's ticket (Boundaries, Notes) and `memory/naming.md` L17 say the same. Story 96's ticket never carried it.
- Decision (owner, 2026-12-08, story 96's plan checkpoint, Open Question 6): the recapture is a ticket of its own, this one, as the banners became story 159. It gates story 96's first live deploy, not story 96's build, which merges in a checks-only mode. Not chosen: a second build of story 96.
- Fact (2026-12-08, the three images read): screenshot 3 (2048 × 1488, the Dashboard) shows WP Admin's menu open on the plugin, the label "Post Quality" over its four submenus. Screenshot 1 (1440 × 911, Post Reviews) and screenshot 2 (960 × 824, a review's details, story 122) are cropped to the plugin's page: no menu, no name. Story 154's Notes said all three show the old label; only screenshot 3 does.
- Fact (2026-12-08): each directory screenshot is a byte copy of a site capture (equal git blob hashes): 1 is `review-list.png`, 2 is `review.png`, 3 is `dashboard.png`. The site also serves `dashboard.webp` from the same capture, and the phone crop `dashboard-phone`, which shows no menu. Story 157's plan read all 24 site captures: only `dashboard.png` shows the old label.
- Fact (2026-12-08): the readme's captions (`postquality/readme.txt` L71–73) name no plugin and stay true of a new capture of the same screens. Caption 3 reads "The Dashboard: Fix next ranks the posts to work on first. Demo posts, fictional scores."
- Fact (2026-12-08): `postquality/` and `src/` on `main` equal 4.0.9's (`git diff v4.0.9` is empty there). The 4.0.9 menu label is "PostQuality", and every string screenshots 1 and 2 show is still in `src/`.
- Fact (2026-12-08, the records settle the site's part): `docs/brand.md` § Imagery makes the WordPress.org screenshots copies of the site's captures ("copy, never re-encode"). Story 122 recaptured screenshot 2 that way: the site's `review.png` and `review.webp` were replaced by the same capture, in a site pull request that merged before or with the plugin's. Story 157 left the site's `dashboard.png` with the old label "until story 96 recaptures it" (the site's README L25, EXPERIENCE.md L227). So the site's Dashboard capture is part of this story, in a second, small site pull request.
- Fact: `docs/local-verification.md` § Rules keeps a walk's captures out of the repository. The directory screenshots and the site's captures are the exception by design: showcase captures with fictional posts (`docs/brand.md` § Imagery, `memory/lessons.md` 2026-10-24), as story 122's Notes record.
- Fact (2026-12-08, story 96's plan, Design Notes): story 96's deploy commits the eight directory files to the listing's SVN `assets/`, and they are public at once; Release Confirmations hold only the version tag. With no asset update between releases (story 96's Notes, audit D4), a screenshot with the old label would stay on the listing until the next release.
- Fact (2026-12-08): the 4.0.9 Free build is the published release asset `postquality-4.0.9.zip` (2026-12-07; sha256 `c757b8f9…ab76`, story 38's Notes). The showcase runs its own 3.9.0 Free build in `post-quality-manager/` (bug 153's walk, 2026-12-07), which WordPress sees as another plugin than `postquality/`. 3.9.0 predates the prefix rename, so two active copies would show two menus, one of them "Post Quality": the walk deactivates the old copy before it activates 4.0.9. The new slug may ask the Freemius opt-in again; the capture skips it, since nothing leaves the machine (`docs/local-verification.md` § Rules). The plan reads "Switching from a 4.0.x build" and the walk's restore for this case.
- Decision (owner, 2026-11-24, story 38's plan): the plugin code stays frozen while the review runs. Assumption: this story is outside the freeze, as story 159's banners were (owner, 2026-12-08): it changes no file the zip ships. Story 38 stays out of `after`.
- Assumption: screenshots 1 and 2 stay, and so do the site's `review-list` and `review`. They show no name, and their strings are those of 4.0.9 (Facts above). Recapturing them would replace four more files for no visible change.
- Assumption: the new capture keeps screenshot 3's frame: 2048 × 1488 (the site's 1024 px hero at 2×, the site README's "Captures"), WP Admin's menu open on the plugin's Dashboard, the same demo posts and figures. Then the site's alt text (average 68; 3, 7, 4 and 12 posts by status; Fix next led by a post scored 34) and its size attributes stay as they are. The trend covers the eight weeks before the capture day, and the demo reviews shown date from October 2026, so a capture in December draws a line that changes once and then stays flat at 68. The design spine accepts a flat line (EXPERIENCE.md § Screenshots, row 1), and the owner judges it at the look. The demo reviews' dates stay: Fix next's "Last reviewed" dates also show in the phone crop and in screenshot 1.
- Handoff (story 96): this story gates story 96's first live deploy, automatic or manual. Story 96's hitl step 3 stores the SVN password, which makes every later run live, only once this story is done (story 96's Decision of 2026-12-08 on Open Question 6). It is not in story 96's `after`: `tickets.py` holds a ticket's whole build on `after`, and story 96's build merges before this story, in checks-only mode. Story 96 copies `assets/screenshot-3.png` by name (its Decision on Open Question 5), so the file keeps its name and folder.
- `after`: 154, because the 4.0.9 menu reads "PostQuality" since the rename; 157, because the site's capture check, its alt text and the two capture lines this story rewrites (the site's README L25, EXPERIENCE.md L227) are 157's.
- Assumption (collision check, 2026-12-08): story 96's build edits `docs/distribution.md` L58 too (the uploader, and the `.wordpress-org/` folder dropped); whichever pull request merges second keeps both changes on that line. Story 38's records at done reword that line as well (its Notes: the data-sheet rows that name "story 38"), under the same rule. Story 158 (`memory/naming.md` L11, the readme) and story 150 (the readme's Changelog, other site lines) share no line with this story. Nothing else goes in `after`.
- Fact (2026-12-08): the `validate.md` check by a fresh agent the same day: its fixes applied (criterion 3 asks for the new capture, the captures' exception to `docs/local-verification.md` § Rules, the old copy deactivated first, the gate on story 96's hitl step 3).
- Assumption: risk low. A wrong picture shows at once in the draft, and a revert is clean. No file in the zip changes, and the listing reads the picture only at story 96's first live deploy, which waits for this story.
- hitl, in order:
  1. Owner: starts the showcase in Local.
  2. Agent (the build): the walk on the showcase (backup; the 4.0.9 Free build from its release, its checksum checked; the Dashboard frame captured with headless Edge at 2×, the admin bar and footer hidden by a capture-time stylesheet, as the site README's "Captures" says; the restore and its three "same"). Then drafts of screenshot 3 and of the site's `dashboard.png` and `dashboard.webp`, and a draft pull request in each repository with the records, the pictures kept out until step 4.
  3. Owner: looks at the draft, from its file or as an image in the plugin pull request's conversation.
  4. Agent: commits the approved pictures in both pull requests, the two PNGs the same bytes, and records the approval with its date.
  5. Owner: merges the site's pull request, then the plugin's, or both together (the site's PNG is screenshot 3's source, as in story 122).
- Scope found by a read-only sweep on 2026-12-08 (plugin `fe98760`, site `f812467`), line numbers to re-check at the plan: `assets/screenshot-3.png`; `docs/distribution.md` L55 (the readme's Screenshots row), L58 (the assets line), L65 (the screenshots row) and a new approval line after L71; `memory/naming.md` L17 (its last sentence, "the screenshots keep the old name until story 96's recapture"); `_bmad-output/initiative-post-quality-manager/ux-postquality-website/EXPERIENCE.md` L227 (its clause "the home hero's Dashboard capture keeps the 4.0.8 menu label until story 96 recaptures it"; the line's last sentence, on third-party logos, stays); `memory/local-verification.md` beside L27 (the review frame's recipe), the Dashboard frame's recipe if it needs one; the site's `assets/img/dashboard.png` and `dashboard.webp`, `README.md` L25 (its last sentence) and `index.html` L41 (the hero include's size attributes and alt text, unchanged if the frame keeps its size and figures). Unchanged: `postquality/readme.txt` L69–73; `docs/brand.md` L95 and L104–106 (the copy rule and the screenshot rows, true again after this story); ADR 0019 L38.
