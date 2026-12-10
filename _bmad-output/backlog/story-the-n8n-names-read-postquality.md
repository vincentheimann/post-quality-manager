---
id: 163
type: story
title: "The n8n names read PostQuality"
parent: none
covers: [UV7]
after: []
assignee: ""
refined: false
hitl: true
risk: medium
estimate: ""
---

# The n8n names read PostQuality

## Description

Story 154 renamed the plugin PostQuality but kept "Post Quality", with a space, in the names the plugin gives its objects in n8n: the workflow "Post Quality — <host>" and the webhook credential "Post Quality webhook - <host>", and in the sentences that name them. After this story every name and sentence the plugin ships says "PostQuality", on both builds, and nothing that already runs breaks. The one exception: the old names, if Update workflow must recognise them (Open question 1 (b) or (c)). What happens to the names in an n8n set up before this story is the owner's choice (Open questions 1 and 2). The owner answers the open questions at the plan checkpoint, walks the result on his Local showcase against his n8n, and merges (Notes, hitl).

## Acceptance Criteria

1. **A new setup gets the PostQuality names**
   **Given** a site with no n8n setup, on either build
   **When** an administrator sets up the workflow through the n8n API
   **Then** n8n holds a workflow named "PostQuality — <site host>" and a webhook credential named "PostQuality webhook - <site host>", every node is linked to its credential, and the test ping passes
2. **The downloaded workflow and the set-up-by-hand steps name the same credential**
   **Given** the n8n Workflow page on either build
   **When** an administrator downloads the workflow file and reads the steps for setting it up by hand
   **Then** the file's workflow and webhook credential carry the PostQuality names, and every step that names the webhook credential names it the same way
3. **A site set up before this story keeps working, its names as the owner chose**
   **Given** a site whose n8n setup was made before this story, by the plugin or adopted
   **When** the site runs a review, a test ping, a token rotation, and Update workflow whenever the page offers it
   **Then** each works as before, linked to the same workflow and credentials, with the same production URL
   **And** the names in n8n are the ones Open question 1 settles, while a name a person chose (an adopted workflow's, a credential a person named) never changes
4. **The shipped plugin never says "Post Quality"**
   **Given** both builds, the guard that scans the shipped code for the old spelling, and the copy that the translators read
   **When** the guard runs
   **Then** it finds no "Post Quality" with a space, except the old names Update workflow recognises when Open question 1 picks (b) or (c), and it fails on any new one
5. **Existing sites are told what they will meet**
   **Given** the next release's notes
   **When** an owner of an existing site reads them
   **Then** they say what changes in n8n for a site set up before, per Open questions 1 to 3, or Open question 3 records the owner's decision that no line is needed
6. **Shown on a real n8n**
   **Given** the built zip on the owner's Local showcase, connected to his n8n
   **When** a fresh setup runs, and the existing setup takes the path Open question 1 chose
   **Then** n8n shows the names as decided and a review lands on the site

## Boundaries

- Must not change: how the plugin finds its n8n objects: by the ids the setup stored, the webhook path for an adoption, never by name. The production URL, the webhook path and the token. The `pqm` names AGENTS.md and the copy rules keep (`X-PQM-Token`, the placeholders, the node ids, `pqm-execute-`). The other credential names ("Anthropic - Claude", "WordPress - <host>").
- Must not change: an earlier failed setup's leftovers are still found and removed after the upgrade (the lookup uses the name stored with the leftovers).
- Must not change: the template's behaviour; this story renames, it adds no node and changes no prompt.
- Out of scope: the names the owner gave his n8n objects by hand; the website (no page names these objects); the npm package name and the BMad initiative's name, which keep `post-quality-manager` (story 154).
- Owner only: the answers to the open questions, the walk's approval and the merge. The owner's production site is not walked unless Open question 1 picks (d).

## References

- decision — `_bmad-output/backlog/story-the-plugin-is-renamed-postquality-content-review-manager-plan.md`, Open Questions item 4 (L576) and Implementation Notes, build session 2, the Row 11 deviation (L255)
- copy rules — `docs/brand.md`, the "Kept as they are (owner, 2026-12-07, story 154)" row (L132) and the rule "One word: PostQuality" (L141)
- records — `memory/n8n-provisioning.md`, the Entry 9 line (Update workflow: D2 keeps the workflow's and the credentials' names) and the Story 76 line (Update asks first on an adopted workflow)
- records — `memory/llm-options-architecture.md`, "Version handshake" (when the template version is bumped)
- records — `memory/naming.md` (where "Post Quality" still survives)
- decision — `docs/adr/0019-plugin-renamed-after-directory-review.md`, § Decision ("What keeps its name")
- decision — `docs/adr/0015-plugin-provisions-n8n-via-public-api.md`
- process — `AGENTS.md`, Definition of Done (the release-notes line); `.claude/skills/release/SKILL.md`, step 3 (`docs/release-notes/unreleased.md`)
- requirements — `docs/user-paths.md`, the UV table's row 7 (Distribution)

## Notes

- Decision (owner, 2026-12-10): the n8n names become "PostQuality". This supersedes story 154's Decision 4 (owner, 2026-12-07: names unchanged, no template bump, "a follow-up ticket only if the owner wants n8n to show PostQuality").
- Fact (`main`, 2026-12-10), where "Post Quality" still ships: both templates' workflow name and webhook credential name; `PostQuality_N8n::credential_names()` in `postquality/includes/class-pqm-n8n.php` (L1066), which provisioning, Update workflow and the n8n Workflow page read; the leftovers message in the same file (L1410, "remove the Post Quality workflow and credentials in n8n by hand"); two translators comments in `postquality/admin/class-pqm-admin.php` (L1999, L2008). Records and guards: `tests/harness/release-header-harness.php` Row 11's allowlist, `docs/brand.md` L132 and L141, `memory/naming.md`, `n8n/workflow-diagram.md` L37. Tests that carry the old names: `tests/harness/lib/n8n-world.php`, the three n8n harnesses (`n8n-adoption`, `n8n-managed`, `n8n-provisioning`), `free-build-harness.php`, `render-matrix-harness.php`, `rest-reviews-harness.php`, `tests/js/workflow-file-copy.test.js`. After the Pro template changes, `php bin/derive-free-template.php` writes the Free one.
- Fact: the plugin finds its n8n objects by id. The setup map stores the workflow id and one credential id per role. Update workflow reads and writes that workflow by id; token rotation changes the credential's data by id and sends no name; an adoption finds the workflow by the webhook path and its credentials by the ids on its nodes. The template's credential names only tie each node to a role, so the templates and `credential_names()` must change together: when they differ, every setup and every Update fails with "The workflow template names a credential the setup does not create".
- Fact: Update workflow keeps the workflow's own name and the names n8n shows for its credentials (`memory/n8n-provisioning.md`, Entry 9, D2). Today an Update leaves the old names in n8n. It never renames a credential; nothing in the plugin does. The one lookup by name is the leftovers search after a setup that got no answer (bug 112); it uses the name stored with the leftovers, so a record from before the rename still matches.
- Fact: the version handshake. The template's workflow reports version 11 (`POSTQUALITY_WORKFLOW_VERSION`). The version is bumped only when the template changes in a way that needs a re-import (`memory/llm-options-architecture.md`). A bump makes the n8n Workflow page call the workflow outdated and offer Update workflow on a site the plugin manages (with a confirmation first on an adopted one, story 76), a re-import on one set up by hand. A name change alone needs no re-import.
- Fact: a site set up by hand that downloads the file again after this story is told to pick "PostQuality webhook - <host>", while its n8n holds "Post Quality webhook - <host>". That is the one place an existing site meets the change without a bump.
- Fact: the only existing setups are the owner's production site and his Local showcase (first public release 4.0.9, 2026-12-10); no other user has one.
- Open question 1 (the owner decides at the plan checkpoint): what happens to the names in an n8n set up before this story. (a) Nothing: only new setups and downloaded files get the new names; existing n8n objects keep "Post Quality" for good, and `docs/brand.md` says so. (b) Update workflow renames the workflow when the plugin created it (`wizard_created`) and its name is still the old "Post Quality — <host>"; this narrows D2 for that case, since the update already sends a name; the credential keeps its old name. The update notice's sentence that the name stays ("its credentials, webhook path and name stay") changes with it. (c) As (b), and the webhook credential is renamed too, through n8n's credential update, only while it still carries the old name "Post Quality webhook - <host>" (a person may have renamed it). Unverified: whether n8n's public API accepts a name in that update; read n8n's API docs and source, with the version the owner runs, before proposing it (AGENTS.md, Known pitfalls). (d) No code for it: the owner renames the objects in his two n8n setups by hand, the same as (a) for any other site. (b) and (c) take effect only when the page offers Update workflow, so they depend on Open question 2.
- Open question 2 (the owner decides at the plan checkpoint): bump the template version, 11 to 12. (a) No bump: the change needs no re-import; existing sites see no notice, and the renaming of Open question 1 (b) or (c) waits for the next bump another story makes. (b) Bump: every existing site is told its workflow is outdated and offered Update workflow, or a re-import when set up by hand; this is worth it only with Open question 1 (b) or (c), since an Update otherwise changes nothing a user sees. A bump also needs the version in the template's two stamps and its own release-notes line.
- Open question 3 (the owner decides at the plan checkpoint): a line in `docs/release-notes/unreleased.md` (it does not exist on `main` now; the first line re-creates it under `## Upgrading from an earlier version`, `/release` step 3). (a) One line: new setups and downloaded files name the workflow and the webhook credential PostQuality; an existing setup keeps its names, or Update workflow renames them, per Open question 1; a site set up by hand that re-imports picks its existing webhook credential, whatever its name. (b) No line, if the owner judges no site meets the change. AGENTS.md's Definition of Done points to (a), because of the site set up by hand.
- Open question 4 (the owner decides at the plan checkpoint): ADR 0019 lists the n8n names among what keeps its name. ADRs are superseded, never rewritten. (a) `docs/brand.md` and `memory/naming.md` record the change, and ADR 0019 stays as the decision of 2026-12-07. (b) `/adr` records a short ADR that supersedes that one line.
- Assumption (collision check, 2026-12-10): no open ticket or pull request changes these names. Story 119 changes the template only if its proof finds a break, with a bump; whichever merges second keeps both. Bugs 143, 144 and 147 change copy on the n8n Workflow page, not these names.
- Assumption: risk medium. The change touches the linking that every setup and every Update share; a mismatch fails them all, and the harnesses catch it. A revert is clean, but objects already created in n8n under the new names stay.
- Assumption (validation, 2026-12-10): criteria 3, 5 and 6 depend on the open questions; the plan checkpoint rewrites them with the chosen names and outcomes, so each is false before the build and observable after.
- Assumption: no `after`. Story 154 is done and nothing else this story needs is open.
- hitl, in order:
  1. Owner: answers Open questions 1 to 4 at the plan checkpoint.
  2. Agent (the build): the code, the templates, the harnesses and tests, the records (`docs/brand.md`, `memory/naming.md`, `n8n/workflow-diagram.md`, the release-notes line if chosen), in a draft pull request; the Local walk's setup on the showcase.
  3. Owner: approves the walk of criterion 6 on the Local showcase against his n8n (a fresh setup, then the existing setup's path), then merges. The production site is changed only by the owner, by hand, if Open question 1 picks (d).
- Checked 2026-12-10 (`validate.md`, single-ticket checks, a fresh agent): every reference opens and every fact in Notes matches the code. Two fixes applied (the harness count, the kept `pqm` names' source); four suggestions applied (criterion 4's exception under Open question 1 (b) or (c), the update notice's sentence under (b), (c)'s guard on a renamed credential, no file names in Boundaries); one recorded as an Assumption (criteria 3, 5 and 6 rewritten at the plan checkpoint).
