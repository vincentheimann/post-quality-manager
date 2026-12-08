---
id: 131
type: story
title: "The release runs Plugin Check on the Free build Freemius generated"
parent: none
covers: [UV7]
after: []
assignee: ""
refined: false
hitl: true
risk: medium
estimate: ""
---

# The release runs Plugin Check on the Free build Freemius generated

## Description

Freemius generates the Free build by re-printing every PHP file, and the WordPress.org add-plugin form scans that build, not the source. CI's Plugin Check reads a tree that keeps every comment, so it never sees what the re-print loses: 4.0.0 shipped with 32 low-severity findings the form showed and CI did not (bug 125).

After this story, the release workflow runs Plugin Check on the Free build Freemius generated, with the configuration of CI's "Free build Plugin Check" job, which a harness keeps equal to it. The scan runs before anything is published:
- an `ERROR` stops the release;
- a scan that did not report stops it too;
- warnings are listed and do not stop it.

A stopped release stays a draft with no zip, and the WordPress.org deploy never starts. The scan's code runs in a job of its own, with no access to the release token or any secret, and it cannot change what is published. The owner merges the release PR that proves it (hitl).

## Acceptance Criteria

1. **An error stops the release**
   **Given** a release whose Free build from Freemius holds a finding Plugin Check reports as `ERROR` under CI's "Free build Plugin Check" configuration
   **When** the release workflow runs
   **Then** it stops before anything is published, the release stays a draft without the zip, the WordPress.org deploy does not start, and the log names each finding's file, line and code
2. **A clean build, or warnings only, publishes as today**
   **Given** a release whose Free build from Freemius Plugin Check finds no `ERROR` in
   **When** the release workflow runs
   **Then** the scan passes, any warnings are listed in its log, and the release publishes with the Free build, as it does today
3. **A scan that did not report stops the release**
   **Given** a scan whose output holds neither a finding nor Plugin Check's success line
   **When** the release workflow runs
   **Then** it stops before anything is published, as for an `ERROR`
4. **The scan is CI's**
   **Given** the release workflow
   **When** the scan runs
   **Then** it reads the Free build Freemius generated with the action pin and inputs of CI's "Free build Plugin Check" job, which the release-header harness keeps equal, and its log prints the Plugin Check version it ran
5. **The scan cannot touch the release**
   **Given** the scan's code, the third-party action and what it installs at run time
   **When** the release workflow runs
   **Then** that code runs in a job with no token permission and no secret, receiving only the Free build, and the publishing job attaches the Free build only after its sha256 matches the one the building job recorded
6. **Shown on the known defect and on a clean build**
   **Given** the scan as the release runs it
   **When** it runs on 4.0.0's Free asset, and at the first real release after the merge
   **Then** it fails on 4.0.0's with bug 125's 32 errors, and passes on that release's clean build, which publishes (hitl)

## Boundaries

- Must not change:
  - the step's comparison of Freemius's Free build with the repository's Free-build script;
  - the publish-last order and what a red step leaves (a draft, its tag, no zip);
  - the Freemius upload and its re-run guard;
  - CI's Plugin Check jobs and their arguments;
  - the WordPress.org deploy job (story 96).
- Out of scope: CI's `strict` input (decision below); the Plugin Check line of the local verification guide (story 126).

## References

- found by — _bmad-output/backlog/bug-submission-scan-flags-32-low-severity-errors-in-the-free-build-plan.md, Boundaries (the owner's decision on recurrence) and Design Notes (Skipped)
- defect — _bmad-output/backlog/bug-submission-scan-flags-32-low-severity-errors-in-the-free-build.md, Reproduction (the form's command) and Notes (the open question on recurrence)
- the release job — memory/delivery-pipeline.md, the Freemius deployment line (publish last, the Free build check, the comments in the re-print)
- the form's command — _bmad-output/backlog/story-free-build-meets-the-directory-rules-before-submission-plan.md, "AC1 halt resolved", the submission scan bullet
- the plan — _bmad-output/backlog/story-release-runs-the-directory-form-scan-on-the-free-build-plan.md (the decisions, the proofs and the diagnosis of 2026-12-08)

## Notes

- Decision (owner, 2026-11-16): the recurrence guard for bug 125 is the form's exact command in the release job's "Check the Free build Freemius generated" step, filed as this ticket; bug 125 adds a harness that models the re-print on the source, and only the release job sees the real re-print. (Superseded below: the configuration by the Decision of 2026-12-08, "option 1"; the place by the Decision of 2026-12-08 after the review.)
- Decision (owner, 2026-11-16, bug 125): no CI `strict`: CI scans the source tree, which keeps every comment, so it would not see the re-print.
- Fact (bug 125, 2026-11-11): only a record of type exactly `ERROR` fails the form's scan; it lists `ERROR_LOW_SEVERITY` records for a reviewer's manual check. This story fails the release on both. (Superseded below: under CI's configuration there is no severity option, so a low-severity error is reported as `ERROR` and fails the release; warnings do not.)
- Fact (bug 125, 2026-11-16): Plugin Check 2.2.0 was the latest release on that day; the form runs the latest.
- Open question: how the release job runs Plugin Check on a build. The options were the `wordpress/plugin-check-action` CI already pins (its inputs mirror the form's arguments, and it fails only on `ERROR` unless `strict` is on, per bug 125's Notes), or WP-CLI on a WordPress the job sets up. The choice must fail on `ERROR_LOW_SEVERITY` too. (Answered 2026-12-08: the pinned action, with CI's configuration, see below.)
- Open question: whether the job pins the Plugin Check version, or takes the latest as the form does and so may fail a release on a check Plugin Check added since. (Answered 2026-12-08, the plan's Decision 2: the latest.)
- Assumption: the scan fits in the job's time without a limit of its own; the form gives its scan 45 seconds.
- Finding (story 38's findings batch, owner 2026-11-23: folded here): main's push runs of `ci.yml` skip both Plugin Check jobs (they run on pull requests only), so main has no Plugin Check output of its own; story 38's P035 compared the site with the release PR's run instead (T1, 2026-11-19).
- Fact (2026-12-08, the plan's proof and diagnosis): with the form's arguments, the first run of `wp plugin check` in a fresh wp-env printed nothing and exited 0, and an identical second run reported bug 125's 32 findings. CI's configuration reported them as 32 `ERROR` on its first run (runs 48092246208, 48094864505, 48100210914).
- Decision (owner, 2026-12-08, "option 1"): the release scans the Free build with the configuration of CI's "Free build Plugin Check" job, which the harness keeps equal. An `ERROR` fails the release; a warning does not. A guard fails it when the scan did not report. Not chosen: the form's arguments run twice; parking the story.
- Decision (owner, 2026-12-08, after the review of PR #81: "131 option 1, amend the ticket"): the scan runs in its own job with no token permission and no secret, receiving only the Free build. The release splits into a building job (Freemius, the secrets), the scan, and a publishing job. The publishing job attaches the Free build only after its sha256 matches the building job's output. Not chosen: the scan inside the release job with `persist-credentials: false` and the residual risk recorded; parking the story.
- Fact (2026-12-08): WordPress 7.2 is the current release (api.wordpress.org's version check), so `Tested up to: 7.1` is an `ERROR` for Plugin Check. A release cut before the readme says 7.2 (chore 162) is stopped by this story's scan.
- Updated 2026-12-08: the title, the description, the criteria and the Boundaries follow the two Decisions above. The title was "A release stops before it publishes when the directory form's scan finds anything in Freemius's Free build". The file name is kept, as no ticket file here has been renamed on a retitle, and the plan keeps its name too.
