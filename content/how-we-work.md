# How we work (`/how-we-work/`)

**Status:** built; awaiting founder review section by section.
**Reader:** founder or MD. **One point for the page:** growth comes from four areas, and every engagement runs in the same five stages, starting with a free conversation.
**Code:** copy in `src/scenes/how.ts`; sections in `src/components/how/`; the four area drawings in `Drawings.tsx`, moved by the scroll from `Areas.tsx`; the hero building and the Technology line move with `src/components/how/motion/`. No software screens on this page (D173).
**Reference:** `~/stravitech/website-prototype/prototype-dark/how-we-work2/`.

| Item | Copy |
|---|---|
| Title | How We Grow Businesses: Four Areas, Five Stages \| StraViTech |
| Meta description | How StraViTech plans and builds growth: four areas of your business, five stages from a free first conversation to measured results. |
| Schema | FAQPage, from the questions on the page |

## 1. Hero
**H1:** A business built to grow, one area at a time. **Lede:** Four areas of your business, one plan made for it, then the systems that hold it in place. **Buttons:** consultation, WhatsApp.
**Motion:** a building goes up once: plan (Vision), frame (Structure), working floors (Operations), sign (Presence). Pointing at a name shows its part; a click goes to that area.

## 2. The idea
**H2:** Four areas decide how far a business can go. **Line:** In each one we design the way of working, then build the system that keeps it running.
**Form:** one ruled grid of the four areas (symbol, name, word, what the area covers; each links to its part below). A cyan line marked *Technology, inside every area* runs under all four and rises into each.
**Motion:** the line draws once when the grid comes into view.

## 3. The four areas
Each area has its name, its H2, three lines, a line drawing on one panel, and links to its services. On wide screens the area holds the screen while the page scrolls and its drawing moves from the problem to the working state; each line is ticked as the drawing reaches it. On phones the drawing sits above the text and plays as it passes.

| Area | H2 | Lines | The drawing |
|---|---|---|---|
| Vision · Direction | A growth strategy that becomes weekly targets. | The plan is written and shared · Every team works to one goal · Progress is visible every week | Eight teams point eight ways, then turn one by one to one goal |
| Structure · Accountability | A structure where every decision has an owner. | Authority is written down · Decisions are made where the work is · Leadership meets on a fixed rhythm | Ten roles tangled across each other settle into one tree; a request from Production is approved one step up |
| Operations · Execution | Every order, approval and payment in view. | An alert comes before a date slips · Every job follows one process · Cash is visible every day | Orders queue behind an approval, then run evenly to payment, and the time from order to payment shortens |
| Presence · Visibility | A market presence that matches your business. | You are easier to find in search and AI · The website shows what you can do · Enquiries arrive through more channels | Your business sends out rings; Search, Website and Enquiries each bring contacts back to it |

## 4. The five stages
**H2:** Five stages, and the first one is free. Each stage is a card: number, name, its line, then *You* and *You receive*. Scrolling, each card stops one strip under the one before, so the names stay in view; at the end the five names stand as one list and leave together. Without motion, a plain list of cards.

| Stage | Line | You | You receive |
|---|---|---|---|
| 1 Understand the business · Free | Where your business is going, and what is holding it back. | Tell us your plans | An honest view of where we can help |
| 2 Identify the gaps | How work really moves, seen from inside your business. | Walk us through the work | Findings, area by area |
| 3 Build the growth plan | What to fix first, and the goals to measure it by. | Decide the priorities | Your growth plan |
| 4 Put the plan into action | New ways of working, and the systems that keep them running. | Test with your team | Working systems and a trained team |
| 5 Measure and improve | Progress against your goals, adjusted where needed. | Review progress with us | Support after go-live |

## 5. Client work
**H2:** The method, running in real businesses. Krisha Mechatronics, Sara Optics and Dalal: the logo and one line each. **Link:** See all case studies.

## 6. Questions
**H2:** How it works, answered. Four questions, worded in `src/components/how/Close.tsx`. Two are held until their facts are confirmed (`docs/faq-policy.md` rule 7):
5. **Can we start with one area or one system?** Yes. Many businesses start with one system or one area. It still begins with a free conversation and a look at how that part of the business works, so what we build fits the way you run it. Other areas can follow when you are ready. **[confirm: single-system clients go through all five stages, scaled]**
6. **How involved is the owner during an engagement?** Most at the start. Learning the business and agreeing the plan need your knowledge and your decisions. During the build, your key people work with us and you decide at agreed milestones. Once the systems are live, your time moves to regular progress reviews. **[confirm]**

## 7. Invitation
**H2:** Find your starting point. **Lede:** One free conversation about your business, and an honest view of where to begin. **Buttons:** consultation, WhatsApp. **Note:** Pick a time that suits you. We confirm within 24 hours.
**Motion:** the finished building lights up once. Its door opens while the reader is on a button.

## Facts to confirm
- Single-system clients go through all five stages, scaled to scope.
