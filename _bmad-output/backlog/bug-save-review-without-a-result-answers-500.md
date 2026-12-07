---
id: 155
type: bug
title: "A save-review call without a result answers 500 instead of 400"
parent: none
covers: []
after: []
assignee: ""
refined: false
hitl: false
risk: low
severity: P3
estimate: ""
---

# A save-review call without a result answers 500 instead of 400

## Description

`POST /post-quality/v1/save-review` with a valid `X-PQM-Token` but no `result` parameter, or a `result` that is not an object or array, answers 500 (PHP fatal error) instead of a 4xx `WP_Error`. No shipped n8n template omits `result`, so only a hand-built or broken workflow meets it. It should answer 400 with the plugin's usual error shape and store nothing.

## Reproduction

Read from the code on main, not yet run. Noticed 2026-12-07 by bug 153's builder while reading the route during its work; out of that fix's scope.

1. With the site's webhook token, `POST /wp-json/post-quality/v1/save-review` with `post_id` of an existing post, `command` `review`, and no `result`. Actual: 500. Expected: 400, no row stored.
2. The same with `result` set to a string (for example `"done"`) or a number. Actual: 500, the same fault. Expected: 400, no row stored.
3. Not affected: `status` `error` or a non-empty `error_message`; the callback replaces `result` with an error array before the DB call, so those pass without `result`.

Why: `result` is declared in `save_review_args()` as `[ 'required' => false ]`, with no `type`, so WordPress passes any value or none. `save_review_callback()` reads it with `get_param( 'result' )`, which is `null` when absent, and hands it to `PostQuality_DB::save_review( …, array $result, … )`. A `null`, string or number fails the `array` type: `TypeError`, uncaught.

Side effect before the fault: the callback records the workflow version (`postquality_record_workflow_version()`) when `workflow_version` is sent, so a refused call can still change that option. The fix should check `result` before that line.

## Cause Hypothesis

The callback trusts the route's `args` for the shape of `result` and the args declare none. A check at the top of `save_review_callback()` (after the post lookup, before the version record) that `result` is an array, unless the error path replaces it, closes both cases. Not a change to `save_review()`'s signature.

## Acceptance Criteria

1. **A missing or non-array result is refused**
   **Given** a valid `X-PQM-Token` and an existing post
   **When** `save-review` is called with `workflow_version` above 0 and no `result`, or with a string or number as `result`, and no error status or message
   **Then** the route answers 400 with a `WP_Error` code in the plugin's `pqm_` form and `status` 400, no row is stored, and the recorded workflow version is unchanged
2. **The accepted calls are unchanged**
   **Given** a valid token
   **When** `save-review` is called with an object `result`, with an empty object `{}` as `result` (the fallback rows of older workflows), or with `status` `error` and no `result`
   **Then** it answers 201 and stores the row as before
3. **Tests cover the condition found and fixed**
   **Given** the test suite
   **When** it runs
   **Then** a test that fails on the defect and passes on the fix covers a missing `result` and a string `result`, and one covers the error path with no `result`
4. **Or: no change is needed, with proof**
   **Given** the reproduction
   **When** it is run on the current code
   **Then** the expected behavior already holds, or the report was mistaken, with the evidence recorded in Notes; this supersedes 1 to 3

## References

- parent — none
- `post-quality-manager/includes/class-pqm-rest-api.php` — `save_review_args()`, `save_review_callback()`
- `post-quality-manager/includes/class-pqm-db.php` — `save_review()`
- `_bmad-output/backlog/bug-an-author-can-run-agents-on-other-authors-posts.md` — where it was found

## Notes

- Severity P3, risk low: the route is token-authenticated, nothing is exposed, no data is lost; the caller gets a 500 where a 400 would tell it what is wrong.
- Not a blocker of story 38; no ticket lists it in `after`.
- Assumption: a `result` that is an empty array is valid and stays stored, as today; the check must test the type, not `empty()`.
- Adding a `type` to the arg alone does not fix a missing `result` and answers `rest_invalid_param`, not a `pqm_` code.
- Assumption: the error code follows the house `pqm_` form (for example `pqm_invalid_result`); the builder picks the name.
- Open question: does WordPress turn the uncaught `TypeError` into a 500 with its generic critical-error body on every supported PHP version, or can a site answer differently? Not run; the Local walk of the fix settles it.
