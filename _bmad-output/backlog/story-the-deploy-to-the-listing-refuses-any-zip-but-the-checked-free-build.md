---
id: 161
type: story
title: "The deploy to the listing refuses any zip but the checked Free build"
parent: none
covers: [UV7]
after: [96, 131, 136]
assignee: ""
refined: true
hitl: true
risk: high
estimate: ""
---

# The deploy to the listing refuses any zip but the checked Free build

## Description

Story 96's deploy job sends the zip of a published GitHub Release to the WordPress.org listing, where a released tag can no longer change. Its guards check the version, the release's state, the build's folder and the readme's Stable tag, but nothing else in the zip, and nothing ties the zip to the Free build the release run checked. So the full build with its premium code, attached to a release by hand, or a zip replaced on a published release before the owner approves the deploy, would reach the listing; WordPress.org's guideline 5 forbids such code in the directory, which approved the listing on 2026-12-10. After this story the deploy job refuses any zip that is not the Free build its release run checked, whoever published the release and however; the owner approves its real runs and merges (Notes, hitl).

## Acceptance Criteria

1. **A zip with premium code never reaches the listing**
   **Given** a published release whose zip holds premium code, meaning anything the release run's Free build check rejects as premium
   **When** the deploy job runs for that version, on the release run or on a dispatch naming it, in any mode, the checks-only one included
   **Then** the job fails before any SVN command, nothing reaches the listing, and the log says why it refused the zip
2. **A zip replaced after the check never reaches the listing**
   **Given** a release run whose Free build check passed, and the release's zip replaced after the publish step by any other file, one without premium code included
   **When** that run's deploy job runs after the owner's approval
   **Then** the job fails before any SVN command, the log says the zip is not the build the run checked, and nothing reaches the listing
3. **A dispatch deploys only a zip shown to be that version's checked Free build**
   **Given** a dispatch naming a published version
   **When** the deploy job runs
   **Then** it goes on only when the release's zip is shown to be the Free build that version's release run checked and passed, and otherwise fails as in criteria 1 and 2
4. **The checked Free build still deploys, the approved version included**
   **Given** a published release whose zip is the Free build its release run checked and passed, including 4.0.9, the version the review team approved on 2026-12-10, released before this story
   **When** the deploy job runs for it, on the release run or on a dispatch
   **Then** the new check passes and its log line says so, and the job's other guards and its mode behave as today
5. **The existing guards stay, and the new one is pinned**
   **Given** the regression checks CI runs on the release workflow
   **When** they run after this story
   **Then** every guard of the deploy job they pin today is still pinned and none is loosened
   **And** they fail when the new check is removed, skipped or loosened
6. **Shown on a real release's two builds, with nothing sent anywhere**
   **Given** a released version's Free build (its release asset), its full build (the release run's artifact under the release asset's name, or the same zip rebuilt from the version's tag), and a copy of the Free build with one file changed
   **When** the deploy job's checks run on each in a stubbed run that reaches neither GitHub's releases nor WordPress.org
   **Then** the Free build passes, and the full build and the changed copy are refused, each with its reason in the log
7. **A real run passes and commits nothing**
   **Given** the merged change and the approved release 4.0.9 or a release published after this story
   **When** the owner approves a run of the deploy job for it in a mode that commits nothing (checks only while the listing's slug is not set, a dry run after)
   **Then** the job is green, nothing is committed to the listing, and its log shows the new check passing on that release's zip

## Boundaries

- Must not change: any guard the deploy job has today. It needs a green package job, never runs on a cancelled run, runs on a release push or on a dispatch naming a version, one deploy at a time, in the environment `wordpress-org` where the owner approves every run, with read permissions only (Notes, Open question on permissions). It refuses a version that is not x.y.z, a draft, a pre-release, a readme whose Stable tag is not the version, a build folder that is not the slug, and a version older than the listing's newest; a version already in the listing, whose zip passes the new check, ends green. It goes live only with the password and a push or a dispatch with its dry-run box unticked, passes the password only to the live deploy step, pins every action by commit, and stages the eight directory files.
- Must not change: the deploy reads the published release's zip on both paths (story 96, Decision on Open Question 4, 2026-12-08), unless the owner changes it at the plan checkpoint. The build job's Free build check, story 131's scan and digest checks, and the publish-last order. What the release carries: the Free build, as `postquality-<version>.zip`. The Freemius upload.
- The deploy job gets no secret beyond the SVN password, and the password's reach does not change.
- Out of scope: the plugin's shipped code; this story touches the release workflow, its harness and docs only. The release notes step (bug 136) and the directory scan (story 131).
- Nothing reaches WordPress.org from the build or its stubbed proofs. A real run commits nothing to the listing; it reads the listing's SVN only in the dry run that story 96's owner steps allow once the slug is set.
- Owner only: the approval of every run of the deploy job, and the merges.

## References

- parent — none
- story — `_bmad-output/backlog/story-each-release-reaches-the-wordpress-org-listing.md` (story 96: the deploy job; criterion 3; the Decisions on Open Questions 4 and 6 and the one after the build's review; hitl steps 2 to 4)
- precedent — `_bmad-output/backlog/story-the-dashboard-screenshot-carries-the-postquality-name.md` (story 160: the gate on story 96's hitl step 3, its Handoff (story 96) line)
- records — `memory/delivery-pipeline.md`, "WordPress.org deploy (story 96 …)": the plan step's inputs and checks, the approval of every run and why
- process — `.claude/skills/release/SKILL.md`, step 5 (the hand publish), step 8 (what the Free build check rejects), step 9 (the deploy)
- decision — `docs/adr/0014-two-builds-from-one-source.md`, § Context (guideline 5: no restricted or locked functionality in the directory)
- data sheet — `docs/distribution.md`, § Release order
- found by — `_bmad-output/backlog/bug-a-release-publishes-without-its-notes-when-they-merge-after-the-release-pr-plan.md`, Review Triage Log rows 1 and 9 (bug 136, PR #79, merged 2026-12-08)
- deferred — `_bmad-output/initiative-post-quality-manager/deferred-work.md`, bug 136's entry on the `wporg` job (L230–233)
- sibling — `_bmad-output/backlog/story-release-runs-the-directory-form-scan-on-the-free-build.md` (story 131, PR #78: the same workflow and harness)
- requirements — `docs/user-paths.md`, the UV table's row 7 (Distribution, A1–A2)

## Notes

- Fact (`main` at `e8a39ca`, before story 131's #84, `.github/workflows/release.yml`; #84 renamed the jobs and moved these lines, so the plan re-checks them): the build job (the package job before #84) zips the `postquality/` folder as `postquality-<version>.zip` (L122–128), the full build with its premium code, and uploads it as a run artifact under that name (L130–137), the release asset's name. The Free build Freemius generated is the artifact `postquality-<version>-free.zip` (L219–221, L292–299). The publish step copies it under the release asset's name and uploads it with `--clobber` (L329–331).
- Fact (same file): the step "Check the Free build Freemius generated" (L245–290) finds premium code in three ways. `__premium_only` outside `vendor/` (L262–265). A `templates/` folder holding anything but `n8n-workflow-free.json` (L271–275); the Pro template `n8n-workflow.json` is on the `@fs_premium_only` list (`postquality/postquality.php` L17). The comparison with `bin/build-free.php`'s output: PHP through `bin/compare-php-trees.php`, which prints "PHP identical: N files." (its L189), and every other file byte for byte (L276–289). On `main` the source holds 93 `__premium_only` lines in 9 files outside `vendor/`, so the full build fails the first test at once.
- Fact (same file, the `wporg` job, L345–401): the plan step checks the version as x.y.z (L371) and a published, stable release (L372). It downloads the asset and logs its sha256, compared with nothing (L373), reads the root folder (L374), checks the readme's `Stable tag` (L375) and copies the eight directory files (L376). With a slug it checks the root against the slug (L379), ends green on a version already in the listing (L382–383), refuses an older one (L385–386) and sets the mode (L387). The job's `if` (L348–350), environment (L352), `contents: read` (L353), concurrency (L354) and `SLUG: ''` (L356) complete it. `tests/harness/release-header-harness.php` Row 12 (L324–406, its header L44–53) pins the job's settings, the guard lines (version, release state, Stable tag, slug, newest tag, mode) and the eight names, not the download, sha256 or root lines. None of them looks inside the zip beyond the readme and the root folder.
- Fact (story 131, #84, `main` c86f569): the jobs are `release-please`, `build`, `scan`, `package`, `wporg`. `build` records the checked Free build's sha256 as its output `free_sha256`, on a release run only (L107, L308–318). `scan` and `package` each verify the downloaded Free build against it (`sha256sum -c`, L353 and L406), `package` before it uploads. `wporg` needs only `release-please` and `package` (L454), and logs the release zip's sha256 against nothing (L480). The harness's Row 13 pins the job list, `build`'s head with its five outputs, and `package`'s head and steps; Row 12 pins `wporg`'s `needs`.
- Fact: the full build passes all of them. Its root is `postquality/`, and its readme is the same file, so its `Stable tag` is the version. Once the slug `postquality` is set, a dispatch naming a hand-published release that carries it would deploy it.
- Fact: two ways a wrong zip reaches the deploy job. (1) The hand publish of `/release` step 5 (`main` L24–25): when a re-run cannot fix a failed run, the owner attaches the run's Free artifact, renamed `postquality-<version>.zip`. The run's other artifact already carries that name and is the full build. That run's own deploy job was skipped (a red package job), so the deploy comes from a dispatch with `wporg_version`. Since story 131, a hand publish is allowed only for a run whose `scan` job was green and whose `package` job stopped after its digest check printed `OK`. (2) Between the publish step and the owner's approval of the deploy job, anyone with write access, or a workflow job with `contents: write`, can replace the asset (`gh release upload --clobber`). The owner approves a run before its log shows anything (`memory/delivery-pipeline.md`, the approval of every run), so the approval deploys a zip nobody checked.
- Fact (bug 136's review, 2026-12-08, PR #79): the review found one route that exposed the publish step's token, a symlinked notes file in the tag. Bug 136 closed it on `main` (`17af91e`: the tag's notes file is read only when it is a regular, non-empty file and not a symlink). Bug 136 changes nothing in the `wporg` job (its plan's Decision 3) and defers this gap (its Review Triage Log, row 9, and its `deferred-work.md` entry). Its `/release` step 5 says: "Never attach the run's `postquality-<version>.zip` artifact: it is the full build, premium code included, under the release asset's name". That line is an instruction; this story is the enforced guard.
- Fact: ADR 0014 (§ Context) quotes WordPress.org's guideline 5: no functionality "restricted or locked, only to be made available by payment or upgrade"; that is why the directory hosts the Free build. Story 96's Decision on Q9: a released tag reaches every directory install and cannot be changed. The directory approved the listing on 2026-12-10, for 4.0.9 under the slug `postquality` (story 38's Notes, #89 merged 2026-12-10); nothing is deployed yet.
- Open question (for the plan): which means. Criterion 2 needs a tie between the zip and the build the run checked, which a premium-code test alone cannot give; criterion 1 can be met by either. Candidates, none decided: (a) the Free build check's premium-code tests re-run in the deploy job on the downloaded zip. The marker search and the template test need nothing else. The comparison with `bin/build-free.php` needs that version's source, while the job checks out the run's ref, so a dispatch for an older version would compare against newer source (the workflow's header, L59–60, says the same of the directory files). (b) The release zip compared with `build`'s `free_sha256`, which story 131 already records. It ties the zip to the release run, but adds `build` to `wporg`'s `needs`, which changes Row 12's pin. A dispatch runs `build` without Freemius, so it has no such record, and a record kept beside the release (its body, an asset) can be changed by the same tokens. (c) The hand-publish instruction, and a name for the full build's artifact other than the release asset's. (d) Unverified: GitHub's setting that locks a published release's assets; read in GitHub's docs, with its current value, before it is proposed (AGENTS.md, Known pitfalls), and weigh its effect on the publish step's `--clobber` re-run. (e) Unverified: GitHub's artifact attestations of the Free build, made by the build job and verified by the deploy job. They would outlive the 90-day artifacts and cannot be changed through the release's assets, but the build job would need more permissions (Row 13 pins its head, `contents: read` alone); read GitHub's docs first.
- Open question (for the plan): what serves a dispatch, above all story 96's first live deploy by hand for the approved version (its hitl step 4). That version was released before this story, so no record this story adds exists for it, and its run's artifacts expire 90 days after the run (4.0.9's ran on 2026-12-07, so about 2027-03-07). 4.0.9's Free build sha256 is recorded (`c757b8f9…ab76`, story 38's Notes and `memory/delivery-pipeline.md`). Criterion 4 must hold for it whatever the means. The plan says whether that recorded digest counts as shown for criterion 3, so that criteria 3 and 4 both hold for 4.0.9 after its artifacts expire.
- Open question (for the plan checkpoint, the owner decides): the deploy job's permissions are `contents: read` alone, and Row 12 pins that. A means that reads a run's artifacts or attestations may need another read scope, which changes Row 12's pin; one that changes the build job's permissions (candidate (e)) changes Row 13's pin of its head. No write scope in the deploy job in any case.
- Decision (owner, 2026-12-10, after the approval): this story is built first, before bug 141, then 144 with 143 (the order after approval of `/prioritize` 2026-12-08), since it is the last gate before the listing goes live.
- Fact (2026-12-10): the review freeze on shipped code ended with the approval; this story still changes none.
- Decision (owner, 2026-12-08, "161 gates 96, keep story"): this story gates story 96's first live deploy, the same way story 160 does: story 96's hitl step 3 names it beside story 160, since a stored SVN password makes every approved run live. Story 96 has the `gate —` reference and a dated Decision line, and its `after` stays as it is, for the reason in its Decision on Open Question 6.
- Handoff (story 96): this story gates story 96's first live deploy, automatic or manual. Story 96's hitl step 3 stores the SVN password, which makes every later run live, only once this story is done, beside story 160 (story 96's Decision of 2026-12-08, "161 gates 96, keep story"). It is not in story 96's `after`: `tickets.py` holds a ticket's whole build on `after`, and story 96's build has merged (built, in review), in checks-only mode.
- `after`: 96, because this story changes its deploy job (built, in review); 131 and 136, because both change the release workflow and the same harness (#79 merged 2026-12-08, #84 replacing #78 merged 2026-12-09), so this story starts from `main` after both merge.
- Assumption (collision check, 2026-12-10): story 96's records at done edit the same docs as this story's (`/release` step 9, `docs/distribution.md` § Release order, `memory/delivery-pipeline.md` story 96's section). Chore 158 edits Row 10 of the same harness after story 38's approval. Story 150 may add a `/release` step for the readme's Changelog (story 96's Decision on Open Question 7). None shares a line with this story's change; whichever pull request merges second keeps both changes. PR #89, merged 2026-12-10 before this story's build, changed the release workflow's header (its last paragraph) and the `wporg` job's `SLUG` line, `memory/delivery-pipeline.md` story 96's section and `docs/distribution.md` (rows other than § Release order); the build starts from that `main`. Story 38 is done, so chore 158 can start. No other open ticket or pull request touches the deploy job.
- Fact (2026-12-10): the pull request that sets the slug (story 96, hitl step 2) is #89, merged 2026-12-10, so `main` deploys to the slug `postquality` and criterion 7's run is a dry run, which reads the listing's SVN as story 96's hitl step 2 does. It replaces the Assumption of 2026-12-08 that this story merges first and its run is checks-only.
- Assumption (owner, 2026-12-08: stays a story): type story, not bug. The deploy job meets story 96's criteria as written: criterion 3 covers a release whose Free build check failed, not a zip that was never checked. So this story adds a guarantee story 96 never stated, as story 131 added the directory scan to the release job. Against it: the workflow's own comments promise more (`release.yml` L43, "a release's checked Free build", and L450–451, "never on an unchecked build"), and a stubbed run would reproduce the gap.
- Assumption: risk high, as story 96. A released tag cannot be changed, and a mistake either lets premium code into the directory or blocks the first deploy. The check outside the criteria: the owner reads the new check's log line in the dry run before the first live deploy (story 96, hitl steps 2 and 4), and `bmad-code-review` reviews the change.
- hitl, in order:
  1. Owner: merges story 131 and the slug pull request #89 before this story's build starts (bug 136 merged 2026-12-08, story 131 as #84 on 2026-12-09, #89 on 2026-12-10, so this step is complete; the owner merged #89 first, as the validation of 2026-12-10 recommended).
  2. Agent (the build): the change, the harness rows (Row 12, and Row 13 when the means changes the build job), the stubbed run of criterion 6 and the records, in a draft pull request.
  3. Owner: merges it. Then a run of the deploy job for the release of criterion 7 (a dispatch naming it, dry-run box ticked, or the next release run) waits in `wordpress-org`; the owner approves it, and the agent reads its log.
- Records at done: `/release` steps 5 and 9; `memory/delivery-pipeline.md`, story 96's section; `docs/distribution.md` § Release order; the release workflow's header comment; bug 136's `deferred-work.md` entry gets its `resolved:` line.
- Handoff: bug 136's `deferred-work.md` entry on this gap (L230–233) gets a `ticket:` line naming this story, as filed entries do (bugs 97 and 121). This ticket's branch was cut before bug 136 merged, so the line landed with PR #83, 2026-12-09.
- Refined 2026-12-10 (owner approved): brought up to date with the approval and story 131's job split; the `validate.md` check by a fresh agent the same day, its 14 fixes and 3 suggestions applied.
