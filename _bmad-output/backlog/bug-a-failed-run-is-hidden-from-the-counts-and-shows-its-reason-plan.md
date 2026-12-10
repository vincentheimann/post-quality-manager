---
title: 'A failed run counts, ranks first and says why in plain words'
type: 'bugfix'
ticket: 141
created: '2026-12-10'
status: 'ready-for-dev'
route: 'full'
route_source: 'auto'
review: ''
review_source: ''
lenses_ran: []
review_loop_iteration: 0
context: ['{project-root}/docs/brand.md']
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** A post whose latest run stored `error` is in "All" but in no chip or tile, ranks with Ship in Fix next, and shows n8n's raw error string (escaped JSON, request id). A failed Rewrite's reason is shown nowhere, and failure messages point at an n8n list that says "success".

**Approach:** Make `error` a full list status: a "Could not complete" chip and Dashboard tile, ranked first in Fix next and the Status sort. Reduce the reason to the provider's own message when the callback stores it. Show it in History and the toast, drop the execution-log hints from failure messages, and send no score for a failed or empty-status row.

## Boundaries & Constraints

**Always:** Ticket 141's criteria and its 2026-12-10 owner decisions are the contract. Copy follows `docs/brand.md`. A reason with no JSON inside is stored as sent. The reason is still passed through `sanitize_text_field()` after parsing. Escape on output as today. Decision (owner, 2026-12-10): the "Could not complete" chip and tile show only when their count is above 0; the chips still add up to "All". Decision (owner, 2026-12-10): one plan at ~2,100 tokens, no split.

**Never:** No n8n template change and no template version bump (bug 165 owns the template). No migration of rows stored before the fix. The give-up hints for a run that never reported back stay ("still running" sentence, Setup's give-up, the ping timeout). No new dependency.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| n8n 2.48.5 shape | `error_message` = `401 - "{\"type\":\"error\",\"error\":{\"type\":\"authentication_error\",\"message\":\"invalid x-api-key\"},\"request_id\":\"req_x\"}"` | stored `result_data.error` = `invalid x-api-key` | — |
| Unescaped JSON body | `400 - {"error":{"message":"max_tokens too large"}}` | `max_tokens too large` | — |
| Plain reason | `Review Agent returned no usable result. Run the command again.` | stored as sent | — |
| Braces, not JSON | `Unexpected token { in prompt` | stored as sent | decode fails, keep raw |
| JSON without a message | `500 - {"foo":1}` | stored as sent | no message key, keep raw |
| Counts | posts: 1 error, 1 ship, 1 never reviewed | `counts.error` = 1; chips add up to `all` | — |
| Filter | `GET /posts?status=error` | only the failed posts | — |
| Fix next | error, major, needs, none posts | error first, then major, needs, none | — |
| No failures | `counts.error` = 0 | no "Could not complete" chip or tile | — |
| Score | latest row `error` or `''` with score 0 | item `latest_score` null → badge "—" | — |
| Toast | settled row `error` with a reason | "Review could not complete: invalid x-api-key" | no reason → "Review could not complete. Run it again." |
| History | failed Rewrite row | its reason shown with the row | — |

</frozen-after-approval>

## Code Map

- `postquality/includes/class-pqm-rest-api.php` -- `save_review_callback` L577-586 (parse the raw `error_message` before `sanitize_text_field`); `LIST_STATUSES` L920 + check L997-999 (add `error`); `GET /posts` item `latest_score` L1031 (null when `latest_status` is `error` or `''`).
- `postquality/includes/pqm-functions.php` -- home of the new reason parser (no existing helper; `class-pqm-n8n.php` `answer()`/`failure()` only map HTTP codes, leave them).
- `postquality/includes/class-pqm-db.php` -- `STATUS_SEVERITY` L192, `PRIORITY` L240 / `priority_order_sql()` L248-253, `count_posts_by_status()` L390-428 (add the `error` key). Leave `SCORED_STATUSES` L431 and `has_result()` L178 as they are: they exclude `error` correctly. The DB filter L308-313 already accepts any status.
- `src/post-reviews/filter-bar.js` L19-25 `CHIP_STATUSES`; `src/post-reviews-table.js` L71,108 `STATUSES` (URL state).
- `src/dashboard/stat-tiles.js` L15-20; `src/dashboard.js` L199 `analyzed` (also subtract `counts.error`; it gates L207-216). The Fix next filter L192-194 needs no change.
- `src/kit/runs.js` `outcomeToast` L232-243 (row already carries `result_data.error`); `src/kit/review-summary.js` `FailedNote` L102-119; `src/post-reviews/detail-panel.js` `HistoryTab` L287-324 (rows already carry `result_data`); `src/setup/first-review.js` L262.
- `src/kit/copy.js` L87 already labels `error` "Could not complete"; `status-badge.js` L20 already maps it. Reuse both.
- Tests: `tests/harness/rest-posts-harness.php` (L248-260, 359, 389-406, 437-438, 451-468, 590-598, 640, 707), `tests/harness/rest-reviews-harness.php` (callback), `tests/js/meta-box.test.js` L412-417, `tests/js/setup-first-review.test.js` L228 (L156 give-up stays), `tests/js/post-reviews-table.test.js` L180-186, `tests/js/fix-next-queue.test.js`.

## Tasks & Acceptance

**Execution:**
- [ ] `postquality/includes/pqm-functions.php` -- add `postquality_plain_error( string $raw ): string` per Design Notes -- one tested place for the rule.
- [ ] `postquality/includes/class-pqm-rest-api.php` -- callback: `sanitize_text_field( postquality_plain_error( (string) $raw ) )`; `LIST_STATUSES` + `error`; `latest_score` null for `error`/`''` -- AC 1, 3, 6.
- [ ] `postquality/includes/class-pqm-db.php` -- `error` first in `PRIORITY` and `STATUS_SEVERITY`; `error` key in counts -- AC 1, 2.
- [ ] `src/post-reviews/filter-bar.js`, `src/post-reviews-table.js`, `src/dashboard/stat-tiles.js`, `src/dashboard.js` -- the chip and the tile, each shown only when `counts.error` > 0 (the tile in the error badge's tone), the URL state, `analyzed` without failed posts -- AC 1.
- [ ] `src/kit/runs.js`, `src/kit/review-summary.js`, `src/setup/first-review.js` -- failure copy per Design Notes, no execution-log hint -- AC 4, 5.
- [ ] `src/post-reviews/detail-panel.js` -- `HistoryTab` shows `result_data.error` under a failed row's badge, muted text -- AC 4.
- [ ] Tests listed in the Code Map -- update the four-status assertions; add matrix rows: parser cases in `rest-reviews-harness.php`; counts, `status=error`, priority string, null score in `rest-posts-harness.php`; new JS tests for `outcomeToast`, `HistoryTab` failed row, the chip -- AC 7.
- [ ] `docs/release-notes/unreleased.md` -- one line: failed runs get their own "Could not complete" chip and tile, rank first, and show the provider's reason.

**Acceptance Criteria:**
- Given ticket 141's criteria 1–7, when the harnesses and JS tests run, then each criterion has a test that fails on main and passes on the branch.
- Given the plugin, when `npm run build` runs, then the built assets contain the new chip and copy.

## Implementation Notes

- Deviation (workspace rule 2026-10-16): the session runs from the workspace root, so bmad-build was rendered by hand (`render_skill.py`) and followed step by step; the code survey ran in an Opus subagent standing in for the skill's own investigation dispatch.

## Plan Change Log

## Review Triage Log

## Design Notes

Parser rule (`postquality_plain_error`): find the first `{` and the last `}`; `json_decode` that slice; when it fails, `stripslashes` the slice and decode again. From the decoded value take the first non-empty string among `error.message`, `message`, `error` (when a string). Found → return it trimmed; otherwise return `$raw` unchanged. No HTTP code, no request id in the output.

Copy (brand: gentle, actionable):
- Toast and `FailedNote`: `'%1$s could not complete: %2$s'` (command label, reason). With no reason: `'%s could not complete. Run it again.'`
- Setup failure notice: keep `failureText(row)`, then `'Fix the cause above, then run the review again.'`

## Verification

**Commands:**
- `php -l` on each touched PHP file -- expected: no syntax errors.
- `for f in tests/harness/*-harness.php; do php "$f" || echo "FAIL $f"; done` -- expected: no FAIL.
- `npm run test:unit` and `npm run build` -- expected: green.

**Manual checks (if no CLI):**
- Local sandbox: plant an `error` row with n8n 2.48.5's string (WP-CLI). Check that Post Reviews shows the chip, the counts add up, Fix next lists the post first, Details and History read "invalid x-api-key", and the badge reads "—".
