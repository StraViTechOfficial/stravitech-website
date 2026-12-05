import type { Metadata } from "next";
import Link from "next/link";
import s from "@/components/doc/insights.module.css";
import { Icon } from "@/components/kit/Icon";
import { org } from "@/components/pages/Parts";
import { Invite, JsonLd } from "@/components/services/Parts";
import { site } from "@/lib/site";
import { guidePath, guides, insightsHub as hub, minutes } from "../../../content/insights";
import { areas } from "../../../content/services";

export const metadata: Metadata = { title: hub.title, description: hub.meta, alternates: { canonical: "/insights/" }, openGraph: { title: hub.title, description: hub.meta, url: "/insights/", type: "website" } };

export default function Insights() {
  return (
    <>
      <JsonLd graph={[{ "@type": "CollectionPage", name: hub.title, url: `${site.url}/insights/`, description: hub.meta, publisher: org, hasPart: guides.map((g) => ({ "@type": "Article", headline: g.h1, url: site.url + guidePath(g.slug) })) }]} />
      <section className={s.hero}>
        <div className="wrap">
          <h1>
            {hub.h1[0]} <span className="h-2nd">{hub.h1[1]}</span>
          </h1>
        </div>
      </section>
      <section className={s.listSec} aria-label="Guides">
        <div className="wrap">
          <ol className={s.list}>
            {guides.map((g, i) => (
              <li key={g.slug}>
                <Link href={guidePath(g.slug)}>
                  <span className={s.no}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={s.main}>
                    <h2>{g.h1}</h2>
                    <p>{g.line}</p>
                  </span>
                  <span className={s.meta}>
                    <span>Guide · {areas.find((a) => a.id === g.area)!.name}</span>
                    <span>{minutes(g)} min read</span>
                  </span>
                  <Icon name="arrow" size={20} />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Invite h2={hub.invite.h2} lede={hub.invite.lede} />
    </>
  );
}
