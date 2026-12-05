# Services build plan (working file: delete when all pages are built)

**Goal:** give the remaining 8 service pages their own first three sections (opening, four cards, what you get), in parallel, to the standard of the finished pages. Founder approved running agents (2026-12-05). Nothing is committed.

## State on 2026-12-05
- **Built with own drawings:** Growth strategy, Organisational structure, Approval workflow, Business process improvement, Custom software, Custom ERP (`src/components/services/<folder>/`).
- **In progress in the founder's other chats (do not touch):** Custom CRM (`crm/`), Mobile apps (`mobile/`).
- **Remaining, assigned below:** Billing and invoicing, Financial system, Operations management system, Business process automation, Website design and development, SEO, Google Business Profile, Digital marketing.

## Forms already taken (never reuse)
Openings: calendar of dots (growth) · org tree of dots (structure) · slips along lanes (approval) · timeline bars per order (process) · dial with spokes and rings (software) · flow bands, sankey (CRM) · stream graph over a day (mobile) · department circles merging into one, then a split circle (ERP).
What you get: isometric stacked sheets (growth) · handbook pages turning (structure) · parts lighting up on one request form (approval) · layers added to a swimlane process map (process) · one app screen growing (software) · parts around shared records (mobile) · branch graph of one order's trail (ERP).
Cards already used: survey sheet → record, one field filling three documents, dropdown rules adding steps, month figures moving (software); machine-week date slot, paper reels and PO, three department views of one stage, order/challan/invoice match (ERP); pick list check, two packers, handover slip, weekly measure (process); request location, facts, leave cover, search (approval).

## Assignments
| Agent | Page (slug) | Opening form | What you get form |
|---|---|---|---|
| 1 | billing-invoicing-software | A month of invoices as a histogram by days waiting for payment; bars shift left as billing improves | One invoice on white paper (D152) built part by part |
| 1 | financial-system | 90 days of money in and out as bars above and below a zero line, with the cash line | Chart of accounts as a tree |
| 2 | operations-management-system | Heatmap grid of jobs × days with promise dates | A job board filling column by column |
| 2 | business-process-automation | Hand steps becoming an automated circuit (traces between nodes) | A trigger → action rule built block by block |
| 3 | website-design-development | Visitors falling through a page outline to enquiries | Site map tree |
| 3 | seo | Search positions as a bump chart over weeks | Anatomy of a search result, drawn |
| 4 | google-business-profile | Abstract hex grid of nearby searches (no place names) | The profile card assembled |
| 4 | digital-marketing | Enquiries clustered by channel over a quarter (beeswarm) | Content calendar grid |

Each agent builds its two pages one after the other. Cards: every agent picks familiar objects not in the "cards already used" list and not used by the other page it builds. Presence pages (website, SEO, Business Profile, marketing) hedge results: platforms decide rankings; no guarantees.

## Brief for each agent
Read first: `CLAUDE.md`, `AGENTS.md`, `DESIGN.md` (service-page exception, §8 gate), `docs/decisions.md` D162 and D166–D167, `docs/templates/service.md`, `docs/status.md` (describes each finished page), this file, and the page's `content/services/<slug>.ts`. Research the service in `docs/pain-outcome-map.md`, `docs/about-stravitech.md`, `docs/keyword-page-map.md`, `docs/proof-inventory.md`; do not name clients in these sections.

Model to copy: **the ERP page** (`src/components/services/erp/`): `Records.tsx` + `field.ts` + `orders.ts` (canvas opening in a sticky stage, four figures with a note that it is an example), `Work.tsx` + `work.ts` + `work.module.css` (7/5 uneven card grid, `takeTurns` from `growth/plan.ts`, pause button), `Trail.tsx` + `trail.module.css` (sticky drawing driven by `useReading`). Words live in the content file as exported blocks (see `content/services/custom-erp-development.ts`: `monthOnOneRecord`, `erpAtWork`, `orderTrail`). If the content has a `change` table, the cards replace it: delete it from the content file.

Rules: one example business per page, different from every other page's (taken: manufacturer ×3, distributor, solar installer, corrugated box maker, office interiors, air-conditioning service); figures add up at every step and match across all three sections (cross-check before calling it built); roles, never personal names; no place names; Indian data; navy, hairlines, cyan only for the change, amber for waiting; tokens only; markup is the finished state (reduced motion and JS off complete).

Lessons from the ERP build (avoid these bugs):
- In each GSAP card scene, explicitly hide **every** finished-state element at time 0 (the last child of each `.swap` is visible by CSS), or both texts overlap before the card plays.
- Canvas labels must fit narrow screens: size circles/charts from the box width minus label room; check 390 px.
- On phones the sticky drawing may be cropped (drop a redundant column) so text stays ≥ ~10 px.
- Sticky drawings: `max-width: none` on scaled SVG/stages; cap scale by height too (check 1346×597).
- No inset box-shadows as borders (law 4); use borders.
- Avoid unverifiable tax rates; show taxable value instead.

Shared files: add only your own entry to the `drawn` map and imports in `src/components/services/ServicePage.tsx`, with a small targeted edit, re-reading the file right before editing (other chats edit it too). **Do not edit `docs/status.md`**; report a one-line status summary instead.

Check: site on http://localhost:8100. Screenshots: `export LD_LIBRARY_PATH=/home/muqsit/.cache/pw-libs/x/usr/lib/x86_64-linux-gnu; OUT=<your scratch dir> URL=/services/<slug> SEL=... Y=... node /home/muqsit/stravitech/website-prototype/research/client-work/tools/service-shot.cjs` (env: URL, SEL, Y screens offsets, D wait ms, T times, W, H, RM, NOJS, FULL, P prefix). Check 1440×900, 1346×597, 390 px, reduced motion, JS off. `npm run lint` and `npm run build` must pass. Do not commit.

Report per page: what each section shows, content file changes, the one-line status summary, weak spots.

## Orchestrator (the main chat)
1. Spawn 4 background agents (general-purpose) with the brief above and their two pages.
2. When all report: compare all pages side by side for repeated forms or objects, run lint and build, add each page's line to the Services row in `docs/status.md` and lower the "other N follow" count, report to the founder.
