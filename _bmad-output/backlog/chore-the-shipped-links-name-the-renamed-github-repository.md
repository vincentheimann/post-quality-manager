---
id: 158
type: story
title: "The shipped links name the renamed GitHub repository"
parent: none
covers: [O9]
after: [156, 38]
assignee: ""
refined: false
hitl: false
risk: low
estimate: ""
---

# The shipped links name the renamed GitHub repository

## Description

Chore 156 renames the GitHub repository `vincentheimann/post-quality-manager` to `vincentheimann/postquality-plugin`. Three links that ship inside the plugin keep the old address until the next release, because plugin code is frozen during the WordPress.org review and GitHub redirects the old address: the readme's "GitHub repository" and "GitHub Releases" links, and the Dashboard feedback dialog's "open an issue on GitHub" link. This chore moves them to the new address and ships with the first release the freeze allows. In this ticket, "the new address" is https://github.com/vincentheimann/postquality-plugin.

## Acceptance Criteria

1. **The readme links to the new address**
   **Given** the plugin's readme after this chore
   **When** a reader follows its "GitHub repository" and "GitHub Releases" links
   **Then** they open the new address and its releases page, each answering 200 with no redirect
2. **The feedback dialog's issues link opens the new address**
   **Given** the Dashboard's feedback dialog, built from this chore's branch
   **When** a user follows "open an issue on GitHub"
   **Then** it opens the new address's new-issue chooser in a new tab, without passing through the old address's redirect (GitHub sends a signed-out visitor to sign in first, as it does today)
   **And** the dialog's unit test asserts that address
3. **No shipped file names the old address**
   **Given** every file in `postquality/` outside `vendor/`, every file in `src/`, and the admin bundles built from them
   **When** they are searched for the string `post-quality-manager`
   **Then** nothing is found
4. **The release-header harness keeps the old address out**
   **Given** Row 10 of the release-header harness
   **When** a file it scans (`postquality/` outside `vendor/`, and `src/`) contains `post-quality-manager`, in the old GitHub address or anywhere else
   **Then** the row fails and names the file
   **And** the row's docblock and check label name no exception for the old address
5. **The naming record says which installs use the redirect**
   **Given** `memory/naming.md` after this chore
   **When** a reader looks for where the old address is still used
   **Then** it says that the shipped links name the new address from the first release that carries this chore, and that installs of earlier releases reach GitHub through the redirect

## Boundaries

- Must not change: any other text of the readme; the feedback dialog's text, the email address it offers, and the link's target and rel; the plugin's behaviour.
- Must not change: the rule that no repository on the account takes the name `post-quality-manager`. Installs of releases before the first one that carries this chore, and old links on the web, still reach the plugin only through the redirect (chore 156, Risk).
- Must not change: Row 10's other checks (the Text Domain, the release roots); the `package.json` name, from which webpack derives the bundles' chunk-loading global `webpackChunkpost_quality_manager` (underscores; story 154's plan: Open Question 11 keeps the name, Implementation Notes record the global).
- Must not change: the GitHub addresses outside the shipped files, which chore 156 changes; the records that are history (CHANGELOG, past release notes, `_bmad-output/`, ADR texts).

## References

- parent — none
- story — `_bmad-output/backlog/chore-the-repository-and-its-folders-carry-the-postquality-name.md` (chore 156: the rename, its Decision on the three links, its Risk on the redirect)
- story — `_bmad-output/backlog/story-wordpress-org-directory-listing.md` (story 38: the review whose approval lifts the freeze)
- plan — `_bmad-output/backlog/story-wordpress-org-directory-listing-plan.md`, § Implementation Notes, Decision (owner, 2026-11-24) on the frozen code
- plan — `_bmad-output/backlog/story-the-plugin-is-renamed-postquality-content-review-manager-plan.md`, § Design Notes, "Where `post-quality-manager` stays" (the three links and the test), and § Implementation Notes (Row 10's docblock, label and search string; the chunk-loading global)
- facts — `memory/naming.md` (the old slug, Row 10)
- external — https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository (what redirects, and that it stops if the old name is reused)

## Notes

- Decision (owner, 2026-12-08, chore 156): the three links the 4.0.9 zip ships, the unit test that asserts the issues link and the harness's exemption of the old address stay as they are in chore 156 and move with the next release, in a follow-up filed apart from it: this chore. Plugin code is frozen during the WordPress.org review, and GitHub redirects the old address.
- Decision (owner, 2026-11-24, story 38's plan): the plugin code stays frozen while the review runs, so a reply build is the last release plus only what the reviewers ask for. Story 38 stays in progress until the approval email, so 38 in `after` holds this chore until the freeze lifts. If the reviewers ask for another reply build (the fallback slug, story 154's Notes), this chore stays out of it unless they ask for it.
- 156 in `after`: the new address answers only after chore 156's GitHub rename (its hitl step 2), and chore 156 rewrites the harness's comments on the lines this chore changes.
- Assumption: the exemption goes, rather than naming the new address. The new address does not contain `post-quality-manager`, so an exemption for it would allow nothing. Without one, Row 10 also keeps the old address out of the shipped files, which matters as long as the redirect is all that keeps the old links working.
- Assumption: the harness's comments say no more about GitHub's redirect than a pointer to `memory/naming.md`, where chore 156 records it (lessons, 2026-10-16: an external system's behaviour lives in `memory/`).
- Assumption: no commit of this chore cuts a release on its own. It uses commit types release-please hides (`chore:`, `test:`, `docs:`), and the links ship with the next release that another change cuts. No release-notes line: a user sees the same pages as before, since the old address already redirects there.
- Assumption: risk low. A wrong link shows at once (a 404, a failed test), and a revert is clean. Once story 96 deploys a release to WordPress.org, its readme there cannot change, but the next release corrects it.
- Assumption (collision check, 2026-12-08): story 150 may rewrite the readme's Changelog, whose last line (L80) is the GitHub Releases link this chore moves. No dependency joins them, so whichever merges second keeps the new address on that line. No other open ticket touches the files below; nothing else goes in `after`.
- Assumption: none of the consumers of the changed files needs more than the address change (lessons, 2026-10-13). They are the zip, through WordPress's plugin details; Freemius, which needs `readme.txt` on every upload; the WordPress.org listing, through story 96's deploy; Plugin Check in CI; the site's cost-copy check, which reads only the readme's cost example; the admin bundle, built by CI from `src/`.
- Fact (2026-12-08): a signed-out request for the new-issue chooser at the old address answers 302 to GitHub's sign-in page, so criterion 2 checks where the link leads, not a 200.
- Scope found by a read-only sweep on 2026-12-08 (`091d420`), line numbers to re-check at the plan: `postquality/readme.txt` L51 (the repository) and L80 (the releases); `src/dashboard/feedback.js` L34 (`ISSUES_URL`, compiled into `postquality/admin/build/`); `tests/js/dashboard-feedback.test.js` L285; `tests/harness/release-header-harness.php` L212 (the exemption), its comment L211, the check's label L218 and the docblock's Row 10 lines L29–32, whose comments chore 156 changes first; `memory/naming.md` L11, where chore 156 writes the redirect rule. No other file in `postquality/`, `src/` or `tests/` names the old address.
