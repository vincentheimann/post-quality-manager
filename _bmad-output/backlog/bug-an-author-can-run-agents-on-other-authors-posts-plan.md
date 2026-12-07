---
title: 'Every REST route that takes a post checks the user''s rights on that post'
type: 'bugfix'
ticket: '153'
created: '2026-12-07'
status: 'built'
baseline_revision: 'd2dfc50150bfb78bf311e8d1e7fda77157caa604'
route: 'full'
route_source: 'pinned'
review: 'quick'
review_source: 'pinned'
lenses_ran: ['quick', 'edge-case-hunter']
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

## Decisions (owner, 2026-12-07)

The owner approved the plan with every open question at its recommendation. The numbers stay, because the frozen block above names them (OQ1 to OQ7).

1. Decision (owner, 2026-12-07): **`/save-review` and `/ping/{id}` accept the webhook token only (OQ1 a); the signed-in path is removed.** Nothing in README, readme.txt, `docs/`, `n8n/` or either template tells anyone to sign in on these routes, and no template version ever did. An unknown integration that posts while signed in now gets 403.
2. Decision (owner, 2026-12-07): **`/trigger-review` refuses post types other than `post`** (OQ2), with the existing 404 copy. The lists, the meta box and the cron are post-only; the `post_type` argument of `/post-score` belongs to a read route.
3. Decision (owner, 2026-12-07): **a password-protected post's content goes only to users who can edit it** (OQ3): `/post-score` answers 403 `pqm_forbidden` otherwise, with no content and no excerpt.
4. Decision (owner, 2026-12-07): **`/reviews` applies the same password rule** (OQ4), because the stored rows quote the content (edits, takeaways, the rewrite).
5. Decision (owner, 2026-12-07): **a `can_read` flag per `GET /posts` item drives Details** (OQ5), computed by the routes' own helper, so it cannot drift from them and covers the protected post.
6. Decision (owner, 2026-12-07): **other authors' pending posts stay listed in `GET /posts`** (OQ6), with title, score and status, as core's Posts screen lists titles; Run and Details are hidden on them. Filtering them would be a ticket of its own.
7. Decision (owner, 2026-12-07): **a role given a run capability that cannot edit a post loses Run on it** (OQ7), and the release notes say so; core decides who edits a post.
8. Decision (owner, 2026-12-07): **the plan is kept whole** (about 4,500 tokens against the template's 1,600): without the UI half (AC6), 4.0.9 would ship Run buttons that answer 403.

## Implementation Notes

- Planned 2026-12-07. The branch is `fix/153-per-post-rights`, cut from `main` after PR #53 (the ticket) merged, so it is no longer stacked. The older local branch `fix/153-per-post-capability-checks` is obsolete and unused.
- This session runs from the workspace root, so bmad-build was applied by hand (workspace CLAUDE.md, owner rule 2026-10-16). The planner and implementer subagents run on Opus 5.5 (owner delegation rule 2026-12-07). The session model (Fable 5.2) frames the work, decides, checks security and does the final check.
- The ticket says `refined: false`. The plan follows the owner's brief of 2026-12-07, and the Decisions above (the open questions the owner settled at the checkpoint) stand in for the refinement.
- The core facts in the Code Map come from a read-only look at the showcase's core files: function excerpts and the WordPress version only.
- Built 2026-12-07 (step 03, the implementer subagent on Opus 5.5, from the rendered `bmad-build` full route; commit, push and the draft PR on the coordinator's instruction, ahead of step 04's review). The six tasks as planned:
  - `class-pqm-rest-api.php`: `can_read_content()` (private), `check_read_reviews()`, `check_can_trigger_post()` registered on `/reviews/{post_id}` and `/trigger-review`; `/post-score` calls `can_read_content()` before any content is read; the trigger callback refuses `'post' !== $post->post_type` with the existing 404 copy; list items append `can_read` after `yoast`; `check_webhook_token()` lost its signed-in branch. `check_can_trigger()` is kept for `viewer.can_trigger`.
  - `tests/harness/post-rights-harness.php` (new, 72 rows): the matrix world plus C1 (the Contributor's own published post, for Decision 7). Its `current_user_can()` maps `edit_post` and `read_post` as WordPress 7.1.4's `map_meta_cap()` does, with core's line numbers; each row dispatches through the registered route (argument defaults, permission, callback). Rows are labelled `[fix]` (hold only with this fix) or `[kept]` (hold on both).
  - 4.0.8 proof: the harness copied into a temporary worktree at tag `v4.0.8` (`daf330f`) gave `39 passed, 33 failed`; the 33 failures are exactly the `[fix]` rows (runs on P1/P2 for all eight commands, the page, the missing post, C on C1, `/reviews` on P2 and P3, `/post-score` on P3, the signed-in `/save-review` and `/ping`, every `can_read` row) and every `[kept]` row passed. The worktree was removed by its path afterwards. The `[kept]` refusal rows (the Contributor's four routes, A's `/post-score` on P2, a wrong or empty token) pass on 4.0.8 by design, because 4.0.8 already refused them, so the proof reads "every `[fix]` row fails, every `[kept]` row passes".
- Review loop fixes (2026-12-07): a run that settles on a listed post the viewer cannot read (`can_read` false) no longer fetches `GET /reviews/{id}` or shows an outcome toast (`src/kit/use-single-run.js`, so on Post Reviews and the Dashboard); on a post the viewer can read but not edit, the panel's empty tabs read the existing "Not run yet." with no invitation or upsell (`src/post-reviews/detail-panel.js`); the harness gained the ticket's AC7 rows `/post-score` for A on A1 and A2 and for E on P1 and P2, and `/reviews` for A on A1, all `[kept]` (now 77 rows; on 4.0.8 `44 passed, 33 failed`, the 33 still exactly the `[fix]` rows). Two Jest tests in `tests/js/post-reviews-table.test.js` cover the first two fixes, each with a control row; both fix rows fail on the code before the fix.
  - Existing harnesses: `rest-posts-harness.php` pins `check_can_trigger_post`, gains a `get_post()` stub and the `read_post` / `edit_post` mapping, and asserts `can_read` in the item keys; `rest-reviews-harness.php` pins `check_read_reviews` and turns the signed-in `/ping` row into a refusal; `quota-harness.php`'s `get_post()` stub gains `post_type`.
  - Pages: `src/post-reviews-table.js` (checkbox and Select all only on rows with `edit_link`, Details and the `postquality_post` auto-open only where `can_read`), `src/post-reviews/detail-panel.js` (one `canRun()` rule: no Run, Re-run, Rewrite, locked button or quota note without `editLink`), `src/dashboard/fix-next-queue.js` (Review needs `edit_link`), `src/dashboard.js` (the first-review notice only when a queued post offers Review), `src/setup/first-review.js` (published posts with `edit_link` only). JS tests: five new tests over the two "Pages" rows, plus a control row; the five fail on the old `src/` (checked by stashing `src/`).
  - Records: README route rows, the access matrix (L21–24, L31, L37; L39 removed), `memory/freemium-and-roles.md` (capabilities line, the gate line, a dated "Per-post rights" bullet with core's facts and line numbers), `memory/MEMORY.md`'s index line, `docs/release-notes/unreleased.md` (new). The ticket's Notes gained one Decision line pointing here.
- Matrix note, not a code change: the row "Wrong or empty token" says 403, while WordPress answers a refused `permission_callback` with `rest_authorization_required_code()`, 401 when no user is signed in (`rest-api.php` L1438), as on 4.0.8. The harness asserts 401 `rest_forbidden`, which is the row's "as on 4.0.8"; nothing in the plugin decides that status.
- Found while building, outside this fix: `POST /save-review` with the token and no `result` parameter passes `null` to `PostQuality_DB::save_review( array $result )` and fails with a PHP TypeError (500). Every template sends `result`, so no site meets it; worth a backlog ticket.
- `node --check`: no plain JS file was touched (the five `src/` files are JSX, covered by `npm run lint:js`, `npm run test:unit` and `npm run build`).
- The Local walk did not run: the showcase answered `core version` (7.1.4) but every command that loads WordPress answered "Error establishing a database connection", so the site is stopped in Local. Nothing on the site was changed (no backup was needed: only read-only file reads of core for the line numbers). The coordinator runs the walk once the owner starts the site.
- Local walk, 2026-12-07 (AC3), by a subagent on Opus 5.5 on the showcase, following `docs/local-verification.md` steps 1 to 11:
  - Build: the Pro build `npm run zip` made at `3a50b25` (header 4.0.8). It was unlicensed (`is_pro()` false). Its first load ran the story 91 upgrades over the showcase's own 3.9.0 Free build.
  - Versions: WordPress 7.1.5, PHP 8.5.12, MySQL 8.4.0, WP-CLI 2.12.0. The preflight read 7.1.4. The showcase's own WP-Cron then auto-updated core to 7.1.5 (the minor release), and `version.php` was written 35 s before the backup began. So the backup, every call and the restore were on 7.1.5. After the restore, core's checksums verify and `db_version` matches the files.
  - The world: `pq-smoke-author` (A, owns A1 and A2), `pq-smoke-author-b` (B, owns P1, P2 and P3), `pq-smoke-editor` (E), `pq-smoke-administrator` (Adm) and `pq-smoke-contributor` (C, owns C1, published). PG is a page by Adm. The users were made by WP-CLI with generated passwords that were never printed.
  - How the calls ran: each call went through `rest_do_request()` in `lwp --user=<login> eval-file`. The token rows ran with no user, and the token was read inside PHP and never printed. Each call counted the capture's lines, the reviews table's rows and the caller's quota meta before and after. `n8n_webhook_url` pointed at `bin/webhook-capture.py` on 127.0.0.1, and `author_quota` was 20.
  - Walk craft: WP-CLI without `--user` creates a pending post with no slug, because core clears the slug when the user cannot publish. So the walk set A2's and P2's slugs as Adm for `/post-score`. For `/ping/{id}`, the pending ping was written with `update_option()` and claimed within its 60 s.

  | # | Caller | Route and posts | Matrix | Got |
  |---|---|---|---|---|
  | 1 | A | `POST /trigger-review` A1, A2 | 200 | 200, `success` true, quota 20 → 19 → 18 left |
  | 2 | A | `/trigger-review` P1 and P2 (review, takeaways), P3, PG | 403 `rest_forbidden` | 403 `rest_forbidden` |
  | 3 | A, E, Adm | `/trigger-review` on an id that does not exist | 403 (was 404) | 403 `rest_forbidden` |
  | 4 | E, Adm | `/trigger-review` P1, P2, A1 | 200 | 200, quota null (exempt) |
  | 5 | E, Adm | `/trigger-review` PG | 404 `pqm_invalid_post` | 404 `pqm_invalid_post` |
  | 6 | B | `/trigger-review` P1, P3 (own); A1 | 200; 403 | 200; 403 `rest_forbidden` |
  | 7 | C | `/trigger-review` P1, P2, A1, PG, C1 (own, Decision 7) | 403 | 403 `rest_forbidden` |
  | 8 | A, after `lwp cap add author postquality_run_paid_agents` | `/trigger-review` `rewrite` on P1 and P2; `sources`, `seo`, `audit` on P1 | 403 `rest_forbidden` | 403 `rest_forbidden` |
  | 9 | Same A; E (controls) | `rewrite` on A1 (A's own); `rewrite` on P1 (E) | refused by the gate | 403 `pqm_feature_gated` |
  | 10 | A | `GET /reviews` P2, P3 | 403 | 403 `rest_forbidden` |
  | 11 | A | `/reviews` P1, A1, A2 | 200 | 200 (3, 3 and 1 rows) |
  | 12 | E, Adm, B | `/reviews` P3 | 200 | 200 (1 row) |
  | 13 | E, Adm | `/reviews` P2 | 200 | 200 (2 rows) |
  | 14 | E | `/reviews` on an id that does not exist | not in the matrix | 403 `rest_forbidden` |
  | 15 | C | `/reviews` P1, P2, P3 | 403 | 403 `rest_forbidden` |
  | 16 | A | `GET /post-score` with P3's slug | 403 `pqm_forbidden`, no content | 403 `pqm_forbidden`, no content or excerpt in the body |
  | 17 | E, Adm, B | `/post-score` P3 | 200 with the content | 200 with content, content_html and excerpt |
  | 18 | A | `/post-score` P1; P2 | 200; 403 | 200; 403 `pqm_forbidden` |
  | 19 | A; E | `/post-score` A1, A2; P1, P2 | 200 | 200 |
  | 20 | C | `/post-score` P1, P3 | 403 | 403 `rest_forbidden` |
  | 21 | A | `GET /posts` | P2: null, false. P1: null, true. P3: null, false. A1, A2: link, true. `viewer.can_trigger` true | Exactly that. C1: null, true |
  | 22 | E | `GET /posts` (control) | not in the matrix | every test post: link, true |
  | 23 | C | `GET /posts` | 403 | 403 `rest_forbidden` |
  | 24 | No user, valid token | `POST /save-review` P1, P2 | 201 | 201, one row each |
  | 25 | No user; wrong, empty or no token | `/save-review` P1 | 403, "as on 4.0.8" | 401 `rest_forbidden` |
  | 26 | Signed in, no token: A (P1, A1), E, Adm and C (P1) | `/save-review` | 403, nothing stored | 403 `rest_forbidden`, no row |
  | 27 | Signed in, no token: A, Adm | `POST /ping/{id}` (the pending ping) | 403 | 403 `rest_forbidden`; the ping is marked `refused` |
  | 28 | No user, wrong token | `/ping/{id}` | 403, "as on 4.0.8" | 401 `rest_forbidden` |
  | 29 | No user, valid token | `/ping/{id}` | 200 | 200 `ok`; the ping is marked `received` |

  - Every row matches the matrix except rows 25 and 28, which answer 401. That is the slip already noted above: WordPress answers 401 to a refused permission callback when no user is signed in, as on 4.0.8.
  - No side effect from the refusals:
    - Every refused `/trigger-review` call (rows 2, 3, 5, 6's A1, 7, 8, 9) left the capture, the reviews table and the caller's quota unchanged (+0, +0, same count).
    - Over the whole walk, the capture holds 10 lines, one per accepted run: A1 three times, A2 once, P1 three times, P2 twice, P3 once. Each carries the token header, and none is for PG, C1, a missing id or a paid command.
    - The reviews table went from 30 to 42 rows: 10 `processing` rows and the 2 token saves.
    - The quota meta reads 2 for A and 2 for B, from their own runs; no other user has any.
  - `debug.log` (step 9): 212 lines, all of them WP-CLI's own PHP 8.5 deprecation (`Colors.php` L95). Nothing came from the plugin, WordPress or another plugin.
  - Restore (steps 10 and 11):
    - The listener was stopped by its recorded PID, and port 8765 is free.
    - The backed-up plugin was reinstalled, and the import dropped 13 tables and restored 13. `wp-config.php` was copied back (`cmp` identical) and `debug.log` was deleted.
    - Step 11 printed `plugin list: same`, `tables, reviews, users, log: same` and `plugin files, wp-config.php: same`.
    - No `pq-smoke-*` user, test post or ping option is left, Authors no longer hold the paid capability, and there is still no mu-plugins folder.
    - The site keeps WordPress 7.1.5 (see Versions).

## Plan Change Log

## Review Triage Log

Review of 2026-12-07 (lenses: quick, edge-case-hunter; the second added by the coordinator because the change is a security fix). Verdicts by the coordinator.

| # | Lens | Finding | Verdict | Route | Evidence |
|---|---|---|---|---|---|
| 1 | quick, edge-case | A run settling on a listed post with `can_read` false fetches `GET /reviews/{id}` (403) and shows a toast pointing to Details the row lacks (`src/kit/use-single-run.js`) | medium | patch | Both lenses traced the same path through `usePolling` and `settledToast()`; fixed in d5f82c9, a Jest row fails on the old code |
| 2 | quick, edge-case | Details on a post the viewer can read but not edit still invites a run or upsells Pro (`src/post-reviews/detail-panel.js`) | low | patch | `NotRunNote` and the History empty state rendered whatever `editLink` was; a direct correction, fixed in d5f82c9 with a Jest row |
| 3 | quick | The harness lacks rows the ticket's AC7 names (`/post-score` A on A1, A2, E on P1, P2; `/reviews` A on A1) | low | patch | The five rows were absent; added in d5f82c9, all `[kept]`, 77 rows pass |
| 4 | quick | AC3, the Local walk, has not run | medium | closed | True at review time: the showcase was stopped in Local. The walk ran later on 2026-12-07 (record in Implementation Notes, commit 94dc81e): every row as expected, the two no-user token rows answer 401 as row 5 explains |
| 5 | quick | The harness asserts 401 where the frozen matrix row "Wrong or empty token" says 403 | false | rejected | The row reads "as on 4.0.8", and 4.0.8 answers 401 with no user (`rest_authorization_required_code()`); the behaviour is unchanged, the number in the row is a slip. Reported to the owner |
| 6 | edge-case | The setup guide's first review misses an in-flight review, or says "No published posts yet", when the viewer cannot edit the posts (`src/setup/first-review.js`) | low | rejected | The setup guide needs `postquality_manage_settings`, held by Administrators, who can edit every post; reaching it takes a custom role, and the fix adds a branch and new copy |
| 7 | edge-case | A `get_edit_post_link` filter returning an empty string hides Run although the route would accept; add a `can_run` field | low | rejected | Unlikely in everyday use, and the fix adds a response field; Decision 5 chose `edit_link` for Run |
| 8 | edge-case | The 4.0.8 proof cannot make "every refusal row" fail: `[kept]` refusals pass there by design | low | rejected | A wording point whose fix edits this plan's criteria; the Implementation Notes now state the proof as "every `[fix]` row fails, every `[kept]` row passes" (44 passed, 33 failed on v4.0.8) |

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
