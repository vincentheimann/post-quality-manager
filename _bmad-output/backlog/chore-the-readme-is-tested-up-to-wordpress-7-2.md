---
id: 162
type: story
title: "The readme says Tested up to 7.2, after a walk of the released build on WordPress 7.2"
parent: none
covers: [UV7]
after: []
assignee: ""
refined: false
hitl: true
risk: medium
---

# The readme says Tested up to 7.2, after a walk of the released build on WordPress 7.2

## Description

WordPress 7.2 was released on 2026-12-08, and the readme still says `Tested up to: 7.1`. Since then Plugin Check reports that line as an error, so both Plugin Check jobs fail on every pull request and `main`'s required checks block its merge (only an admin's bypass passes them). This chore first walks the released 4.0.9 Free build on the showcase, updated to WordPress 7.2 for good. Only when the walk finds nothing does the readme line become `7.2`, so that "tested" is true. It is the one line of shipped code that changes during the review freeze. The owner's one step is starting the showcase in Local.

## Acceptance Criteria

1. **The released build works on WordPress 7.2**
   **Given** the showcase on WordPress 7.2, with the released 4.0.9 Free build installed whose checksum equals the release's published digest
   **When** the smoke walk runs: activation, the Dashboard, Post Reviews with a post's Details, every Settings tab, the n8n Workflow page, the PostQuality meta box in the block editor, one REST read per role, one review trigger, and a deactivation followed by a reactivation
   **Then** every screen shows its content with no error state and no script error from the plugin, each REST answer and the captured trigger match the documented walk, and `debug.log` holds no line from the plugin or WordPress
2. **The line changes only after a clean walk**
   **Given** the walk's results recorded in this ticket's plan
   **When** the readme is changed
   **Then** `Tested up to` reads `7.2`, its commit comes after the walk's record, and it is the only change under the plugin's shipped files
3. **A defect keeps the line**
   **Given** a walk step whose result differs from the documented one because of the plugin or WordPress
   **When** the walk ends
   **Then** the defect is filed as a bug ticket, `Tested up to` stays `7.1`, and this ticket stops for the owner
4. **The pull request's checks pass**
   **Given** the pull request with the readme line
   **When** CI runs
   **Then** all four required checks pass, and both Plugin Check jobs report no error and no warning beyond the ones accepted today
5. **No release is cut for it**
   **Given** the merged change
   **When** release-please runs on `main`
   **Then** no release pull request opens because of this change
6. **The site is left as it was, on 7.2**
   **Given** the walk's restore
   **When** the showcase is compared with its state right after the core update
   **Then** its plugins, database and `wp-config.php` are the same, and WordPress stays at 7.2
7. **The records name 7.2**
   **Given** the merged change
   **When** the data sheet's `Tested up to` row and the life cycle record's WordPress row are read
   **Then** both say 7.2 and name this walk's date

## Boundaries

- Must not change: any other line of the plugin's shipped files, the version and Stable tag, the Pro build's behaviour, the showcase's plugin copy and data, any other Local site, the production site. No build is uploaded to WordPress.org.

## References

- decision — docs/adr/0017-life-cycle-management-by-a-recurring-check.md (the WordPress rule)
- record — memory/lifecycle.md (WordPress row, `/lcm` of 2026-12-08)
- source — _bmad-output/initiative-post-quality-manager/initiative-post-quality-manager.md, Notes (the freeze of 2026-11-24, `/prioritize` 2026-12-08)
- precedent — _bmad-output/backlog/story-each-release-reaches-the-wordpress-org-listing.md, Notes (audit D4)
- walk — docs/local-verification.md
- precedent — _bmad-output/backlog/story-the-dashboard-screenshot-carries-the-postquality-name-plan.md (the 4.0.9 Free build walked on the showcase)
- external — https://wordpress.org/news/2026/12/wordpress-vince/ (WordPress 7.2 "Vince", 2026-12-08)
- external — https://make.wordpress.org/core/2026/11/20/wordpress-7-2-field-guide/

## Notes

- Decision (owner, 2026-12-08, through the coordinator, "option 1"): a freeze exception for one readme line, no code. `Tested up to` becomes 7.2 now, after a real check on WordPress 7.2: the showcase is updated to 7.2 and the plugin is walked there before the line changes. The owner starts the site in Local, and it stays on 7.2 afterwards. No new build goes to the directory's reviewers unless they ask; the line reaches users with the next release.
- Fact (`/lcm`, 2026-12-08): api.wordpress.org's version check offers 7.2 as the current release. Plugin Check 2.2.0 reports `outdated_tested_upto_header` ("Tested up to: 7.1 < 7.2") as an error on both Plugin Check jobs of PR #80 (run 48100703614) and of PR #81 (run 48100210723). The ruleset "main: CI checks" requires those jobs. In run 48100703614 the plugin activated without error in wp-env, which installs the latest WordPress. The log does not print the core version.
- Fact: the change to `main`'s shipped code since v4.0.9 is empty (`git diff v4.0.9 -- postquality src`). The released 4.0.9 Free build is therefore what the readme line describes.
- Precedent (owner, 2026-10-24, audit D4, story 96's Notes): no readme-only update to the listing between releases, and a new WordPress major gets a patch release. The 2026-12-08 decision sends the line out with the next release instead, while the freeze holds and before the listing exists.
- Fact: story 131 (PR #81) adds the directory scan to the release run; on v4.0.9's Free asset it fails on the same line (its branch's `memory/delivery-pipeline.md`). This line clears that error too.
- Risk medium: a one-line change, but the claim it makes rests on a walk that moves the showcase's core for good. The check outside these criteria is CI's Plugin Check on the latest WordPress, run on the pull request.
