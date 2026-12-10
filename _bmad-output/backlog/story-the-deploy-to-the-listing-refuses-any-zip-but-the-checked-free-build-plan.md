---
title: 'The deploy to the listing refuses any zip but the checked Free build'
type: 'chore'
ticket: '161'
created: '2026-12-10'
status: done
baseline_revision: 'aad61494d9dce94bd2e073ddd28fa1297715babf'
route: 'full'
route_source: 'auto'
review: 'quick'
review_source: 'pinned'
lenses_ran: ['quick']
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The `wporg` job deploys whatever `postquality-<version>.zip` the published release carries. Nothing ties that zip to the Free build its release run checked. So the full build (premium code), attached by hand, or a zip replaced after publish, would reach the listing, where a tag can never change.

**Approach:** Before any SVN command, the `wporg` job proves the downloaded zip is a checked Free build. Two tests: the premium-code tests rerun on the zip, and a provenance test. The provenance test verifies an artifact attestation that the package job makes for the checked Free build.

**Decisions (owner, 2026-12-10, plan checkpoint):**
- Q1 A, artifact attestations. The package job attests the Free zip right after its digest check and before the upload. The wporg job runs `gh attestation verify` on the downloaded zip with signer workflow `.github/workflows/release.yml` and source ref `refs/heads/main`, on every path. Not chosen: release immutability, alone or beside it.
- Q2 A, 4.0.9's full sha256 pinned in the job as the one release from before this story. A zip that matches it passes without an attestation. It is shown by release run 47839067309's own Free artifact and by GitHub's upload digest, set before publish. Every other version without an attestation is refused. Not chosen: releasing 4.0.10 first.
- Q3 A, the wporg job adds `attestations: read`: a read scope and no write. The package job adds `id-token: write` and `attestations: write`. Rows 12 and 13 follow.
- Token count about 2,300, kept whole: one goal, the size is the Code Map's line references.

## Boundaries & Constraints

**Always:** Every guard the job has today stays and keeps its harness pin (ticket, Boundaries). The new checks run before `apt-get`/`svn ls`, so a version already in the listing passes them first. A refusal fails the job and logs why. The deploy reads the published release's zip on both paths. Every third-party action is pinned by commit. Commits are `ci:`/`test:`/`docs:`/`chore:` (lessons 2026-12-09).

**Never:** Change shipped code (`postquality/`, `src/`), the Freemius upload, the build job's Free build check, or what the release carries. Give the deploy job a write scope or a secret beyond `SVN_PASSWORD`. Let a stub proof reach GitHub's releases or WordPress.org.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Checked Free build, release run | asset = the run's checked Free build | provenance and premium tests pass, logged; job goes on as today | none |
| 4.0.9 by dispatch | asset sha256 `c757b8f9…ab76`, no provenance record | matches the pinned sha256: passes, logged as the pre-attestation release | none |
| Full build attached | zip holds `__premium_only` outside `vendor/` or a template other than `n8n-workflow-free.json` | refused before SVN, in every mode, plan included | `::error::` naming the premium file |
| Replaced after publish | asset ≠ checked build, no premium code | refused before SVN | `::error::` "not the Free build the release run checked" |
| Dispatch, no proof | published release whose zip has no provenance | refused before SVN | same error |
| Already in the listing | version tagged in SVN | new checks run first; then "already in the listing", green | as today |

</frozen-after-approval>

## Code Map

- `.github/workflows/release.yml` -- `wporg` job L453–509. The plan step L469–500: download + unchecked `sha256sum` L481, unzip/ROOT L482, Stable tag L483, first SVN command `svn ls` L489 (after apt-get L488). Insert the new checks after L482, before L483. `needs` L455, `permissions: { contents: read }` L461.
- `.github/workflows/release.yml` -- build job's Free build check L262–307 (inline bash): marker grep L279–282 and template test L288–292 need only the unzipped zip. Reuse those two tests' logic, not the source comparison L293–306, which needs the version's source. `free_sha256` is output L108, computed L309–319, empty on a dispatch.
- `.github/workflows/release.yml` -- package job: digest check `sha256sum -c` L407 (pattern to reuse), publish L416–449 (`--clobber` L439, `--draft=false` L449). An attest step, if chosen, goes right after L407 and before the upload.
- `.github/workflows/release.yml` -- header L43–64 (L47–49 describe the plan step) and the job comment L451–452: update the text.
- `tests/harness/release-header-harness.php` -- Row 12 L340–422: `$guards` exact trimmed lines (L372–384), order check L385–389 (copy for "new checks before `svn ls`"), `needs` substring L347, permissions L351–354. Row 13 L424–622 compares build/scan/package heads and steps line by line (L456–469, L478–496): a package-job change updates it. Header comment L44–69.
- `.claude/skills/release/SKILL.md` -- step 5 (hand publish L23–25) and step 9 (L45–60).
- `memory/delivery-pipeline.md` L95–125 (the wporg section, harness pins L114–119); `docs/distribution.md` § Release order L106–108; `_bmad-output/initiative-post-quality-manager/deferred-work.md` L230–233 (`resolved:`), L242–244 (dispatch of a pre-131 release).
- Facts: v4.0.9's asset has GitHub's upload `digest` `sha256:c757b8f9…4ab76`, updated 14:13:43Z before published 14:13:44Z. Its release run 47839067309's Free artifact holds the same zip; it expires 2027-03-07. The release is not immutable and has no attestation. The repo's release immutability setting is off (read 2026-12-10).

## Tasks & Acceptance

**Execution:**
- [x] `.github/workflows/release.yml` -- package job: the attest step (an `actions/attest` release pinned by commit, subject the checked Free zip) right after the L407 digest check, and its two write scopes; wporg job: `attestations: read`, and in the plan step before L483 the premium-code tests, then `gh attestation verify` (signer workflow, source ref `refs/heads/main`, `--deny-self-hosted-runners`) unless the sha256 equals 4.0.9's pinned one -- criteria 1–4
- [x] `tests/harness/release-header-harness.php` -- pin the new guard lines in Row 12 `$guards`, an order check that they come before `svn ls`, and any `needs`/permissions/Row 13 change; the header comment follows -- criterion 5
- [x] scratchpad stub run (not committed) -- extract the plan step from the committed file; stub `gh` (release view/download from local zips, `attestation verify` passing only for the zip marked attested), `sudo`/`apt-get`/`svn` (log, fail if called); feed the 4.0.9 Free asset, its full artifact, and the Free zip with one file changed; check exits, log lines and that `svn` never ran; record the results in Implementation Notes -- criterion 6
- [x] records -- workflow header + job comment, `/release` steps 5 and 9, `memory/delivery-pipeline.md`, `docs/distribution.md` § Release order, `deferred-work.md` `resolved:` lines -- ticket, Records at done

**Acceptance Criteria:**
- Given the merged change, when the owner approves a dispatch for 4.0.9 with the dry-run box ticked, then the job is green, commits nothing, and its log shows each new check passing (criterion 7).
- Given the harness, when any new guard line is removed, loosened or moved after `svn ls`, then it fails.

## Implementation Notes

- 2026-12-10, planning: `bmad-build` rendered and followed by hand from the workspace root (workspace CLAUDE.md, 2026-10-16). Step 02's investigation ran in two Opus subagents (the workflow, harness and stub recipe; GitHub's immutable releases, attestations and asset digests, read 2026-12-10). The owner answered Q1 A, Q2 A, Q3 A, kept the plan whole, and chose to stop at `ready-for-dev` and `/clear` before implementation (Approve and stop). Implementation resumes in a fresh session at step 03, with the implementer on Opus.
- 2026-12-10, step 03 (implementer subagent on Opus, from the plan alone; `context:` is empty). Built as planned, commit `8e830a9` (`ci(release)`) for the workflow and the harness, a `docs:` commit for the records.
  - **Facts read before building.** The repository is public, so artifact attestations need no Enterprise plan. v4.0.9's asset `digest` is `sha256:c757b8f93a73cb595fe9ceec7d6f7f2c0b45af595be1b4c27b1ed60232d4ab76` (GitHub API); the asset downloaded with `gh release download` and release run 47839067309's `postquality-4.0.9-free.zip` artifact both hash to it, and the run's full artifact `postquality-4.0.9.zip` to `ee844364…3ff6`. `actions/attest` latest is v4.2.2, tag commit `1e69f48acb82d1966a394da916b4c1698aa569d6`: with `subject-path` and no predicate input it makes SLSA build provenance, which is `gh attestation verify`'s default `--predicate-type`; it needs `id-token: write` and `attestations: write` (its README; `artifact-metadata` only for storage records, which need `push-to-registry`). `gh attestation verify --help` (2.95.0) lists `--repo`, `--signer-workflow`, `--source-ref` and `--deny-self-hosted-runners`.
  - **Choices inside the plan.** The 4.0.9 bypass requires `V` = `4.0.9` as well as the sha256, so those bytes cannot stand for another version. The premium grep runs over the whole unzipped tree (a second root is searched too) and treats grep's own error (exit 2) as a failure, not a pass (`|| [ $? = 1 ]`, checked under `set -euo pipefail`). A missing `templates/` reads as "nothing" and is refused. The existing L481 `sha256sum` log line is kept as it was. The harness pins story 161's block whole (15 lines, its two comment lines included), directly after the unzip line and ending before `apt-get`, itself before `svn ls`; Row 13's package head gets the two write scopes, five steps, and the attest step pinned whole between the digest check and the publish step.
  - **Harness mutations** (scratch copies of `release.yml`, restored after): dropping the premium refusal line, removing `--source-ref refs/heads/main`, dropping `[ "$V" = 4.0.9 ] &&`, moving the block after `svn ls`, dropping the attest step, and `attestations: write` on the wporg job each turn the harness red (1 to 3 failures each); the restored file is 114/114.
  - **Stub run (criterion 6, scratchpad, not committed).** The plan step's `run:` was extracted from the committed `release.yml` (`git show HEAD:`, parsed as YAML) and run in Git Bash with stubs on `PATH`: `gh` (`release view` answers `false`, `release download` copies the case's zip, `attestation verify` passes only when the file's sha256 is the one marked attested and logs its arguments), and `sudo`, `apt-get`, `svn` that log and exit 97. Event dispatch, dry-run ticked, no password. Results:
    1. 4.0.9 release asset, `SLUG=postquality`: both checks logged as passing ("holds no premium code", "has the sha256 pinned for 4.0.9 … no attestation needed", no `gh attestation` call), then the first SVN-side command, `sudo apt-get`, ran and the stub stopped it (exit 97): the checks ran before it.
    2. The same asset with `SLUG` empty: exit 0, mode plan, eight files staged, no SVN-side command.
    3. The run's full build as `postquality-4.0.9.zip`, with the slug and in plan mode: exit 1, "::error::premium code in postquality-4.0.9.zip, so it is not a Free build: …/postquality/admin/class-pqm-admin.php …", no SVN-side command.
    4. The Free asset plus `templates/n8n-workflow.json`: exit 1, "::error::premium template in postquality-4.0.9.zip: its templates/ holds n8n-workflow-free.json n8n-workflow.json, …", no SVN-side command.
    5. The Free asset with `postquality.php` changed (no premium code), unattested: premium tests pass, `gh attestation verify … --repo vincentheimann/postquality-plugin --signer-workflow vincentheimann/postquality-plugin/.github/workflows/release.yml --source-ref refs/heads/main --deny-self-hosted-runners` refuses, exit 1, "::error::postquality-4.0.9.zip is not the Free build the release run checked: no attestation … for sha256 3c3afb4c…898f", no SVN-side command.
    6. That changed zip marked attested, plan mode: "is the Free build its release run checked: attested by release.yml on refs/heads/main", exit 0 (the release-run path).
    7. The 4.0.9 bytes dispatched as `v4.0.10`: the pinned sha256 does not apply, the attestation check refuses, exit 1, no SVN-side command.
  - **Left for after the merge.** Criterion 7 (the owner's dry-run dispatch of 4.0.9) and the first real `actions/attest` and `gh attestation verify` on a runner, at the next release: unverified until then are the attest step's run with the job's token and `gh attestation verify` reaching GitHub's attestations API and Sigstore's trust root with the wporg job's `attestations: read` token.
- 2026-12-10, steps 04–05 (session model): the Quick lens (pinned) ran on Opus; two patches (Review Triage Log rows 1–2) went back to the same implementer, commit `e5fec40edab8d5625674e512ced39c630682f0de`; the release harness 114/114 and every harness green after it. Nothing deferred. Criterion 7 (the owner's dry-run dispatch of 4.0.9) stays for after the merge.
- 2026-12-10, criterion 7 (after #91 merged, main 68d65b811c117ba6635456b2057bb5766355fda7): the owner dispatched Release with `wporg_version` 4.0.9, dry-run ticked, and approved it; run 48515213587 green. The wporg job logged the sha256 `c757b8f9…4ab76`, "postquality-4.0.9.zip holds no premium code: …", "postquality-4.0.9.zip has the sha256 pinned for 4.0.9, the one release from before attestations: no attestation needed", then "v4.0.9, slug 'postquality', mode dry-run, build postquality/, …" and the deploy action's "Dry run: Files not committed." The attestation path first runs for real at the next release. Story 161 done on the owner's word the same day.

## Plan Change Log

## Review Triage Log

Quick lens (Opus, the session model), 2026-12-10, one pass, no loopback.

| # | Location | Finding | Verdict | Evidence | Route |
|---|---|---|---|---|---|
| 1 | `release.yml` wporg plan step, the `gh attestation verify` `else`; `/release` step 9 | Any non-zero exit of `gh attestation verify` (API, network, trust-root fetch, token scope) is logged as "not the Free build the release run checked", and step 9 forbids the re-run that would tell it from a missing attestation | medium | Read: the `elif`/`else` takes every non-zero exit; step 9 said "never re-run it hoping it passes". Fail-closed is right (no SVN command runs); the harm is a false tampering report and a blocked re-run. The error line stays (frozen matrix, harness pin) | patch: step 9 reads gh's own lines first, re-runs the job once on an infrastructure error, reports to the owner otherwise |
| 2 | `tests/harness/release-header-harness.php` ~L605, the package-job comment | Still lists four steps; the checks pin five with the attest step | low | Read: the comment names the digest then the publish step; the header comment and the check messages were updated | patch: comment names the attestation |
| 3 | Acceptance criterion 1 (criterion 7) | The dry-run dispatch of 4.0.9 has not run | false | By design: the plan's Verification lists it as a manual check after the merge; it cannot run before | rejected |

## Design Notes

The premium tests answer criterion 1 alone, with no record, on any path. They cannot answer criterion 2: a replaced zip without premium code passes them. The provenance test answers criteria 2 and 3. The same-run comparison with `free_sha256` cannot serve a dispatch (empty there), so it is not the main means. Attestation (Q1 A) covers both paths with one check and outlives the 90-day artifacts. Write access could still forge one from another workflow file or branch. `--signer-workflow …/release.yml --source-ref refs/heads/main` limits that to who can push to `main`. Skipped: a SLSA level 3 trusted builder. Add it when more than one person has write access.

## Verification

**Commands:**
- `php tests/harness/release-header-harness.php` -- expected: all pass, the new Row 12/13 cases included
- `for f in tests/harness/*.php; do php "$f" || echo FAIL $f; done` -- expected: no FAIL
- the scratchpad stub run -- expected: the Free asset passes; the full build and the changed copy are refused before any `svn`, each with its reason

**Manual checks (if no CLI):**
- criterion 7: after the merge, a dispatch for 4.0.9 (dry-run ticked), approved by the owner; the agent reads the log (each new check's line, mode dry-run, nothing committed)
