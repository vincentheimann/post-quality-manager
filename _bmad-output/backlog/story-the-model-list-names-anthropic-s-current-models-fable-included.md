---
id: 164
type: story
title: "The model list names Anthropic's current models, Fable included"
parent: none
covers: [B5]
after: []
assignee: ""
refined: true
hitl: true
risk: medium
estimate: ""
---

# The model list names Anthropic's current models, Fable included

## Description

The AI Model section's "Current models" group offers Claude Opus 5.5, Sonnet 5.5 and Haiku 5.5. Anthropic's current models now also include Claude Fable 5.2, its most capable widely released model, which a site reaches today only through the Custom model ID. After this story the group lists Fable 5.2 first, then the three it lists today; the earlier models, the default model and the cost example stay as they are. Fable 5.2 gets only the request parameters the API accepts for it, so a review run with Fable 5.2 works end to end. The copies of the list (the README, the records, the release notes) say the same as the registry. The owner answered the open questions on 2026-12-10 (Notes, Decisions) and approves the spend before the agent's paid live run on his Local showcase (Notes, hitl).

## Acceptance Criteria

1. **The current models can be chosen, Fable 5.2 first**
   **Given** the Settings → AI tab, on either build
   **When** an Administrator opens the Default Model select, and on Pro an agent's Model select
   **Then** "Current models" lists Claude Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5, in that order, and "Earlier models" lists Opus 4.8, Sonnet 5, Sonnet 4.6 and Haiku 4.5, as today
   **And** Fable 5.2's label calls it the most capable, and Opus 5.5's label no longer says "highest quality"
   **And** each label carries the provider's list price on the day of the build
   **And** one hint under the Default Model select says Fable 5.2 costs more than the other models and can take several minutes to answer
2. **Every request a listed model receives is valid for it**
   **Given** Claude Fable 5.2, at each effort level its select offers
   **When** a command runs with it
   **Then** the request carries only the parameters the provider accepts for it at that effort (Notes, Fable 5.2's request rules), so it never answers 400 because of the request's shape
   **And** every other listed model sends the same request as before
3. **A review with Fable 5.2 succeeds end to end**
   **Given** the built Free zip on the owner's Local showcase, connected to his n8n, with Claude Fable 5.2 as the default model, and the owner's approval of the spend
   **When** the agent runs Review on a showcase post, with the Anthropic key from `.secrets/` (never printed)
   **Then** the review is stored and shown, and the n8n execution shows no 400 and no timeout
   **And** if the Review node times out, the Claude nodes' waits go up (Notes, Decision 5); if Fable 5.2 uses up its output budget and returns no text, the registry gives it its own thinking reserve (Decision 6). Either way the run is repeated once the owner approves the spend again
4. **Saved choices keep working**
   **Given** a site that saved a model the list offered before this story, or no model at all
   **When** a command runs, before and after an Administrator saves Settings
   **Then** a saved model is used as saved, and a site that never chose a model uses Claude Sonnet 5.5
5. **A reply with no text is stored as an error**
   **Given** a Claude reply with HTTP 200 that holds no text block: a refusal (`stop_reason: "refusal"`), or only thinking blocks
   **When** the workflow parses it
   **Then** the run is stored as an error, never as a score, with today's message ("<Agent> Agent returned invalid JSON."; Rewrite: the CONTENT_HTML delimiter message), and the dashboard no longer shows it as processing
6. **The copies of the list agree with the registry**
   **Given** each copy listed in Notes ("places that repeat the list"), and the site's pages under its documentation-drift rule
   **When** each is read after the build
   **Then** each names the same models, prices and default as the registry
   **And** the cost example's figures and their copies stay as they are; only its thinking-reserve sentence (`docs/cost-example.md` L14) adds Fable 5.2 to the models that let the model think, with its own reserve's size if Decision 6 applied
   **And** one release-notes line tells existing sites that Claude Fable 5.2 can be chosen; no model is removed. If Decision 5 raised the waits, a second line tells sites to update the workflow
7. **Tests cover the list and the request shape**
   **Given** the harness sweep
   **When** it runs
   **Then** rows check each listed model's request against the provider's rules, Fable 5.2 included; the select's groups, order, labels and the hint; and the reply with no text block from criterion 5

## Boundaries

- Must not change: the Custom model ID path and its conservative profile (story 123 holds that path). A Custom ID equal to a listed ID already gets that entry's request (`postquality_model_caps()`), so after this story a Custom `claude-fable-5-2` gets the new entry; that is no change to the path.
- Must not change: the per-agent effort, which stays the user's; `anthropic-version: 2023-06-01`; the agent output budgets; the shared thinking reserve (12,000 tokens; Decision 6 adds a reserve for Fable 5.2 only); the request shape of every other listed model.
- Must not change: the default model (Claude Sonnet 5.5), the cost example's figures and `postquality/readme.txt`.
- Must not change: the n8n template, unless the live run times out (Decision 5). Then the Claude nodes' waits go up, the template version goes up with the version handshake, the release notes tell sites to update the workflow, and the dashboard's 3-minute message is in scope.
- Must not change: the Build nodes' fallback model for a payload with no `llm` map. It is a template line, and a change to it would need a version bump.
- Out of scope: other providers (ADR 0009); API version `2026-10-21`; streaming; the provider's server-side fallback and a refusal message read from `stop_reason` (Decision 4); listing more earlier models, such as Fable 5.1 or Opus 5 (Decision 2).
- Owner only: approving the rewritten criteria, the spend before each live run, and the merge. The owner's production site is not walked.

## References

- precedent — `_bmad-output/backlog/story-model-registry-follows-the-provider.md` (story 101) and its plan `_bmad-output/backlog/story-model-registry-follows-the-provider-plan.md`, "Decisions (owner, 2026-11-04)" and "Boundaries & Constraints"
- related — `_bmad-output/backlog/story-claude-fable-5-2-gets-a-usable-result.md` (story 123, filed by `/lcm` 2026-11-11; narrowed to the Custom model ID path, Decision 7)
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
- Decision 1 (owner, 2026-12-10), Fable 5.2's place: first in "Current models", labelled as the most capable; Opus 5.5's "— highest quality" suffix is reworded. Its price shows in the label like every model's, plus one hint under the select saying Fable 5.2 costs more and can take several minutes. No `readme.txt` privacy line.
- Decision 2 (owner, 2026-12-10), the earlier models: the four stay as they are (Opus 4.8, Sonnet 5, Sonnet 4.6, Haiku 4.5). No model is dropped, none is added.
- Decision 3 (owner, 2026-12-10), the default model: stays Claude Sonnet 5.5; the cost example and its copies stay.
- Decision 4 (owner, 2026-12-10), a reply with no text: no change. It stays stored as "<Agent> Agent returned invalid JSON." (Rewrite: the delimiter message); only the harness row is added.
- Decision 5 (owner, 2026-12-10), the waits: decided after the live run. If it passes, the 60–180 s waits stay. If it times out, the Claude nodes' waits go up: a template change, a version bump with the version handshake, and a release-notes line telling sites to update the workflow. The dashboard's 3-minute message is in scope only then.
- Decision 6 (owner, 2026-12-10), if the live run shows Fable 5.2 using up the output budget with no text: a per-model thinking reserve in the registry, set for Fable 5.2 only; the other models keep the shared one.
- Decision 7 (owner, 2026-12-10), story 123: it stays, narrowed to the Custom model ID path; this story covers the listed Fable 5.2.
- Decision 8 (owner, 2026-12-10), the live run: Review only, on the Free build, run by the agent with the key from `.secrets/` (never printed), as story 101's proof was. The owner approves the spend first.
- Decision 9 (owner, 2026-12-10), data retention: the owner's Anthropic organization is not under zero data retention, so the live run can go ahead.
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
  - It requires 30-day data retention: an organization under zero data retention gets 400 (not the owner's, Decision 9).
  - It costs twice Opus 5.5's price.
- Fact (`main`, 2026-12-10): the registry's entry shape fits Fable 5.2 without a new field: thinking by default with no way off, no temperature, effort levels `low` to `max`. With that entry, the param builder sends no thinking key and adds the thinking reserve (12,000 tokens) to the agent's output budget, as it does for Opus 5.5. The workflow sends no prefill and no `tool_choice`. The parse nodes read the first `text` block, so empty thinking blocks are skipped. Decision 6's per-model reserve, if the live run calls for it, is the one new field.
- Fact (`main`, 2026-12-10): `postquality_model_caps()` looks any model ID up in the registry, the Custom one included; only an ID the registry does not list gets the conservative profile.
- Fact: the seven entries checked against the docs read 2026-12-10 show no mismatch:
  - Opus 5.5: thinking cannot be turned off; matches.
  - Sonnet 5.5: the entry sends `between_tools`, never `disabled`, up to `high`; matches.
  - Haiku 5.5: `disabled` up to `high`; matches.
  - Opus 4.8 thinks only when asked; Sonnet 5 thinks by default and accepts `disabled`; Sonnet 4.6 accepts temperature on 2023-06-01 and has no `xhigh`; Haiku 4.5 has no effort. All match.
  - The plugin always sends the agent's effort, so the provider's `medium` default on Opus 5.5 and Haiku 5.5 changes nothing.
  - Every price in the labels matches.
  - The builder repeats this check on the build day.
- Fact (refusal handling today): no template, plugin code or harness reads `stop_reason`. A reply with no text block gives an empty string, so a JSON agent stores "<Agent> Agent returned invalid JSON." and Rewrite stores "could not find CONTENT_HTML delimiter". Both follow the failure contract: the run is stored as an error, not as a score. So criterion 5 already holds for the stored error; this story adds only its harness row (criterion 7). `tests/harness/template-failure-harness.php` tests a refusal written as text, but has no row for an empty `content` or a thinking-only reply.
- Fact (timeouts today):
  - The Claude HTTP nodes wait 120 s for Review, 60 s for Takeaways, Sources and SEO, and 180 s for Audit and Rewrite. All continue on error, so a timeout is stored as an error with n8n's message. A change is a template change (v9 set these values, story 101).
  - The plugin waits only for n8n's receipt (5 s), then for the `/save-review` callback. No server-side sweep fails a run left in processing.
  - The dashboard stops polling after 3 minutes and says "%s is still running in n8n — results will appear when it finishes."
- Fact: places that repeat the list, a model name or a price:
  - Code: the registry and its labels (`postquality/includes/pqm-functions.php`); the select's two optgroups and the " (%s per MTok)" suffix (`postquality/admin/class-pqm-admin.php`, `render_model_options()`); the effort list copied in the sanitizer and in the effort labels.
  - Tests: `tests/harness/model-registry-harness.php` (the exact seven keys, the rules table with prices, the labels, the row saying Fable 5.1 is not listed); `tests/harness/render-matrix-harness.php` (three current and four earlier models, seven "per MTok" options); `tests/harness/sanitize-matrix-harness.php` (earlier IDs as inputs).
  - Docs and records: `README.md` L33 (the feature line naming all seven); `memory/llm-options-architecture.md`, `memory/lifecycle.md`; `n8n/workflow-diagram.md` (the v9 waits, which change only under Decision 5's fallback).
  - Cost: `docs/cost-example.md` L14 says `xhigh`/`max` or Opus 5.5 adds the thinking reserve; Fable 5.2 adds it too.
  - Not lists: `postquality/readme.txt` names only the default model, in its cost FAQ. Jest tests and `src/` name no model.
  - The site: the cost answer in `docs.md` and the home page's cost item follow `docs/cost-example.md` (`_tools/check_cost_copy.py`). The alt text of the AI-tab capture in `features.md` quotes Sonnet 5.5's label and price. Neither the default nor Sonnet 5.5's label changes, so the site likely needs no change; the builder confirms it under the drift rule.
- Fact: `docs/release-notes/unreleased.md` does not exist on `main`; the first change that needs a line re-creates it under `## Upgrading from an earlier version` (`/release` step 3). Story 163 may re-create it first.
- Fact: the cost example depends only on the default model (Sonnet 5.5, measured 2026-11-04). The default stays (Decision 3), so `bin/count-cost-example.py` is not re-run.
- Assumption: `covers` cites B5 ("Maintain the system: tune models"), not UV4, which stories 101 and 123 cite: UV4 is guided activation.
- Assumption: risk medium. The registry feeds the selects, the sanitizer, the admin JS and every request; a wrong rule shows only as a 400 at run time. A revert is clean.
- Assumption: no `after`. Story 163 (refined 2026-12-10, not built) renames the templates' workflow and credential without a version bump, and also changes `tests/harness/render-matrix-harness.php` and `docs/release-notes/unreleased.md`. If Decision 5's fallback brings a template change here, whichever merges second keeps both and carries the bump.
- Assumption: Fable 5.2 at the agents' default efforts (Review and Rewrite `high`, the others `medium`) needs no effort change. The live run confirms it for Review.
- hitl, in order:
  1. Owner: answered Open questions 1–9 on 2026-12-10 (Decisions above). Then approves the rewritten criteria, and `refined` flips (precedent: story 163).
  2. Agent (the build): the registry, the param builder if needed, the hint, the harness rows, the copies and the release-notes line, in a draft pull request; the template only under Decision 5's fallback; the site's copy only if the drift check finds one to change, in its own draft pull request.
  3. Owner: approves the spend. Then the agent runs criterion 3's live run on the Local showcase (Decision 8). A repeat after Decision 5's or 6's fallback needs the owner's approval of the spend again.
  4. Owner: merges.
- Checked 2026-12-10 (`validate.md`, single-ticket checks, a fresh agent): every reference opens, and every fact in Notes matches the code. Three fixes were applied: story 163's state, the missing `unreleased.md`, and criterion 3 following Open question 8. Four suggestions were applied: criterion 2 is scoped to Fable 5.2 and the added models, criterion 4 is split before and after a save, criterion 6 points at the Notes list, and the ID rule has its own line. One was recorded as a Fact: criterion 5 may already hold under Open question 4 (a). One owner question was added (Open question 9).
- Rewritten 2026-12-10 with the owner's answers: the nine open questions became Decisions 1–9, criteria 1–7 state the chosen outcome, and Facts that only served closed options (the dropped-model fact) were removed.
- Decision (owner, 2026-12-10): ticket approved as written (criteria 1–7), refined.
