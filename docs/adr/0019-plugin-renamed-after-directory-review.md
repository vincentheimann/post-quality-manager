# 0019. The plugin is renamed PostQuality Content Review Manager, with the slug postquality, after the directory's review

- Status: accepted
- Date: 2026-12-07
- Amended: 2026-12-08 (repository and clone folder renamed, see the Decision)

## Context

The naming decision of 2026-10-08 (story 10, recorded in `docs/brand.md` § Naming, no ADR) named the plugin "Post Quality Manager", short form "Post Quality", and called the slug `post-quality-manager` permanent: WordPress.org derives the slug from the Plugin Name at submission, and it becomes the plugin folder, the text domain and the listing's address, never to change after approval. Story 38 submitted the 4.0.8 Free build on 2026-11-24. The review team's pre-review of 2026-11-25 judged the name too generic, because it starts with the generic word "Post", and asked for a distinctive name and slug before it approves the plugin.

Constraints:
- The slug is permanent once the listing is approved, and it names the folder, the main file, the text domain, the release asset and the Freemius builds.
- The domain postquality.com and the WordPress.org account `postquality` already say "postquality". The icon is a Q mark without text; its title and the lockup's wordmark read "Post Quality Manager" and change with the name.
- The owner's sites run 4.0.x. A new folder makes WordPress see a different plugin, and the Freemius SDK keys a site's records by the product's slug.

Alternatives:
- (a) "PostQuality Content Review Manager", short form "PostQuality", slug `postquality`.
- (b) The reviewers' suggestion, the same name with the slug `postquality-content-review-manager`.
- (c) Keep the name and argue for it: the review blocks approval until the name changes.
- (d) A new brand: the domain, the account and the icon would all have to change with it.

## Decision

(a), the owner's choice of 2026-12-07 (story 154). It supersedes the 2026-10-08 naming decision.

- The display name is "PostQuality Content Review Manager"; the short form is "PostQuality", one word.
- The slug, the plugin folder, the main file and the text domain are `postquality`; the Pro build's root is `postquality-premium`, the release asset `postquality-<version>.zip`.
- The slug is asked of the review team in the reply (story 38); the full name alone would derive the fallback. If the team refuses `postquality`, the fallback is (b), `postquality-content-review-manager`, in a second mechanical pass.
- What keeps its name: the code prefixes and stored names (stories 88 and 91), the REST namespace and the other `pqm` names, the `class-pqm-*` files, the n8n workflow and credential names ("Post Quality — <host>", "Post Quality webhook - <host>"), the Freemius product id and public key, the GitHub repository and the `package.json` name.
  *Amended 2026-12-08 (owner, chore 156): the GitHub repository is renamed `vincentheimann/postquality-plugin` and its clone's folder `postquality-plugin`; the `package.json` name keeps `post-quality-manager`.*
  *Amended 2026-12-10 (owner, story 163): the n8n workflow and webhook credential names read PostQuality for new setups; existing setups keep theirs.*

## Consequences

- **Easier:** the name is distinctive and matches the domain and the account, and the reviewers can approve it.
- **Harder:**
  - Existing installs do not update in place. Each 4.0.x site switches by hand (the release notes of the release that ships it): deactivate the old copy, install and activate the new one, and only then delete the old one, since deleting the plugin while no copy is active removes its data. Pro's license and schedule are set again.
  - Freemius's slug and paid version slug change in the same sitting as the release merge, and a site connected to Freemius starts over: the opt-in is asked again, Pro needs its license again.
  - The lockup and the WordPress.org banners need a new layout for the longer name; the screenshots are recaptured before story 96's first SVN deploy, which waits for this change. The website follows in its own story.
  - No trademark register was searched; the directory's API knew neither slug on 2026-12-07.
- **Committed to:** the rules in `docs/brand.md` § Naming and `memory/naming.md`; `release-header-harness.php` Rows 10 and 11 keep the old slug and the spaced name out of the shipped files.
