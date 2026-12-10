---
name: user-paths
description: docs/user-paths.md is the PO tool for prioritization — two journeys (new user, existing user) with EBM Current/Unrealized Value per stage; consult before product/UX work
metadata:
  type: project
---

Since 2026-07-24, `docs/user-paths.md` is the canonical product-prioritization doc: the solo-blogger persona's two journeys (Path A: discovery → first review → habit; Path B: the ongoing quality loop), each stage annotated with EBM Current Value, Unrealized Value, and a candidate signal. No real users yet (owner, 2026-10-07): every CV claim is owner-verified in development, not observed in use; the former "user #1" statements describe the owner's intended use (cron + ad-hoc triggers; review/takeaways/sources/seo/audit agents; rewrite unused; insight→action loop unproven).

Top-ranked Unrealized Value: (1) the insight→action loop B3–B4 (in part since story 109's meta box, 2026-11-09), (3) a pull-back mechanism (digest/notifications); converted to CV (owner-verified): (2) the perceived no-re-import pivot and (4) guided activation on 2026-10-07, (6) one command per schedule on 2026-10-06, (5) the round-trip test on 2026-10-22; (7) distribution is in progress (story 38's WordPress.org listing approved 2026-12-10 as `postquality`, first deployed the same day by hand: 4.0.9, SVN r3858595, the listing public; story 96 stays in review until the next release passes its criteria 1 and 7). Each `/prioritize` order is a `Decision:` line in the initiative's Notes; the latest, 2026-12-08: the release guard (story 131 with bug 136) now, then after the listing's approval bug 141, bug 144 with 143, then `epic-ebm-telemetry`.

Since 2026-10-01 the ranked UV table is also the requirement source of the BMad initiative (`UV1`–`UV7` in `_bmad-output/initiative-post-quality-manager/`); epics and tickets cite those ids in `covers`.

Agents: read the doc before product/UX decisions; update it when a friction is removed (UV → CV) or real usage contradicts a claim. Related: [[pivot-agnostic]], [[llm-options-architecture]], [[bmad-setup]].
