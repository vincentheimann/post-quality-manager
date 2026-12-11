# postquality.com — Simplification brief (story 166)

_Written 2026-12-11 from the live site at plugin 4.0.9 values, the day after 4.1.0. Where this brief differs from [EXPERIENCE.md](EXPERIENCE.md) or [build-brief.md](build-brief.md), this brief wins. [DESIGN.md](DESIGN.md) stays the visual identity (Navy and check): no new colour, type size or icon._

**The owner's goal (2026-12-11):** the site says too much and the visitor is lost. It must be much simpler, apply good UX practice with subtle, honest nudges, present what the plugin is for, and sell Pro.

**What the visitor sees after the three builds:** a home page of five short blocks whose button installs the plugin in one click and whose middle block shows what Pro does; a Features page that sells Pro by outcome, with a buy path; a pricing page with one default pack and the guarantee beside the buttons. **What does not change:** the look, the URLs, the prices, the policies, the documentation's setup steps, the pictures.

## 1. Analysis

### Measured on the live site, 2026-12-11

| Page | Words in `main` | h2 sections | Buttons | Captures |
|---|---|---|---|---|
| `/` | 687 | 5 (7 blocks) | 7, three labels | 3 |
| `/pricing/` | 652 | 3, plus 6 FAQ answers | 3 visible (9 in the markup) | 0 |
| `/docs/features/` | 820 | 12 | 0 | 13 |
| `/docs/` | 1,066 | 7, plus 4 FAQ answers | 1 | 2 |

### Why the visitor is lost

1. **The hero shows the hurdles before the product.** Eight elements sit above the Dashboard picture: eyebrow, headline, lead, requirement box, two buttons, version line, action note, three ticks. n8n and the Anthropic key are named three times there. At 1280 × 800 the picture starts below the first screen.
2. **The main button does not do what it says.** "Get the free plugin" appears four times (header, hero, Free card, closing) and always jumps to the What you need block. The install is a second button with another label, under more text.
3. **Nothing sells Pro.** Pro is a list of feature names ("Rewrite, Sources, SEO and Audit agents", "Per-agent model and instructions"). No page shows what Rewrite or Automated Reviews does for the blogger next to a way to buy. The 13 captures that could show it sit on a page filed under Docs, in the order of the plugin's menus, with no button.
4. **The home page answers every question at once.** The setup guide capture, the data-flow diagram, three chips, the fit paragraph, two plan cards and two assurance cards serve a visitor who has already decided. The same facts repeat: n8n and the key five times, the version line twice, the guarantee and "nothing deleted" three times each.
5. **The words are the plugin's.** "Agents", "pillars", "Blog Profile", "Insert into Post", "Roles tab", "seller of record" come before the visitor has a reason to learn them.
6. **Pricing gives no help choosing.** Three equal cards; a three-line legal paragraph stands between the buttons and the guarantee; the table lists feature names again.
7. **The header offers five choices.** Support is also in the footer.

### What works and stays

The headline; the Navy and check design; the honest stance (no invented proof, no tracking, no script); the Dashboard capture; the currency switch; the pricing FAQ; the monthly price hint; the documentation's setup steps.

### Two visitors, two money pages

- **A blogger who does not know the plugin** lands on `/`. Their path: install Free, get a first score, meet the locked Pro buttons in WP Admin. The home page's job is the install, with Pro made desirable on the way.
- **A Free user** arrives on `/pricing/` from an upgrade link in the plugin. They know the product and want the price, the safety of the purchase and the button.
- `/docs/features/` serves both when they ask "what exactly do I get for 49?".

### 4.1.0 (released 2026-12-10), checked against the site

| Item | Finding | Action |
|---|---|---|
| `_config.yml` | still `version: "4.0.9"`, `version_date: "2026-12-07"`, `tested_up_to: "7.1.5"`, `changelog_url` …`/v4.0.9` | `"4.1.0"`, `"2026-12-10"`, `"7.2"` (the readme's `Tested up to`; it gives no patch level), …`/v4.1.0` |
| "Could not complete" status | new: a post whose latest run failed has its own chip in Post Reviews and tile on the Dashboard and leads Fix next; the site never mentions it | one sentence in the documentation's "Using it" |
| Claude Fable 5.2 | listed first in Settings → AI; the default stays Claude Sonnet 5.5, so the cost figures hold (`check_cost_copy.py`: NO PROBLEMS) | none in the text; the `feature-ai` capture lacks the new hint line under Default Model |
| n8n names read PostQuality | the site quotes no workflow or credential name | none |
| Setup guide follows what is set up | every label the site quotes is unchanged; the welcome notice no longer prints on the Dashboard, and the plugin's README still words it as the site does | none |
| Other captures | the demo data has no failed run, so no chip or tile is missing from `dashboard`, `dashboard-phone`, `review-list` | none |

Not checked from the repository: that WordPress.org serves 4.1.0 (the release records say so) and the patch level of WordPress 7.2.

## 2. Decisions

Owner, 2026-12-11:

- **S1 The main button installs.** "Get the free plugin" leads to the WordPress.org listing everywhere (header, hero, What you need, closing). One line under the hero buttons names the requirements and links to What you need.
- **S2 The 1-site pack is the default.** It is the highlighted card on `/pricing/`, labelled by who it is for. Never "most popular" or any claim about other buyers.
- **S3 The Features page sells Pro.** Outcomes first, the existing captures, a path to pricing. The Settings reference moves to the documentation. The URL `/docs/features/` stays.

Proposed here, the owner's to refuse before the build starts:

- **S4 The pre-launch state goes.** The plugin is listed and Pro is on sale. Every `{% if site.launched %}` keeps its launched branch only; `launched`, `github_release_url` and `_includes/interest-href.html` are removed. Git history restores them.
- **S5 The home page has five blocks**, in this order: hero, what a review gives, what Pro adds, what you need, closing. The How it works steps, the setup guide capture, the flow diagram, the chips, the plan cards and the assurance cards leave the home page. The setup capture stays in the documentation.
- **S6 The header has three links**: Features, Pricing, Docs. Support stays in the footer.
- **S7 The hero lead says "PostQuality".** The lockup beside it and the page title carry the full name; this replaces "the hero lead names it in full again" in EXPERIENCE.md § Voice and Tone. Every other page still names PostQuality Content Review Manager once in its h1 or lead.
- **S8 One fact, one place per page.** The requirement, the guarantee, "nothing deleted" and the version line each appear once on a page, where the visitor decides.
- **S9 Reference sentences live in the documentation.** `docs.md` keeps the site README's drift rule word for word. `features.md` makes no claim that a reference sentence in `docs.md` does not carry; its bold labels are still the plugin's own strings.

## 3. Nudges

Each is true and none hides a choice.

| Nudge | Where | Why it is honest |
|---|---|---|
| One primary action per screen, same label and same destination | every page | the visitor never guesses what a button does |
| The product first | hero: the Dashboard in the first screen | it is the real screen, captioned as demo data |
| A default choice | the 1-site pack carries the dark card and the primary button | it fits the solo blogger the plugin is built for; the two other packs stay one click away |
| Risk reversal beside the price | guarantee, cancel any time and "nothing deleted" as three ticks under the buy buttons | all three are in the terms and the refund policy |
| The monthly reframe | "about 4 USD a month" under each yearly price | arithmetic on the real price; the yearly price stays the large figure |
| Free is the trial | closing action and pricing lead | Free has no time limit and no card |
| Outcomes before names | Pro copy says what changes for the blogger, then names the command | every outcome is a fact of the plugin |
| Details behind a disclosure | the per-command reference on the Features page, the FAQ | nothing is removed, only folded |
| An exit that stays in the path | under the comparison table: a link to the free plugin | a visitor not ready to buy still installs |

Not used, as before: countdowns, scarcity, ratings or counts the listing does not have, "most popular", pre-ticked boxes, results figures, any script, any analytics.

## 4. Page structures and copy

Copy is final unless a fact check against the plugin at the built version fails; then the fact wins and the implementer reports the sentence. Words in **bold** are button or link labels. Budgets count the visible words inside `main`.

### `/` — at most 350 words, 4 h2, 6 buttons

**Block 1, hero** (dark). At most five elements above the picture.

- Eyebrow: AI content reviews for WordPress
- h1: Score every post. Know what to fix next. (the highlight bar under "fix next" stays)
- Lead: Older posts quietly fall behind your best work. PostQuality reviews each one with AI, inside WP Admin, and ranks what to fix first.
- Buttons: **Get the free plugin** (primary, to the WordPress.org listing; accessible name ends " on WordPress.org") · **See what Pro adds** (secondary, to `#pro`)
- Note, one line: Free on WordPress.org. Runs on your own n8n and Anthropic API key. **What you need** (to `#need`)
- The Dashboard capture, its alt and caption unchanged.

Gone from the hero: the requirement box, the version line, the action note, the three ticks.

**Block 2, the review** (tint; the two-column layout of today's pillars block, the `review` capture beside the text)

- Kicker: Free · h2: A score, and the edits that matter most
- Three ticked lines:
  - Every post scored on four pillars: Structure, Readability, Engagement, Credibility.
  - The top edits to make, in plain words.
  - A Fix next list across your whole blog.
- Note: Any niche. You describe your blog and your standards once, in Settings.

**Block 3, Pro** (`id="pro"`, dark, two columns: text, then the `feature-sources` capture with its alt and caption from the Features page)

- Kicker: Pro · h2: Pro does the fixing with you
- Three items, each a title and one sentence:
  - **Rewrite the post.** Better structure and readability, same meaning. The result waits as Pending Review and your original stays in the revisions.
  - **Check sources and SEO.** Sources finds claims that need a source and suggests them. SEO proposes a focus keyphrase and a meta description. Audit runs every check in one go.
  - **Review on a schedule.** Automated Reviews scores posts daily or weekly, so aging posts surface on their own.
- Price line: From 49 a year for one site, in USD, EUR or CHF. 14-day money-back guarantee.
- **See Pro pricing** (secondary on dark, to `/pricing/`) · text link **See every Pro feature →** (to `/docs/features/`)

**Block 4, what you need** (`id="need"`, light, three columns)

- h2: What you need · Lead: PostQuality runs on your own accounts. Your posts go only to your own n8n and, through it, to Anthropic.
- Three items:
  - h3 Your own n8n — Self-hosted, and reachable from your site. **How to get n8n** (to `/docs/#getting-n8n`)
  - h3 An Anthropic API key — The setup guide checks it once and stores it in n8n, never in the plugin.
  - h3 Your own AI bill — You pay Anthropic per review, at most $0.03 for a short post and $0.04 for a long one on the default model, and your n8n hosting. **What it costs** (to `/docs/#cost`)
- One line: WordPress 6.6+, PHP 8.1+, single site. Not a fit if you want a hosted service with nothing to set up.
- **Get the free plugin** (primary on light, to the listing), then the version line, once.

The h3 "Your own AI bill" and its figures stay as written: `_tools/check_cost_copy.py` reads them.

**Block 5, closing** (tint)

- h2: Start with the free plugin.
- Text: Review and Key Takeaways on every post, with no time limit. Add Pro when you want the fixes done with you.
- **Get the free plugin** · **See Pro pricing**

The author line stays under it.

### `/docs/features/` — at most 450 words outside the disclosures; front matter `title: Features`

The page uses the default layout and the home page's sections, not the text column.

- h1: What PostQuality Content Review Manager does, and what Pro adds
- Lead: The free plugin scores your posts and tells you what to fix. Pro helps you fix them, and keeps checking.
- **Free section** (kicker Free; h2: Know what to fix). Capture `feature-review`. Two items: **Review**, a score on four pillars and the top edits to make. **Takeaways**, the post's main points as a list, put into the post with **Insert into Post**. One line: The Dashboard ranks what to fix next. Then **Get the free plugin**.
- **Pro sections**, each: kicker Pro (the chip link to `/pricing/`), an h2 that is the outcome, one or two sentences, one capture, and a disclosure "How it works" that holds the other captures of the group and a link to the reference in the documentation.
  1. h2: Fix a post in one run — Rewrite. Capture `feature-rewrite`.
  2. h2: Check what a review does not — Sources, SEO, Audit. Capture `feature-sources`; `feature-seo` and `feature-audit` in the disclosure.
  3. h2: Keep the whole blog in shape — Automated Reviews. Capture `feature-automation`.
  4. h2: Make it yours — a model and instructions per agent, your own pattern for inserted Takeaways and Sources, rights per WordPress role. Capture `feature-overrides`; `feature-roles` and `feature-insert` in the disclosure.
- **Closing** (tint): h2: Pro from 49 a year · the three ticks of the pricing page · **See Pro pricing** (primary) · text link **Start with the free plugin**.

The sentences under each h2 are shortened from today's `features.md`; today's full sentences move to the documentation unchanged (S9).

### `/docs/` — the reference arrives

- New section "Commands and settings" after "Using it": today's twelve Features sections with their sentences word for word, each Pro heading keeping its Pro chip. The three Settings captures the Features page no longer shows (`feature-connection`, `feature-ai`, `feature-usage`) sit here; the commands link to their capture on the Features page instead of repeating it.
- "Using it" gains one sentence on the Could not complete status, taken from `docs/release-notes/4.1.0.md`.
- The contents list gains the section. Nothing else changes.

### `/pricing/` — at most 450 words outside the FAQ

- h1: Pro pricing · Lead: PostQuality Content Review Manager Pro adds Rewrite, Sources, SEO, Audit and scheduled reviews to the free plugin. The free plugin is the trial.
- The currency switch, then the three packs. **1 site** takes the dark card and the primary button; the two others keep the light card with the secondary button. Who lines: "One blog." · "Your blog plus client sites." · "Agencies, or more than five blogs." Prices and the monthly hint unchanged.
- Under the packs, three ticks: 14-day money-back guarantee · Cancel any time · Nothing deleted if Pro ends
- One small line: Checkout by Freemius, the seller of record. Prices exclude VAT or sales tax. Pro renews each year at the price you paid, with a reminder email first. Your n8n hosting and AI use are billed to you separately: **What else do I pay?** (to that FAQ answer)
- The two assurance cards and the separate cost line go; their facts are in the ticks, the small line and the FAQ.
- h2: Free and Pro compared. Rows:

  | Row | Free | Pro |
  |---|---|---|
  | A score and the top edits for every post | yes | yes |
  | Key Takeaways, inserted into the post | yes | yes |
  | Dashboard with Fix next and the trend | yes | yes |
  | Rewrite a post, the original kept in revisions | no | yes |
  | Sources, SEO and Audit checks | no | yes |
  | Reviews on a schedule | no | yes |
  | A model and instructions per agent | no | yes |
  | Rights per WordPress role | no | yes |
  | Support | WordPress.org forum, best effort | Email, within 5 business days |

  The Updates row goes. The note "Rewrite needs HTTPS on your site." stays. Under it: Not ready for Pro? **Get the free plugin** (text link).
- The FAQ, unchanged, its six questions.
- Closing (light): **Choose your pack ↑** (secondary, to the packs).

### On every page

- Header: lockup, Features, Pricing, Docs, then **Get the free plugin** (small, to the listing). The Menu carries the same.
- Footer: unchanged.

## 5. Acceptance figures

| Check | Target |
|---|---|
| `/` words in `main` | 350 or fewer (687 today) |
| `/` h2 and buttons | 4 and 6 (5 and 7 today) |
| `/` at 1280 × 800 | headline, both buttons, the note and the top of the Dashboard capture in the first screen |
| `/` at 390 × 844 | headline, both buttons and the note in the first screen |
| "Get the free plugin" | one destination on every page: the listing |
| "n8n" on `/` before `#need` | once (the hero note) |
| `/pricing/` | one dark pack; the ticks directly under the packs; nothing between the buy buttons and the ticks |
| `/docs/features/` | at least two links to `/pricing/`, one primary button; every Pro capture has its alt and caption |
| Every page | no horizontal scroll at 320 px; one h1; Lighthouse accessibility no lower than before |
| `python -I _tools/check_cost_copy.py` | NO PROBLEMS |
