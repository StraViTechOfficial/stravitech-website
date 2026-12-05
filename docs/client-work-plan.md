# Client work (Home section 5): rebuild plan

**Status:** approved (D156). All four clients are built and await founder review. Delete this file once the section is agreed; `content/home.md` §5 then holds the decided state.

## What the founder wants
- Each client's whole application, full view first, then resized to the right with the client's words on the left (modelled on attio.com's first screen).
- The window is fixed: the reader cannot drag it. It shrinks with the page when the browser is zoomed out.
- Text with no box behind it, at a balanced, comfortable size: colour logo, 2–3 lines about the project, the testimonial and who gave it.
- One client at a time, each screen composed for its own layout.

## The mechanism
```
1 full view                2 the window resizes       3 everything moves up
┌──────────────────────┐   ┌──────────────────────┐   ┌──────────────────────┐
│┌────────────────────┐│   │ logo    ┌───────────┐│   │ "quote" │  KRISHA   ││
││ KRISHA, running    ││   │ lines   │  KRISHA   ││   │┌────────────────────┐│
││                    ││   │ "quote" │  running  ││   ││ MARRIOTZ, running  ││
│└────────────────────┘│   │         └───────────┘│   ││                    ││
└──────────────────────┘   └──────────────────────┘   └──────────────────────┘
```
- The stage is the whole screen (the header is hidden by then) and holds still for 1.5 screens of scroll. The top-right corner holds while the bottom-left pulls in, then the app settles at the centre (D158). The scroll only resizes the window and lifts the text; the story plays on its own clock.
- The app is one fixed picture (1250 × 680): window and phone keep their ratio and scale together.
- **Tablets:** the app settles above the text. **Phones:** the same, starting close up on the drawn phone and drawing back to the whole picture.
- **Reduced motion, no JavaScript, or a view taller than 1500 px (far zoomed out):** the settled layout, with normal scrolling.

**How it is built.**
- `Work.tsx`: `useResize` scales the picture between the full view and `.slot`, its settled place in the grid. The settled layout is plain CSS in `Work.module.css`. `LIVE` in the script and the media query there must match.
- Draw each app in `MacWindow` (`kit/Mac.tsx`): it turns every kit part light and takes the client's brand colour. `kit/Phone.tsx` has the phone parts. Put the `Cursor` outside the window, so it measures from the picture's corner.
- **Every mock is light, and moves between several of the app's real pages.**
- `useScene(steps, { hold: true })`: the client at the middle of the screen plays; the others wait where they are.
- Checked in Chromium only. Not tested on a real iPhone (Safari).

## The four screens (about 15 s each)
| Order | Client | Screen and story |
|---|---|---|
| 1 | **Krisha** | Phone home page → ticket raised → assigned in the admin panel → engineers → rated → analytics → dashboard (`scenes/krisha.tsx`, 29 s). The phone follows the real app (public tour, krisha.stravitech.in). The admin panel's layout comes from a written description; its look and the Analytics page have not been seen |
| 2 | **Marriotz** | Dashboard → New Quotation → client chosen → items priced → finished → printed page → converted to the tax invoice → totals → dashboard updated (`scenes/marriotz.tsx`, 30 s). Drawn from the founder's screenshots with the app's own icons, font and colours; all data is sample data. The printed tax invoice's layout follows the quotation and notes; it has not been seen |
| 3 | **Sara Optics** | All Bills → New Bill → customer chosen → lenses with their power, frame, fitting and case → paid → printed bill → joins the list → reports (`scenes/sara.tsx`, about 32 s). Drawn from the real app (repository `StraViTechOfficial/optibill`); all data is sample data |
| 4 | **Offertag** | Top deals → scrolls → searches for footwear → results → a deal opens → Buy now (`scenes/offertag.tsx`, 19 s). Drawn from the real site with product-only photos (D161), generic titles and no store logos. It shows no price, discount or sort controls and no Home tab, because the client's review may drop or has dropped them |

## Steps
1. The mechanism with Krisha, followed by the Marriotz stand-in → founder reviews the feel on laptop and phone.
2. Marriotz → review. 3. Sara Optics → review. 4. Offertag → review.
5. Remove what is no longer used in `App.tsx`, `work.tsx`, `Work.tsx`; update `content/home.md`, `docs/decisions.md`, `DESIGN.md`, `docs/status.md`.

Keep the quote handling in `Work.tsx`: placeholders show in development only and production builds drop them.

## Open
- **Asked, not answered:** the Krisha admin repository, which the founder offered.
- **Sara Optics's name:** its app says "Sarah Optilens"; the site says "Sara Optics". The founder confirms which is right.
- **Offertag's source:** `StraViTechOfficial/offertag-prototype` (run `prototype/build/serve.py`). Its owner's review of 1 December 2026 removes the Home page, so Top deals is the first screen.
- **Step 5 clean-up:** the service pages use `MacWindow` (`kit/Mac.tsx`), `rupees` (`kit/App.tsx`) and the Kit parts; keep them.
- Is Offertag's new site live? Was retyping long invoices Marriotz's real problem?

## References (outside the repo)
`~/stravitech/website-prototype/research/client-work/`: `old-prototype-cards.png` (the mechanism), `offertag-top-deals.png`, `offertag-top-deals-dark.png`, `krisha-app/` (8 screens), `sara-app/` (8 screens), `offertag-top-deals-light.png`, `offertag-deal.png`, `krisha-admin.md`, `marriotz.md`, `tools/` (screenshot scripts). Old card code: `prototype-dark/index.html` (`section.work`), `css/site.css` lines 415–495, `js/main.js` from line 475.
