---
title: 'Every REST route that takes a post checks the user''s rights on that post'
type: 'bugfix'
ticket: '153'
created: '2026-12-07'
status: 'draft'
route: 'full'
route_source: 'pinned'
review: ''
review_source: ''
lenses_ran: []
review_loop_iteration: 0
context: ['{project-root}/docs/local-verification.md']
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The routes that take a post check only the plugin's role capabilities, never the user's rights on that post. An Author can run agents on another author's published or pending post (the site's key and the Author's quota are spent; with a Roles-tab grant, that includes Rewrite). An Author can also read the stored reviews of another author's pending post and store invented review rows for any post through `/save-review`'s signed-in path. A user who cannot edit a password-protected post can read its content through `/post-score`. WordPress.org's pre-review of 4.0.8 flagged `/trigger-review`, and this bug blocks story 38's reply build.

**Approach:** Each route asks WordPress core about the post in the request. Running needs `edit_post`, reading needs `read_post`, and the content of a password-protected post also needs `edit_post`, which is the rule core's posts route applies. `/save-review` accepts n8n's token only (OQ1 a), and `/trigger-review` refuses post types other than `post` (OQ2). The admin pages offer Run, selection and Details only where the routes allow them. They read this from `GET /posts`: its existing `edit_link` and one new `can_read` flag per item (OQ5).

## Boundaries & Constraints

**Always:** A refusal happens in the route's `permission_callback`, or for `/post-score` before any content is read, so nothing is sent, stored, spent or notified. Core decides who may edit or read, through `current_user_can( 'edit_post' | 'read_post', $id )`; the code never names a role. These stay as on 4.0.8: the token paths of `/save-review` and `/ping/{id}`, the payload, the order of the gate and the quota, what `viewer.can_trigger` means, and every run a user may make today. Refusals reuse existing copy (core's `rest_forbidden`, the 404 `pqm_invalid_post`, the 403 `pqm_forbidden`), so there are no new strings. The commit is a `fix:` commit, so release-please proposes 4.0.9.

**Never:** Change the n8n templates or the payload. Filter the rows or counts of `GET /posts` (OQ6). Touch the meta box: core opens `post.php` only for a user who holds `edit_post` (checked in WP 7.1.4, `wp-admin/post.php` L153). Add Pro code. Bump a version by hand. Rely on `post_password_required()`.

## I/O & Edge-Case Matrix

The test world:
- Author A owns A1 (published) and A2 (pending).
- Author B owns P1 (published), P2 (pending) and P3 (published, with a password).
- E is an Editor, Adm an Administrator, C a Contributor with the default role map (no plugin capability).
- PG is a published page.

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Run own post | A runs `POST /trigger-review` on A1 or A2 | 200 as on 4.0.8 (gate, quota, webhook, `processing` row) | No error expected |
| Run another author's post | A runs it on P1 or P2 with any command (Rewrite: Pro, licensed, Roles grant) | 403 `rest_forbidden` | The permission callback refuses: no webhook, row, quota or notification |
| Editor or Administrator | E or Adm runs it on P1 or P2 | 200 as on 4.0.8 | No error expected |
| A page (OQ2) | E runs it on PG | 404 `pqm_invalid_post` with the existing copy | Refused after the gate and the quota, before the webhook |
| Missing post | Any user with a run capability, an id that does not exist | 403 (was 404) | Core maps `edit_post` on a missing post to `do_not_allow` |
| No plugin capability | C calls each of the four routes | 403 as on 4.0.8 | No error expected |
| Reviews the user cannot read | A calls `GET /reviews/P2` | 403, no rows | No error expected |
| Reviews the user can read | A on P1 or A2; E or Adm on any post | 200 with the rows, as on 4.0.8 | No error expected |
| Reviews of a protected post (OQ4) | A on P3; then E, Adm and B on P3 | A: 403. E, Adm, B: 200 as on 4.0.8 | No error expected |
| Protected content (OQ3) | A calls `GET /post-score` with P3's slug | 403 `pqm_forbidden`, with no content and no excerpt | No error expected |
| Protected content, editors | E, Adm and B call it for P3 | 200 with the content, as on 4.0.8 | No error expected |
| `/post-score`, other posts | A on P1; A on P2 | 200 as on 4.0.8; 403 as on 4.0.8 | No error expected |
| n8n's token | No user, valid `X-PQM-Token`: `/save-review` for any existing post, `/ping/{id}` for the pending test | 201 and 200, as on 4.0.8 | No error expected |
| Signed in, no token (OQ1 a) | A on P1 or A1; E on P1 | 403, nothing stored | Under OQ1 (b): 403 on P1, 201 for A on A1 and for E on P1 |
| Wrong or empty token | No user | 403 as on 4.0.8 | No error expected |
| List flags | A calls `GET /posts` | P2: `edit_link` null, `can_read` false. P1: null, true. P3: null, false. A1 and A2: a link, true. `viewer.can_trigger` stays true | No error expected |
| Pages: row the user cannot edit | Its `edit_link` is null | No checkbox, left out of Select all. In Details: no Run, Re-run, Rewrite, locked button or quota note. No Review button in the queue. Not offered in the first review | No error expected |
| Pages: row the user cannot read | Its `can_read` is false | No Details button; `?postquality_post=<id>` opens no panel | No error expected |

</frozen-after-approval>

## Code Map

- `post-quality-manager/includes/class-pqm-rest-api.php`:
  - Route registration, L40–75.
  - `check_can_trigger()` L272: keep it, because `viewer.can_trigger` reads it (L1007).
  - `check_can_insert()` L289 is the precedent: it checks `edit_post` in the permission callback and returns false.
  - `check_webhook_token()` L328: its signed-in branch is L329–332, and `check_ping_token()` L351 shares it.
  - `post_score_callback()`: the `read_post` check is at L433, before the content is read at L448.
  - `get_reviews_callback()` L628: its body does not change.
  - `trigger_review_callback()`: the post check is at L711–718.
  - The list item is built at L987–1004.
- WordPress core, read on 2026-12-07 on the showcase (7.1.4) for these behaviours. The ticket read the same on 6.6.
  - `get_edit_post_link()` returns null without `edit_post`.
  - `map_meta_cap()` maps `read_post` on a public post to `read` whatever its password. On the user's own post it maps to `read`; on any other post, to `edit_post`.
  - `WP_REST_Posts_Controller::can_access_password_content()` gives a protected post's content only to an `edit_post` holder in the edit context, or to a request that sends the password.
- Post-only today:
  - The lists: `class-pqm-db.php` L291, L401, L458 and L524.
  - `class-pqm-meta-box.php` `POST_TYPE` L30.
  - The cron, through `get_posts_needing_review()`.
- `src/post-reviews-table.js`:
  - In `PostRow`, the checkbox is at L226–241 and Details at L289–300.
  - `selectable` L459, `isOpen` L607.
  - `editLink` is passed to the panel at L636.
- `src/post-reviews/detail-panel.js`:
  - `CommandButton` L102.
  - `ReviewTab` `anyButton` L154; `AgentTab` quota note L250.
  - `editLink` already gates Open in editor (L168) and Insert (L213).
- The Dashboard queue:
  - `src/dashboard/fix-next-queue.js`: Review at L73; the `edit_link` precedent is at L91.
  - `src/dashboard.js` L219: the notice "run your first review".
- `src/setup/first-review.js` L108: the filter for published posts. Its empty-list notice already exists.
- No change: `src/post-reviews/bulk-bar.js` (it is given `selection`) and `src/meta-box/`.
- Harnesses:
  - `tests/harness/insert-block-harness.php` L20–57: the per-post `current_user_can` stub to model.
  - `rest-posts-harness.php`: L210–219 pin today's callback; its `current_user_can` stub at L58 ignores the post id, and it has no `get_post` stub.
  - `rest-reviews-harness.php`: L134 pins `/reviews`; L387–389 pin the signed-in path of `/ping`.
  - `quota-harness.php` L41–43: the `get_post` stub has no `post_type`.
- JS tests: the fixtures `tests/js/post-reviews-table.test.js` L104, `fix-next-queue.test.js` L37 and `setup-first-review.test.js` L52 (this one has no `edit_link`).
- Templates (no change): both call the plugin only through `callback_url` (POST Result to WordPress), with an `X-PQM-Token` header and no credential, and have done so since the first template (`14d68ae`). No node calls `/post-score`, `/reviews` or `/trigger-review`. The Pro Rewrite node's Application Password is used against core's posts route, not against this plugin's routes.
- Records:
  - `README.md` L77–81.
  - The access matrix (`spec-freemium-and-roles/access-matrix.md`) L21–24, L31, L37 and L39.
  - `memory/freemium-and-roles.md` L12.
  - `docs/release-notes/unreleased.md` does not exist yet.

## Tasks & Acceptance

**Execution:**
- [ ] `post-quality-manager/includes/class-pqm-rest-api.php`:
  - A private helper `can_read_content( int $post_id )`: the post exists, the user holds `read_post`, and holds `edit_post` too when the post has a password. Its docblock points to `memory/freemium-and-roles.md` for core's behaviour.
  - `check_can_trigger_post( $request )` = `check_can_trigger()` and `edit_post` on `post_id`. It becomes `/trigger-review`'s permission callback.
  - `check_read_reviews( $request )` = `check_view_reviews()` and `can_read_content()`. It becomes the permission callback of `/reviews/{post_id}`.
  - `/post-score` calls `can_read_content()` in place of the `read_post` check at L433.
  - The condition at L712 also refuses `'post' !== $post->post_type`.
  - List items gain `can_read`.
  - `check_webhook_token()` loses its signed-in branch (OQ1 a).
  - The docblocks follow.
  - Rationale: the root cause is in this file, and each refusal comes before any side effect.
- [ ] `tests/harness/post-rights-harness.php` (new): every server row of the matrix over the role-and-post world.
  - A `current_user_can( $cap, ...$args )` stub maps `edit_post` and `read_post` the way core does for `post` and `page`, citing core's line numbers.
  - Each row calls the route's registered `permission_callback`, then the callbacks: `/post-score`, `/trigger-review` (webhook capture, rows, quota) and the list items.
  - Rationale: AGENTS.md requires a harness for this matrix.
- [ ] `tests/harness/rest-posts-harness.php`, `rest-reviews-harness.php`, `quota-harness.php`:
  - Update the pins at L210 and L134.
  - The `/ping` row at L387–389 becomes a refusal under OQ1 (a).
  - Add the `get_post` stub and the meta-capability mapping that `can_read` needs.
  - Give the `get_post` stub in quota-harness a `post_type`.
  - Rationale: these pin the old behaviour.
- [ ] `src/post-reviews-table.js`, `src/post-reviews/detail-panel.js`, `src/dashboard/fix-next-queue.js`, `src/dashboard.js`, `src/setup/first-review.js`:
  - Offer Run, selection, the queue's Review, the first-review notice and the first review only where `edit_link` is set, the same test Open in editor and Insert already use.
  - Offer Details and the auto-open only where `can_read` is true.
  - Rationale: AC6, so the pages never offer what the routes refuse.
- [ ] `tests/js/post-reviews-table.test.js`, `fix-next-queue.test.js`, `setup-first-review.test.js`:
  - The fixtures carry `edit_link` and `can_read`.
  - Add tests for the two "Pages" rows of the matrix.
  - Rationale: only a browser shows those rows.
- [ ] Records:
  - `README.md` L77–81: the auth of the four routes.
  - The access matrix: L21–24, L31 and L37; L39 goes, since no template calls `/post-score` any more.
  - `memory/freemium-and-roles.md`: the capabilities line, plus a dated line with the core facts.
  - `docs/release-notes/unreleased.md` (new): one line saying that Authors no longer run agents on other authors' posts or read the reviews of their pending posts, that `/save-review` takes n8n's token only, and that a role given Run in the Roles tab now runs agents only on posts it can edit (OQ7).
  - Rationale: the Definition of Done.

**Acceptance Criteria:**
- Given `post-rights-harness.php` copied into a temporary worktree at `427f84b` (4.0.8's `includes/`), when it runs, then every refusal row and every `can_read` row fails and every allowed row passes. On the branch, every row passes.
- Given both templates, when the branch is compared with its base, then `git diff --stat` shows nothing under `post-quality-manager/templates/`, and the template-contract rows of `rest-reviews-harness.php` stay green.
- Given the Local walk below, when one REST call runs per role and per route, then each status code matches the matrix and is recorded in Implementation Notes; the site is then restored.

## Open Questions

Each entry is assumed at its recommendation in the plan above, and the owner rules on it at the checkpoint.

1. **Does `/save-review` keep a signed-in path?**
   - Recommended: (a) the token only. Nothing in README, readme.txt, `docs/`, `n8n/` or either template tells anyone to authenticate this route with an Application Password. README L80 and the memory line only say that the path exists, and no template version ever used it.
   - What (a) costs: an unknown integration that posts while signed in would get 403. `/ping/{id}` shares the helper, so its signed-in path goes too; it has no caller.
   - (b) Keep the path and require `edit_post` on `post_id`. What it costs: an Author can still store an invented "Ready to ship" 95 on their own post, and Editors see it. `/ping` has no `post_id`, so it needs its own branch to keep its signed-in path; otherwise it loses that path anyway.
2. **Does `/trigger-review` refuse post types other than `post`?**
   - Recommended: yes, refuse them. The lists, the meta box and the cron are all post-only. Story 35's type-agnostic `post_rest_url` makes the payload robust; it does not make pages a run target. The `post_type` argument of `/post-score` belongs to a read route.
   - What allowing them costs: an Editor can run an agent by id on any type they can edit, outside every screen.
3. **What does `/post-score` answer a non-editor for a protected post?**
   - Recommended: 403. It takes one check, and the route has no use without the content.
   - The other choice: 200 without `content`, `content_html` and `excerpt`. That gives the route a second response shape.
4. **Does `/reviews` apply the same password rule?**
   - Recommended: yes, because the stored rows quote the content (edits, takeaways, the rewrite).
   - What `read_post` alone costs: a non-editor reads those quotes.
5. **How does the page know when to hide Details?**
   - Recommended: a `can_read` flag per item, computed by the route's own helper. That is one line on the server, it cannot drift from the route, and it covers the protected post.
   - The other choice: the client rule "pending and no `edit_link`", plus a plain refusal inside the panel. That needs no new field, but a protected post's Details still opens and then refuses.
6. **Does `GET /posts` still list other authors' pending posts?**
   - Recommended: keep them listed (title, score and status, as core's Posts screen lists titles).
   - Filtering them out is not a one-line change: three queries, the counts, and the Dashboard's tiles and trend would all have to change. It would be a ticket of its own.
7. **What about a role that holds a run capability but cannot edit a post?** For example, a Contributor on their own published post, after a Roles-tab grant.
   - Recommended: it loses Run on that post, and the release-notes line says so, because core decides who edits a post.
   - The other choice: a special case, which contradicts AC1.
8. **Scope**: this plan is about 4,500 tokens (between 4,200 and 5,000, measured), against the template's 1,600.
   - Recommended: keep it whole. It has one goal; without the UI half (AC6), 4.0.9 would ship Run buttons that answer 403.
   - The other choice: split the UI into a follow-up.

## Implementation Notes

- Planned 2026-12-07 on `fix/153-per-post-capability-checks`. The branch is cut from `chore/review-round-1-tickets` (draft PR #53, not merged), which carries the ticket, so this branch is stacked on PR #53 until the owner merges it. Rebase it on `main` after that merge.
- This session runs from the workspace root, so bmad-build was applied by hand (workspace CLAUDE.md, owner rule 2026-10-16). The planner and implementer subagents run on Opus 5.5 (owner delegation rule 2026-12-07). The session model (Fable 5.2) frames the work, decides, checks security and does the final check.
- The ticket says `refined: false`. The plan follows the owner's brief of 2026-12-07, and the Open Questions above stand in for the refinement.
- The core facts in the Code Map come from a read-only look at the showcase's core files: function excerpts and the WordPress version only.

## Plan Change Log

## Review Triage Log

## Design Notes

- A refusal in the permission callback means WordPress never calls the route's callback. That is what keeps "nothing sent, stored or spent" true without a guard on every branch of the callback.
- `edit_link` is core's own `edit_post` answer, the same rule `/trigger-review` now applies, so it needs no new field. `can_read` is needed because a protected post is `publish`, so the client cannot derive the rule.
- The password rule follows core's posts route rather than `post_password_required()`. That function reads the visitor's cookie: n8n and WP-CLI never carry it, and core's REST route ignores it.
- Skipped: a Dashboard render test for the first-review notice. Add it when `dashboard.js` gets a test file.
- Skipped: copy for a holder of `postquality_manage_settings` who has no editable published post. The first review then reads "No published posts yet…". Add copy when such a role is reported.
- Skipped: an ADR. ADR 0010 already makes the token the callback's credential.
- Skipped: renaming the access matrix's stale `pqm_` capability names. The touched rows keep the names the file uses.

## Verification

**Commands:**
- `php -l` on each touched PHP file -- expected: no syntax errors
- `for f in tests/harness/*.php; do php "$f" || break; done` -- expected: every harness green, the new one included
- `git worktree add "$S/wt-408" 427f84b`, then copy the new harness into it, run it, and `git worktree remove "$S/wt-408"` -- expected: the refusal and `can_read` rows fail, the allowed rows pass
- `npm run lint:js && npm run test:unit` -- expected: both green
- `git diff --stat origin/main -- post-quality-manager/templates/` -- expected: empty

**Manual checks (if no CLI):**
- The Local walk, per `docs/local-verification.md`, run by the builder's agent on the showcase with a Pro build.
  - Run steps 1 to 5. Then add `pq-smoke-author-b` (an Author) with P1, P2 and P3, give `pq-smoke-author` A1 and A2, and use one published page.
  - Then, through `rest_do_request()`, for administrator, editor, author and contributor: `/trigger-review` on P1, P2, A1 and the page; `/reviews` on P2 and P3; `/post-score` with P3's slug; `/save-review` without a token on P1. Finally, a token call with no user to `/save-review`; the token is read inside `eval` and never printed.
  - Rewrite row: run `lwp cap add author postquality_run_paid_agents`, then expect `403 rest_forbidden` (4.0.8 answers `pqm_feature_gated` on an unlicensed site; the licensed 200 is the harness's row).
  - Record a table of role, route and status code (with the error code) in Implementation Notes, and nothing else: no titles, URLs or token. Then run steps 9 to 11, with "same" three times.
- Owner look, optional, in one sitting: as `pq-smoke-author` on Post Reviews, other authors' rows show no checkbox and no Run button, and their pending rows show no Details.
