---
title: 'The n8n names read PostQuality'
type: 'feature'
ticket: 163
created: '2026-12-10'
status: done
route: 'full'
route_source: 'auto'
review: 'quick'
review_source: 'pinned'
lenses_ran: ['quick']
review_loop_iteration: 0
baseline_revision: '897224d0ff9cb10eb05a6c84d96ac048f82e2bf9'
context:
  - '{project-root}/docs/brand.md'
  - '{project-root}/memory/n8n-provisioning.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Story 154 renamed the plugin PostQuality but kept "Post Quality", with a space, in the names the plugin gives its n8n objects (workflow "Post Quality — <host>", webhook credential "Post Quality webhook - <host>") and in the sentences naming them; the owner decided on 2026-12-10 that they read PostQuality too.

**Approach:** Rename both names in the Pro template (re-derive the Free one) and in `PostQuality_N8n::credential_names()` together, rename the two copy sites, and close the Row 11 allowlist so the guard fails on any "Post Quality" in shipped code. New setups get the new names; existing setups keep theirs because the plugin finds its objects by id and Update keeps n8n's names (Entry 9, D2). No template version bump (stays 11).

## Boundaries & Constraints

**Always:** Templates and `credential_names()` change in the same commit (a mismatch fails every setup and Update with `pqm_template_link`). Objects are found by stored id; the adoption by webhook path and node position; the leftovers search by the name stored with the leftovers. Owner decisions of 2026-12-10 (ticket Notes): option (d) existing setups keep their names, no bump, one release-notes line, ADR 0019 gets a dated note only.

**Never:** Rename an existing n8n object from code; bump `POSTQUALITY_WORKFLOW_VERSION`; touch the `pqm`/`PQM` names, the production URL, the webhook path, the token, "Anthropic - Claude", "WordPress - <host>"; add or change a node or prompt; touch the website, `package.json` name or the initiative folder.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| New setup, Pro and Free | no setup, API provisioning | workflow "PostQuality — <host>", credential "PostQuality webhook - <host>", every node linked, ping passes | No error expected |
| Downloaded file + by-hand steps | n8n Workflow page, either build | file and every step name "PostQuality webhook - <host>" | No error expected |
| Update on a pre-rename setup | n8n holds "Post Quality — <host>" + "Post Quality webhook - <host>" | Update links nodes by stored id, keeps both old names, same production URL | No error expected |
| Pre-rename setup, no Update | version 11 reported | page does not call it outdated; review, ping, token rotation work by id | No error expected |
| Pre-rename leftovers record | `postquality_n8n_leftovers` stores name "Post Quality — <host>" | the next setup still finds and removes that workflow by its stored name | leftovers message names "PostQuality" |
| Guard | any "Post Quality" in `postquality/` or `src/` | Row 11 fails | names file and line |

</frozen-after-approval>

## Code Map

- `postquality/templates/n8n-workflow.json` L2 (workflow `name`), L23 (Webhook Trigger credential `name`) -- the Pro template; edit, then `php bin/derive-free-template.php` writes `n8n-workflow-free.json` (L2, L23). `template-guard-harness.php` L279–304 checks the two stay in sync.
- `postquality/includes/class-pqm-n8n.php` L1072–1074 `credential_names()` -- webhook entry to "PostQuality webhook - ". Callers: `provision()` L973, `wordpress_credential__premium_only()` L1170, `update_workflow()` L1574 (`$carried` keeps n8n's names, L1111; workflow name kept L1585), admin `render_workflow_file()` L2039 and `render_wordpress_credential__premium_only()` L2142. `linked_template()` L1097–1124 matches template credential names to these keys. Do not change.
- `class-pqm-n8n.php` L1416 -- leftovers message: "remove the PostQuality workflow and credentials in n8n by hand". `orphan_id()` L1247–1268 and the stored record L1016 / L1295–1298: do not change.
- `postquality/admin/class-pqm-admin.php` L2050, L2059 -- translators examples to "PostQuality webhook - example.com".
- `tests/harness/release-header-harness.php` L41–43, L324–343 -- Row 11: drop `$kept_n8n_names` and its `str_replace`; comment, echo and label say no "Post Quality" ships at all.
- `tests/harness/lib/n8n-world.php` -- template-following constants become PostQuality: L316 (WIRED keys), L465 `WF_NAME`, L466 `NAME_READ` (`PostQuality%20%E2%80%94%20example.com`), L580, L587. Keep old (n8n-stored, pre-rename): L313 `WEBHOOK_CRED` name, L346 `stored_workflow()` name; add an old-name constant for a pre-rename orphan record.
- Harness lines that follow the template (to PostQuality): adoption L44, 48, 234, 242, 300; managed L260; provisioning L65, 74, 79, 407, the key at L508; free-build L395, 425, 441, 445, 459, 485, 548, 620, 624; render-matrix L523, 568, 575, 624, 641; rest-reviews L362. Keep managed L243, L245, L333 asserting the old carried names (criterion 3).
- `tests/js/workflow-file-copy.test.js` L43, L139 -- fixture text; rename (no logic depends on it).
- Records: `docs/brand.md` L132 row and L141 rule; `memory/naming.md` L10; `memory/n8n-provisioning.md` L10 findings line; `n8n/workflow-diagram.md` L37; `docs/adr/0019-*.md` dated note after L29; `docs/release-notes/unreleased.md` one entry under `## Upgrading from an earlier version`.

## Tasks & Acceptance

**Execution:**
- [x] `postquality/templates/n8n-workflow.json` -- rename L2 and L23; run `php bin/derive-free-template.php` -- new setups' names, Free in sync.
- [x] `postquality/includes/class-pqm-n8n.php` -- `credential_names()` webhook name; L1416 message -- must match the template.
- [x] `postquality/admin/class-pqm-admin.php` -- two translators comments.
- [x] `tests/harness/release-header-harness.php` -- close Row 11's allowlist -- AC4.
- [x] `tests/harness/lib/n8n-world.php` + the six harnesses + the JS test -- template-following lines to PostQuality; n8n-stored fixtures stay "Post Quality"; add in `n8n-managed-harness.php` (or extend the existing D2 rows) a pre-rename setup's Update that asserts both old names kept and nodes linked by id; add in `n8n-provisioning-harness.php` a pre-rename leftovers record found and removed by its stored old name -- matrix rows 3 and 5.
- [x] Records listed in the Code Map -- brand rule says "Post Quality" ships nowhere; naming memory; findings line notes the story 163 rename (old setups keep the old names); diagram; ADR 0019 note "*Amended 2026-12-10 (owner, story 163): the n8n workflow and webhook credential names read PostQuality for new setups; existing setups keep theirs.*"; release-notes entry: new setups name the workflow and the webhook credential PostQuality, existing setups keep their names, nothing to do.

**Acceptance Criteria:**
- Given both builds, when the guard runs, then it finds no "Post Quality" in `postquality/` or `src/`, and it fails on a planted one.
- Given the built zip on the owner's Local showcase with his n8n, when the existing setup runs a review and then a fresh setup runs, then the old objects keep "Post Quality" names, the fresh ones read "PostQuality — <host>" / "PostQuality webhook - <host>", and a review lands through each (owner walk, criterion 6).

## Implementation Notes

- 2026-12-10 (implementer): built as the Code Map says. Kept "Post Quality" in the fixtures that play what n8n holds or answers: `n8n-world.php` `WEBHOOK_CRED`, `stored_workflow()`, `PATCHED`, `UPDATED` (the last two were not in the Code Map and are n8n answers), and `n8n-managed-harness.php` `$name_only` (an arbitrary body for the world's publish check, no assertion on its name). Added `OLD_WF_NAME` / `OLD_NAME_READ` to `n8n-world.php`. Matrix row 3: a new check after the D2 name row in `n8n-managed-harness.php`. Matrix row 5: a new row after the bug 112 "found" row in `n8n-provisioning-harness.php`. Row 11 checked by planting "Post Quality" back into `credential_names()`: the guard failed and named `class-pqm-n8n.php:1073`; restored after.

- 2026-12-10, Local walk (showcase, owner's clicks through Claude in Chrome, the build swapped by the coordinator with WP-CLI): the released 4.0.9 Free set n8n up as `Post Quality — post-quality-showcase.local` and `Post Quality webhook - post-quality-showcase.local`; main's Free build installed in place over it kept both names, the stored map and the template version 11, and Test again ran in n8n's executions. After Start over (removed in n8n), a fresh setup on main created `PostQuality — post-quality-showcase.local`, `PostQuality webhook - post-quality-showcase.local` and `Anthropic - Claude`, its ping in n8n's executions. A review landing could not be shown: n8n cannot call a .local site back (the test reports it); the round trip is the post-release check on the owner's production site. `debug.log` clean. Owner's done word the same day.

## Plan Change Log

## Review Triage Log

- 2026-12-10, pass 1 (quick lens, Opus, loop 0): high 0, medium 2, low 1, false 1, maybe-false 0. No bug in shipped code; three routed to patch (records and one fixture, direct corrections), one rejected.
  - medium, patch: `memory/llm-options-architecture.md` L25 still named the template's credential `Post Quality webhook - __PQM_SITE_HOST__` (verified by grep; the ticket References it, the Code Map missed it). Renamed with an "until story 163" note.
  - medium, patch: `memory/MEMORY.md` L19 index line said "n8n names kept "Post Quality"" while `naming.md` now says the opposite (verified). Rewritten.
  - low, patch: `n8n-provisioning-harness.php` `$late`: a post-rename orphan listed under `WF_NAME` carried the old webhook credential name, a state no setup produces; no assertion reads it (verified). Value renamed.
  - false: `docs/brand.md` L132 "Use" column reads "Short form, one word". Row 123, the short-form row, uses that same wording in its "Use" column and gives **PostQuality** under Example, as the new row does; no change.

## Design Notes

The template's credential names are only role keys for `linked_template()`; an Update links by stored id under the name n8n carries (`$carried`), so an old setup never meets the new name except in a re-downloaded file for a by-hand setup (ticket Notes, accepted). Skipped: ADR 0010 L12 keeps its 2026 wording as history — add a note if it is ever read as current.

## Verification

**Commands:**
- `for f in tests/harness/*.php; do php "$f" || break; done` -- expected: all pass
- `npm run test:unit && npm run lint:js && npm run build` -- expected: green
- `php -l` each touched PHP file -- expected: clean
- `grep -rn "Post Quality" postquality src` -- expected: no output

**Manual checks (if no CLI):**
- Local showcase walk (`docs/local-verification.md`), criterion 6: the existing setup reviews after the upgrade; a fresh setup (Start over, set up again) shows the PostQuality names in n8n and a review lands.
