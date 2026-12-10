---
id: 165
type: bug
title: "The score report prints N/A/10, and a failure with no details points at n8n's log"
parent: none
covers: []
after: [141]
assignee: ""
refined: true
hitl: false
risk: low
severity: P3
estimate: ""
---

# The score report prints N/A/10, and a failure with no details points at n8n's log

## Description

Two lines the n8n template writes read wrong. The score report prints "N/A/10" for a metric with no score. When a command fails with no details, the template's fallback reason tells the user to check the execution log in n8n, and n8n lists that run as "success". Both should read plainly. The fix ships with the next template version bump, so users get one re-import notice for it.

## Reproduction

1. Any install on template v11, Free or Pro.
2. Score report: run a Review on a post whose Yoast SEO or Readability score is 0 (no focus keyphrase, or Yoast not run). Actual: the report's row reads "N/A/10". Expected: the row shows that there is no score, without "/10".
3. Fallback reason: make a command fail in a way that returns no error details (for example, a Code node error before the provider call). Actual: the stored reason reads "The workflow could not complete this command. Check the execution log in n8n.", and n8n 2.48.5 lists the execution as "success". Expected: the reason says the command could not complete, without pointing at a list that marks the run "success".
4. Source: story 38's plan, Implementation Notes N1 (2026-11-18); split out of bug 141 on 2026-12-10.

## Cause Hypothesis

- Score report: the Format Score node maps a raw 0 to the text "N/A" and the report line appends "/10" to every score.
- Fallback reason: the POST Result to WordPress body uses a fixed fallback sentence when no `error_message` came from an earlier node. The template routes the error to the callback, so n8n records the execution as a success.

## Acceptance Criteria

1. **An unscored metric reads plainly**
   **Given** a post whose Yoast SEO or Readability score is 0
   **When** the template writes the score report, Free or Pro
   **Then** that row shows no score, without "N/A/10"; a scored metric still reads "<score>/10"
2. **The fallback reason does not point at the execution log**
   **Given** a failed command that returned no error details
   **When** the template reports the failure to WordPress
   **Then** the reason says the command could not complete and does not send the user to the n8n execution log
3. **The template version moves with the change**
   **Given** an install still on template v11
   **When** the plugin with this fix loads
   **Then** it shows the outdated-workflow notice, and the Free template is derived from Pro with no drift
4. **Tests cover the condition found and fixed**
   **Given** the template harnesses
   **When** they run
   **Then** a test that fails on the defect covers a 0 score in the report and the fallback reason
5. **Or: no change is needed, with proof**
   **Given** the reproduction
   **When** it is run on the current code
   **Then** the expected behaviour already holds, with the evidence recorded in Notes — this supersedes 1 to 4

## References

- parent — none
- source — story 38's plan (`_bmad-output/backlog/story-wordpress-org-directory-listing-plan.md`), Implementation Notes: N1
- split from — bug 141 (`_bmad-output/backlog/bug-a-failed-run-is-hidden-from-the-counts-and-shows-its-reason.md`)

## Notes

- Decision (owner, 2026-12-10): split out of bug 141 so that 141 changes no template; this ships with the next template version bump.
- Decision (owner, 2026-12-10, confirmed assumption): `after: [141]` so the plain-reason wording matches 141's failure messages; it does not depend on 141's code.
- Decision (owner, 2026-12-10, confirmed assumption): severity P3, cosmetic, no data lost. Risk low, two template lines plus the version bump and its re-import notice.
- Open question: whether to hold this for another template change, so users re-import once.
