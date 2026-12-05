import { find, make, once } from "./tools";

const $ = (el: Element, sel: string) => el.querySelector<HTMLElement>(sel)!;

export function move(root: HTMLElement, signal: AbortSignal) {
  const part = (name: string) => $(root, `[data-how="${name}"]`);
  hero($(part("hero"), "svg").parentElement!, signal);
  band($(part("idea"), "[data-band]"), signal);
  once($(part("start"), "svg"), (tl) => void tl.from(find(part("start"), "b")("window"), { opacity: 0.1, duration: 0.3, stagger: { each: 0.02, from: "end" } }), signal);
}

/* the building goes up once: plan, frame, floors, sign */
function hero(sheet: HTMLElement, signal: AbortSignal) {
  const b = find(sheet, "b");
  make(
    sheet,
    (tl) => {
      const name = (id: string, at: number) => tl.from([$(sheet, `[data-lead="${id}"]`), $(sheet, `[data-tag="${id}"]`)], { opacity: 0, duration: 0.4 }, at);
      tl.from(b("plan"), { opacity: 0, duration: 0.4 }, 0).from([b("dim"), b("node")], { opacity: 0, duration: 0.4 }, 0.1);
      name("vision", 0.2);
      tl.from(b("column"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.5, stagger: 0.04, ease: "power3.out" }, 0.5).from(b("beam").reverse(), { opacity: 0, duration: 0.2, stagger: 0.03 }, 0.7).from(b("brace"), { opacity: 0, duration: 0.2 }, 1);
      name("structure", 0.9);
      tl.from([...b("floor"), ...b("door")], { opacity: 0, duration: 0.3 }, 1.2).from(b("window"), { opacity: 0, duration: 0.2, stagger: { each: 0.008, from: "end" } }, 1.2);
      name("operations", 1.4);
      tl.from([b("post"), b("sign"), b("person")], { opacity: 0, duration: 0.4 }, 1.8);
      name("presence", 1.9);
    },
    signal,
  ).play();
  sheet.dataset.ready = "";
}

/* technology: the line under the four areas draws once, when most of the grid is in view */
function band(grid: HTMLElement, signal: AbortSignal) {
  grid.setAttribute("data-wait", "");
  const seen = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      grid.removeAttribute("data-wait");
    },
    { threshold: 0.6 },
  );
  seen.observe(grid);
  signal.addEventListener("abort", () => {
    seen.disconnect();
    grid.removeAttribute("data-wait");
  });
}
