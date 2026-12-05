import type { Metadata } from "next";
import Link from "next/link";
import { Contact, Invite, JsonLd, Title } from "@/components/services/Parts";
import s from "@/components/services/services.module.css";
import { site } from "@/lib/site";
import { areas, hub, servicePath, services } from "../../../content/services";

export const metadata: Metadata = { title: hub.title, description: hub.meta, alternates: { canonical: "/services/" }, openGraph: { title: hub.title, description: hub.meta, url: "/services/", type: "website" } };

export default function Services() {
  return (
    <>
      <JsonLd graph={[{ "@type": "ItemList", itemListElement: services.map((v, i) => ({ "@type": "ListItem", position: i + 1, name: v.name, url: site.url + servicePath(v.slug) })) }]} />
      <section className={s.hero}>
        <div className="wrap">
          <Title lines={hub.h1} />
          <div className={s.intro}>
            <p className="lede">{hub.lede}</p>
            <Contact />
          </div>
        </div>
      </section>
      <div className="wrap">
        {areas.map((a) => (
          <section key={a.id} className={s.area} aria-labelledby={a.id}>
            <div>
              <h2 id={a.id}>{a.name}</h2>
              <p>{a.line}</p>
            </div>
            <ul>
              {services
                .filter((v) => v.area === a.id)
                .map((v) => (
                  <li key={v.slug}>
                    <Link href={servicePath(v.slug)}>
                      <h3>{v.name}</h3>
                      <p>{v.line}</p>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
      <Invite {...hub.invite} />
    </>
  );
}
