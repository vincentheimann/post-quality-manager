---
id: 156
type: story
title: "The GitHub repository, the workspace and the plugin's clone carry the PostQuality name"
parent: none
covers: [O9]
after: [154]
assignee: ""
refined: false
hitl: true
risk: medium
estimate: ""
---

# The GitHub repository, the workspace and the plugin's clone carry the PostQuality name

## Description

Story 154 renamed the plugin PostQuality, but kept the old name for the GitHub repository and for the folders on disk. This chore renames all three: the GitHub repository `vincentheimann/post-quality-manager` becomes `vincentheimann/postquality-plugin`, the workspace folder `C:\Git\Post Quality` becomes `C:\Git\PostQuality`, and the plugin's clone `post-quality-manager\` becomes `postquality-plugin\`, so the plugin sits in `C:\Git\PostQuality\postquality-plugin\postquality\`. In this ticket, "the new address" is https://github.com/vincentheimann/postquality-plugin. The agent changes the records and links in this repository and in postquality.com. The owner renames the repository on GitHub, merges both pull requests and renames the two folders; the coordinating session changes the allow rules and the clone's `origin`; the owner, or a session started outside the workspace, moves what is keyed to the old paths (Notes, hitl steps 2 to 7).

## Acceptance Criteria

1. **The repository answers at the new address, and every old link still works**
   **Given** the GitHub repository after the owner renames it
   **When** someone opens, clones, fetches or pushes to the old address, or follows an old link to its releases, its issues or its security policy
   **Then** GitHub serves the same repository at the new address, with its settings, secrets, protection rules, pull requests and releases
   **And** the three links the 4.0.9 zip ships (Notes) still reach their pages
2. **Agents' commands name the new address**
   **Given** the repository's instructions after the merge: AGENTS.md, the build override, the `lcm` skill and the local-verification memory
   **When** an agent pushes a branch, opens a pull request, reads a pull request's checks or a run's log, or downloads a release exactly as they say
   **Then** each command names the new address, the push and the pull request's creation run without a permission prompt under the owner's allow rules, as they do today, and the plugin clone's `origin` fetches from the new address
   **And** no instruction outside the records that are history tells an agent to use the old address
3. **Links and records name the new address and the new folders**
   **Given** README, the issue template's security link, the support policy, the data sheet's Repository row, the naming canon's row of kept names, AGENTS.md's managed-block note, the release-header harness's comments, and the memory files on naming, the delivery pipeline, the workspace layout and the BMad setup, with the MEMORY index
   **When** a reader follows a link to the repository, or reads where it lives on GitHub and on disk
   **Then** each link names the new address, each record names the new address or the new folders with the owner's decision of 2026-12-08, and no record outside history says the repository or its folder keeps the old name
   **And** `memory/naming.md` says that no repository on the account may take the old name again (Notes, Risk)
   **And** ADR 0019's list of what keeps its name carries a dated amendment: the repository and its clone's folder were renamed on the owner's decision of 2026-12-08; the ADR's original text stays as written
4. **Work starts from the renamed workspace**
   **Given** the workspace at `C:\Git\PostQuality`, holding `postquality-plugin\`, `postquality.com\` and the archive clone
   **When** the owner starts a Claude session from the workspace root
   **Then** the session finds its project memory and its earlier history, the session-start ritual runs from inside `postquality-plugin\`, and the workspace's CLAUDE.md and README name the new folders
   **And** the helpers in the workspace's `.secrets\` folder and the scripts that read `../.secrets/` find their files without a path given at run time
5. **The site's links use the new address**
   **Given** postquality.com after its own pull request, which follows the plugin's
   **When** a visitor uses the Download buttons on the home and docs pages, or a GitHub link on the support page
   **Then** each link names the new address, and the support page still matches `docs/policies/support.md`
6. **The site's cost-copy check finds its files on its defaults**
   **Given** the site's clone and the plugin's clone side by side in the renamed workspace
   **When** the site's cost-copy check runs with no arguments
   **Then** it reads the plugin's cost example and readme from `postquality-plugin\`, the readme at `postquality\readme.txt` inside it, and compares them with the site's copy, with no missing-file error
   **And** the check's own description and the site README's drift note name the same paths

## Boundaries

- Must not change: the shipped plugin. No file in `postquality/` or `src/` changes, so the three links the 4.0.9 zip ships keep the old address until the next release, together with the unit test that asserts the issues link and the release-header harness's exemption of the old address, whose comments alone change (Notes, Decision).
- Must not change: the plugin's slug, text domain and its folder `postquality/` inside the repository; the `package.json` name, to which release-please's branch is keyed; BMad's `project_name` and the initiative folder `initiative-post-quality-manager`, with every path that cites it; the old-slug text kept on purpose by story 154 (migration code, release notes, CONTRIBUTING, `bin/zip.js`, `.gitignore`, the directory-preview harness).
- Must not change: the records that are history keep the old address and folder as written: CHANGELOG, past release notes, `_bmad-output/`, ADR texts (ADR 0019 gets an amendment, criterion 3), `PORTFOLIO.md` and the lines on the archive repository.
- Must not change: the archive repository `vincentheimann/post-quality-manager-archive`, its clone's folder name and its `origin`, unless the owner decides otherwise (Notes, Open question); the site repository's name and its clone's folder.
- Owner only: the GitHub rename, the folder renames, the merges, any deletion. Coordinating session, on the owner's word: the allow rules and the plugin clone's `origin` (hitl step 3). Owner, or a session started outside the workspace (hitl step 6): the Claude project store and the agent-local memory mirror, the path lines in `.secrets\`, the workspace's CLAUDE.md and README, the path rules in the local settings. The agent that builds this chore edits only the two repositories.

## References

- parent — none
- story — `_bmad-output/backlog/story-the-plugin-is-renamed-postquality-content-review-manager.md` (story 154: the rename this chore follows; its Boundaries kept the repository's name and left its rename for later)
- plan — `_bmad-output/backlog/story-the-plugin-is-renamed-postquality-content-review-manager-plan.md`, Open Question 9 (the website's rename is a story of its own after 154)
- decision — `docs/adr/0019-plugin-renamed-after-directory-review.md`, § Decision (what keeps its name)
- naming canon — `docs/brand.md`, § Naming (the row of names kept as they are)
- facts — `memory/workspace-layout.md` (the folders, the archive clone), `memory/naming.md`, `memory/delivery-pipeline.md` § Rewritten history published (the archive repository), `memory/local-verification.md` (Plugin Check reads a folder of the plugin's name in the working folder first)
- data sheet — `docs/distribution.md` (the Repository row)
- policy — `docs/policies/support.md` (the source of the site's support page)
- external — https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository (what redirects; never reuse the old name; `git remote set-url`)
- website — https://github.com/vincentheimann/postquality.com (`_config.yml`, `support.md`, `README.md`, `_tools/check_cost_copy.py`)

## Notes

- Decision (owner, 2026-12-08): rename all three after the 4.0.9 release steps, which are done (4.0.9 released, uploaded to WordPress.org, the reply to the reviewers sent; story 38 waits only on the reviewers). The workspace becomes `C:\Git\PostQuality`, the plugin's clone `postquality-plugin`, and the GitHub repository `vincentheimann/postquality-plugin`, the same name as the clone (`vincentheimann/postquality`, considered first, is not a candidate). A clone named `postquality` would have put a folder of the plugin's name in the workspace root, which Plugin Check through WP-CLI reads before the site's copy (`memory/local-verification.md`); `postquality-plugin` avoids it, so the local-verification records need no new line. This supersedes story 154's boundary, ADR 0019's line and the workspace CLAUDE.md's line that the repository and its folder keep the old name.
- Decision (owner, 2026-12-08): the three links the 4.0.9 zip ships stay as they are until the next release: `postquality/readme.txt` L51 (the repository) and L80 (the releases), and the issues link in `src/dashboard/feedback.js` L34, compiled into the build, with its assertion in `tests/js/dashboard-feedback.test.js` L285. Plugin code is frozen during the WordPress.org review, and the redirect keeps them working. The release-header harness's exemption of the old address (`tests/harness/release-header-harness.php` L31 and L212) goes with them.
- Decision (owner, 2026-12-08): the coordinating session edits the allow rules to the new names at the rename steps (hitl step 3). The agent that builds this chore does not edit them.
- Open question: the archive. The workspace also holds `post-quality-manager-archive\`, the clone of the private `vincentheimann/post-quality-manager-archive`, never pushed from (`memory/workspace-layout.md`). Recommendation: keep both names. The archive is a frozen record, and its name says what it archives. Its folder moves with the workspace (hitl step 5).
- Open question: the archive clone's allow rules. Its local settings carry the same allow rules as the plugin's clone, naming the old address, which since chore 87 is the fresh repository; after the rename the redirect keeps them pointing there. A session in the archive clone can push an old-history branch to the fresh repository without a prompt, which `memory/workspace-layout.md` forbids; the hazard exists today. Recommendation: the coordinating session removes those rules from the archive clone in hitl step 3, on the owner's word.
- Open question: the read-only commands. `gh pr checks`, `gh run view` and `gh release download` with `--repo` match no allow rule and ask for permission today; criterion 2 keeps that. Recommendation: leave the rules at their current scope.
- Open question: no ticket yet names the release that moves the three shipped links, their test and the harness's exemption to the new address. Recommendation: file a small follow-up for the next release once this chore is merged.
- Open question: the website's own rename. Story 154's plan (Open Question 9) records the owner's decision of 2026-12-07 that the website's rename to PostQuality is a story of its own after 154, filed through `bmad-ticket`; no such ticket exists, and the site still reads "Post Quality Manager". This chore's site pull request edits the same files (the support page, the README's drift note, the cost-copy check). Recommendation: file the website story now; this chore's site pull request goes first, since it is mechanical, and the website story follows on it.
- Open question: the ignored folder `post-quality-manager/` inside the plugin's clone holds only an old build (`admin/build/`, with the old text domain), ignored by `.gitignore` L18. Recommendation: the owner deletes it before the folder rename, since a deletion needs the owner's word (AGENTS.md, Policy); `.gitignore` L18 stays, as story 154 left it.
- Risk (redirect): GitHub redirects the old address only while no repository on the account takes the name `post-quality-manager` again. If one ever does, the three shipped links, old clones and every link to the old address on the web stop reaching the plugin. Criterion 3 records the rule in `memory/naming.md`.
- Assumption: risk medium. Most mistakes show at once (a push or `gh` call refused, a link that answers 404), and each rename reverts by renaming back. But the chore changes per-environment config (allow rules, the project store's key, the absolute paths in `.secrets\`), and a missed path in a helper that runs rarely shows only at its next use. The redirect above is the one lasting hazard.
- Assumption: the order of the hitl steps. The GitHub rename, the allow rules and the merge of both pull requests run in one sitting, so no merged record names an address the rules do not allow. The folder renames come last, because every session in the workspace must be closed for them; between the merge and step 5, the merged records name folders that do not exist yet, so steps 4 to 7 run in one sitting too.
- hitl, in order:
  1. Agent (the build): the plugin's pull request, draft and green, and the site's, draft (the site has no CI), both pushed before the rename.
  2. Owner: in the repository's GitHub settings, rename `post-quality-manager` to `postquality-plugin`.
  3. Coordinating session (owner decision above): change the allow rules that name the old address (the push URL, `gh pr create --repo`, `gh release edit --repo`) in the workspace's and the plugin clone's local settings; the archive clone's per the open question above; run `git remote set-url origin` with the new address in the plugin's clone only (the site's and the archive's `origin` stay); check with `git ls-remote` and `gh repo view`.
  4. Owner: merge the plugin's pull request, then the site's, whose support page copies the plugin's policy.
  5. Owner: close VS Code and every terminal and Claude session in the workspace; rename `C:\Git\Post Quality` to `C:\Git\PostQuality`, then `post-quality-manager` to `postquality-plugin` inside it.
  6. Owner, or a session started outside the workspace, before the first session in the new path: move the Claude project store keyed to the old workspace path (`c--Git-Post-Quality`) to the new path's key, and change the lines of its agent-local memory mirror that name the old address or folders; change the absolute paths in `.secrets\pqm-site.sh` and `.secrets\ssh_config`, the path rules in the local settings of the plugin's clone and the archive clone, and the workspace's `CLAUDE.md` and `README.md` (the repository table, the folder names, the line that the repository and its folder keep the old name).
  7. Owner and coordinating session: a new session from `C:\Git\PostQuality`, which asks again to trust the folder, runs criterion 4's checks and the site's check of criterion 6.
- Scope found by a read-only sweep on 2026-12-08 (`531a347`), line numbers to re-check at the plan:
  - The new address: AGENTS.md L13 and L40, inside the managed block, whose header note (L4) says the GitHub addresses keep the old name and gets a hand-edit line; `_bmad/custom/bmad-build.toml` L22; `.claude/skills/lcm/SKILL.md` L17 and L18; `memory/local-verification.md` L24; README L50 and L58; `.github/ISSUE_TEMPLATE/config.yml` L4; `docs/policies/support.md` L7, L9 and L19; `docs/distribution.md` L118; `docs/brand.md` L133; ADR 0019 L28; `memory/naming.md` L11; `memory/delivery-pipeline.md` L66; `tests/harness/release-header-harness.php` L32 and L211 (comments that say the repository keeps its name; the exemption on L212 stays).
  - The new folder: `memory/workspace-layout.md` L3, L8, L9 and L13; `memory/bmad-setup.md` L8; `memory/MEMORY.md` L7 (the index line, which mirrors workspace-layout's description); `docs/brand.md` L133.
  - The site: `_config.yml` L19 (it drives the Download buttons of `docs.md` and `index.html`); `support.md` L12, L14 and L24; `README.md` L19; `_tools/check_cost_copy.py` L10, L20 and L24. L24's default still points at `post-quality-manager/readme.txt` inside the plugin repository, broken since story 154, so criterion 6 fails today.
  - No change: the workflows and release-please's config name no repository; `bin/` and the docs reach `.secrets` by the relative path `../.secrets/`, which the renames keep; `docs/local-verification.md` L43 and L58 and `.claude/skills/release/SKILL.md` L16 name the plugin's folder up to 4.0.8, which is history.
