import Link from "next/link";
import { Icon } from "@/components/kit/Icon";
import { Crumbs, Questions } from "@/components/pages/Parts";
import { Contact, Invite } from "@/components/services/Parts";
import { site } from "@/lib/site";
import { type City, cities, cityPath, mapsLink } from "../../../content/locations";
import { areas, servicePath, services } from "../../../content/services";
import { Plot } from "./Plot";
import s from "./locations.module.css";

/** The office as facts between rules: on Pune and on the Locations page. */
export const Office = () => (
  <section className={s.office} aria-labelledby="office-title">
    <div className="wrap">
      <h2 id="office-title" className={s.officeTitle}>
        The office
      </h2>
      <dl className={s.facts}>
        <div>
          <dt>Address</dt>
          <dd>
            <address>{site.address}</address>
            <a className="tlink" href={mapsLink} rel="noopener" target="_blank">
              Open in Google Maps
            </a>
          </dd>
        </div>
        <div>
          <dt>Hours</dt>
          <dd>{site.hours}</dd>
        </div>
        <div>
          <dt>Phone and WhatsApp</dt>
          <dd>
            <a href={site.phone.href}>{site.phone.label}</a>
          </dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </dd>
        </div>
      </dl>
    </div>
  </section>
);

/** A location page (Pune in full, Mumbai and Bengaluru light). Place names live only in this layer (D49). */
export function CityPage({ city: c }: { city: City }) {
  const others = cities.filter((o) => o.slug !== c.slug);
  return (
    <>
      <section className={s.hero}>
        <div className={`wrap ${s.heroGrid}`}>
          <div>
            <Crumbs items={[["Locations", "/locations/"], [c.name]]} />
            <h1 className={s.h1}>
              {c.h1[0]} <span className="h-2nd">{c.h1[1]}</span>
            </h1>
            <p className={`lede ${s.lede}`}>{c.lede}</p>
            <div className={s.contact}>
              <Contact topic={c.topic} />
            </div>
          </div>
          <div className={s.drawing}>
            <p className={s.caption}>{c.plot.label}</p>
            <Plot
              label={c.plot.note}
              places={c.plot.places}
              centre={c.plot.centre}
              rings={c.plot.rings}
              step={c.plot.step}
              mode={c.plot.centre ? "distance" : "coords"}
              initial={c.slug === "pune" ? "hinjewadi" : c.plot.places[2].key}
              centreName="Office"
            />
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="work-title">
        <div className={`wrap ${s.split}`}>
          <h2 id="work-title">
            {c.work.h2[0]} <span className="h-2nd">{c.work.h2[1]}</span>
          </h2>
          <div className={s.essay}>
            {c.work.paras.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        {c.work.steps.length > 0 && (
          <div className="wrap">
            <ol className={s.steps}>
              {c.work.steps.map(([h, p], i) => (
                <li key={h}>
                  <span className={s.n}>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </section>

      {c.office && <Office />}

      <section className="sec" aria-labelledby="areas-title">
        <div className="wrap">
          <h2 id="areas-title" className={s.h2}>
            {c.areas.h2[0]} <span className="h-2nd">{c.areas.h2[1]}</span>
          </h2>
          <ul className={s.areas}>
            {areas.map((a) => (
              <li key={a.id}>
                <h3>
                  <Link href={`/how-we-work/#${a.id}`}>{a.name}</Link>
                </h3>
                <p>{c.areas.lines[a.id]}</p>
                <ul>
                  {services
                    .filter((v) => v.area === a.id)
                    .map((v) => (
                      <li key={v.slug}>
                        <Link href={servicePath(v.slug)}>{v.name}</Link>
                      </li>
                    ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={s.covered} aria-label={`Areas covered in ${c.name}`}>
        <div className={`wrap ${s.coveredRow}`}>
          <h2>Areas covered</h2>
          <p>{c.covered}</p>
        </div>
      </section>

      <Questions h2={`Questions from businesses in ${c.name}`} items={c.questions} />

      <Invite h2={c.invite.h2} lede={c.invite.lede} topic={c.topic} />

      <nav className={s.siblings} aria-label="Other locations">
        <div className={`wrap ${s.siblingsRow}`}>
          <span>Other locations</span>
          {others.map((o) => (
            <Link key={o.slug} href={cityPath(o.slug)}>
              {o.name}
              <Icon name="arrow" size={16} />
            </Link>
          ))}
          <Link href="/locations/">
            All locations
            <Icon name="arrow" size={16} />
          </Link>
        </div>
      </nav>
    </>
  );
}
