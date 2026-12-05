import s from "./Firm.module.css";

/** What the firm designs and what it builds, as plain facts. */
const halves = [
  { name: "The plan", items: ["Goals and targets", "Roles and decision rights", "Processes and controls"] },
  { name: "The build", items: ["Software and apps", "Automation and approvals", "Website, search and profiles"] },
];

/** Who StraViTech is: the positioning as an essay beside its heading, then the two halves of the work. */
export function Firm() {
  return (
    <section className="sec" aria-labelledby="firm-title">
      <div className={`wrap ${s.grid}`}>
        <h2 id="firm-title">
          A business growth firm. <span className="h-2nd">Designing how a business should work, and building the systems that make it work that way.</span>
        </h2>
        <div className={s.essay}>
          <p>
            StraViTech works with established businesses in any sector. Every engagement begins inside your business: how work really moves, where decisions wait and
            which systems you already use.
          </p>
          <p>
            From that we write a growth plan for your business: the goals, what to fix first and how progress will be measured. Then we carry it out, with the ways of
            working and the systems that keep them in place.
          </p>
          <p>We understand how operations run from the inside, so you explain less, and what we build fits what the business needs.</p>
        </div>
        <dl className={s.halves}>
          {halves.map((h) => (
            <div key={h.name}>
              <dt>{h.name}</dt>
              {h.items.map((item) => (
                <dd key={item}>{item}</dd>
              ))}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
