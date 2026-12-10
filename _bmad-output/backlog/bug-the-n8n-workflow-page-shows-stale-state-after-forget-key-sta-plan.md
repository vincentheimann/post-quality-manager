---
title: 'The n8n Workflow page shows its current state after Forget key, Start over or a deleted workflow'
type: 'bugfix'
ticket: 143
created: '2026-12-10'
status: done
route: 'full'
route_source: 'pinned'
review: 'quick'
review_source: 'pinned'
lenses_ran: ['quick']
review_loop_iteration: 0
baseline_revision: '5bf589c166d5560ca4240c14b319357bd0f7e307'
context:
  - '{project-root}/_bmad-output/backlog/bug-the-n8n-workflow-page-shows-stale-state-after-forget-key-sta.md'
  - '{project-root}/_bmad-output/initiative-post-quality-manager/ux-n8n-workflow-page/EXPERIENCE.md'
  - '{project-root}/docs/brand.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** After Forget key, Start over, a refused key or a workflow deleted in n8n, the n8n Workflow page offers actions that cannot run (Update, Rotate token, the hand-made Re-import), shows a version for a workflow that is gone, drops the replies of Start over and Forget key, repeats a test's cause, and calls the provisioning lock "already set up".

**Approach:** Fix each at the point every caller routes through: `managed_blocked()` also refuses a workflow n8n confirmed gone (so the page, the island and the two routes agree); the status block's fix tells "provisioned, no working key" from "made by hand"; the island keys its managed line on `rotatable` and hands its reply to the page's refresh, which writes it as the outcome line; the status block drops an outcome its sentence already says; the lock gets its own refusal.

## Boundaries & Constraints

**Always:** the ticket's decisions (owner, 2026-12-10): state 1 shows no sections (EXPERIENCE.md); a version hides only when n8n confirmed the workflow gone; no working key → ask for the key, Re-import only for hand-made setups; "Version N · reported {when} with a result." Copy per `docs/brand.md`. Replies go to the page as text (`textContent`/`esc_html`), never as HTML from the client.

**Never:** no change to the webhook payload or `templates/n8n-workflow.json`; no new option; no ping or n8n call from the status read; no change to bug 144's progress reset; the rotation-after-gone diagnosis (ticket Note) stays out, beyond the refusal `managed_blocked()` now gives.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Lock held | no map, lock claimed, second `POST /n8n/provision` | 409 `pqm_setup_running`: a setup is already running | map present keeps `pqm_already_provisioned` |
| Forget, provisioned, current | map, URL, report current, key forgotten | set-up primary as today; no Update/Rotate; island line says they wait for a working n8n API key | — |
| Forget or refusal, provisioned, outdated | map, outdated report, no passing key | primary "Enter your n8n API key" opens `#pqm-n8n-connection`, focus on its key field (else summary); no Re-import, no by-hand disclosure | hand-made (no map) keeps Re-import |
| Gone | Test again, 404, `workflow_gone()` true | failure sentence shown once, no version line, no Update/Rotate; `POST /n8n/token` and `/n8n/workflow` refuse with the gone sentence | other failures keep the last passing version |
| Start over | DELETE /n8n/setup succeeds | state 2, connection disclosure focused, its `message` as the outcome line | refused: unchanged (Notice in the island) |
| Forget after Start over | key forgotten, no map, no URL | state 1, no sections, outcome "The n8n API key is removed from this site.", focus on Set up n8n | — |
| Test, mis-wired or failed | ping reply with `status_html` | cause shown once (sentence), no outcome line repeating it | passing test keeps its outcome line |
| Result-reported version | report `via: command` | "Version N · reported {when} with a result." (legacy, no time: "Version N · reported with a result.") | test keeps "checked {when} by a test" |

</frozen-after-approval>

## Code Map

- `postquality/includes/class-pqm-n8n.php` -- `provision()` L860-868 (lock `claim()` failure returns `already_provisioned()` L831; add `setup_running()`; class comment L106-109); `managed_blocked()` L1480 (add the gone check, after `connected()`); `public_state()` L155 already sends `rotatable`; `forget()` L183; `workflow_gone()` L1696.
- `postquality/admin/class-pqm-admin.php` -- `workflow_page_state()` L1519 (`$fix` L1565: add `'key'` when `has_map && !PostQuality_N8n::connected()`; same for `$also`); `print_workflow_body()` L1625: version line L1709-1731 (hide when `failed.gone`; new wording), `$fix_button` (add the key link, class `pqm-open-connection`, href `#pqm-n8n-connection`), outcome L1801 (drop when the sentence contains it), disclosure rule L1784 untouched; `ping_webhook()` L2309-2314 (pass gone to the recorder).
- `postquality/includes/pqm-functions.php` -- `postquality_record_workflow_failure()` L469 (optional `$gone`), `postquality_workflow_report()` ~L428-437 (keep `failed.gone`), legacy `via` L421.
- `postquality/admin/js/pqm-admin.js` -- `refreshWorkflowStatus()` L357 (third param `outcome` → `showOutcome()` after the swap), refresh listener L551-555 (read `detail.outcome`), `initReimportLink()` L564 (generalise to `.pqm-open-connection`: open the disclosure, focus its key field input if present).
- `src/kit/swap-status-block.js` -- `requestWorkflowRefresh( event, focus, outcome )`.
- `src/n8n-connection/index.js` -- `send()` L279 (Forget: pass its reply), `startOver()` L426 (pass `data.message`), managed line L497-514 (key on `state.rotatable` / `state.connected`), stale comment L35-37.
- `postquality/includes/class-pqm-rest-api.php` -- `start_over_n8n_callback` L1641 (`status_html` unused once the island reads `message`: drop it if nothing else reads it), stale comment L1638-1640.
- Design: `EXPERIENCE.md` State 5 fixes (add the key row), state 4 version wording.
- Tests pinning today: `n8n-provisioning-harness.php` L196-232; `render-matrix-harness.php` L692-697, L803-806 (keep), L887-902, L1029/L1038, L1146-1149, L1178; `n8n-adoption-harness.php` L34-37; `n8n-managed-harness.php` L851; `tests/js/n8n-connection.test.js` L452-478, L1181-1218; `tests/js/workflow-status.test.js`.

## Tasks & Acceptance

**Execution:**
- [x] `postquality/includes/class-pqm-n8n.php` -- `setup_running()` 409 for a failed claim; `managed_blocked()` refuses a report with `failed.gone` -- one predicate for page, island and routes
- [x] `postquality/includes/pqm-functions.php` -- carry `gone` through record and read -- the page can tell gone from other failures
- [x] `postquality/admin/class-pqm-admin.php` -- `ping_webhook()` records gone; `'key'` fix and its link; detail line "Updating it needs a working n8n API key…" when `has_map && !connected`; version line hidden when gone, new wording; outcome dropped when the sentence contains it -- ACs 2, 3, 4, 6
- [x] `postquality/admin/js/pqm-admin.js`, `src/kit/swap-status-block.js` -- refresh carries an outcome; key link opens the connection section -- ACs 2, 4, 5
- [x] `src/n8n-connection/index.js` -- Start over and Forget pass their reply; managed line follows `rotatable`/`connected`; comment fixed -- ACs 2, 4, 5
- [x] `postquality/includes/class-pqm-rest-api.php` -- Start over reply and comment -- dead payload
- [x] `EXPERIENCE.md` -- the key row in State 5 fixes, version wording -- design follows the owner's decisions
- [ ] tests (harness rows above + JS) -- rewrite the rows asserting the defect; add one failing-first row per matrix line -- AC 7

**Acceptance Criteria:**
- Given the ticket's ACs 1–7, when the harnesses and `npm run test:unit` run, then each matrix row has a check that fails on main 5bf589c and passes on the branch.

## Implementation Notes

- 2026-12-10, implementer (subagent): built per the Code Map. Choices the plan left open:
  - The gone sentence moved to `PostQuality_N8n::gone_sentence()` (public), shared by `ping_webhook()` and `managed_blocked()`'s new refusal, 409 `pqm_workflow_gone`. `failed.gone` is stored only when true and read back by `postquality_workflow_report()`.
  - The lock's refusal: 409 `pqm_setup_running`, "A setup of n8n is already running for this site. Wait a moment, then reload this page." Every failed `claim()` (a DB error included) answers it, as every failed claim answered `already_provisioned()` before.
  - `'key'` fix: `<a class="button[ button-primary] pqm-open-connection" href="#pqm-n8n-connection">Enter your n8n API key</a>`, with the detail line "Updating it needs a working n8n API key: enter one in the n8n connection section." (outdated or Free variant only). `pqm-admin.js`'s `initReimportLink()` handles both links; the key field is the island's `input[type="password"]`.
  - Start over's reply: `status_html` dropped, `tone` ('success' | 'warning') added beside `message`, so the page writes the warning line in its tone. `requestWorkflowRefresh()`'s `outcome` is `{message, tone}`; `refreshWorkflowStatus()` writes it with `showOutcome()` (text) after the swap, an unknown tone reading as success.
  - Forget key's reply line is the island's own string ("The n8n API key is removed from this site."; the DELETE route is unchanged); on the page Forget always asks for the refresh (also with a refused key, where `connected` does not flip), never inside the wizard.
  - The island's managed line: `rotatable` → today's sentences; a map but not rotatable → only "The plugin set this workflow up on {date}." / "has managed this workflow since {date}.", plus "Updating the workflow and rotating the webhook token wait for a working n8n API key." when not connected (a gone workflow or a URL off the map's path, while connected, adds nothing: the status block says why).
  - Version line: "reported {when} with a result" for `via: command`, "reported with a result" for a legacy int.
- Review fix (coordinator, 2026-12-10): in a failed state a reply that wraps the recorded cause (Save and test's "URL saved, but the test did not pass. {cause}", provisioning's "…set up and active in n8n, but the test did not pass. {cause}[ hint]", Update's "The workflow was updated in n8n. {cause}") keeps its own words with the cause taken out (an empty remainder drops the line); a reply the sentence contains is still dropped. JS: a test pins focus on Set up n8n after Forget key lands on state 1.
- Failing-first: with `postquality/` and `src/` reverted to 5bf589c and the new tests kept, 12 managed, 7 provisioning, 1 adoption, 6+ render-matrix (then a fatal on the missing `gone_sentence()`) and 11 JS checks fail; all pass on the branch. The render-matrix row "current, a map and no key" passes on both (a guard: the page already hid Update/Rotate there; the defect was the island's line, covered by the JS `test.each`).

- 2026-12-10, coordinator: the session runs from the workspace root, so `bmad-ticket` and `bmad-build` were rendered by hand (`render_skill.py`, route full) and followed step by step; Opus subagents stood in for the skill's dispatches (claim check at refine, implementer, the quick lens). Coordinator re-ran every harness, `npm run test:unit` (257), `lint:js`, `build`, `php -l`, `node --check` and the LF check after the review patches: all green. The Local walk (the plan's manual check) is not run yet.

- 2026-12-10, Local walk (showcase, main's Free build over a 4.0.9 setup, owner's clicks through Claude in Chrome, state seeded by the coordinator with WP-CLI): Forget key on a provisioned setup with an outdated report (version 10 seeded) showed "The n8n API key is removed from this site.", "Updating it needs a working n8n API key: enter one in the n8n connection section.", the primary "Enter your n8n API key" with focus on the key field, no Update, Rotate token or Re-import, and the island's "…wait for a working n8n API key."; Start over with the n8n box ticked gave state 2, "The setup was removed here and in n8n. Set n8n up again when you are ready.", focus on the connection summary, and n8n lost the workflow and both credentials; Forget key after it gave state 1, no sections, its outcome line, focus on Set up n8n. `debug.log` clean. Owner's done word the same day. The opening of a closed connection section was not walked (Chrome had expanded it); `workflow-status.test.js` covers it. Owner: the Start over dialog's UX needs a review (its n8n box comes pre-ticked for a wizard-made setup), taken after the 4.1.0 release.

## Plan Change Log

## Review Triage Log

- 2026-12-10, pass 1 (lens: quick, Opus). Verdicts: high 0, medium 1, low 3, false 0, maybe-false 0. Routes: patch 2, rejected 2.
  - F1 · medium · patch — A failed Save and test (`POST /setup/connect`, "URL saved, but the test did not pass. {cause}") and a provisioning reply whose test failed ("Your workflow is set up and active in n8n, but the test did not pass. {cause}", `class-pqm-rest-api.php` L1488, L1812-1817; also behind `dropped_leftovers_prefix()`) still show the cause twice: the status sentence "The last test … did not pass: {cause}" does not contain the prefixed reply. Verified at L1488 and `setup-harness.php` L473-476, which still asserts both. Patch: in a failed state, take the recorded cause out of the reply instead of dropping the reply, so the prefix and any hint (L1817) stay and the cause shows once.
  - F2 · low · patch — The matrix row "Forget after Start over → focus on Set up n8n" has no assertion: the island asks to focus `pqm-n8n-connection`, absent in state 1, and the landing relies on `swapWorkflowStatus()`'s `hadFocus` fallback (`pqm-admin.js` L320-328). Patch: one JS test that asserts `document.activeElement` is the primary after that refresh.
  - F3 · low · rejected — With no working key, any map gets the `'key'` fix, also one made on another instance or with the saved URL off the map's path; after the key is entered the page moves on to Re-import or the other-instance refusal. A detour on rare sites, not a dead end; the fix adds the instance and path guards to the state logic.
  - F4 · low · rejected — the Execution tasks are unticked; the fix edits this plan.

## Design Notes

Why `managed_blocked()` for gone: the page (`managed`), the island (`rotatable`) and `POST /n8n/token` / `/n8n/workflow` all ask it, so one check makes all four agree, and a rotation after a deleted workflow is refused instead of PATCHing. Why the client writes the outcome: the island cannot swap the body under its own Modal (index.js L415), and the refresh read takes no input; `showOutcome()` already writes the line as text in the `aria-live` block. Why "contains": a failed test's sentence wraps the message ("The last test … did not pass: {msg}"), a mis-wired one equals it.

Skipped: a reply line for Check again's connected flip — add when a walk shows it confuses.

## Verification

**Commands:**
- `for f in tests/harness/*.php; do php "$f" || break; done` -- expected: all pass
- `npm run test:unit && npm run lint:js && npm run build` -- expected: green
- `php -l` each touched PHP file; `node --check postquality/admin/js/pqm-admin.js` -- expected: clean
- `php bin/build-free.php` path via `tests/harness/free-build-harness.php` -- expected: pass (no premium markers touched)

**Manual checks (if no CLI):**
- Local showcase walk (`docs/local-verification.md`): Forget key on the provisioned site (outdated report seeded), Start over, Forget after Start over; outcome lines and focus as in the matrix.
