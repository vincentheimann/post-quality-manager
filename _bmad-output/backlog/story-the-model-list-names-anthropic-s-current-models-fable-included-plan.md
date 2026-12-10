---
title: "The model list names Anthropic's current models, Fable included"
type: 'feature'
ticket: 164
created: '2026-12-10'
status: 'built'
baseline_revision: 'da71b41874c2d80e1857aa5f692952393e5f7c1b'
route: 'full'
route_source: 'auto'
review: 'quick'
review_source: 'pinned'
lenses_ran: ['quick']
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/backlog/story-the-model-list-names-anthropic-s-current-models-fable-included.md'
  - '{project-root}/docs/local-verification.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Settings → AI's "Current models" lacks Claude Fable 5.2 (`claude-fable-5-2`), Anthropic's most capable widely released model; a site reaches it only through the Custom model ID, which sends no effort.

**Approach:** One registry entry, listed first, with Opus 5.5's request rule (thinks always, no temperature, effort `low`–`max`, so the builder sends no `thinking` key and adds the 12,000 reserve); new and reworded labels, one hint under the Default Model select, harness rows, the copies of the list, one release-notes line; then the owner-approved live Review on Fable 5.2.

## Boundaries & Constraints

**Always:** Fable 5.2 first in "Current models", then Opus 5.5, Sonnet 5.5, Haiku 5.5; "Earlier models" as today. Labels carry the list price read on the build day (Fable $8 / $40). Default stays Sonnet 5.5; a saved model is used as saved. `anthropic-version: 2023-06-01`, the agent budgets, the shared `POSTQUALITY_THINKING_RESERVE` (12,000), the per-agent effort and every other model's fragment stay. UI strings go through `__()` / `esc_html_e()` with the `postquality` domain.

**Never:** a template change (unless Decision 5 fires); a change to the Custom model ID path or its conservative profile (story 123); the Build nodes' fallback model; `readme.txt`; the cost example's figures; `stop_reason` handling or provider fallback; listing Fable 5.1, Opus 5 or Mythos; the Anthropic key printed.

**Decisions (owner, 2026-12-10, plan checkpoint):**
- The live run goes through a disposable n8n on this PC (chore 105, as story 101's proof did), provisioned with the key from `../.secrets/` (never printed) and removed afterwards; criterion 3's "his n8n" reads as that.
- Opus 5.5's label: "Claude Opus 5.5 — very high quality".
- The hint and the release-notes line say Fable 5.2 "can take longer to answer", not "several minutes" (the docs rate its latency Moderate, like Opus 5.5).
- The plan stays whole at about 2,300 tokens (one goal).

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Fable 5.2, any effort | each agent × `low`…`max` (stored `bogus` → `high`) | `{model, max_tokens: budget + 12,000, output_config.effort}`; no `thinking`, `temperature`, `top_p`, `top_k` | — |
| Custom ID `claude-fable-5-2` | `custom` + that ID | the listed entry's fragment (registry lookup) | — |
| Kept models | the seven others, every agent × effort | the fragment of `main` today | — |
| Saved earlier model / nothing saved | stored `claude-sonnet-4-6` / no `default_model` | used as saved, kept after a Settings save / Sonnet 5.5 | — |
| Reply with no text block | HTTP 200: `content: []`; only `thinking` blocks (empty text); `stop_reason: "refusal"` with no text | stored as error, never a score | "<Agent> Agent returned invalid JSON."; Rewrite: "Rewrite Agent: could not find CONTENT_HTML delimiter." |

</frozen-after-approval>

## Code Map

- `postquality/includes/pqm-functions.php` -- `postquality_model_registry()` L82–147 (docblock L62–81; Opus 5.5 label L86); `postquality_model_caps()` L150 (Custom → registry lookup first); `postquality_effective_model()` L166; `POSTQUALITY_THINKING_RESERVE` L208; `postquality_llm_params()` L215, thinking rule L239–251. Default L38 untouched.
- `postquality/admin/class-pqm-admin.php` -- AI Model section L935–955: Default Model select L942–945, its `<p class="description">` L951 (the hint goes right after it, same pattern). `render_model_options()` L1946–1968 (optgroups, " (%s per MTok)") and `modelRegistry` localize L247–250, sanitizer `$registry_keys` L425/L449, effort list L514, `$effort_labels` L1110: all read the registry or already list `low`–`max`; unchanged.
- `postquality/admin/js/pqm-admin.js` L209–241 -- reads `temperature` / `effortLevels` only; unchanged.
- `postquality/templates/n8n-workflow.json` -- read-only: Build nodes send only a `user` message, no `tool_choice`, no sampling keys; Parse nodes read `find(b => b.type === 'text')?.text || ''`; Review timeout 120 s (L133).
- `tests/harness/model-registry-harness.php` -- `$CURRENT` L34, Row 3 L115–127, `$PROVIDER` L213–221, `$LABELS` L222–230, list checks L232–244.
- `tests/harness/render-matrix-harness.php` L1619–1660 -- the selects' rows.
- `tests/harness/template-failure-harness.php` L191–198 -- "Unparseable output" row (pattern for the new ones).
- `tests/harness/sanitize-matrix-harness.php` -- earlier IDs as inputs; stays valid, unchanged.

## Tasks & Acceptance

**Execution:**
- [x] Build-day check (orchestrator) -- the models overview, Fable 5.2 page and Models API (`GET /v1/models/claude-fable-5-2`, free; key read from `../.secrets/`, never printed): ID, $8 / $40, `thinking.types.disabled` false; every kept label's price -- criterion 1's "price on the day of the build"
- [x] `postquality/includes/pqm-functions.php` -- add `'claude-fable-5-2'` first: label `__('Claude Fable 5.2 — most capable', 'postquality')`, `'$8 / $40'`, `current`, no temperature, `low`–`max`, thinking `['by_default' => true, 'off' => null, 'off_up_to' => null]`; Opus 5.5 label → `__('Claude Opus 5.5 — very high quality', 'postquality')`; one docblock line (Fable 5.2 thinks always, read 2026-12-10) -- AC1, AC2
- [x] `postquality/admin/class-pqm-admin.php` -- after L951: `<p class="description"><?php esc_html_e('Claude Fable 5.2 costs more than the other models and can take longer to answer.', 'postquality'); ?></p>` -- AC1 hint, both builds
- [x] `tests/harness/model-registry-harness.php` -- Fable in `$CURRENT`, Row 3 at every effort, `$PROVIDER` row (`$8 / $40`, no temperature, `$ALL`, `off: []`, thinks; comment dated 2026-12-10), new `$LABELS`, groups 4 + 4 ("eight models"), a Custom `claude-fable-5-2` row; Fable 5.1 row stays -- AC2, AC7
- [x] `tests/harness/render-matrix-harness.php` -- Fable first in both selects, current optgroup `{4}`, Fable's and Opus's labels with prices, 8 "per MTok" options, the hint right after the Default Model description on Free and Pro -- AC1, AC7
- [x] `tests/harness/template-failure-harness.php` -- after "Unparseable output": empty `content`, thinking-only, refusal without text, through each Parse node: `error: true`, today's message, same `error_message` in the callback body -- AC5, AC7
- [x] `README.md` L33 -- "the current Fable 5.2, Opus 5.5, Sonnet 5.5, the default, and Haiku 5.5" -- AC6
- [x] `docs/cost-example.md` L14 -- "…or picks Claude Fable 5.2 or Claude Opus 5.5 (which cannot turn thinking off)…"; figures untouched -- AC6
- [x] `docs/release-notes/unreleased.md` -- re-create under `## Upgrading from an earlier version` if absent (story 163 may have): "**Claude Fable 5.2 can be chosen.** Settings → AI lists it first under Current models: Anthropic's most capable model, which costs more than the others and can take longer to answer. Your saved model stays as it is, and no model was removed. Nothing to do." -- AC6, DoD
- [x] `memory/llm-options-architecture.md` (a story 164 sentence: eight models, Fable 5.2's rule, the hint), `memory/lifecycle.md` (AI models row "In use") -- records
- [x] postquality.com drift check (orchestrator) -- `_tools/check_cost_copy.py` and `features.md` alt text; expected no change; a site PR only if one is found -- AC6
- [x] Live run (orchestrator, after the owner approves the spend; Decision 8) -- Free zip (`php bin/build-free.php`), installed on the showcase (`docs/local-verification.md`), connected to the disposable n8n, default model Fable 5.2 via a Settings save, Review on one showcase post; record status, n8n execution (no 400, no timeout), `stop_reason`, output tokens, latency against 120 s in Implementation Notes. Timeout → Decision 5 (Claude nodes' waits, template version + handshake, `php bin/derive-free-template.php`, second release-notes line, `n8n/workflow-diagram.md`, the 3-minute dashboard message). `max_tokens` stop with no text → Decision 6 (optional `thinking_reserve` on Fable's entry, `postquality_llm_params()` reads `$caps['thinking_reserve'] ?? POSTQUALITY_THINKING_RESERVE`, harness row, cost-example sentence names its size). Either way: re-run only after the owner approves the spend again -- AC3

**Acceptance Criteria:**
- Given the approved live run, when it ends, then the review is stored and shown, and the result is recorded in Implementation Notes.

Skipped: a Takeaways (or Pro agent) live run on Fable 5.2 — add when a site reports a timeout or empty reply (Decision 8: Review only).
Skipped: POT regeneration — the repo ships no `.pot` and no `make-pot` step; strings reach translate.wordpress.org from the code.

## Implementation Notes

- 2026-12-10, implementer subagent (Opus): the nine file tasks done as written. The three orchestrator tasks (build-day check, postquality.com drift check, live run) are left open for the orchestrator.
- `model-registry-harness.php`: besides the listed rows, Row 3 checks Fable 5.2 with a stored `bogus` effort (→ `high`, budget + reserve) for every agent, matching the matrix's first row; the Custom `claude-fable-5-2` row runs every agent × effort (bogus included) against the listed entry's fragment.
- `render-matrix-harness.php`: the hint row runs on the licensed and the free-site render of the Pro source (`render_for($admin_caps, true|false)`); the hint is not premium-gated, so the Free build keeps it (`free-build-harness.php` green). The "no highest" assertion uses the bare word, so the plan's `grep "highest quality"` finds no hit.
- `template-failure-harness.php`: the three no-text replies run through all six Parse nodes of the Pro template with `$may_throw` (a throw counts as a failed row); each stores `error: true`, today's message, the same `error_message`, status `''`, score 0, result `{}` in the callback body. No template change.
- `docs/release-notes/unreleased.md` did not exist; re-created with the heading and the one line.

- 2026-12-10, orchestrator, build-day check: Models API (`GET /v1/models/<id>`, key from `../.secrets/`, never printed) answered for all eight registry IDs. `claude-fable-5-2`: thinking `adaptive` only (`disabled`, `enabled`, `between_tools` unsupported), effort `low`–`max`: matches the entry. Opus 5.5 same; Sonnet 5.5 `between_tools` yes, `disabled` no; Haiku 5.5 `disabled` yes; Opus 4.8, Sonnet 5 `disabled` yes; Sonnet 4.6 no `xhigh`; Haiku 4.5 no effort (its alias resolves to `claude-haiku-4-5-20251001`): all match the registry. Prices: $8 / $40 for Fable 5.2 read on the models overview the same day (planning); the kept prices were checked against the docs the same day by the ticket's check.
- 2026-12-10, orchestrator, postquality.com drift check: `_tools/check_cost_copy.py` → NO PROBLEMS; the site names no model but Sonnet 5.5 (default unchanged), so no site PR.
- 2026-12-10, orchestrator: all 27 harnesses, `php -l` on the five touched PHP files and `npm run test:unit` (13 suites, 224 tests) re-run green; matrix audit: every row covered (Fable/Custom rows in `model-registry-harness.php` Row 3 and the Custom row; saved/unsaved model L164–187; no-text replies in `template-failure-harness.php`).
- 2026-12-10, live run (AC3, one paid call, owner-approved): agent subagent (Opus). Free build of 4cad6f5 (`npm run build`, then `php bin/build-free.php`) on the showcase (WordPress 7.2), switched in over the 3.9.0 copy in `post-quality-manager/` ("Switching from a 4.0.x build", as story 160 did: old copy deactivated as user 1, Free zip installed and activated as user 1, `skip_connection( false )`), debug log on. Disposable n8n 2.50.9 (npm `latest` that day, portable Node v24.24.0) on 127.0.0.1:5688, connected and provisioned through `POST /n8n/connection` + `POST /n8n/provision` with the key from `../.secrets/` (never printed): 200, `provisioned`, `ping_ok`. Default Model saved as `claude-fable-5-2` through the Settings API (`register_settings()`, then `update_option()` with the stored settings as the form input; nothing was stored before, URL and token kept); the plugin's Review fragment: `{model: claude-fable-5-2, max_tokens: 14500, output_config: {effort: high}}`. One Review (`POST /trigger-review`, a 58-word sample post): 200, `n8n_status` 200; the n8n execution `success`, every node green; the Build node's body keys `max_tokens, messages, model, output_config, system` (no `thinking`, `temperature`, `top_p`, `top_k`); Claude - Review Agent 13.6 s against its 120 s timeout; reply `stop_reason: end_turn`, `input_tokens` 913, `output_tokens` 1,286 (of them `thinking_tokens` 109; content one `thinking` block with empty display text, then one `text` block of 3,519 characters); Parse Review Result passed and the callback stored the review (score 22, `major_revision`, all seven result keys), read back through `GET /reviews/<id>` as Post Reviews shows it, about 14 s after the trigger. Cost about $0.06 ($8 / $40 per MTok). `debug.log`: none written during the run. Neither Decision 5 nor 6 fires. Restore: plugin files, the Free build deleted (`plugin delete --skip-plugins`), dump imported (13 tables), `wp-config.php` copied back: plugin list, tables/reviews/users/log/plugin folders, plugin files and `wp-config.php` all "same". n8n stopped by its recorded PID (n8n 7), ports free, its folder, the walk folder and `postquality/admin/build/` deleted.

## Plan Change Log

## Review Triage Log

### Pass 1 (2026-12-10, lens: quick) — high 0, medium 0, low 2, false 3, maybe-false 0; rejected 1

| # | Finding | Verdict | Route | Evidence / action |
|---|---|---|---|---|
| 1 | AC3 not met: the live run has not happened | false | — | Not a defect of the diff: the live run is the plan's hitl task, gated on the owner's spend approval; it is presented at step 05 and stays open until run and recorded. |
| 2 | Build-day and drift-check tasks done but unticked | rejected | — | Fix edits this build's plan; the orchestrator ticked them as its own task completion. |
| 3 | Kept labels' prices not re-read on the build day | false | — | The build day is 2026-12-10: the ticket's check read every label's price against the docs on 2026-12-10, and planning read Fable's $8 / $40 on the models overview the same day. |
| 4 | `memory/lifecycle.md` AI models row "Last checked" still 2026-12-08 | low | patch | Real: the build-day check read all eight IDs on 2026-12-10; implementer set Last checked and a Latest-seen clause. |
| 5 | `memory/llm-options-architecture.md` L11 still says seven models / largest request Opus 5.5 | low | patch | Real contradiction with the story 164 paragraph; implementer added "(eight since story 164, below)" and Fable 5.2 to the largest request. |
| 6 | Ticket AC1 / Decision 1 say "several minutes", the hint says "longer" | false | — | The owner renegotiated the wording at the plan checkpoint (frozen Decisions); `bmad-build` never writes the ticket file, and the plan is the build's record of the change. |

## Verification

**Commands:**
- `php -l` on `pqm-functions.php`, `class-pqm-admin.php` and the three touched harnesses -- no syntax errors
- `for f in tests/harness/*.php; do php "$f" || break; done` -- every harness green
- `npm run test:unit` -- green (no JS touched; Definition of Done)
- `grep -rn "highest quality" postquality tests README.md` -- no hit; LF endings in touched files (`memory/lessons.md`: edit with the Edit tool)

**Manual checks:**
- Showcase Settings → AI (Free): the Default Model select shows Fable 5.2 first with "($8 / $40 per MTok)", Opus 5.5 reworded, the hint under it; `debug.log` clean.
