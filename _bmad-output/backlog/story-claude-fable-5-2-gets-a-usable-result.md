---
id: 123
type: story
title: "A model entered as a Custom model ID gets a usable result from every agent"
parent: none
covers: [UV4]
after: [164]
assignee: ""
refined: false
hitl: true
risk: medium
---

# A model entered as a Custom model ID gets a usable result from every agent

## Description

A site can enter any model as a Custom model ID, for example `claude-fable-5-2` or a model the AI Model section does not list. An ID the registry lists gets that entry's request; any other ID gets the conservative profile: no effort, no thinking key, the plain output budget. That profile may not fit a model that always thinks, which can spend the small budget on thinking and return no text. This story makes sure a site that enters a model as a Custom model ID gets each agent's result. Story 164 lists Claude Fable 5.2, so a Custom `claude-fable-5-2` gets the listed request; what is left here is the unlisted models. The person's part: the owner approves the paid live run that proves it.

## Acceptance Criteria

1. **Every agent returns its result on a Custom model ID**
   **Given** a site whose model is a Custom model ID the registry does not list, of a model that thinks when the request omits the thinking key
   **When** each command runs (Review and Takeaways on the Free build; Sources, SEO, Audit and Rewrite on the Pro build)
   **Then** each stores the agent's result, never "returned no usable result", and no request answers 400, or a live run recorded in the plan shows the plain output budget already suffices
2. **A Custom ID of a listed model gets the listed request**
   **Given** a site whose Custom model ID is `claude-fable-5-2`, after story 164
   **When** a command runs
   **Then** the request is the one the listed Claude Fable 5.2 sends (story 164's registry entry)
3. **The default model stays**
   **Given** a site that never chose a model
   **When** a command runs
   **Then** it uses Claude Sonnet 5.5, as before
4. **Tests cover the request shape**
   **Given** the harness sweep
   **When** it runs
   **Then** harness rows check the request a Custom model ID sends: an unlisted ID, against the parameters the provider documents for it, and `claude-fable-5-2`, against the listed entry's request

## Boundaries

- Must not change: the default model; the registry's list, labels and the request shape of every listed model (story 164 owns the list); the `anthropic-version` the plugin and the workflow send (`2023-06-01`).
- Out of scope: listing a model (story 164); other providers (ADR 0009); moving to API version `2026-10-21` (story 101's Notes).

## References

- related — _bmad-output/backlog/story-the-model-list-names-anthropic-s-current-models-fable-included.md (story 164: lists Claude Fable 5.2)
- decision — docs/adr/0017-life-cycle-management-by-a-recurring-check.md (the models rule)
- source — memory/llm-options-architecture.md (the registry, payload-driven parameters, the thinking rule)
- record — memory/lifecycle.md (AI models row, `/lcm` 2026-11-11)
- related — _bmad-output/backlog/story-model-registry-follows-the-provider.md (story 101: why Fable 5.1 is not listed)
- source — https://platform.claude.com/docs/en/models/overview
- source — https://platform.claude.com/docs/en/about-claude/model-deprecations

## Notes

- Decision: owner, 2026-11-11 — file it from `/lcm`; not on the launch path, it does not block 4.0.0.
- Decision (owner, 2026-12-10): narrowed to the Custom model ID path; the listed Fable 5.2 is story 164.
- Fact (`/lcm`, 2026-11-11, the provider's models overview and deprecations page read that day): Claude Fable 5.2 (`claude-fable-5-2`) is current and generally available: $8 / $40 per million tokens, adaptive thinking always on, default effort `high`, 1M context, 128K output, retirement not sooner than 2027-11-09. Fable 5.1 is now legacy. The seven registry models are all active, none deprecated.
- Fact: the Custom profile sends no effort, no thinking key and no thinking reserve (story 101), and thinking counts against `max_tokens`. The agent options travel in the payload, so a registry change needs no workflow re-import.
- Fact (`main`, 2026-12-10): `postquality_model_caps()` looks any model ID up in the registry, the Custom one included; only an ID the registry does not list gets the conservative profile. A Custom model ID applies to the global default only: a per-agent override must be a registry key (`postquality_effective_model()`).
- Fact (story 164, Decision 2, 2026-12-10): the registry does not list Fable 5.1 or Opus 5, so both still reach the API only as a Custom model ID. Both think by default (`/lcm`, 2026-11-11).
- Assumption: an always-thinking model may spend a small budget (Review: 2,500 tokens) on thinking and return no text. Unverified: settling it takes a paid call. Story 164's live run on the listed Fable 5.2 (which gets the thinking reserve) does not settle it for the Custom profile.
- Assumption: `after: [164]`. Which IDs fall to the conservative profile depends on story 164's registry, and criterion 2 can only be checked once 164 has listed Fable 5.2.
- Open question: which unlisted models criterion 1 must cover: Fable 5.1 and Opus 5 by name, or any model that thinks by default.
- Open question: the live run's key and license follow bug 121's walk (the key from `.secrets/`, never printed; the owner activates and deactivates the license); the owner approves the spend first.
