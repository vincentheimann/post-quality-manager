---
title: 'The setup guide and first-run notices follow what is set up'
type: 'bugfix'
ticket: '144'
created: '2026-12-10'
status: done
baseline_revision: 'e08ce74038433af447f17b2b007ffdc42d29e8b8'
route: 'full'
route_source: 'auto'
review: 'quick'
review_source: 'pinned'
lenses_ran: ['quick']
review_loop_iteration: 0
context: ['{project-root}/AGENTS.md', '{project-root}/docs/brand.md']
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The setup guide, the n8n Workflow page and the first-run notices read the stored progress record (`postquality_setup_progress`) as truth. Start over leaves it intact, settings saved elsewhere never count, any result completes the setup, the Dashboard can show two first-run messages, the guide counts a list it does not show, and one person's nudge Dismiss hides it for everyone.

**Approach:** Start over deletes the whole progress record; the config steps count as done from the real settings too; only a Review result completes the first review; the Dashboard shows one first-run message; "Next steps" leaves the step list; the nudge dismissal moves to user meta. Fix each at the function all callers route through.

## Boundaries & Constraints

**Always:** owner decisions in the ticket's Notes (2026-12-10): nudge for everyone holding `postquality_manage_agents`, dismissal per person; Start over clears the record, `manual` included, and outside Start over the n8n page keeps "the choice wins"; "Next steps" outside the step list; one PR. Plan decisions (owner, 2026-12-10): a `free` workflow reads as set up for the first-run message; with no URL the Dashboard keeps its Connect card and skips the yellow notice; an old site-wide dismissal is ignored (one release-notes line); the full plan is kept above 1,600 tokens. Copy follows `docs/brand.md`. Edit files with the Edit tool (LF, lessons 2026-10-24). Every trust check stays (nonce, capability, premium gate).

**Never:** no change to the reviews table, the webhook payload or the n8n template; no migration of the old site-wide dismiss option (it is ignored and still deleted at uninstall); no new REST route; no change to bug 141's counting of failed runs in the Dashboard counts.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Start over | managed site, progress `complete`, `manual`, ticks | progress option deleted; guide shows no step done once reopened; welcome notice back; n8n page lands on the key's state | 409 (no setup map) writes nothing, as today |
| Settings elsewhere | no ticks; `blog_profile` ≠ `custom` or `website_context` set; `brand_voice_preset` ≠ `custom` or `brand_voice` set; `cron_enabled` (Pro build) | guide shows those steps done; "Finish setting up" omits them | Custom with empty text = not done |
| Skip | tick set, settings at defaults | step stays done (the tick still counts) | — |
| score-only | only non-review results | `has_result()` false, setup not complete, first-review step open | failed / processing review rows still do not count |
| Needs attention, blocking problem | `failed`, `miswired`, `outdated`, no Review | Dashboard: the yellow notice only, no blue notice | — |
| Free variant on Pro | problem `free`, no Review | welcome notice treats it as set up (info, "run your first review next", skipped on the Dashboard); the blue notice shows; n8n page still flags it | — |
| Not connected | no URL | Dashboard: the ConnectCard only (yellow skipped there); other screens keep the yellow | — |
| Step count | any path, complete or not | "Step n of m": m = entries in the step list; "Next steps" is a block below it; no copy names a step number | — |
| Nudge | Admin dismisses | hidden for that admin; still shown to an Editor; Author never | bad nonce or missing cap: nothing stored |

</frozen-after-approval>

## Code Map

- `postquality/includes/class-pqm-n8n.php` `start_over()` (~1644-1681) -- add `delete_option( POSTQUALITY_SETUP_OPTION )` beside the other clears (~1673-1679).
- `postquality/includes/pqm-functions.php` `postquality_setup_complete()` (~601-608), `postquality_default_settings()` (17-30) -- add one helper `postquality_setup_steps_done()` returning profile/standards/schedule done (tick OR setting rule; schedule only in the Pro build).
- `postquality/includes/class-pqm-db.php` `has_result()` (~167-179) -- add `command = 'review'`; same filter as :217/:460. Callers: setup_complete, `workflow_page_state()` (admin :1550), `setup_state()['first_result']` (rest :1337); all want Review only.
- `postquality/includes/class-pqm-rest-api.php` `setup_state()` (~1289-1366) -- config steps from the helper. `dashboard` callback (~1141-1162) -- nudge reads user meta; add `setup_attention` (the yellow notice prints on the Dashboard for this user). `FEEDBACK_META` (:33, :1162, :1213) is the per-user pattern.
- `postquality/includes/class-pqm-admin.php` `admin_notices()` (125-182) -- `free` reads as set-up for the notice; on the Dashboard print only for a blocking needs-attention problem; expose that test as one method `setup_attention()` the REST callback reuses. `open_setup_steps()` (~1836-1849) -- use the helper. `render_dashboard_app()` dismiss (686-694) -- `update_user_meta( get_current_user_id(), … )`. Keep `workflow_page_state()`'s choice-wins (1553-1556).
- `postquality/includes/class-pqm-activator.php` uninstall (~115-122) -- add `delete_metadata( 'user', 0, <nudge meta>, '', true )`; keep the option in `LEGACY_NAMES`.
- `src/dashboard.js` (~62 ConnectCard, 215-235 blue) -- blue also needs `! setup_attention`.
- `src/setup/index.js` (85-95 `stepDone`, 141 mount fetch, 430-472 list) -- "Next steps" rendered after the `<ol>`, not inside `.pqm-setup-nav`; re-read GET /setup when the dialog opens (`.pqm-open-setup`).
- `src/setup/first-review.js:151` -- name the step, not "step 6".
- Tests: `tests/harness/setup-harness.php` (86-95 stub gets a command per row; rows 179-200, 253-256, 307-308, 325-327, 376-386, 666), `render-matrix-harness.php` (503, 706, 733-739 stay, 774-786, notices 1275-1337, 1289 stub), `n8n-managed-harness.php` (719-775) + `tests/harness/lib/n8n-world.php` `started_over()` (691), `rest-posts-harness.php` (653-660, 686-687, 723-756), `free-build-harness.php` (347, 379-386), `caps-harness.php` (475), `stored-names-harness.php`, `prefix-harness.php`; JS `tests/js/dashboard-onboarding.test.js`, `setup-provision.test.js` (300/316 nav, 936-953), `setup-config.test.js`, `n8n-connection.test.js` (1043).

## Tasks & Acceptance

**Execution:**
- [x] `class-pqm-db.php`, `pqm-functions.php`, `class-pqm-n8n.php` -- Review-only `has_result()`, the done helper, Start over deletes the progress option -- AC1–3.
- [x] `class-pqm-rest-api.php`, `class-pqm-admin.php`, `class-pqm-activator.php` -- helper in `setup_state()` and `open_setup_steps()`; notice rules + `setup_attention`; per-user nudge dismissal and its uninstall line -- AC2, 4, 6.
- [x] `src/dashboard.js`, `src/setup/index.js`, `src/setup/first-review.js` -- one message, "Next steps" out of the list, re-read on open, copy -- AC1, 4, 5.
- [x] Harnesses and JS tests above -- one row per matrix line, each failing on main first; update rows that pin the old behaviour -- AC7.
- [x] `docs/release-notes/unreleased.md` -- one line: the setup counts only a Review; the nudge Dismiss is per person (a dismissed nudge shows once more).
- [x] `memory/admin-ui-rebuild.md` (3, 15), `memory/n8n-provisioning.md` (8, 49), `memory/freemium-and-roles.md` (12, 31) -- rewrite the changed facts.

**Acceptance Criteria:** the ticket's AC1–7; the matrix above makes them concrete.

## Implementation Notes

- Deviation (2026-12-10): the session runs from the workspace root, so bmad-build was rendered with `render_skill.py` and followed by hand; the implementer is an Opus subagent (`memory/model-split`).
- Refine finding: the ticket's note "no harness covers the yellow welcome notice" is wrong; `render-matrix-harness.php` 1275-1337 does.
- Build (2026-12-10, Opus implementer): every Code Map item done at the named function. `has_result()` filters `command = 'review'`; `postquality_setup_steps_done()` (tick OR setting: a preset or a non-blank Custom text; `schedule` = tick OR `cron_enabled`, inside the Pro marker) feeds `setup_state()` and `open_setup_steps()`; `start_over()` deletes `POSTQUALITY_SETUP_OPTION`; `admin_notices()` goes through a private `welcome_state()` ('' when the viewer lacks `postquality_manage_settings` or the setup is complete; `free` → `set-up`) and the public `setup_attention()` (= `welcome_state() === 'needs-attention'`), which GET /dashboard sends as `setup_attention`.
- Decision (build): the per-user nudge meta reuses the old option's name, `postquality_cron_nudge_dismissed` (`PostQuality_REST_API::CRON_NUDGE_META`, beside `FEEDBACK_META`); options and user meta are separate stores, so the old option stays ignored and stays in `LEGACY_NAMES` for uninstall, which also deletes the meta for every user (literal there, as the harnesses load the activator without the REST class). `prefix-harness.php` already lists the name.
- Decision (build): "name the step" — `FirstReview` takes a `urlStep` prop, the title of the path's URL step (`provision` or `manual` entry of the dialog's list): "Save the production URL in the “Set up the workflow” step first — …"; without it, a line that names no step.
- Beyond the Code Map: `src/setup/style.css` gains `.pqm-setup-next` (the block below the list, a top rule, the nav buttons' sizing) and `tests/harness/prefix-harness.php` a comment.
- Decision (build): the open re-read runs in the `.pqm-open-setup` click handler before `setPending()`; a failed read opens on the state the dialog already has (no new error path). The mount read is kept (the `postquality_setup=1` auto-open and the page's first click both need a state).
- Side effect, wanted: `workflow_page_state()['has_result']` reads the same Review-only `has_result()`, so the n8n Workflow page's state 4 offers "Open Post Reviews" (and "Finish setting up") only after a Review, not after a Score.
- Tests (each new row and test fails with the production files reverted to e08ce74, checked by stashing them): `setup-harness.php` (stub rows carry a command; Rewrite-only, score-only, score beside failed/processing Review rows; nine settings-elsewhere rows + Skip; the old "any non-failed result counts" row inverted), `render-matrix-harness.php` (notices per screen for no URL, the Free variant, `setup_attention` per problem and role; three "Finish setting up" rows from settings), `n8n-managed-harness.php` + `started_over()` (progress deleted on remove and keep, guide and page on the key's state, 409 leaves it), `rest-posts-harness.php` (`setup_attention` field, per-user dismissal Admin vs Editor, old option ignored, the Dismiss handler's nonce/cap/user-meta write), `free-build-harness.php`, `caps-harness.php`, `stored-names-harness.php`; JS `dashboard-onboarding` (2), `setup-provision` (Next steps outside the list and m = entries; open re-read after Start over; the first-review line names the step; three read counts +1 for the open re-read), `setup-config` (6 entries, settings-done steps), `setup-first-review` (2). `n8n-connection.test.js` needed no change (its Start over tests mock the island only).
- Local walk (agent, at the owner's request, 2026-12-10; the showcase on WordPress 7.2, the Pro build of main 2e08b8d, unlicensed; n8n calls answered by a `pre_http_request` filter, nothing left the PC): AC1 Start over → 200, progress gone, GET /setup `complete=false`, no manual choice, page on the key's state ("Connected to n8n"), welcome notice back off the Dashboard; no map → 409, progress untouched. AC2 a Blog Profile preset + schedule on, no ticks → those steps done, "Finish setting up: Editorial Standards". AC3 score-only → not complete; a Review → complete. AC4 outdated workflow → the one yellow notice on the Dashboard (headless Edge), `setup_attention=true`; Free variant → info notice off the Dashboard, `setup_attention=false`; no URL → no Dashboard notice. AC5 headless Edge: 5 entries, "Step 5 of 5", "Next steps" outside the `<ol>`. AC6 Dismiss stores the admin's own meta only, bad nonce stores nothing, no site option; whether the nudge shows needs a licensed site (not reached; the harness row covers the Editor). `debug.log`: nothing from the plugin. Restore: three comparisons "same".
- Done (owner, 2026-12-10): merged in #104; the owner asked the agent to check it itself; the Local walk above passed every reachable row.

## Plan Change Log

## Review Triage Log

**Pass 1 (2026-12-10, lens: quick).** Verdicts: high 0, medium 2, low 2, false 0, maybe-false 0. Routes: 2 patch, 2 rejected.

| # | Finding | Verdict | Route | Evidence / action |
|---|---------|---------|-------|-------------------|
| 1 | `src/setup/index.js` open handler: the button waits for GET /setup with no busy state; every extra click starts another read and another open | medium | patch | Read in the diff: each click calls `apiFetch` then `setPending`, no guard, no busy mark. Patch: ignore clicks while a read is in flight, `aria-busy` on the button, one Jest row. |
| 2 | `src/n8n-connection/index.js` L659: the Start over confirm text does not name the setup guide's progress, which `start_over()` now deletes | medium | patch | Read at L659 and L29: lists workflow, credentials, Webhook URL, last test only. Patch: add the guide's progress to the sentence and the docblock. |
| 3 | `tests/js/dashboard-onboarding.test.js` Free-variant test passes on e08ce74 (same state as the existing "nothing run" test) | low | rejected | True, but harmless: the Free-variant rule lives in PHP and the `render-matrix-harness.php` / `rest-posts-harness.php` rows fail on e08ce74; the only fix is correcting this plan's claim (rule: no fix that edits the plan). |
| 4 | `tests/js/setup-config.test.js` "set in Settings" test passes on e08ce74 (`stepDone()` unchanged) | low | rejected | True, same reason: AC2's failing-first check is `setup-harness.php`'s settings-elsewhere rows; the JS test pins the UI contract only. |

## Design Notes

`setup_attention` keeps one source for "the yellow notice is on the Dashboard": PHP decides, the REST field mirrors it, the React notice defers. A `free` workflow runs Review and Takeaways, so it does not block the first review; the n8n page keeps telling the owner to update it.

Skipped: re-reading the setup island on `postquality:workflow-refresh` — re-reading when the dialog opens covers every path.

## Verification

**Commands:**
- `php -l` on every touched PHP file -- no syntax errors
- `for f in tests/harness/*.php; do php "$f" || break; done` -- every harness passes
- `npm run test:unit` -- passes; `node --check` on touched JS
- `npm run build` -- builds (if AGENTS.md says built assets are committed, commit them)

**Manual checks (if no CLI):**
- On Local, at the project-end agentic pass: Start over then open the guide; a migrated site's "Finish setting up"; Editor and Admin nudge dismissal.
