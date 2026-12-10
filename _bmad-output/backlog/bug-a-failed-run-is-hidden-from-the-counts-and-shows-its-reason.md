---
id: 141
type: bug
title: "A failed run is hidden from the counts and shows its reason as raw JSON"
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

# A failed run is hidden from the counts and shows its reason as raw JSON

## Description

When a post's latest run fails, the post drops out of every Dashboard tile and Post Reviews chip and falls to the end of Fix next, so the one post that needs attention is the hardest to find. Its reason, when shown, is n8n's raw error string: escaped JSON with a request id. A failed Rewrite's reason is shown nowhere, and the failure messages send the user to an n8n execution list that marks the failed run "success". A failed run should count and rank as one, and say what went wrong in plain words.

## Reproduction

1. Local WordPress 6.6, Free 4.0.5 provisioned against a disposable n8n 2.48.5 (template v11), the Anthropic credential holding an invalid key (story 38's N3 frame and W137 walk, 2026-11-18/19).
2. Run a Review on a post. The run fails at Anthropic and the callback stores `error`.
3. Actual:
   - Post Reviews reads "All 7" while the four chips add to 5; the Dashboard tiles leave the post out; Fix next ranks it after Not analyzed, so with five other posts to fix it leaves the queue.
   - Details shows the reason as `401 - "{\"type\":\"error\",\"error\":{\"type\":\"authentication_error\",\"message\":\"invalid x-api-key\"},\"request_id\":\"req_…\"}"`.
   - A failed Rewrite (Pro 4.0.5, N4): no tab shows its reason; History says only "Could not complete"; the toast says to check the n8n execution log.
   - n8n 2.48.5 lists the failed executions as "success" (the template routes the error to the callback).
4. Also seen: a failed-latest row in the old shape (empty status, score 0) shows a "0" badge while the post reads "Not analyzed" (T2, planted in story 5.4's failure shape). The same "0" badge shows next to "Could not complete" on an `error` row.
5. Expected: the failed post counts and ranks as needing attention; the reason reads as the provider's own message ("invalid x-api-key"); a failed Rewrite's reason is reachable; no failure message points at a list that says "success".
6. Re-checked on main 2026-12-10 (plugin 4.0.9, template v11) by reading the code: every point above still holds.

## Cause Hypothesis

- Counts: the count query, the list's chips, the Dashboard tiles and the Fix next ranking know four stored statuses and "none"; `error` is counted in "All" only, and ranks with `ship`.
- Reason: the template's Parse nodes look for the message in nested error objects; n8n 2.48.5 puts it in a string that holds the API's JSON, so the fallback stores the whole string. The plugin's callback stores the text as received.
- Rewrite: the result view has no Rewrite tab, History renders only the status label, and the failure toast carries no reason.
- Badge: the score badge renders a stored 0 as "0", whatever the status.

## Acceptance Criteria

1. **A failed post counts**
   **Given** posts whose latest run failed
   **When** the Dashboard and Post Reviews load
   **Then** they are counted under a "Could not complete" chip and a "Could not complete" Dashboard tile, the chips add up to "All", and the chip filters the list to exactly those posts
2. **A failed post ranks first**
   **Given** a failed post and posts in every other status
   **When** Fix next loads
   **Then** failed posts rank ahead of Major revision, Needs revision and Not analyzed, so a failed post stays in the queue however many others need work
3. **The reason reads plainly**
   **Given** a run that failed at the provider with a JSON error body, in the shape n8n 2.48.5 sends or the nested shape the template already handles
   **When** the plugin stores the reason
   **Then** every place that shows it shows the provider's message as one sentence, without escaped JSON or a request id; a reason with no JSON inside is shown as sent
4. **Every failed run shows its reason, Rewrite included**
   **Given** a failed run of any command, Rewrite included
   **When** the user opens the post's History or the run ends while the page is open
   **Then** History shows the reason with the failed run, and the failure toast carries the reason
5. **No failure message points at n8n's execution list**
   **Given** a run that failed and reported back
   **When** the toast, the failure note in Details or the editor box, or Setup's failure notice shows it
   **Then** the message gives the reason and does not send the user to the n8n execution log
6. **A run without a score shows no score**
   **Given** a post whose latest run failed, or an old-shape row with an empty status and a score of 0
   **When** its score badge renders anywhere
   **Then** it shows "—", not "0"
7. **Tests cover the condition found and fixed**
   **Given** the harnesses and the JS tests
   **When** they run
   **Then** a test that fails on the defect covers the counts and the ranking with an `error` row, the reason parsed from n8n 2.48.5's error shape, a failed Rewrite's reason in History, and the badge of a failed row
8. **Or: no change is needed, with proof**
   **Given** the reproduction
   **When** it is run on the current code
   **Then** the expected behaviour already holds, with the evidence recorded in Notes — this supersedes 1 to 7

## References

- parent — none
- source — story 38's plan (`_bmad-output/backlog/story-wordpress-org-directory-listing-plan.md`), Implementation Notes: N1, W137 (2026-11-18) and the 2026-11-19 frames N3, N4, T2
- deferred — `_bmad-output/initiative-post-quality-manager/deferred-work.md` L21–23 (the failed-review badge, chip and severity slot; answered by the decisions below)
- split — bug 165 (the template's "N/A/10" score line and its execution-log fallback sentence)

## Notes

- Decision (owner, 2026-11-23): filed from story 38's findings batch; does not block the WordPress.org submission.
- Decision (owner, 2026-12-10): a failed post gets its own "Could not complete" chip and Dashboard tile, and Fix next ranks failed posts first: a failure is often a setup problem (a bad API key) that blocks every review.
- Decision (owner, 2026-12-10): the plugin turns the reason into plain text when it stores it, so no template version bump and no re-import; this bug changes no template.
- Decision (owner, 2026-12-10): the "N/A/10" score line moves to bug 165, which ships with the next template bump.
- Decision (owner, 2026-12-10): History shows the reason under every failed run, Rewrite included, and the toast carries it; the execution-log hints on failure messages are removed.
- Decision (owner, 2026-12-10, confirmed assumption): the Status sort in Post Reviews ranks failed posts as most severe, like Fix next.
- Decision (owner, 2026-12-10, confirmed assumption): the Dashboard's "analyzed" count leaves failed posts out, since no analysis came back.
- Decision (owner, 2026-12-10, confirmed assumption): reasons stored before the fix keep their text; there are no real users yet.
- Decision (owner, 2026-12-10, confirmed assumption): the give-up messages for a run that never reported back (the in-page "still running" sentence, Setup's give-up, the test ping's timeout) keep their n8n hints; there the execution list shows the real state.
- Decision (owner, 2026-12-10, confirmed assumption): severity P2 — the run did fail and the user can open n8n, but the post that needs attention is hidden and its reason is unreadable. Risk medium — the count and ranking queries every screen reads.
