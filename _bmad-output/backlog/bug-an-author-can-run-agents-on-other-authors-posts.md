---
id: 153
type: bug
title: "An Author can run agents on other authors' posts and read the reviews of their pending posts"
parent: none
covers: [O1, UV7]
after: []
assignee: ""
refined: false
hitl: false
risk: high
severity: P0
estimate: ""
---

# An Author can run agents on other authors' posts and read the reviews of their pending posts

## Description

The REST routes that take a post check only the plugin's role capabilities, never the user's rights on that post. An Author can therefore start a review on another author's published or pending post, read the stored reviews of another author's pending post, and store invented review rows for any post; a user who cannot edit a password-protected post can read its content. WordPress.org's pre-review of 4.0.8, received 2026-11-25, flagged `/trigger-review` and asked us to search the code for other cases. Each route should refuse a post the user may not edit (or, for reading, may not read), and the admin pages should not offer what the routes refuse.

## Reproduction

Read from the code on main (`427f84b`, the same `includes/` as v4.0.8), not yet run. Any site with the plugin active, n8n connected, the default role map, two Authors A and B, B with one published post P1, one pending post P2 and one password-protected published post P3.

1. As Author A (cookie and nonce, or an Application Password), `POST /wp-json/post-quality/v1/trigger-review` with `post_id` P1 and `command` `review`. Actual: 200, the run starts; P1's content goes to n8n and the provider on the site's key, A's quota is spent, a `processing` row and then the result are stored for P1, and the notification URL (when set) receives the report. The same with P2. Expected: refused, nothing sent, stored or spent.
2. As Author A, `GET /wp-json/post-quality/v1/reviews/<P2>`. Actual: 200 with P2's stored reviews, the AI's summary and edits of a post A cannot open in WordPress. Expected: refused.
3. As Author A, without the `X-PQM-Token` header, `POST /wp-json/post-quality/v1/save-review` with `post_id` P1, `command` `review`, `overall_score` 95, `status` `ship`. Actual: 201; P1 now shows score 95, "Ready to ship", in Post Reviews and on the Dashboard for every user. Expected: refused.
4. As Author A, `GET /wp-json/post-quality/v1/post-score?slug=<P3's slug>`. Actual: 200 with P3's full `content` and `content_html`, and an `excerpt` made of its first 55 words when it has none; A never typed the password. Expected: refused, or no content, as core's own posts route does for a user who cannot edit the post.
5. Pro, licensed, with Settings → Roles granting "Run paid agents" to Authors: as Author A, `POST /trigger-review` with P1 and `command` `rewrite`. Actual: n8n rewrites P1 and saves it with the provisioning administrator's Application Password, and P1 goes to pending. Expected: refused. With the default role map Authors do not hold the paid capability, so this step needs the Roles tab grant.

## Cause Hypothesis

Each route's permission check asks only whether the user holds a plugin capability (`postquality_view_reviews`, any `postquality_run_*`), which says nothing about the post in the request. `/trigger-review`'s callback then checks the webhook URL, the feature gate, the quota, and that the post exists and is published or pending, but not whether the user may edit it or its post type. `/save-review` lets any signed-in user with `postquality_run_free_agents` through as if they were n8n. `/post-score` does check `read_post`, but WordPress maps `read_post` on a published post to plain `read` whatever its password, and only core's posts route adds its own password rule. Only `/insert-block` checks `edit_post` on the post today.

## Acceptance Criteria

1. **Running an agent needs the right to edit the post**
   **Given** a signed-in user with a run capability and a post they cannot edit (an Author and another author's published or pending post, Rewrite included when the Roles tab grants Authors the paid agents)
   **When** they ask `POST /trigger-review` for it
   **Then** the request is refused with 403 before any webhook call: nothing reaches n8n, no row is stored, no quota is spent, no notification is sent
2. **Runs a user may make still start**
   **Given** an Author on their own published or pending post, or an Editor or Administrator on any published or pending post
   **When** they run an agent their role and plan allow
   **Then** it starts as on 4.0.8: the feature gate, the quota, the webhook call and the `processing` row are unchanged
   **And** the `viewer.can_trigger` flag that `GET /posts` reports keeps its meaning (any run capability)
3. **Reading a post's reviews needs the right to read the post**
   **Given** a user with `postquality_view_reviews`
   **When** they ask `GET /reviews/{post_id}` for a post they cannot read (an Author and another author's pending post)
   **Then** the request is refused with 403 and no row is returned
   **And** a published post, the user's own pending post, and any post for an Editor or Administrator return the rows as on 4.0.8
4. **Saving a review: n8n's token path is unchanged, a signed-in caller needs the right to edit the post**
   **Given** `POST /save-review`
   **When** it is called with the site's `X-PQM-Token`
   **Then** the row is stored for any existing post as on 4.0.8, and the test ping's callback route answers as on 4.0.8
   **And** a signed-in caller without the token gets 403 and stores nothing for a post they cannot edit (whether it may still store a row for a post it can edit is an open question in Notes)
5. **A password-protected post's content stays with those who may edit it**
   **Given** a published post with a password
   **When** a user who cannot edit it asks `GET /post-score` for its slug
   **Then** neither its content nor an excerpt taken from it comes back (a refusal, or the response without them, as the plan decides)
   **And** an Editor, an Administrator and the post's author get it as on 4.0.8
6. **The admin pages offer only what the routes allow**
   **Given** a user on Post Reviews, the Dashboard's Fix-next queue or the setup guide's first review
   **When** a listed post is one they cannot edit
   **Then** no Run button and no bulk selection checkbox is shown for it
   **And** for a post they cannot read, Details is not offered, or opening it shows a plain refusal, never a broken panel
7. **Tests cover the condition found and fixed**
   **Given** the CLI harnesses and the JS unit tests
   **When** they run
   **Then** a row per route covers each case: an Author on their own published post, on their own pending post, on another author's published post and on another author's pending post; an Editor on another author's post; the token caller and a signed-in caller of `/save-review`; a user with no plugin capability; the password-protected post on `/post-score`. Each refusal row fails on 4.0.8 and passes on the fix; each allowed row passes on both
   **And** a JS test shows no Run and no selection on a row the viewer cannot edit
   **And** one REST call per role (Administrator, Editor, Author, Contributor) and per route on a Local site, per `docs/local-verification.md`, is recorded in the plan with its status code
8. **Or: no change is needed, with proof**
   **Given** the reproduction
   **When** it is run on the current code
   **Then** each route already refuses the cases above, with the evidence recorded in Notes; this supersedes 1 to 7

## References

- parent — none
- story — `_bmad-output/backlog/story-wordpress-org-directory-listing.md` (story 38: this bug blocks the reply build)
- requirement — `_bmad-output/initiative-post-quality-manager/initiative-post-quality-manager.md`, O1
- access matrix — `_bmad-output/initiative-post-quality-manager/spec-freemium-and-roles/access-matrix.md` (the read endpoints row, the three trigger rows and the `/save-review` row)
- earlier note — `_bmad-output/backlog/story-post-editor-meta-box-shows-and-runs-the-review.md`, Notes, L95 (the run route checks neither the post type nor `edit_post`)
- verification — `docs/local-verification.md`, walk steps 5 and 6 (one test user per role, one REST call per role)
- external — https://developer.wordpress.org/plugins/wordpress-org/detailed-plugin-guidelines/ (the guidelines the review applies)
- facts — `memory/freemium-and-roles.md` (the capabilities line, which names `/reviews`, `/post-score` and the signed-in path of `/save-review`)

## Notes

- Decision (owner, 2026-12-07): filed from the WordPress.org pre-review of 4.0.8, received 2026-11-25 (Review ID prefix AUTOPREREVIEW). It blocks story 38 and ships in the reply build, before story 154. Nothing recorded the missing per-post check as intended; story 109's ticket noted it as a fact only.
- Fact (code, read 2026-12-07 on `427f84b`; line numbers of the repository's source, the review email cites the Free build Freemius generated, where `/trigger-review` sits at L62): in `post-quality-manager/includes/class-pqm-rest-api.php` the routes are registered at L40 (`/post-score`, permission `check_view_reviews`, `read_post` inside the callback at L433), L48 (`/save-review`, `check_webhook_token` L328), L63 (`/reviews/{post_id}`, `check_view_reviews` L254), L70 (`/trigger-review`, `check_can_trigger` L272, callback L664–799, the post read at L711–712); `check_can_insert` (L289) is the one per-post check. `list_posts_callback` calls the no-argument `check_can_trigger()` for `viewer.can_trigger` (L1007).
- Fact (WordPress 6.6 core, read 2026-12-07): `map_meta_cap()` maps `read_post` on a post whose status is public to the post type's `read` capability, password or not; on another author's pending post it maps to `edit_post`, so an Author is refused there and an Editor passes. `WP_REST_Posts_Controller::can_access_password_content()` gives a protected post's content only to a user who can `edit_post` it (in the edit context) or who sends the password.
- Fact (read 2026-12-07): of the plugin's routes, both templates call only the `callback_url` the plugin sends, which is `/save-review` for a run and `/ping/{id}` for the test ping, each with the `X-PQM-Token` header; no node calls `/post-score`, `/reviews` or `/trigger-review`, so no template change is expected. The Pro template also PATCHes core's posts route for the post (`post_rest_url`) with the provisioning user's Application Password, the path reproduction step 5 takes. Check the templates again if the fix touches the payload.
- Fact (read 2026-12-07), out of scope because already right: `/insert-block` (`edit_post` on the post, then the gate); Insert into Post on the pages, which already needs the row's edit link; `/dashboard` and `/dashboard/feedback` (no post to act on); `/posts` (no post to act on; what it lists is the open question on `/posts` below); `/workflow` (`postquality_manage_settings` or the token); the setup and n8n routes (`postquality_manage_settings`); the two AJAX handlers and the admin-post workflow download (no post id).
- Hint (owner's brief, 2026-12-07; the builder decides at the plan, not a decision): `/trigger-review` gets a permission callback that takes the request and adds `edit_post` on `post_id`, keeping the no-argument `check_can_trigger()` for `viewer.can_trigger`; `/save-review`'s signed-in path requires `edit_post` on `post_id`, the token path and `/ping` unchanged; `/reviews/{post_id}` adds `read_post`. On the pages, Run and bulk selection hide where a row's `edit_link` is null (`src/kit/runs.js` `canRender()`, `src/post-reviews-table.js`, `src/post-reviews/bulk-bar.js`, `src/post-reviews/detail-panel.js`, `src/dashboard.js` with `src/dashboard/fix-next-queue.js`, and the setup guide's first review, `src/setup/first-review.js`, which lists posts from `GET /posts` and runs Review; only `postquality_manage_settings` holders reach it, Administrators by default, but the Roles tab can grant it to a role that cannot edit others' posts). The post editor's box needs no change: core opens the edit screen only for a user who can edit the post.
- Records at fix: `tests/harness/rest-posts-harness.php` (L208–219 pin today's `/trigger-review` permission callback); `README.md` route rows (L77–81); the access matrix rows (L21–24, the `/save-review` row L31, and L39, whose "n8n credential user calling `GET /post-score`" no template does any more); `memory/freemium-and-roles.md`'s capabilities line; `docs/release-notes/unreleased.md` (absent on main since 4.0.8's notes; created with the line "Authors no longer run agents on, or read the reviews of pending posts by, other authors"); story 109's ticket note stays as history.
- Assumption: severity P0, a security exposure per the scale. Its reach is signed-in Authors on a multi-author site, and no directory user has the plugin yet; P1 is the owner's call if they weigh it lower.
- Assumption: risk high, an authorization change. The check outside these criteria: the owner reads the per-role REST table in the plan before the reply build is released, and the review team's next round reads the fix.
- Assumption: the reproduction is read from the code, not run; criterion 7's Local calls run it.
- Open question: whether `/trigger-review` also refuses post types other than `post`. Today an Editor can run an agent on a published page by its id; the lists, the meta box and the cron cover posts only. Recommendation: refuse any other type with the same 404 copy, since nothing in the plugin offers it.
- Open question: Post Reviews lists another author's pending post with its title, latest score and status for anyone with `postquality_view_reviews` (`GET /posts`), as core's Posts screen lists its title. After criterion 3 its details are refused. Recommendation: keep the row, hide Details where the viewer cannot read the post (a `can_read` flag per item, or the pending status with no `edit_link`); the plan decides.
- Open question: whether `/reviews/{post_id}` treats a password-protected post like criterion 5 (its reviews quote the content). Recommendation: yes, with the same rule, in this fix.
- Open question: whether `/save-review` keeps a signed-in path at all. Neither template uses it; with only an `edit_post` check an Author can still store an invented "Ready to ship" 95 on their own post, which Editors then see on the Dashboard. README and `memory/freemium-and-roles.md` document the path, and the owner's brief keeps it with `edit_post`. Recommendation: accept the token only, unless the plan finds a caller outside the repository; either way README, the matrix and memory follow.
- Open question: a role given a run capability in the Roles tab that cannot edit a post (a Contributor on their own published post) loses Run on it after this fix. Recommendation: accept it and say so in the release-notes line; core's own rule decides who edits a post.
- Decision (owner, 2026-12-07): the open questions above are settled at their recommendations, recorded in the plan's Decisions: `/save-review` and `/ping/{id}` take the token only; `/trigger-review` refuses post types other than `post`; a protected post's content and reviews go only to users who can edit it (`/post-score` answers 403); other authors' pending posts stay listed in `GET /posts` with Run and Details hidden, a per-item `can_read` driving Details; a role granted Run that cannot edit a post loses Run on it, said in the release notes.
