---
id: 164
type: story
title: "The model list names Anthropic's current models, Fable included"
parent: none
covers: [B5]
after: []
assignee: ""
refined: false
hitl: true
risk: medium
estimate: ""
---

# The model list names Anthropic's current models, Fable included

## Description

The AI Model section's "Current models" group offers Claude Opus 5.5, Sonnet 5.5 and Haiku 5.5. Anthropic's current models now also include Claude Fable 5.2, its most capable widely released model, which a site reaches today only through the Custom model ID. After this story the group lists Anthropic's current models, Fable 5.2 included. Each listed model gets only the request parameters the API accepts for it, so a review run with Fable 5.2 works end to end. The copies of the list (the README, the records, the site's pages, the release notes) say the same as the registry. The owner answers the open questions before the build and approves the paid live run on his Local showcase (Notes, hitl).

## Acceptance Criteria

1. **The current models can be chosen, Fable 5.2 among them**
   **Given** the Settings → AI tab, on either build
   **When** an Administrator opens the Default Model select, and on Pro an agent's Model select
   **Then** "Current models" lists Claude Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5 in the order the owner chose, and "Earlier models" lists the models the owner kept
   **And** each label carries the provider's list price on the day of the build
2. **Every request a listed model receives is valid for it**
   **Given** Claude Fable 5.2, at each effort level its select offers, and each model the owner adds to the list
   **When** a command runs with it
   **Then** the request carries only the parameters the provider accepts for that model at that effort (Notes, Fable 5.2's request rules), so it never answers 400 because of the request's shape
   **And** every model kept from today's list sends the same request as before
3. **A review with Fable 5.2 succeeds end to end**
   **Given** the built zip on the owner's Local showcase, connected to his n8n, with Claude Fable 5.2 as the model
   **When** the commands Open question 8 chose run on a showcase post
   **Then** each command's result is stored and shown, and the n8n execution shows no 400 and no timeout
4. **Saved choices behave as the owner decided**
   **Given** a site that saved a model the previous list offered, a model this story drops, or no model at all
   **When** a command runs, before and after an Administrator saves Settings
   **Then** a kept model is used as saved; a dropped model is handled as Open question 2 chose, before and after the save; a site that never chose a model uses the default Open question 3 chose
5. **A reply with no text is stored as an error, with the message the owner chose**
   **Given** a Claude reply with HTTP 200 that holds no text block: a refusal (`stop_reason: "refusal"`), or only thinking blocks
   **When** the workflow parses it
   **Then** the run is stored as an error, never as a score, with the message Open question 4 chose, and the dashboard no longer shows it as processing
6. **The copies of the list agree with the registry**
   **Given** each copy listed in Notes ("places that repeat the list"), the cost example and its copies if the default changes, and the site's pages under its documentation-drift rule
   **When** each is read after the build
   **Then** each names the same models, prices and default as the registry
   **And** one release-notes line tells existing sites that Fable 5.2 can be chosen, and says what happens to any model the list dropped
7. **Tests cover the list and the request shape**
   **Given** the harness sweep
   **When** it runs
   **Then** rows check each listed model's request against the provider's rules, Fable 5.2 included; the select's groups, order and labels; and the reply with no text block from criterion 5

## Boundaries

- Must not change: the Custom model ID path and its conservative profile (story 123 holds that path's question); the per-agent effort, which stays the user's; `anthropic-version: 2023-06-01`; the agent output budgets; the request shape of a kept model unless criterion 2 requires a change.
- Must not change: the n8n template, unless Open question 4 or 5 picks a template change. Then the template version goes up with the version handshake, and the release notes tell sites to update the workflow.
- Must not change: the Build nodes' fallback model for a payload with no `llm` map. It is a template line, and a change to it would need a version bump.
- Out of scope: other providers (ADR 0009); API version `2026-10-21`; streaming; the provider's server-side fallback, unless Open question 4 picks it.
- Owner only: the answers to the open questions, the API key and the spend on the live run, the walk's approval, and the merge. The owner's production site is not walked.

## References

- precedent — `_bmad-output/backlog/story-model-registry-follows-the-provider.md` (story 101) and its plan `_bmad-output/backlog/story-model-registry-follows-the-provider-plan.md`, "Decisions (owner, 2026-11-04)" and "Boundaries & Constraints"
- related — `_bmad-output/backlog/story-claude-fable-5-2-gets-a-usable-result.md` (story 123, filed by `/lcm` 2026-11-11; Open question 7)
- source — `memory/llm-options-architecture.md`: the model registry, the param builder, "The provider's current models (story 101)", "Failure contract", "Version handshake"
- record — `memory/lifecycle.md`, the "AI models (Anthropic)" row
- decision — `docs/adr/0017-life-cycle-management-by-a-recurring-check.md` (the models rule)
- decision — `docs/adr/0009-multi-provider-models-and-token-limit.md`
- copy — `docs/cost-example.md` (measured on the default model; the thinking-reserve sentence)
- copy rule — https://github.com/vincentheimann/postquality.com/blob/main/README.md, "Documentation drift"
- process — `AGENTS.md`, Definition of Done (the release-notes line); `.claude/skills/release/SKILL.md`, step 3 (`docs/release-notes/unreleased.md`)
- requirements — `docs/user-paths.md`, B5 "Maintain the system" (tune models, effort, prompts)
- source — https://platform.claude.com/docs/en/models/overview (Claude API docs, read 2026-12-10)

## Notes

- Decision (owner, 2026-12-10): ships in the next release.
- Decision (owner, 2026-12-10): the request: "update the list of current models, include Fable".
- Fact (Claude API docs, read 2026-12-10; the builder re-checks them against the Models API and the docs on the build day): Anthropic's current models are Claude Fable 5.2 `claude-fable-5-2` ($8 / $40 per million input / output tokens, 1M context, 128K output), Opus 5.5 `claude-opus-5-5` ($4 / $20), Sonnet 5.5 `claude-sonnet-5-5` ($2 / $10) and Haiku 5.5 `claude-haiku-5-5` ($0.10 / $0.50 for prompts up to 100K tokens). Earlier models still served: Fable 5.1 ($10 / $50), Fable 5, Opus 5 ($5 / $25), Opus 4.8, 4.7, 4.6, Sonnet 5, Sonnet 4.6, Haiku 4.5. The Models API reports `capabilities.thinking.types.disabled` and `.between_tools` for each model.
- Fact (Claude API docs, read 2026-12-10): the model IDs are exact as listed; the registry never adds a date suffix.
- Fact (Claude API docs, read 2026-12-10), Fable 5.2's request rules:
  - Thinking is always on. Omit `thinking` or send `{type: "adaptive"}`; `{type: "disabled"}` and `budget_tokens` return 400.
  - `temperature`, `top_p` and `top_k` return 400.
  - Effort goes in `output_config.effort`: `low` to `max`, default `high`.
  - An assistant prefill returns 400, and so does a forced `tool_choice`.
  - Thinking blocks come back with empty text.
  - A refusal can come back with HTTP 200 and `stop_reason: "refusal"`.
  - Requests on hard tasks can run many minutes.
  - It requires 30-day data retention: an organization under zero data retention gets 400.
  - It costs twice Opus 5.5's price.
- Fact (`main`, 2026-12-10): the registry's entry shape fits Fable 5.2 without a new field: thinking by default with no way off, no temperature, effort levels `low` to `max`. With that entry, the param builder sends no thinking key and adds the thinking reserve (12,000 tokens) to the agent's output budget, as it does for Opus 5.5. The workflow sends no prefill and no `tool_choice`. The parse nodes read the first `text` block, so empty thinking blocks are skipped.
- Fact: the seven entries checked against the docs read 2026-12-10 show no mismatch:
  - Opus 5.5: thinking cannot be turned off; matches.
  - Sonnet 5.5: the entry sends `between_tools`, never `disabled`, up to `high`; matches.
  - Haiku 5.5: `disabled` up to `high`; matches.
  - Opus 4.8 thinks only when asked; Sonnet 5 thinks by default and accepts `disabled`; Sonnet 4.6 accepts temperature on 2023-06-01 and has no `xhigh`; Haiku 4.5 has no effort. All match.
  - The plugin always sends the agent's effort, so the provider's `medium` default on Opus 5.5 and Haiku 5.5 changes nothing.
  - Every price in the labels matches.
  - The builder repeats this check on the build day.
- Fact (refusal handling today): no template, plugin code or harness reads `stop_reason`. A reply with no text block gives an empty string, so a JSON agent stores "<Agent> Agent returned invalid JSON." and Rewrite stores "could not find CONTENT_HTML delimiter". Both follow the failure contract: the run is stored as an error, not as a score. `tests/harness/template-failure-harness.php` tests a refusal written as text, but has no row for an empty `content` or a thinking-only reply.
- Fact (timeouts today):
  - The Claude HTTP nodes wait 120 s for Review, 60 s for Takeaways, Sources and SEO, and 180 s for Audit and Rewrite. All continue on error, so a timeout is stored as an error with n8n's message. A change is a template change (v9 set these values, story 101).
  - The plugin waits only for n8n's receipt (5 s), then for the `/save-review` callback. No server-side sweep fails a run left in processing.
  - The dashboard stops polling after 3 minutes and says "%s is still running in n8n — results will appear when it finishes."
- Fact: places that repeat the list, a model name or a price:
  - Code: the registry and its labels (`postquality/includes/pqm-functions.php`); the select's two optgroups and the " (%s per MTok)" suffix (`postquality/admin/class-pqm-admin.php`, `render_model_options()`); the effort list copied in the sanitizer and in the effort labels.
  - Tests: `tests/harness/model-registry-harness.php` (the exact seven keys, the rules table with prices, the labels, the row saying Fable 5.1 is not listed); `tests/harness/render-matrix-harness.php` (three current and four earlier models, seven "per MTok" options); `tests/harness/sanitize-matrix-harness.php` (earlier IDs as inputs).
  - Docs and records: `README.md` L33 (the feature line naming all seven); `memory/llm-options-architecture.md`, `memory/lifecycle.md`; `n8n/workflow-diagram.md` (the v9 waits).
  - Cost: `docs/cost-example.md` L14 says `xhigh`/`max` or Opus 5.5 adds the thinking reserve; Fable 5.2 would add it too.
  - Not lists: `postquality/readme.txt` names only the default model, in its cost FAQ. Jest tests and `src/` name no model.
  - The site: the cost answer in `docs.md` and the home page's cost item follow `docs/cost-example.md` (`_tools/check_cost_copy.py`). The alt text of the AI-tab capture in `features.md` quotes Sonnet 5.5's label and price. It changes only if that label or the default changes.
- Fact: under Open question 4 (a), criterion 5 already holds for the stored error; this story then adds only its harness row (criterion 7). Criteria 1, 3, 4 and 5 are rewritten with the owner's answers at the plan checkpoint.
- Fact: `docs/release-notes/unreleased.md` does not exist on `main`; the first change that needs a line re-creates it under `## Upgrading from an earlier version` (`/release` step 3). Story 163 may re-create it first.
- Fact: the cost example depends only on the default model (Sonnet 5.5, measured 2026-11-04). It changes only if Open question 3 changes the default; then `bin/count-cost-example.py` is re-run and the three copies follow.
- Fact: a saved model the registry drops still reaches the API, with the Custom profile: no effort, no thinking key, the plain output budget. A Settings save then resets it to the default, and a per-agent override that was dropped falls back to the global default.
- Open question 1 — Fable 5.2's place and wording: (a) first in "Current models", labelled as the most capable, with Opus 5.5's "— highest quality" suffix reworded; (b) last in "Current models", after Haiku 5.5; (c) a group of its own. Then the price: (a) the label's price only, like every model; (b) plus a hint under the select saying Fable 5.2 costs more and can take minutes; (c) (b), plus a line in `readme.txt`'s privacy section saying it requires 30-day data retention.
- Open question 2 — the earlier models: (a) keep the four (Opus 4.8, Sonnet 5, Sonnet 4.6, Haiku 4.5) as they are; (b) also list Opus 5 and/or Fable 5.1 (both served; Fable 5.1 costs more than Fable 5.2); (c) drop some, e.g. Sonnet 5 at Sonnet 5.5's price. Under (c): a site that saved a dropped model (i) keeps sending it on the Custom profile until it saves Settings, as today, or (ii) is moved to the default with a release-notes line.
- Open question 3 — the default model: (a) stays Claude Sonnet 5.5, so the cost example and its copies stay; (b) another model, so the cost example is re-measured and its three copies change.
- Open question 4 — a refusal's message: (a) no change: a refusal is stored as "<Agent> Agent returned invalid JSON."; only the harness row is added; (b) the Parse nodes read `stop_reason` and store a plain refusal message (a template change and a version bump; sites update the workflow); (c) (b), plus the provider's server-side fallback (a beta header in the Claude nodes; the refused request runs again on another model, billed at that model's prices).
- Open question 5 — the waits: (a) keep 60–180 s and let the live run show whether Fable 5.2 finishes in time; (b) raise the Claude nodes' waits now (a template change and a version bump); (c) decide after the live run: (a) if it passes, (b) if not. Under (b) or (c), also say whether the dashboard's 3-minute message changes.
- Open question 6 — if the live run shows Fable 5.2 using up the output budget with no text: (a) a per-model reserve in the registry; (b) a larger shared reserve, which also costs more on Opus 5.5; (c) record it and keep today's reserve.
- Open question 7 — story 123 covers the same model: (a) this story replaces it; 123 is dropped and its Custom ID question (criterion 3) is filed again on its own; (b) 123 stays, for the Custom ID path only; (c) this story takes 123's criterion 3 too, and 123 is dropped.
- Open question 8 — the live run's scope and who runs it: (a) Review only, on the Free build, run by the owner with his key; (b) every agent on the Pro build (the owner activates and deactivates the license); (c) (a), run by the agent with the key from `.secrets/` (never printed), as story 101's proof was. In every case the owner approves the spend first.
- Open question 9 — data retention: is the owner's Anthropic organization under zero data retention? (a) no: the live run goes ahead; (b) yes: Fable 5.2 answers 400 whatever the request, so the owner either authorizes 30-day retention for the run or the live run of criterion 3 moves to another key.
- Assumption: `covers` cites B5 ("Maintain the system: tune models"), not UV4, which stories 101 and 123 cite: UV4 is guided activation.
- Assumption: risk medium. The registry feeds the selects, the sanitizer, the admin JS and every request; a wrong rule shows only as a 400 at run time. A revert is clean.
- Assumption: no `after`. Story 163 (refined 2026-12-10, not built) renames the templates' workflow and credential without a version bump, and also changes `tests/harness/render-matrix-harness.php` and `docs/release-notes/unreleased.md`. If Open question 4 or 5 picks a template change here, whichever merges second keeps both and carries the bump.
- Assumption: Fable 5.2 at the agents' default efforts (Review and Rewrite `high`, the others `medium`) needs no effort change. The live run confirms it for Review.
- hitl, in order:
  1. Owner: answers Open questions 1–9 before the plan is approved.
  2. Agent (the build): the registry, the param builder if needed, the template if an answer requires it, the harness rows, the copies and the release-notes line, in a draft pull request; the site's copy in its own draft pull request when an answer changes it.
  3. Owner: approves the spend, then the live run of criterion 3 on the Local showcase (Open question 8), then merges.
- Checked 2026-12-10 (`validate.md`, single-ticket checks, a fresh agent): every reference opens, and every fact in Notes matches the code. Three fixes were applied: story 163's state, the missing `unreleased.md`, and criterion 3 following Open question 8. Four suggestions were applied: criterion 2 is scoped to Fable 5.2 and the added models, criterion 4 is split before and after a save, criterion 6 points at the Notes list, and the ID rule has its own line. One was recorded as a Fact: criterion 5 may already hold under Open question 4 (a). One owner question was added (Open question 9).
