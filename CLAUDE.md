# StraViTech website

The final stravitech.com, built in Next.js. The site is StraViTech's primary visual representation and its proof that it builds the best websites. Every word and every section is deliberate.

@AGENTS.md

## Session start
1. Read `docs/status.md` (where we are, what is next), then `DESIGN.md` (the design laws).
2. Read `content/<page>.md` for the page in progress and, for copy questions, `docs/voice-guide.md` and `docs/cta-system.md`.
3. Say in one or two lines where we are and what is next, then continue. Settled questions are in `docs/decisions.md`; do not re-ask them.

## File map
| Path | Holds |
|---|---|
| `DESIGN.md` | The design laws: foundations, laws, page templates, build steps, the gate. Read before any UI work |
| `docs/status.md` | Page-by-page progress, current section, next action, open questions |
| `docs/decisions.md` | Founder decisions from D145 on (earlier ones are archived, see below) |
| `content/` | Page copy, one file per page. Content blocks are final words |
| `docs/` | Business facts (`about-stravitech.md`), voice, positioning, CTA system, proof, IA, sitemap, keywords, SEO and FAQ rules, page templates |
| `src/styles/tokens.css` | Every colour, size, radius and timing. Values live nowhere else |
| `src/components/kit/` | The mock kit: every part a scene is built from |
| `src/lib/scene.ts` | The scene player (`useScene`, `useTyped`) |
| `src/scenes/` | Scenes, each with its steps, its data and its screen-reader label |
| `src/components/site/` | Header, footer, brand |
| `src/app/` | Routes. `/kit` is an internal, unindexed page showing the kit working |

Archive (not needed to build): `~/stravitech/website-prototype/` holds the research, the earlier prototypes and decisions D1–D144.

## How we work
- **One page at a time, section by section, top to bottom:** Home, then How we work, then services and the rest.
- **Per section:** scene script → founder reads it → build → gate (`DESIGN.md` §8) → founder reviews live. Then update `content/<page>.md` and `docs/status.md`.
- **Change only what is asked.** A comment on one section changes that section. Wider rebuilds need a go-ahead first; alternatives go on a separate route, never over the agreed one.
- **The founder iterates on the built page.** Build, check with screenshots, report briefly. When a design choice is abstract, explain it in plain words with a small side-by-side sketch.
- **Questions:** few, each with 2–4 options, a recommendation, the trade-off and how reversible it is.
- **Record only the decided state.** Docs never carry from→to history, and nothing refers to an old site or logo.
- **Commit** when the founder asks, or at the end of a finished section.

## Hard rules
1. **Clarifications are not copy.** Record the meaning of what the founder explains, never their phrasing, as a headline.
2. **Pages tell their own story.** No section, scene or CTA is reused from another page.
3. **Scenes play on a clock,** in view only, and restart on return. Never tied to scroll.
4. **Product-grade scenes.** The right mechanism is not enough: a scene must pass as real software (`DESIGN.md` laws 10–24).
5. **Only honest proof.** Real client names and systems; no placeholder quotes on a public build; no unsourced numbers.

## How StraViTech presents itself
- **State what it is, directly.** Never position by negation.
- **Speak to established businesses.** Never state or signal a size band. Frame pains at the level of a scaling company.
- **Global, implicitly.** No city- or country-anchored positioning. The office address appears only where an address belongs.
- **Capability areas, not steps:** Vision, Structure, Operations, Presence. Technology is the enabler inside every area. The steps are the engagement process (understand → identify gaps → growth plan → implement → measure).
- **Custom plan, then implementation.** Team structure is not a message.
- **Tagline (fixed):** Scaling businesses through strategy, vision and technology.
- **CTAs lead to the contact form and WhatsApp only,** and invite from upside and ease, never from the reader's problem.
- **Why-us content** is in plain business language with abstract method drawings, not software screens.
- **FAQs build confidence:** they summarise and invite. No logistics trivia, no "do you also…?" questions, no guarantees or legal caveats.
- **No AI-slop register:** no "leverage", "seamless", "cutting-edge", "unlock", "empower", "one-stop", "No.1", "Welcome to"; no filler triads.

## Tech
- Next.js (App Router, TypeScript), pre-rendered pages, plain CSS (global tokens and base, CSS Modules per component). No Tailwind, no UI library, no smooth-scroll or animation library unless a section proves it needs one.
- Complete HTML before JavaScript: every page and scene reads correctly with JS off and with reduced motion.
- SEO per `docs/seo-spec.md`: one search intent per page, page-unique FAQs mirrored in schema, a global Organization graph. Mobile-first, LCP ≤ 2.5 s.

## Run and check
```
npm run dev      # http://localhost:8080, also reachable on the office Wi-Fi (see below)
npm run build    # must pass before a section is called built
npm run lint
```
- **Wi-Fi preview:** WSL runs behind NAT. A Windows portproxy forwards `0.0.0.0:8080` to WSL `eth0:8080` (firewall rule "StraViTech prototype 8080"). The laptop's Wi-Fi IP changes: check with `ipconfig.exe`. If the WSL IP changes, the portproxy line must be re-added.
- **Screenshots:** headless Chromium via Playwright. It cannot show transitions, so capture a scene at several times and read timings from the code. Check 1440×900, 1346×597 and 390 px; reduced motion; JS off.
