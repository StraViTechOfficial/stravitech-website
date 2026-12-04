# StraViTech design laws

**Status:** signed off (4 December 2026).
**What this is:** the one file every page is designed, built and reviewed against: foundations, numbered laws, page templates, how a page gets built, and the gate every section must pass.
**Where it lives in code:** §2 is `src/styles/tokens.css`; laws 10–22 are `src/components/kit/` and `src/lib/scene.ts`; `/kit` shows them working.

---

## 1. The idea

1. The site is dark navy, quiet and precise. The page furniture is type, hairlines and space.
2. Every section has **one live scene** that shows the point instead of describing it. All motion lives inside that scene.
3. A scene is a piece of believable business software or a method drawing, built in code, dense and correct enough to pass as real.
4. Cyan appears only where StraViTech's contribution arrives.
5. Nothing on the page is there because it is a default. Each element must survive the removal test (§8).

Why this resolves the "AI-made" problem while staying dark and mock-led: what generators and templates copy is the surface (glow, gradients, glass cards, eyebrow pills, fade-up on scroll). The best mock-led sites use almost none of it. Their quality comes from laws 10–24 below, which a template does not reproduce.

---

## 2. Foundations

| Token | Value | Rule |
|---|---|---|
| Canvas | `--bg #0a0f1c` | One navy for the whole site. No light bands, no per-section colour changes |
| Surface steps | `#0d1322` → `#10172a` → `#151d31` | Elevation is one step up in fill. Never a shadow, never a glow |
| Lines | `rgba(222,230,242, .08 / .15 / .26)` | One blue-white tint at three strengths: divider, panel edge, active edge |
| Text | `#edf0f4` · `#a5aebb` · `#737e8f` | Primary, secondary, quiet. Body copy is never the quiet step |
| Accent | Cyan 300 `#4fc3e0` (Cyan 500 `#12a5c9` for fills) | "The change" only (law 7) |
| Display type | Newsreader, weight 400–500, tight tracking, line-height 1.0–1.1, `text-wrap: balance` | Headings and short statements |
| Body and UI type | Inter (with tabular figures in mocks and numbers) | Body 17 px / 1.6; never below 15 px outside a mock |
| Wordmark | Sora 600, "Vi" in cyan | The name only |
| Radius | 3 px controls · 4 px chips and cells · 8 px windows and panels | By role. Nothing rounder |
| Container | 1240 px, gutter `clamp(20px, 4vw, 48px)` | |
| Header | 68 px, one hairline under it | |
| Scroll | Native | No smooth-scroll library, no scroll capture |

---

## 3. Laws: ground and chrome

1. **One canvas.** Navy throughout. Sections are separated by a hairline and space, not by a background change.
2. **Hairlines, not cards.** A group of items is one outlined container with inner dividers, or rows between rules. Separate floating boxes are the exception and need a reason.
3. **No glow, no gradient, no glass, no grain.** The only gradient on the site is inside the logo. A mask that fades a scene into the canvas is allowed.
4. **No shadow on the page.** A scene window may carry one shadow in the canvas colour to seat it; nothing else does.
5. **One frame system.** The site has a single drawn frame language used everywhere: container rails, hairline dividers, and one small marker (corner tick or figure label). It is chosen once and never mixed with a second texture.
6. **No eyebrow pills.** The H2 names the section. Where a label is truly needed it is one quiet sentence-case word or a small mono figure number.
7. **Cyan means the change.** It marks the moment StraViTech's contribution arrives in a scene, the active step, and the "Vi". It is never on buttons, borders, numerals and labels at once. At most one cyan element is visible per screen outside a scene.
8. **Buttons:** primary is light on navy, secondary is a hairline outline; 3 px radius; two sizes. Hover changes colour only.
9. **Icons:** one line set, 1.5–1.75 px stroke, 16–20 px, inline SVG, in text colour. No icon tiles, no coloured icons, no emoji.

**Agreed exception: the Home hero (D147).** It is a full-screen film with a navy grade and scrim gradients. Laws 3, 10 and 12, and the ban on stock imagery, do not apply to it. Nothing else on the site uses footage.

## 4. Laws: scenes and mocks

10. **Built in code.** Every scene is DOM and inline SVG. No screenshots, no video of UI, no Lottie.
11. **Built from one kit.** Window, sidebar, toolbar, table, row, cell, status mark, avatar, field, button, chart, cursor, toast and document are made once and reused, so every scene looks like the same family of software. No scene invents its own parts.
12. **Real density.** A scene shows a believable full screen: navigation, a header row, 6–10 rows of data, counts, dates, people. If it looks sparse next to a real app, it is not finished. Empty stages with a few floating cards fail this law.
13. **Domain-true data.** Indian business data that is internally consistent: the same people, order numbers, amounts in ₹ and dates across a scene and across its steps. Totals add up. No "Lorem", no "John Doe", no round placeholder numbers.
14. **Fixed canvas, scaled.** Each scene is built at one pixel size and scaled to its container (`scale(min(1, calc(100cqw / Wpx)))`). On phones it is the same picture, scaled or cropped to its key region; never a second, simpler drawing.
15. **Cropped, not framed.** No browser chrome, no device frame, no tilt. Large scenes bleed off one edge of the container or fade out through a mask. A scene may be bigger than its column.
16. **Mock surface:** dark, one fill step above the canvas, drawn with the site's own lines, radii and type, so scene and page are one drawing. The Client work section may show a client's real light screen as the one exception.
17. **Colour lives in the scene.** Status colours (amber waiting, green done, red blocked) exist only inside scenes, small and flat. No pulsing "live" dots, no decorative chips.
18. **A scene is a story, not a picture.** It plays a causally ordered sequence: something is requested, someone acts, a state changes, the result shows. Each step is caused by the one before it.
19. **One player runs every scene.** A step timeline: named steps with delays; a drawn cursor that moves, hovers and presses; text typed at 50–75 ms a character; states switched by class, not by pointer. Implemented as `useScene` in `src/lib/scene.ts`.
20. **On a clock, in view only.** A scene starts when it is on screen, stops when it leaves, and restarts from the beginning on return. Never tied to scroll position.
21. **The reader is in control.** Every playing scene has a pause control; multi-chapter scenes show their chapters as tabs or rows the reader can pick, and the active tab's own line is the timer.
22. **Complete without motion.** With reduced motion or no JavaScript, each scene shows its finished state and the text beside it still makes the point.
23. **Method drawings follow the same laws.** The building, the four area emblems and stage diagrams are line drawings in text colour with cyan for the change, played by the same player.
24. **Only honest proof.** Client names, logos and systems are real. A mocked client screen says what it depicts; placeholder quotes are labelled as pending and never ship.

## 5. Laws: motion

25. **The page is still.** No scroll-reveal on sections, no pinned or locked stages, no parallax, no horizontal scroll-jacking, no marquee, no text-splitting reveals.
26. **One entrance per page.** The hero may arrive once (blur and a small rise, about 1 s). Nothing below it animates in.
27. **Motion budget per screen:** one scene playing. A second moving thing on the same screen is a defect.
28. **Timing:** hover 50 ms in, 300 ms out; press `scale(.97)`; scene steps 300–600 ms with an ease-out curve; chapter change is a cross-fade of at most 400 ms.
29. **Hover never moves the layout.** Colour or brightness only. No lift, tilt, cursor-following light or magnetic effects.
30. **Compositor only.** Animate transform and opacity; SVG stroke drawing is allowed on small drawings.

**Agreed exception: the Home client logos (D149)** are a moving row, so laws 25 and 27 and the marquee ban do not apply to it.

## 6. Laws: sections, pages and type

31. **One point per section, carried by the heading** (principles 45–48). Heading plus scene must make the point without the body text.
32. **No two neighbouring sections share a skeleton.** Each section's form follows its job: statement, evidence, demonstration, sequence, reasons, questions, invitation.
33. **No empty stages.** Space is deliberate and even; a tall gap with nothing in it is a defect.
34. **Two-level headings:** the first sentence in primary text, the continuation in secondary, inside one heading, where a section would otherwise need a heading and a paragraph.
35. **Numbers are set as numbers:** tabular figures, a small mono or uppercase caption beneath, a hairline between them. Only real, sourced numbers.
36. **Numbered markers only for real sequences** (the five stages).
37. **Logos: two treatments, switchable during review.** One colour (drawn in text colour through a mask) and full colour, both in the same moving row, each linking to its case study; a review switch flips between them until the founder picks one. No white tiles in either.
38. **Pages tell their own story.** No section, scene or CTA is reused from another page; a page type shares its template, not its content.
39. **Every page ends in one invitation:** the consultation button and WhatsApp, written from upside and ease.

### Page templates (structure only; content comes from `docs/03-templates/`)

| Page | Structure | Modelled on |
|---|---|---|
| Home | Hero with a scene in the first screen → clients → the problem-to-solution demonstration → how we work in brief → client work → reasons → questions → invitation | Linear, Attio home |
| Service page | Compact hero → one large scene → what you receive (ruled listing) → 3–5 blocks of one claim and one scene, alternating sides, ordered by the buyer's questions → connected services → client proof → questions → invitation | Raycast feature page, Mercury product page |
| How we work | The five stages as a sequence the reader steps through: stages listed on one side, a scene that changes on the other, a spine marking progress; then what the client does and receives at each stage | Railway chapter spine, Attio and Clerk steppers, Linear Method index |
| Case studies | Heading with inline filters → hairline grid of stories → a ruled directory | Linear, Attio customers |
| Case study | Title, client and person → sticky fact panel beside the article → the system shown as scenes → outcome → next story | Attio story |
| About | Statement → the people → two-column essay blocks → facts | Linear, Attio about |
| Contact | Two halves split by one rail: reasons and a client line on the left, the form on the right, nothing else | Linear, Attio contact |

---

## 7. How a page gets built

1. **One page at a time, one section at a time, top to bottom.** A page is finished before the next page starts.
2. **Per section:** the scene script first (a numbered list: what the reader sees, what causes it, how long it takes) → the founder reads it → build → the gate (§8) → the founder reviews it live. If a script reads like a list of decorations, the scene is redesigned.
3. **Kit first.** A scene uses only parts from `src/components/kit/`. A missing part is added to the kit, then used; it is never written inside a scene or a page.
4. **Tokens only.** No colour, radius, font or timing value is written outside `src/styles/tokens.css`.
5. **Scene data** follows law 13 and is kept beside the scene in `src/scenes/`.
6. **Copy** comes from `content/<page>.md`. If a section's form needs a copy change, it is raised with the founder first.
7. **Check sizes:** 1440×900, 1346×597 and 390 px wide; reduced motion; JavaScript off.
8. **Change only what is asked.** A review comment on one section changes that section.

## 8. The gate (every section, before it is called built)

| # | Check | Pass when |
|---|---|---|
| 1 | Logo swap | With the logo covered, the section could not belong to another company |
| 2 | Removal | Every line, label, mark and motion would be missed if removed |
| 3 | Real-app test | The scene, shown alone, could be mistaken for a working product at a glance |
| 4 | Data check | Names, numbers, dates and totals are consistent across the scene's steps |
| 5 | One mover | One thing moves on the screen, on a clock, with a pause control |
| 6 | Still state | Reduced motion and no JavaScript both show a complete, correct section |
| 7 | Cyan count | Cyan appears only as the change |
| 8 | Skeleton | The section's layout differs from its neighbours' |
| 9 | Phone | At 390 px the scene is legible and the same picture |
| 10 | Banned list | None of the following is present |

**Banned:** glow · gradients outside the logo · glass or blur panels · film grain · eyebrow pills with dots · accent words in every heading · icon tiles in a three-card row · identical card grids · 18 px+ radii on everything · pulsing live dots · decorative status chips · fade-up on scroll · smooth scroll · scroll-locked steps · marquees · cursor-following light · tilt · stock imagery · device frames · placeholder testimonials · unsourced numbers · the words in `CLAUDE.md`'s no-slop list.

---

## 9. Open

| Item | State |
|---|---|
| Frame marker (law 5) | Not chosen yet; the Home hero does not use one |
| Client logos (law 37) | Both treatments behind a review switch until the founder picks |

The research behind these laws (reference-site teardowns, the AI-slop audit, earlier studies) is archived outside this repository in `~/stravitech/website-prototype/` (`research/ref-dark-product-sites/`, `research/ai-slop/`). It is not needed to build.
