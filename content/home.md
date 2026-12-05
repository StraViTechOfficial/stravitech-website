# Home (`/`): Page Copy

> **Read this first.** The **Content** parts of this file are the agreed words and stand. The **UI** and **Motion** parts describe an earlier design and are superseded by `DESIGN.md`; each is rewritten as its section is built. Decision numbers (D…) refer to the archived log (`docs/decisions.md`).

**Status:** ◐ every section built; founder review pending.
**Template:** `docs/03-templates/home.md` (D59–D61). **Reader:** the founder or MD (D27). **No place names anywhere** (D49).
**How to read this file:** one block per section, each in three parts: **Content** (the words), **UI** (how it is shown, from `visual-direction.md` and `components.md`), **Motion** (whether it moves and how, from `animation-inventory.md` and `motion-library.md`). Text in `[brackets]` is still open.

---

## Page head (draft, settled with section 1)

| Item | Draft |
|---|---|
| **Title tag** (≤ 60–65 characters shown) | StraViTech \| Business Growth Consulting, Software and Marketing |
| **Meta description** (≤ 155) | StraViTech plans and builds the systems established businesses grow on: strategy, structure, operations and digital presence. Schedule a free consultation. |
| **H1** | The hero headline (below) |
| **Schema** | Organization, WebSite, ProfessionalService, FAQPage (`seo-spec.md` §3) |

---

## 1. Hero

### Content

| Element | Copy |
|---|---|
| **Headline (H1)** | Growth does not happen by chance, it is by choice. |
| **Subline** | It requires a structured system. / We design and build it. |
| **Primary button** | Schedule a free consultation → contact form |
| **Secondary button** | Message us on WhatsApp. Pre-filled: "Hi StraViTech, I'd like to schedule a free consultation about my business." |
| **Microcopy** | Pick a time that suits you. We confirm within 24 hours. |
| **Control labels** | Pause background video · Play background video |

### UI
- Full-screen film behind the text, dark navy grade, text in the left column. The header is clear over the film and turns solid on scroll.
- Headline and subline in Newsreader, buttons and microcopy in Inter.
- Film: 13.5 s silent loop (shop, worried owner, laptop, the shop grows into a glass building, handshake). Files in `public/media/hero/`.

### Motion (desktop, on a full page load)

| Time | What happens |
|---|---|
| 0.0 s | The headline stands alone, large and centred on two lines |
| 1.5 s | It moves into the left column over 1 s |
| 2.6 s | The two sublines slide in from the left |
| 4.3 s | The buttons grow from their centres, then the microcopy fades in. They come early if the reader scrolls or tabs to them |

Phones start in the finished layout over a lighter copy of the film. Reduced motion, data saver and no JavaScript show the finished layout over a still image. Built in `src/components/home/Hero.tsx`.

---

## 2. Clients: "Trusted by"

**One point:** real businesses run on what StraViTech built. Names and logos, no sentences.

### Content
| Element | Copy |
|---|---|
| **Heading (H2)** | Trusted by |
| **Clients** (in this order) | Krisha Mechatronics · Marriotz Electromech & Engineering Projects · Sara Optics · Offertag · Reform Business & Financial Services · Dalal · U in sUccess · Bulbule Enterprise. Permission granted for all eight. Sara Optics and Dalal supply icons only, so their names are set in type |

### UI and motion
- One endless row directly under the hero, fading out at both edges. New clients are added in `src/lib/clients.ts`.
- It drifts left at 32 px/s, also on hover. Dragging, swiping or scrolling sideways moves it either way; a throw keeps its speed and glides back to the pace. Press and hold, or keyboard focus, stops it.
- Reduced motion and no JavaScript show every logo in a still, wrapping row.
- Logos are in full colour.

### Facts still needed
- A larger Bulbule Enterprise logo (the file is 98 × 34 px).
- What was built for Reform, U in sUccess, Bulbule Enterprise and Offertag (for case studies).

## 3. Problems and solutions (D110, D111)

**One point (principle 45):** the reader sees a problem they recognise play out, then sees the same thing working once the system is in place. Problem and solution sit side by side.

**Source:** the problems and solutions come **only** from the team's four videos (`research/team-animations/`: v2 approvals problem, v1 approvals solution, v4 documents problem, v3 documents solution). Nothing outside them. Rebuilt as coded scenes, never embedded video (D81); calm, company-level wording (D33, D4): no "Sir, please approve", no pen drives or cupboards.

### Content
| Element | Copy | Notes |
|---|---|---|
| **H2** | Problems you may be facing, and how they get solved. | Heading chain → §4 "It starts with a free conversation." |
| **Lede** | Each one as it happens today, then as it works once the system is in place. | |
| **Panel labels** | The problem · The solution | Small label chips on each panel |

**The four pairs** (numbered 01–04; these are problems, not areas, so numbers are fine):

| # | Problem (title · line) | From | Solution (title · line) | From |
|---|---|---|---|---|
| **01** | **Approvals wait in four places.** Requests arrive by email, chat, call and in person, and sit until someone chases them. | v2 beats 1–5 | **Every approval is routed and reminded.** Raised once, sent to the right person in order, with an automatic reminder when it stalls. | v1 beats 1–5 |
| **02** | **No one can say who approved what.** Decisions made on calls and in passing leave no trace to check later. | v2 beats 6–7 | **Every decision leaves a record.** Each step is logged with a name and a time, and the week's approvals are visible to management. | v1 beats 3–7 |
| **03** | **Every file has four versions.** Documents live in email, chats, laptops and shared drives, and no one is sure which copy is final. | v4 beats 1–3 | **One place, one version.** Every document in one system, with its history and the latest version marked. | v3 beats 1–3 |
| **04** | **Sensitive files are open to anyone, and slow to find.** Pricing and drawings reach people who should not see them, and a search takes minutes. | v4 beats 4–5 | **Access by role, found in seconds.** Each role sees what it should, every opening is logged, and search finds the file at once. | v3 beats 4–5 |

### UI and motion
- Four slides. Each has the problem on the left and its solution on the right (stacked on phones). The next slide shows at the edge; numbered tabs, side arrows, swiping or the clock move between them. Pause control beside the tabs.
- Red is the problem, green is the solution. A result line above each screen states the outcome at all times, so the point lands without watching.
- The problem plays first in everyday desktop tools (mail, chat, file explorer, spreadsheets) while the solution is dimmed. Then the solution plays in one business system. Both stay in view at the end.
- The screens use roles and codes, never personal or company names. The company is "Your business".
- Reduced motion and no JavaScript show the finished screens; without JavaScript all four slides are listed.
- Scenes: `src/scenes/problems.tsx`. Section: `src/components/home/Problems.tsx`. Desktop tools: `src/components/kit/Os.tsx`.

| Slide | Problem result · scene | Solution result · scene |
|---|---|---|
| Approvals | **Day 5, and still not ordered.** A request is emailed, then chased by chat, call and in person; nothing is in writing | **Approved in one day.** Submitted once, approved in order, Accounts reminded automatically |
| Approval record | **The approval cannot be found.** An auditor asks who approved a January payment; the mailbox holds no approval | **Every approval found in one click.** The payment opens with every step, its role and time |
| Versions | **Two final files, two different totals.** Four "final" quotations; two are opened and the totals do not match | **One latest version, sent.** One quotation with its history |
| Access | **A former employee opened the price list.** Anyone with the link can open it; a search for one drawing finds 148 files | **Only the right roles can open it.** Access by role, every opening logged, the search finds one drawing |

## 4. How we work, short (D116, D153)

**One point (principle 45):** working with StraViTech starts with one free conversation, and a plan made for the business comes before anything is built.

### Content
| Element | Copy | Notes |
|---|---|---|
| **H2** | It starts with a free conversation. | D116. Heading chain: "Problems you may be facing, and how they get solved." → "It starts with a free conversation." The "Free" tag on stage 1 is the one cyan element |
| **Lede** | Then a plan made for your business, and only then the build. | Supporting truth 1 (understand, plan, then build) |
| **Link** (after the path) | See how we work → `/how-we-work/` | Text link with arrow |

**The five stages** (names fixed everywhere, D36; never renamed):

| # | Stage | Tag | Line |
|---|---|---|---|
| 1 | **Understand the business** | Free | A first conversation about where the business is going and what is holding it back. |
| 2 | **Identify the gaps** | — | Time inside the business, seeing how work really happens, including the systems you already use. |
| 3 | **Build the growth plan** | — | A plan made for your business: what to fix first, and how progress will be measured. |
| 4 | **Put the plan into action** | — | We build the systems and ways of working, and train your team to use them. |
| 5 | **Measure and improve** | — | Progress tracked against the goals in the plan, with support after go-live. |

Stages are numbered 1–5 (they are steps, so numbers belong; D7 forbids numbers only for areas).

### UI and motion
- The five stages run down the left, always in view; the current one shows its line, and one vertical line through all five is the timer. On the right is one long growth plan on white paper. It shows one part at a time and slides up to the next as each stage finishes (about 32 s in all).
- The plan follows one problem from start to finish. A pen writes, circles and ticks on it.
- It plays on a clock. Any stage can be clicked; there is a pause control.
- Phones: the five stage names, the current one open, above the same sheet.
- Reduced motion shows every stage's line and finished parts, one per click. Without JavaScript the whole sheet is unrolled.
- Scene: `src/scenes/plan.tsx`. Section: `src/components/home/Process.tsx`. Document parts: `src/components/kit/Doc.tsx`.

| Stage | What the reader sees |
|---|---|
| 1 | "What is slowing you down?" "Orders wait for approval." The pen underlines the answer |
| 2 | An order moves from enquiry to quotation and stops at approval. The pen circles it: "waits for days" |
| 3 | Approvals move to the top of three priorities, with the goal "same day"; the plan is ticked as agreed |
| 4 | The approval system goes from Planned to Live; the team is trained |
| 5 | The order passes approval, now circled in green, and progress rises to the goal (no scale, no claims) |

## 5. Client work (D154)

**One point:** real companies run on systems StraViTech built.

### Content
| Element | Copy |
|---|---|
| **H2** | See what we built for our clients. |
| **Krisha Mechatronics** | Every service request, from raised to resolved. · A customer app and an admin panel. |
| **Marriotz** | The quotation becomes the invoice. · A billing system made for project work. |
| **Sara Optics** | Billing made for an optical store. · Frames, lenses and cases on one bill. |
| **Offertag** | Deals from many stores, in one search. · A deals website for shoppers. |
| **Foot** | See all case studies → `/case-studies/` · Screens are redrawn with sample data. |
| **Quotes** | One per client, two lines. None approved yet. Placeholders show in development only, marked as such; production builds drop them. Approved quotes go in `approved` in `Work.tsx` |

### UI and motion
- Each client's app arrives in full view; scrolling shrinks it to the right as one picture while the logo, text and quote rise on the left, then both move up (D156). One story plays at a time, with a pause control on the window.
- All four clients are built; founder review pending (`docs/client-work-plan.md`).
- Reduced motion and no JavaScript show every finished screen beside its text.
- Scenes: `src/scenes/krisha.tsx`, `marriotz.tsx`, `sara.tsx`, `offertag.tsx`. Section: `src/components/home/Work.tsx`. Parts: `src/components/kit/App.tsx`.

### Facts still needed
- Approved quotes from all four clients. Whether the client's name is Sara Optics or Sarah Optilens, as its app says. Whether Offertag's new site is live.

## 6. Why StraViTech (D163, D167)

**One point:** StraViTech understands the business, plans with it and stays accountable.

### Content
| Element | Copy |
|---|---|
| **H2** | Why businesses trust StraViTech. |
| **Lede** | A partner that understands the business, plans with you and stays accountable until the results show. |
| **Business-first thinking** | We start from your goals, your numbers and how your operations really run. Every recommendation is tied to a clear business outcome. |
| **Strategy and execution together** | The partner that builds your growth plan also puts it into practice: processes, roles, systems and digital presence, delivered as one programme. |
| **Ownership and accountability** | We take ownership of the work as if the business were our own, and stay accountable for the results we commit to. |
| **Measurable progress** | Clear goals, regular reviews and transparent reporting. You always know what has been done, what it has changed and what comes next. |

### UI and motion
- All four reasons are readable at once, in one frame split by hairlines, with large titles (D167). Nothing opens, closes or moves on by itself.
- Each has one small drawing in fine white and grey lines. It plays once (under 2 s) as it comes into view, left before right, then rests. Pointing at a reason plays its drawing again.

| Reason | What its drawing shows |
|---|---|
| Business-first thinking | Lines from goals, numbers and operations meet at one outcome |
| Strategy and execution together | Processes, roles, systems and digital presence: the plan is the outline, the work fills it in |
| Ownership and accountability | One owner, all the way round from the commitment to the result |
| Measurable progress | Progress rises through three reviews to the goal |

- Reduced motion and no JavaScript show the finished drawings.
- Section: `src/components/home/Why.tsx`. Drawings: `src/scenes/why.tsx`.

## 7. Questions (D163)
- **H2:** Questions, answered. **Lede:** Anything else, ask us directly (WhatsApp). We reply within 24 hours.
- The seven questions and answers are in `src/components/home/Questions.tsx`; the page's FAQ schema is made from them.

## 8. Invitation (D163, D171)

| Element | Copy |
|---|---|
| **H2** | Start with one conversation. |
| **Lede** | Tell us where your business is going. We will show you what would get it there. |
| **Buttons and microcopy** | As in the hero |

**On the map:** One conversation · Where your business is going (D171)

- Height lines fill the right side and run off the edge. On arrival a cyan route draws itself from "One conversation" to the goal; then the goal moves once and the route follows (about 4 s in all). After that it rests.
- Wherever the reader points or taps becomes the goal, and the easiest way there appears, around the hills.
- Reduced motion and no JavaScript show the map with its finished route.
- Section: `src/components/home/Invitation.tsx`. Map: `src/components/home/Route.tsx`. Land and routes: `src/lib/terrain.ts`.
