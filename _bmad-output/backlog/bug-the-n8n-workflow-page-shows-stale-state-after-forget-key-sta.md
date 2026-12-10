---
id: 143
type: bug
title: "The n8n Workflow page shows stale state after Forget key, Start over or a deleted workflow"
parent: none
covers: []
after: [144]
assignee: ""
refined: true
hitl: false
risk: medium
severity: P3
estimate: ""
---

# The n8n Workflow page shows stale state after Forget key, Start over or a deleted workflow

## Description

After Forget key, Start over, a refused key or a workflow deleted in n8n, the n8n Workflow page keeps saying things that are no longer true. It promises an update and a token rotation it cannot do, keeps a checked version for a workflow that is gone, offers the hand-made setup's fix to a provisioned site, and shows no reply to Start over or Forget key. A failed test states its cause twice. A second setup started while the first runs is told the site is "already set up". The page should state the site's current state after each of these actions, and show each action's reply once.

## Reproduction

Local WordPress 6.6, Free 4.0.5 set up by key against a disposable n8n 2.48.5 (story 38's N2a and N2b frames, 2026-11-19), unless stated. Checked again on main 5bf589c (2026-12-10, code read, after bug 144): every step below still holds.

1. Start a provisioning run, and start a second one while the first is still running on a site with no setup yet. Actual: 409 "n8n is already set up for this site. Choose Start over in the n8n connection section to set it up again." The lock refusal reuses the "already set up" error.
2. On a provisioned site, Forget key. Actual: the connection section's managed line still says the plugin "can update the workflow and rotate the webhook token from this page", while Update and Rotate token are off. With an outdated report the primary becomes Re-import the workflow, as in step 5.
3. After Start over, Forget key. Actual: the page drops to state 1 and the n8n connection section disappears, as the design's state 1 says; the page gives no reply, so nothing says why the section went. Focus lands on Set up n8n.
4. Start over (with or without removal in n8n). Actual: its reply message is returned but shown nowhere; the page re-reads a status with no reply line.
5. A refused key on a provisioned site with an outdated report. Actual: the primary turns into Re-import the workflow and opens Set up by hand; the managed line still offers update and rotation; only the connection section's notice, inside a closed section, says to replace the key.
6. Delete the workflow in n8n, then Test again. Actual: "Version 10 · checked 2 mins ago by a test." stays under the failure; the page still offers Rotate token, and the managed line still offers to update and rotate a workflow that no longer exists.
7. A test on a mis-wired workflow (P236/P244). Actual: its cause shows twice, as the reply line and as the status sentence; the reply line is amber while the block's accent is red. A plain failed test also shows its cause twice (both red).
8. Pro 4.0.7 (2026-11-23): after a review, the status reads "Version 11 · checked 17 mins ago by a command".
9. Expected: after each action the page shows only actions that can run, the facts that still hold, and the action's reply once.

## Cause Hypothesis

The connection section picks its managed line from the stored setup map alone, while the page's Update and Rotate token follow whether a working key exists; the status block's fix uses "can act now" where the design means "provisioned or adopted", so a provisioned site with no working key gets the hand-made fix. The section's refresh after Start over, Forget key and other connection changes re-reads a status body that carries no reply line, and drops the reply the route sent. A failed test keeps the last passing report by design, and nothing marks a workflow that n8n says is gone. A test's reply line repeats the status sentence and takes its tone from the reply, not from the state. The 409 reuses the "already provisioned" refusal for the provisioning lock. "By a command" is the design's draft wording for a version reported with any result.

## Acceptance Criteria

1. **A running setup is named as running**
   **Given** a provisioning run in progress on a site with no setup
   **When** a second run starts
   **Then** the refusal says a setup is already running, and a site that is already set up keeps today's "already set up" refusal
2. **No working key: the page asks for the key**
   **Given** a provisioned or adopted site whose n8n key is forgotten or refused, the workflow current or outdated
   **When** the n8n Workflow page loads or refreshes
   **Then** nothing on the page offers to update the workflow or rotate the token, and the page says these wait for a working n8n API key; when the workflow needs updating (outdated, or the Free variant on Pro) the primary action opens the n8n connection section at its key field, otherwise the primary stays as for a set-up site; Re-import the workflow stays the fix for hand-made setups only
3. **A gone workflow shows no version and no workflow actions**
   **Given** a test that finds the workflow is no longer in n8n
   **When** the page shows the result
   **Then** no workflow version shows, and nothing offers to update the workflow or rotate the token; any other failed test keeps the last passing version under it, as today
4. **Each action's reply shows once**
   **Given** Start over (with or without removal in n8n), Forget key, or a test (passing, failing, mis-wired)
   **When** the action completes and the page refreshes
   **Then** its reply shows once in the status block; a test's cause is not repeated between the reply and the status sentence, and the reply's colour matches the block's state
5. **Forget key after Start over lands on state 1 with its reply**
   **Given** a site after Start over, with a key stored
   **When** the owner chooses Forget key
   **Then** the page shows state 1 with no sections, as designed, plus a reply saying the n8n key is forgotten; focus lands on Set up n8n, and the guide's connect step keeps the n8n address
6. **A version reported with a result reads plainly**
   **Given** a workflow version last reported with a result (any command, by hand or scheduled)
   **When** the status block shows it
   **Then** it reads "Version N · reported {when} with a result."; a version from a test keeps "Version N · checked {when} by a test."
7. **Tests cover the condition found and fixed**
   **Given** the n8n harnesses, the render-matrix harness and the JS tests
   **When** they run
   **Then** a test that fails on the defect covers each of steps 1 to 8, and the rows that pin today's behaviour as intended are updated
8. **Or: no change is needed, with proof**
   **Given** the reproduction
   **When** it is run on the current code
   **Then** the expected behaviour already holds, with the evidence recorded in Notes — this supersedes 1 to 7

## References

- parent — none
- source — story 38's plan, Implementation Notes: N1 (2026-11-18), the 2026-11-19 frames N2a and N2b, the 2026-11-23 licensed sitting
- design — `_bmad-output/initiative-post-quality-manager/ux-n8n-workflow-page/` (story 67's states): EXPERIENCE.md state table (state 1 "Disclosures shown: None"), State 5 fixes ("provisioned or adopted setup → Update workflow; hand-made setup → Re-import"), "Ping results render in the status block", "a test result is announced once"; DESIGN.md red accent for mis-wired
- related — bug 144 (Start over clears the setup guide's progress), built first

## Notes

- Decision (owner, 2026-11-23): filed from story 38's findings batch; does not block the WordPress.org submission.
- Decision (owner, 2026-12-10): step 3 follows the design. State 1 shows no sections after Forget key; a reply line says why. The earlier criterion "keeps the connection section reachable" is dropped.
- Decision (owner, 2026-12-10): the version line and the workflow actions hide only when n8n confirms the workflow is gone; other failed tests keep the last passing version, as the render-matrix harness pins.
- Decision (owner, 2026-12-10): a provisioned or adopted site with no working key is asked for the key (primary opens the n8n connection section); Re-import stays for hand-made setups. This adds a row to the design's State 5 fixes.
- Decision (owner, 2026-12-10): step 8 reads "Version N · reported {when} with a result."; a test keeps "checked {when} by a test."
- Decision (owner, 2026-12-10): refined ticket approved.
- Assumption: severity P3 — each state can be recovered from and nothing is lost; the copy misleads. Risk medium — the connection section's refresh is shared by every connection flow, and several harness rows assert today's behaviour.
- Assumption: one ticket, not split (as bug 144).
- Note (refine, 2026-12-10): rows that pin today's behaviour and change with the fix: `n8n-provisioning-harness.php` (lock → "already set up"), `render-matrix-harness.php` (Re-import with no key or a stored refusal; failed ping keeps the version — kept except when gone; the outcome line beside the sentence; "by a command"), `n8n-adoption-harness.php` (mis-wired `is-warning` reply), `n8n-connection.test.js` (Start over's reply dropped). Two code comments say the section swaps the reply's status body; the code re-reads instead.
- Note (refine, 2026-12-10): seen in the same code, out of scope: rotating the token after the workflow is deleted pings without the diagnosis, so it reports a plain 404 rather than "no longer in n8n".
