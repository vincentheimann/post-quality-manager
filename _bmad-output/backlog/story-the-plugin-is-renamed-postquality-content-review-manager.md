---
id: 154
type: story
title: "The plugin is renamed PostQuality Content Review Manager, with the slug postquality"
parent: none
covers: [UV7]
after: [153]
assignee: ""
refined: false
hitl: true
risk: high
estimate: ""
---

# The plugin is renamed PostQuality Content Review Manager, with the slug postquality

## Description

WordPress.org's pre-review of 4.0.8, received 2026-11-25, judged "Post Quality Manager" too generic, because it starts with the generic word "Post", and asked for a distinctive name and slug before approval. This story renames the plugin to PostQuality Content Review Manager, short form PostQuality, and moves its slug, plugin folder, main file and text domain to `postquality`, in the plugin, its build and release tooling, its records and its website. Code prefixes and stored names stay as they are, so a site's settings, reviews and license stay with it. The owner does the steps no agent can do: the Freemius dashboard settings and the WordPress.org account's display name (Notes, hitl); the upload and the reply to the reviewers stay story 38's.

## Acceptance Criteria

1. **The build carries the new name and slug**
   **Given** the Free and Pro builds of the reply build's release
   **When** WordPress reads them
   **Then** the Free zip has one root folder `postquality/`, and the Pro zip one root folder named from the Freemius slug (Notes, Unknown); each holds `postquality.php`, whose header reads Plugin Name "PostQuality Content Review Manager" and Text Domain `postquality`
   **And** `readme.txt`'s first line names "PostQuality Content Review Manager", and its first sentence introduces the plugin by that name
2. **Every translatable string uses the new text domain**
   **Given** the plugin's PHP and its two script bundles
   **When** Plugin Check runs on the built Free artifact in CI
   **Then** it reports no text-domain mismatch, and every translation call and both script-translation registrations use `postquality`
   **And** on a Local site, a German translation file named for `postquality` is loaded for the PHP strings and for the scripts
3. **The short form is PostQuality wherever the plugin names itself**
   **Given** WP Admin and the post editor with the reply build active
   **When** a user opens the plugin's menu, its pages, the post editor's box and the plugin's messages
   **Then** every place that names the plugin in short (the top-level menu label and its page title, the box's title, the weekly schedule's label, every in-copy menu path and reference, and the Application Password's name, `PostQuality (n8n) <date>`; amended 2026-12-07, Notes) reads "PostQuality", and every first mention the canon gives the full name (the welcome notices, the privacy policy text, the feedback subjects and the feedback email's environment line) reads "PostQuality Content Review Manager"
4. **No old slug or name ships**
   **Given** the Free and Pro builds
   **When** every shipped file outside `vendor/` is searched
   **Then** no `post-quality-manager` remains except the GitHub repository's address (and the Freemius init's slug, if the Unknown in Notes ends with the slug unchanged), and no "Post Quality" with a space remains except in names the plan keeps on purpose (Notes, the n8n names)
5. **An existing 4.0.x site keeps its data and is told what to do**
   **Given** a 4.0.8 install on the showcase or the clean Local site, with settings, reviews, a scheduled run and, for Pro, a sandbox license
   **When** the reply build is installed and activated as the release notes say, and the old plugin folder is removed as they say
   **Then** the settings, the reviews, the capabilities and the license are all there, the scheduled run is back by the end of the steps, the debug log holds nothing from the plugin, and no step runs the old build's uninstall (which drops the shared table and options)
   **And** `docs/release-notes/unreleased.md` carries those steps
6. **Tooling and CI follow the new folder**
   **Given** the repository after the change
   **When** CI runs on the branch and the release workflow runs on the reply build's release
   **Then** JS lint, unit tests, the build, PHP lint and every harness pass on 8.1 and 8.3 (the prefix, release-header and Free-build harnesses included), Plugin Check passes on the built artifact, and the release asset is `postquality-<version>.zip` with its root `postquality/`, which the Freemius Free-build check reads
7. **The records state the new naming rules**
   **Given** the repository's records
   **When** a reader opens `docs/brand.md` § Naming, `memory/naming.md`, README, AGENTS.md, CONTRIBUTING, `docs/distribution.md`, `docs/local-verification.md` and the policies
   **Then** they give the new full name, short form and slug, the 2026-10-08 rule that the old slug is permanent is replaced by this decision, and the why is recorded as an ADR (Notes)
   **And** the icon's title, the lockup SVGs and the WordPress.org banners carry the new name
8. **The website names the plugin by its new name**
   **Given** postquality.com after its own pull request, which follows the plugin's
   **When** a visitor opens any page
   **Then** the site title, the header lockup, the icon's title, the sharing card and each page's copy read "PostQuality Content Review Manager" or "PostQuality" per the canon, the policy pages match `docs/policies/`, and the site's cost-copy check finds the plugin's readme at its new path

## Boundaries

- Must not change: the code prefixes (`PostQuality_`, `postquality_`, `POSTQUALITY_`, `postquality-`, `postquality…`), the stored names (options, user meta, capabilities, the cron hook and schedule, the reviews table), the `pqm` names AGENTS.md keeps (`X-PQM-Token`, the REST namespace `post-quality/v1`, the `WP_Error` codes, CSS classes, DOM ids and `data-pqm-*`, element expandos, the `pqm-execute-` webhook path prefix, the template's placeholders and node ids, `metadata.pqmInsert`), the `class-pqm-*` file names, the Freemius product id and public key, the GitHub repository's name and address.
- Must not change: the records that are history (ADR texts, which an amendment or a new ADR supersedes, `_bmad-output/` with the initiative folder's name, `CHANGELOG.md`, past release notes, `PORTFOLIO.md`), as story 88 left them.
- Out of scope: renaming the GitHub repository (possible later, GitHub redirects the old address); BMad's own project name in `_bmad/config.toml`; the tagline, which stays as it is.
- Owner only: the steps under hitl in Notes. The agent never holds the Freemius or WordPress.org password.

## References

- parent — none
- story — `_bmad-output/backlog/story-wordpress-org-directory-listing.md` (story 38: this story blocks the reply build)
- superseded decision — `_bmad-output/backlog/story-plugin-identity.md` (story 10, the 2026-10-08 naming decision)
- naming canon — `docs/brand.md`, § Naming, § Lockup, § Imagery and the WordPress.org assets
- facts — `memory/naming.md`, `memory/delivery-pipeline.md` (the Pro build's root folder)
- decision — `docs/adr/0019-plugin-renamed-after-directory-review.md` (this story's decision: the name, the slug, the fallback, what keeps its name)
- decision — `docs/adr/0013-pro-sold-through-freemius-before-public-release.md` (the domain and the mailbox; no name or slug)
- decision — `docs/adr/0014-two-builds-from-one-source.md` (the Free build is what the directory hosts)
- data sheet — `docs/distribution.md` (the header, readme, slug, account display name and Freemius product name rows)
- verification — `docs/local-verification.md` (install, activation, one REST call per role)
- external — https://developer.wordpress.org/plugins/wordpress-org/detailed-plugin-guidelines/ (names, trademarks)
- website — https://github.com/vincentheimann/postquality.com (the site's repository; its policy pages are copies of `docs/policies/`)

## Notes

- Decision (owner, 2026-12-07): display name "PostQuality Content Review Manager"; slug, plugin folder, main file and text domain `postquality`; short form "PostQuality" (one word), which replaces "Post Quality" in the menu, the box's title and in-copy references. The reviewers suggested "PostQuality Content Review Manager" and `postquality-content-review-manager`.
- Decision (owner, 2026-12-07): fallback slug `postquality-content-review-manager` if the reviewers refuse `postquality`.
- Decision (owner, 2026-12-07): the rename of the plugin folder and main file, a change of the file hierarchy, is approved with this decision: the repository's source folder `post-quality-manager/` becomes `postquality/`, and its main file `postquality.php`. It supersedes the 2026-10-08 naming decision (story 10), whose canon (`docs/brand.md` § Naming, L116–143, and `memory/naming.md`) calls the old slug permanent; this story rewrites both.
- Decision (owner, 2026-12-07): criterion 3 is amended: the Application Password's name takes the short form, `PostQuality (n8n) <date>`, not the full name (plan, Open Question 2); the criterion's text says so. The plan's other open questions were answered the same day, each at its recommendation (plan, § Open Questions).
- Decision (owner, 2026-12-07): story 153 comes first. Both stories change the same files (the REST class's strings and their text domain), so this one waits for it; both ship in the reply build. Handoff: 153 creates `docs/release-notes/unreleased.md` (absent on main since 4.0.8's notes); criterion 5 adds this story's steps to it.
- Unknown (gates the start): whether the Freemius product's slug can be edited in the Freemius dashboard, or whether the WordPress.org slug may differ from it, is being researched separately. Freemius names the generated Free build's root folder after it (the release workflow expects `post-quality-manager/` there today) and the Pro build's root `<slug>-premium/`; the SDK's init passes it, and SDK 2.13.5 finds a site's install record by that slug (`get_install_by_blog_id()`), so a new slug in the init can leave an existing site's license unfound. The answer sets the build's first step; settle it with the owner as a dated decision before the build.
- hitl (owner), in order, before the reply build's release run (its Free-build check reads the slug): 1. In the Freemius dashboard, change the product's name, and its slug if the answer above allows it; keep the product id. 2. On the `postquality` WordPress.org account, change the display name from "Post Quality" to "PostQuality", if the owner agrees (Open question). The upload of the reply build and the reply itself are story 38's hitl steps 3 and 4.
- Risk (existing installs): the owner's own sites run 4.0.x from GitHub or Freemius. After the folder rename WordPress sees a different plugin: the data stays, because it is keyed to the `postquality_` names, but the plugin must be installed again and activated. Deleting the old plugin from WP Admin runs its uninstall, which drops the reviews table and the options the new one reads (`docs/local-verification.md`, Other checks, "Deleting the plugin"). Deactivating the old Pro build clears the scheduled run, and activation does not schedule it again (a Settings save does); and the old build must be deactivated before the new one is activated, since the main file's dual-activation branch does not tell two copies of the same build apart. Criterion 5 proves a safe order. The Pro build's root folder (`post-quality-manager-premium` today) follows the Freemius slug. How Freemius delivers an update across a folder change is not known.
- Risk (the reply, story 38): it states the desired slug `postquality` explicitly (a display name change alone does not change the slug), and says the owner owns postquality.com and the `postquality` WordPress.org account, which answers the reviewers' question about who owns the name. A 'Text Domain' warning at upload is expected until the reviewers change the slug on their side.
- Risk (trademark): no trademark register was searched. On 2026-12-07 the directory's API returned "Plugin not found" for `postquality` and for `postquality-content-review-manager`; a submission still under review would not show there.
- Open question (versioning): release-please sets the reply build's version from the commit types: a `fix:` makes 4.0.9, a `feat:` 4.1.0, a breaking change (`feat!:`) 5.0.0. The owner's freeze rule (story 38's plan, 2026-11-24) makes the reply build 4.0.8 plus only what the reviewers ask, and story 38's Q5 A ships each review fix in a patch release; the folder move breaks an in-place update. Recommendation: a patch, 4.0.9, since no directory user exists yet and the owner's sites move by the release notes' steps; record the owner's choice as a Decision before the release PR.
- Open question (timing): build before or after the reviewers confirm `postquality`. Their email says a confident author need not wait for the slug reservation; a refusal means a second, mechanical pass to the fallback. Recommendation: build now with `postquality`.
- Assumption: risk high. The slug is permanent once approved, and the folder change meets every existing install. The check outside these criteria: the owner reads the slug in the review team's answer before approval, and the owner looks at criterion 5's result on the Local copy before the reply build is released.
- Assumption: an ADR records the why (`/adr`): story 10 had none, and this decision replaces a rule the canon called permanent. No existing ADR needs an amendment: ADR 0013 names only the domain and the mailbox, which stay, and its line "The domain uses the short form of the name" holds for "PostQuality".
- Assumption: the owner's approval of the rename covers the other files named after the slug: the i18n fixtures `tests/i18n/post-quality-manager-de_DE-*`, whose names WordPress derives from the text domain, and the Freemius opt-in image `post-quality-manager/admin/img/post-quality-manager.png`, named by Freemius's `<slug>.png` convention and by the main file's `plugin_icon` filter (L119), which changes with it.
- Assumption: one story for the plugin and the website, as stories 85 and 86 ran the site's pull requests from this tree. The site's pull request follows the plugin's, because its policy pages are copies of `docs/policies/`.
- Open question: split criterion 8 (the website) into its own story, so story 38 waits only for the plugin part; the reply needs only the build. Recommendation: split if the plan finds the story too large for one session.
- Fact (2026-12-07): open tickets that name `post-quality-manager/` paths or the `post-quality-manager` text domain (bugs 141 and 144 among the next ones) read them as `postquality/` and `postquality` once this story is done; tickets written after it use the new names.
- Open question: the n8n names. Both templates name the workflow "Post Quality — <host>" and the webhook credential "Post Quality webhook - <host>"; `PostQuality_N8n::credential_names()` builds the same names to link the template's credentials to the ids a provisioned site stored, and an Update keeps the workflow's current name in n8n. A provisioned setup is matched by stored ids, not by name. Renaming means changing the templates and `credential_names()` together, a template change (`php bin/derive-free-template.php`), and existing setups keep their old names in n8n anyway. The provisioning message that names "the Post Quality workflow" (`class-pqm-n8n.php` L1410) must keep matching what n8n shows. Recommendation: leave the n8n names, and that message, unchanged in the reply build (the reviewers did not ask, and the freeze rule), and file a follow-up only if the owner wants n8n to show the new short form.
- Open question: the lockup and banners with the new name. Lockup B sets "Post Quality" 600 + "Manager" 400 on one line, about 210 px wide at a 28 px tile; the new name is longer. The banners must end their text above y 174 on a 692 px measure (`docs/brand.md`, Banner composition), so the longer name will not fit on one line at 40 px and the banner needs a new layout, which story 122 approved last time. Recommendation: "PostQuality" 600 + "Content Review Manager" 400, B wrapping on narrow headers as today, C stacked on two lines; the owner looks at the band and a banner draft before `bin/outline-wordmark.py` and the banners are re-run.
- Open question: the Freemius store's title and the sender name of its emails read "Post Quality" (`docs/distribution.md`, the store settings row). Recommendation: "PostQuality", in hitl step 1.
- Open question: the captures. The three WordPress.org screenshots and the site's captures show the menu label "Post Quality" and the box's old title. Recommendation: recapture them on the showcase after the reply build, before story 96's first deploy; the zip the reviewers read carries none.
- Open question: the User-Agent the n8n client sends (`PostQualityManager/<version>`). Recommendation: `PostQuality/<version>`.
- Open question: the WordPress.org account's display name ("Post Quality" since 2026-11-24, the listing's "By" line). The reviewers asked to check the account names too. Recommendation: "PostQuality".
- Scope found by a read-only survey on 2026-12-07 (`427f84b`), counts to re-check at the plan: the slug in 421 PHP literals over 9 files (418 translation calls, the two `wp_set_script_translations` registrations and the Freemius init `slug`, `post-quality-manager.php` L40) and in 290 translation calls over 23 `src/` files, `admin/build` rebuilt; `bin/zip.js`, `bin/build-free.php`, `bin/derive-free-template.php`, `bin/directory-preview.php`, `bin/count-cost-example.py`; `.github/workflows/release.yml` and `ci.yml`, the PR template, `.github/ISSUE_TEMPLATE/bug_report.yml` (a menu path); `release-please-config.json` (its two `extra-files` paths); `package.json` (name and build output paths) and `package-lock.json`; `.gitignore`, `.gitattributes`; 26 `tests/harness/` files and 5 `tests/js/` files (with the two that carry the name only), `tests/i18n/`; README, AGENTS.md, CLAUDE.md, CONTRIBUTING, SECURITY.md; in `docs/`, 6 files carry the slug and 10 the slug or the name (the policies included; the data sheet's rows for the header, Text Domain, readme, slug, support forum, account display name, store settings, Freemius product name, Free and Pro artifacts and release conventions); 10 `memory/` files; `n8n/`; 3 `.claude/skills/` (`lcm`, `release` for the slug, `prioritize` for the name); `_bmad/custom/bmad-build.toml` and `bmad-code-review.toml`; `assets/icon.svg`'s title, `assets/lockup-b.svg` and `assets/lockup-b-dark.svg`, `assets/src/banner.html` and the two banner PNGs, `bin/outline-wordmark.py`. Outside the repository, for the owner: the workspace's `CLAUDE.md` and the agent-local memory mirror name the folder. The full name ships 14 times (Plugin Name, readme title and first sentence, three welcome notices, the privacy text and its title, the Application Password's name, the environment line of the feedback email, four file comments) plus 2 in `src/dashboard/feedback.js`; the short form ships in about 20 lines (the menu label and page title, the box's title, the schedule's label, the not-connected and provisioning messages, the readme's menu paths, the n8n names above). The website: the full name in 20 lines over 12 files, the short form in 5 files, `_config.yml`'s title, `assets/icon.svg`'s title, the lockup include, the sharing card (`_tools/og-card.html`, from which `assets/og-card.png` is re-rendered), `_tools/check_cost_copy.py`'s path to the plugin folder.
