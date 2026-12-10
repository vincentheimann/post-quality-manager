---
id: 144
type: bug
title: "The setup guide and first-run notices disagree with what is set up"
parent: none
covers: []
after: []
assignee: ""
refined: true
hitl: false
risk: medium
severity: P2
estimate: ""
---

# The setup guide and first-run notices disagree with what is set up

## Description

The setup guide and the Dashboard's first-run notices read a stored progress record that drifts from the site's real state. Start over leaves the record untouched, so the guide still shows every n8n step done and the n8n Workflow page and the guide disagree on the path. Settings made outside the guide still show as steps to finish. Any result, a `score` included, completes the setup with no Review. The Dashboard can show "needs attention" and "You are all set" together. The step count leaves out an entry in the list. The cron nudge's Dismiss is site-wide. The guide and the notices should follow what is set up.

## Reproduction

1. Local WordPress 6.6, Free 4.0.5 provisioned against a disposable n8n 2.48.5 (story 38's N2a and N2b frames, 2026-11-19). Checked again on main 7b73444 (2026-12-10, code read): every step below still holds.
2. Run the first review, then Start over in the n8n connection section, then open the setup guide.
   - Actual: Connect, Set up the workflow and Run your first review all stay ticked (progress `complete: true`), and the welcome notice stays hidden. On a site that once chose Set up by hand, the n8n Workflow page lands in state 3 "Setting up by hand." although a passing key is stored, while the guide takes the key path.
3. Pro 4.0.7 on a site migrated from 3.9.0 with the schedule on in Settings → Automation (2026-11-23):
   - Actual: the n8n Workflow page offers "Finish setting up: Blog Profile, Editorial Standards, scheduled reviews". The guide opens on "Step 4 of 6" while its list holds 7 entries; "Next steps" sits in the list but is not counted.
4. Free 4.0.4 (N1, 2026-11-18): a `score` result counts as the first result, so the setup completes and the welcome notice goes with no Review scored. A Rewrite confirmation counts the same way. The first-review dialog names a "step 6" that no setup path has.
5. Pro 4.0.5 on the Free-variant workflow with no result stored (N4): the Dashboard shows the yellow "…needs attention before your first review" and the blue "You are all set — run your first review" together. The yellow line overstates, since Review and Takeaways run on the Free variant (deferred-work.md L204–206).
6. The cron nudge's Dismiss is one site-wide option, so one person's dismissal hides it for every Administrator and Editor (Pro walk 2026-11-17, P103; N4).
7. Expected: the guide, the "Finish setting up" link and the notices reflect the current connection, results and settings; one first-run message at a time; the step count matches the list; a dismissal is per person.

## Cause Hypothesis

The progress record (`postquality_setup_progress`) is written by the guide's own steps and read as truth. Start over and settings saved elsewhere do not update it. The setup counts as complete on the record's `complete` flag alone. On the n8n Workflow page a stored Set up by hand choice outranks a passing key by design, which only holds as long as Start over leaves the choice in place. The first-result check accepts any command. The two Dashboard notices read different signals (the workflow state and the post counts) and never each other. The nudge's dismissal is stored as a site option.

## Acceptance Criteria

1. **Start over resets the progress**
   **Given** a set-up site, including one that chose Set up by hand
   **When** the owner chooses Start over
   **Then** the guide shows no n8n step done, the welcome notice returns, the Set up by hand choice is gone, and the guide and the n8n Workflow page land on the same state, the one the stored key gives
2. **Settings made elsewhere count**
   **Given** a Blog Profile, Editorial Standards or schedule saved in Settings (or migrated)
   **When** the n8n Workflow page and the guide load
   **Then** those steps show done and the "Finish setting up" link lists only what is missing
3. **Only a Review completes the first-review step**
   **Given** a site whose only results are from other commands (`score`, a Rewrite confirmation)
   **When** the guide and the Dashboard load
   **Then** the first-review step stays open and the setup is not complete
4. **One first-run message shows**
   **Given** a site with no Review result, in any workflow state
   **When** the Dashboard loads
   **Then** at most one first-run message shows, and on the Free variant its wording does not say the first review is blocked
5. **The step count matches the list**
   **Given** the guide on any step and any path
   **When** it shows "Step n of m"
   **Then** m is the number of entries in the step list, "Next steps" is not one of them, and no copy names a step number no path has
6. **The cron nudge dismisses per person**
   **Given** an Administrator and an Editor on a site where the nudge shows
   **When** one of them dismisses it
   **Then** it stays hidden for that person and still shows for the other; Administrators and Editors (those who manage agents) see it, Authors do not
7. **Tests cover the condition found and fixed**
   **Given** the PHP harnesses and the JS tests
   **When** they run
   **Then** a test that fails on the defect covers Start over, a migrated schedule, a `score`-only site, the two notices, the step count and the per-person dismissal, and the harness rows that pin today's behaviour are updated
8. **Or: no change is needed, with proof**
   **Given** the reproduction
   **When** it is run on the current code
   **Then** the expected behaviour already holds, with the evidence recorded in Notes — this supersedes 1 to 7

## References

- parent — none
- source — story 38's plan, Implementation Notes: the 2026-11-17 Pro walk (P103), N1 (2026-11-18), the 2026-11-19 frames N2a, N2b, N4, the 2026-11-23 licensed sitting (P054)
- deferred — `_bmad-output/initiative-post-quality-manager/deferred-work.md` L204–206 (bug 129's review)
- nudge audience — story 16's plan, review fix (`story-docs-truth-pass-plan.md` L78); story 1's AC6 (`story-manual-pass-lean-ux-and-locked-knobs.md` L43), superseded by the decision below

## Notes

- Decision (owner, 2026-11-23): filed from story 38's findings batch; does not block the WordPress.org submission.
- Decision (owner, 2026-12-10): the cron nudge shows to everyone who manages agents (Administrators and Editors), as story 16's review set it; story 1's AC6 clause "never to an Editor" is superseded. Each person's Dismiss hides it for that person only.
- Decision (owner, 2026-12-10): Start over clears the whole progress record, the Set up by hand choice included. Outside Start over, the n8n Workflow page keeps "the choice wins".
- Decision (owner, 2026-12-10): "Next steps" moves out of the step list into its own block; the guide does not count it.
- Decision (owner, 2026-12-10): one ticket, not split.
- Assumption: severity P2 — a re-setup shows a finished setup that is not, and the notices contradict each other; the pages still work. Risk medium — one progress record read by the guide, the notices and the Dashboard, with harness rows that pin today's behaviour.
- Note (refine, 2026-12-10): harness rows that pin the defects today, to change with the fix: `setup-harness.php` (any result counts; complete on the flag alone), `render-matrix-harness.php` (choice wins, kept outside Start over), `rest-posts-harness.php` (nudge gate). No harness covers the yellow welcome notice; no test covers Start over → progress.
- Handoff: bug 143 also touches the page after Start over (`after: [144]`); build this one first.
