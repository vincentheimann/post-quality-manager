---
id: 96
type: story
title: "Each release reaches the WordPress.org listing, and sites see the update"
parent: none
covers: [UV7]
after: [58, 95, 70, 122, 154, 159]
assignee: ""
refined: true
hitl: true
risk: high
---

# Each release reaches the WordPress.org listing, and sites see the update

## Description

Once story 38's listing is approved, every published release brings its checked Free build to the WordPress.org listing from the release workflow, and sites running the Free build see the update under Dashboard → Updates (UV7, and A3's update channel). The first deploy, for the version the review team approved, is started by hand. Release Confirmations hold each new version until the owner confirms it. The owner stores the SVN password in the GitHub environment `wordpress-org` and confirms each new version (Notes, hitl).

## Acceptance Criteria

1. **A release deploys its checked Free build to the listing**
   **Given** an approved listing and a published release whose Free build check passed
   **When** the release run continues
   **Then** that Free build becomes the listing's trunk and its version tag
   **And** the listing's icons, banners and screenshots are exactly the eight directory files, nothing else from the repository
2. **The approved version is deployed once by hand**
   **Given** the listing approved for a version whose release run passed its Free build check, and the listing's slug set in the workflow
   **When** the owner starts the deploy by hand for that version
   **Then** it deploys the Free build that version's GitHub Release carries as in criterion 1, and creates no release and no Freemius upload
3. **An unchecked build never reaches the listing**
   **Given** a release whose Free build check failed
   **When** the release run ends
   **Then** nothing is deployed to the listing
4. **A version already in the listing is never deployed twice**
   **Given** a version already tagged in the listing
   **When** the deploy runs for it again
   **Then** it changes nothing and says the version is already there
5. **A new version reaches sites only after the owner confirms it**
   **Given** Release Confirmations on for the listing
   **When** a deploy tags a new version
   **Then** no site is offered that version until the owner confirms it from the directory's email
6. **Credentials and third-party code are controlled**
   **Given** the SVN password the deploy needs
   **When** the release workflow runs
   **Then** it comes only from the GitHub environment `wordpress-org`, which only `main` can use and where no run uses it before the owner approves that run, and never appears in the repository, a log or an artifact, and every third-party step the deploy adds is pinned by commit
   **And** while the listing's slug is not set (before approval), the deploy only checks and logs, runs no SVN command and needs no credentials
7. **Free sites get the update; Pro sites never get the Free build**
   **Given** a site running an earlier Free build and a site running the Pro build
   **When** WordPress checks for updates after a confirmed version reached the listing
   **Then** the Free site is offered that version under Dashboard → Updates
   **And** the Pro site is never offered the directory's Free build

## Boundaries

- Must not change: the release order (ADR 0014): Freemius upload, Free build check, then the listing. Setting a version Released in Freemius stays the owner's step (story 58). What the GitHub Release carries (entry 4.8). Release-please's flow, the release workflow's existing steps and the CI jobs.
- Out of scope: a workflow that updates the readme or the listing's images between releases (D4); a Live Preview blueprint (D5); the website's launched state (story 92).
- Owner only: the steps under hitl in Notes. The agent never holds the SVN password.

## References

- requirements — docs/user-paths.md, A3 (the update channel)
- prerequisite — _bmad-output/backlog/story-release-uploads-zip-to-freemius.md (story 58: the release run's Free build check, before the GitHub Release publishes that build)
- prerequisite — _bmad-output/backlog/story-free-build-meets-the-directory-rules-before-submission.md (story 95: the readme and build the listing shows)
- listing — _bmad-output/backlog/story-wordpress-org-directory-listing.md (story 38: the approval this story's checks need)
- consumer — _bmad-output/backlog/story-postquality-com-sells-pro-through-the-live-checkout.md (story 92, day L)
- decision — docs/adr/0014-two-builds-from-one-source.md (release order)
- data sheet — docs/distribution.md, § WordPress.org plugin directory (the SVN row), § Release order, § Launch plan rows 0 and L
- assets — docs/brand.md, § Imagery and the WordPress.org assets (the eight directory files)
- gate — _bmad-output/backlog/story-the-dashboard-screenshot-carries-the-postquality-name.md (story 160: the screenshot recapture before the first live deploy)
- gate — _bmad-output/backlog/story-the-deploy-to-the-listing-refuses-any-zip-but-the-checked-free-build.md (story 161: the deploy refuses any zip but the checked Free build, before the first live deploy)
- audit — _bmad-output/backlog/story-wordpress-org-directory-listing-audit.md (rows #11, #33, #35–#40; D4, D5)
- skill — .claude/skills/release/SKILL.md (steps 7–9)
- external — https://github.com/10up/action-wordpress-plugin-deploy (the SVN deploy action)
- external — https://make.wordpress.org/meta/handbook/tutorials-guides/svn-access/ (the SVN password)
- external — https://developer.wordpress.org/plugins/wordpress-org/release-confirmation-emails/ (Release Confirmations)

## Notes

- Decision (owner, 2026-10-29, story 38 split, Q1 A): this story takes the pre-split story 38's AC7 (the deploy from the release and the update in Dashboard → Updates). It can be built and dry-run while story 38's review is open; it is done only once 38's listing is approved and the deploys have reached it. Criteria 2–7 can pass with the first deploy; criterion 1 needs the first release published after approval.
- Decision (owner delegation, best practice, 2026-10-29): story 92 (the website sells Pro on day L, the day the listing goes live) waits for this story's first deploy (criterion 2), not for the first release after approval (criterion 1). `tickets.py next` counts a prerequisite in review as met, so 92 can start once this story is built and the approved version is in the listing; this story stays in review until the first release after approval passes criterion 1, then it is done.
- `after` (2026-10-29): 58, because the deploy reads the checked Free build artifact of the release run; 95, because the readme in that build becomes the listing's page. Story 38 is not in `after`: only the checks wait on its approval (line above).
- Decision (2026-10-12/13, story 58): the deploy reads the checked Free build artifact of the same release run, since a `GITHUB_TOKEN` run starts no other workflow. Path for the build: `.github/workflows/release.yml`, a job after "Upload the Freemius Free build", or one that `needs: package` and downloads it.
- Decision (owner, 2026-10-24, audit #35, #36, #38): the deploy passes the released version itself (the action's default reads a tag ref, and the release workflow runs on a push to `main`); it deploys the unzipped Free build's `post-quality-manager/` folder (with that folder set, the action ignores `.distignore`); the action is pinned by commit; its first run on the public repository is a dry run.
- Decision (owner, 2026-10-24, audit D4): no workflow that updates the readme or assets between releases at launch. A new WordPress major gets a patch release.
- Decision (owner, 2026-10-24, audit D5): no Live Preview at launch. A Playground preview cannot reach an n8n instance.
- Decision (owner, 2026-10-29, Q3 A): the owner starts the first deploy by hand, for the version the review team approved. It reads that version's release run artifact.
- Decision (owner, 2026-10-29, Q4 A): Release Confirmations are on. With the SVN password in a public repository's secrets, nothing reaches sites until the owner confirms it, a step like Freemius's Released.
- Decision (owner, 2026-10-29, Q9 A): risk high. A released tag reaches every directory install and cannot be changed, readme included, and the SVN secret can publish to every install. The check outside the criteria: the owner reads the dry run's log before the first real deploy, and confirms each new version (Release Confirmations).
- Fact (WordPress.org, read 2026-10-29): the SVN password is separate from the account password. It is generated under the profile's Account & Security → SVN credentials; the account password still works for SVN "temporarily". Release Confirmations work on tags: each new tag waits for a committer's click on an emailed link, the email must reach the committer directly, and a released tag can no longer change.
- Fact (WordPress core): the update check matches a site's plugin by its folder and main file, so a Free build installed from a GitHub Release is offered the listing's newer version. The Pro build's folder is `post-quality-manager-premium/`, and the Freemius SDK serves its updates.
- Assumption (agent, 2026-12-07, story 154's dependency check): 154 joins `after`. The rename moves the plugin folder, the main file, the release asset and the Pro build's root (`post-quality-manager-premium/` above follows the Freemius slug), which this story's deploy and the Fact above rely on; both also change `release.yml` and the directory assets. Once 154 is done, a Free build installed from a 4.0.x GitHub Release (folder `post-quality-manager/`) is no longer matched by the listing (`postquality/`).
- Assumption (agent, 2026-12-08, story 159's dependency check): 159 joins `after`. It re-renders the two banners this story moves and deploys, with the new name, and edits the same asset rows in `docs/brand.md` and `docs/distribution.md`; story 154's plan needs that artwork before this story's first deploy.
- Fix (for this story): `docs/distribution.md`'s row "SVN deploy credentials" says "the wordpress.org username and password". It becomes the username `postquality`, a plain value in the workflow, and `SVN_PASSWORD`, the SVN password, the only secret of the GitHub environment `wordpress-org` (Decision 2026-12-08, Open Question 3).
- Assumption: the eight directory files move from `assets/` into `.wordpress-org/`, one copy with no drift. `docs/brand.md` § Imagery and `docs/distribution.md` follow the new paths. `assets/` keeps `src/`, the lockups, `icon-512x512.png` and `portfolio/`.
- Assumption: the README's "Install from WordPress.org" link and the support forum link in the issue forms' config land with the first deploy (audit #41, #42); a Free vs Pro table stays out.
- Assumption (agent, 2026-10-29, the set's collision check; for the owner to confirm): this story is built after entry 4.8's launch PR, because both change the release workflow (the launch PR moves the publish step after the Free build check), and the dry run runs on the public repository. `tickets.py` cannot express that, so this line carries it. It is also built after story 70, because 70's approved changes can touch the directory images this story moves; 70 joined `after` (owner, 2026-11-10, at story 70's `validate.md` check).
- Decision (owner, 2026-11-10, at story 122's `validate.md` check): story 122 joins `after`. It re-renders the banners and screenshot 2 that this story moves, and edits the same asset rows in `docs/brand.md` and `docs/distribution.md`.
- Assumption: criterion 7 runs on the clean site story 38's pass used, with an earlier Free build installed, and on a site holding the Pro build of the same release.
- Open question (for the build): how the deploy tells a dry run from a real one, so a release on the public repository before approval runs it without an SVN repository (a repository variable, or the SVN secrets being present).
- Open question (for the build): the release run's artifact is kept 90 days. If the approval comes later, the manual deploy needs another source; a re-run of that release's `package` job fetches the Free build from Freemius again (story 58 AC3).
- Decision (owner, 2026-12-08, the plan checkpoint, Open Question 1): a pull request at approval sets the listing's slug in the workflow. Until then `SLUG` is empty, and the deploy job only checks and logs, with no SVN command. The README's "Install from WordPress.org" link and the issue forms' support link land with that pull request, not with the first deploy (the Assumption above). Not chosen: a repository variable.
- Fact (2026-12-08): the submission's slug is still `post-quality-manager`; the owner asked the reviewers on 2026-12-08 for `postquality` (story 38's Notes). The plan's guard (its I/O matrix) refuses a deploy whose build folder is not the slug, so a fallback slug holds every deploy until a build carries that folder.
- Decision (owner, 2026-12-08, the plan checkpoint, Open Question 2): no extra dry-run switch. The slug empty: checks only. The slug set and no password: a dry run. The password present: live, unless a manual run keeps its dry-run box ticked. This answers the first Open question (for the build) above. Not chosen: a repository variable.
- Decision (owner, 2026-12-08, the plan checkpoint, Open Question 3): the SVN password is stored in a GitHub environment `wordpress-org`, limited to `main`, holding only `SVN_PASSWORD`, with no required reviewers (superseded below, Decision of 2026-12-08 after the build's review: the owner is the required reviewer); the username `postquality` is a plain value in the workflow. Reason: a manual run of a branch's workflow file, which anyone with write access can start, reaches repository secrets. Criterion 6, the Description, hitl steps 1 and 3 and the Fix line above follow. Not chosen: repository secrets; the environment with the owner as required reviewer.
- Decision (owner, 2026-12-08, after the build's review): the `wordpress-org` environment has the owner as its required reviewer, so no run of the deploy job uses the password until the owner approves that run on GitHub; "Prevent self-review" and the administrators' bypass are off. This replaces "no required reviewers" in the Decision on Open Question 3 above. Reason: the review showed that the `main`-only rule protects reading the secret, not using it: with the password stored, anyone with write access could replace a release's zip or create a release and start a live deploy on `main`, a re-run of an earlier automatic run would go live, and nothing enforced a dry run before an automatic live run. Not chosen: no reviewer, relying on the order of the owner's steps and on Release Confirmations, which hold only the version tag.
- Fact (2026-12-08, the build's review): the deploy job also refuses a pre-release, skips a version already in the listing with "already in the listing", runs one deploy at a time, and does not start on a cancelled run or a failed build. Before the password is stored, the coordinating session reads the environment back (exactly `main`, the reviewer, no secret) and checks that `SVN_PASSWORD` exists neither as a repository nor as an organisation secret.
- Decision (owner, 2026-12-08, the plan checkpoint, Open Question 4): the deploy reads the published release's `postquality-<version>.zip`, on the automatic and the manual path. The release publishes it only after the Free build check, and it does not expire. It replaces the run artifact, kept 90 days, of Q3 A (2026-10-29), of story 58's Decision (2026-10-12/13) and of the `after` line's reason for 58 (2026-10-29). 58 stays in `after` for its Free build check, and the job still runs after `package` in the release run. This answers the second Open question (for the build) above.
- Decision (owner, 2026-12-08, the plan checkpoint, Open Question 5): the eight directory files stay in `assets/`, and the deploy job copies them by name. The Assumption above that they move into `.wordpress-org/` is dropped.
- Decision (owner, 2026-12-08, the plan checkpoint, Open Question 6): the screenshot recapture is a ticket of its own, story 160, as the banners became story 159. Story 154's plan gave it to this story (Open Question 8, owner 2026-12-07), and this ticket never carried it; the first live deploy publishes `assets/` at once, since Release Confirmations hold only the tag. Story 160 gates this story's first live deploy, not its build, which merges in the checks-only mode. Once the SVN password is stored, every run is live, the automatic one included, so the gate sits on hitl step 3. Story 160 is not in `after`, because `tickets.py` would then hold the build too; hitl step 3 and story 160's Notes carry the gate. Not chosen: a second build of this story.
- Decision (owner, 2026-12-08, the plan checkpoint, Open Question 7): the readme's Changelog for each release stays with story 150, which sets the rule and its `/release` step; this story leaves it out, although `deferred-work.md` L125–127 gives it the upkeep. The first deploy ships the approved readme as reviewed. Not chosen: story 150 joins `after` and this story adds the step.
- Fact (2026-12-08, story 154 done): the Free build's folder is `postquality/` and the Pro build's `postquality-premium/`, since 4.0.9. They replace `post-quality-manager/` in the Decision of 2026-10-24 and `post-quality-manager-premium/` in the WordPress core Fact above.
- Fact (2026-12-08, the plan; `10up/action-wordpress-plugin-deploy` 2.3.0, read at its tag): the action stops when the SVN username or password is empty, a dry run included, and the listing's SVN exists only after approval. So before approval only the checks-only mode runs, and the dry run of the Decision of 2026-10-24 and of the first Note ("built and dry-run while story 38's review is open") comes after approval (hitl step 2). Criterion 6's last line says so since 2026-12-08.
- Fact (2026-12-08, the plan): 4.0.9 is the first Free build in the folder `postquality/`. So if the review team approves 4.0.9, no earlier Free build in that folder can be offered the update, and criterion 7, like criterion 1, can show only at the first release after approval. This replaces "Criteria 2–7" in the first Note, and the story is then done after criteria 1 and 7 (second Note).
- Decision (owner, 2026-12-08, "161 gates 96, keep story"): story 161, the deploy refusing any zip but the checked Free build, gates this story's first live deploy, as story 160 does, and stays a story. Once the SVN password is stored, every approved run is live, the automatic one included, so the gate sits on hitl step 3. Story 161 is not in `after`, for the reason in the Decision on Open Question 6 above: `tickets.py` would hold this story's whole build, which has merged in the checks-only mode. Hitl step 3 and story 161's Notes carry the gate.
- Assumption (collision check, 2026-12-08): story 160 edits `docs/distribution.md` L58 too, the assets line this story's records reword; whichever pull request merges second keeps both changes on that line.
- Consumers of the deploy: `/release` steps 7–9 add the confirmation step; `docs/distribution.md` § Release order names the listing after the Free build check; chore 87 AC7 compares the release workflow's secrets, and the SVN password is created in the public repository's `wordpress-org` environment by this story, not copied.
- hitl (owner), in order (since 2026-12-08, the Decisions on Open Questions 1, 2, 3 and 6):
  1. Before this story's build is merged: create the GitHub environment `wordpress-org`, its deployment branches limited to `main`, the owner as required reviewer, "Prevent self-review" off, the administrators' bypass off, no secret yet. Every run of the deploy job then waits for the owner's approval on the run's page, also while the slug is empty (the job then only checks and logs). A run that names a missing environment creates it without that limit (the plan, from GitHub's documentation).
  2. After story 38's approval: merge the pull request that sets the slug (an agent writes it, with the README's install link and the issue forms' support link), start a dry run by hand for the approved version, and read its log.
  3. Once stories 160 and 161 are done: turn on Release Confirmations for the listing, and check that the account's email reaches the owner directly (the Fact of 2026-10-29 above). Then generate the SVN password (Account & Security → SVN credentials) and store it as `SVN_PASSWORD`, the environment's only secret. From then on every release run deploys live.
  4. Right after step 3, before another release is published: start the first live deploy by hand for the approved version, the dry-run box unticked, and confirm each new version from the emailed link.
- Records at done: `docs/user-paths.md` A1 (the listing is live) and A3 (the update channel); the initiative Notes' parked update-channel line, closed; `docs/distribution.md` (the SVN row, § Release order, the asset rows and the open marker that say "story 38 uploads", launch plan row 0, and the readme sections' Changelog row, whose "the entry for each later release is story 96's" names story 150 since the Decision of 2026-12-08 on Open Question 7); ADR 0014's "story 38 AC7" and `docs/brand.md` § Imagery's "story 38's deploy" name this story; `.claude/skills/release/SKILL.md` step 9 ("story 38"); `memory/delivery-pipeline.md`.
- Refined 2026-10-29 (owner approved the nine defaults of the split; text reviewed in the PR).
- Updated 2026-12-08 with the owner's seven answers at the plan checkpoint (the Decisions above). The `validate.md` check by a fresh agent the same day: its fixes applied, the main one the gate on hitl step 3, since the stored password makes every run live. `refined` stays true, the text reviewed in the PR.
- Updated 2026-12-08 (after the build's review): the owner is the `wordpress-org` environment's required reviewer (the Decision and the Fact above); criterion 6 and hitl step 1 follow.
- Fact (2026-12-10): the listing is approved under the slug `postquality` (story 38's Notes). The pull request from `ci/96-listing-slug` is hitl step 2's slug pull request: `SLUG: postquality` in the `wporg` job, the README's "Install from WordPress.org" link and the issue forms' support forum link. The listing page and the forum resolve only after the first live deploy. Next owner steps: merge it, then start a dry run by hand for v4.0.9 (Actions → Release → Run workflow on `main`, `wporg_version` 4.0.9, the dry-run box ticked) and read its log.
- Fact (2026-12-10, hitl step 2 done): the owner merged #89, started the dry run by hand for v4.0.9 (Release run 48506497609, dry-run box ticked) and approved its `wordpress-org` job. Green in 18 s: `v4.0.9, slug 'postquality', mode dry-run, build postquality/`, the eight directory files; the release zip's sha256 `c757b8f9…ab76`, the digest story 38 recorded; the warning "no SVN password in the wordpress-org environment: dry run"; the deploy action staged `trunk/`, `tags/4.0.9/` and `assets/` (templates: `n8n-workflow-free.json` only) and committed nothing ("Dry run: Files not committed."). The scan job is skipped on a dispatch, by design (the workflow's header). Next: hitl step 3, once stories 160 (done) and 161 are done.
- Decision (owner, 2026-12-10, at the first deploy): the hand deploy of 4.0.9 went live (SVN r3858595, run 48520096960) and the listing is public; criterion 2 passed. The story stays in review, not done, until the next release passes criteria 1 and 7, as the Decision of 2026-10-29 above says.
