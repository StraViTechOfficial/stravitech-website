import type { Metadata } from "next";
import { Atlas } from "@/components/locations/Atlas";
import { Office } from "@/components/locations/CityPage";
import s from "@/components/locations/locations.module.css";
import { crumbList, org } from "@/components/pages/Parts";
import { Invite, JsonLd } from "@/components/services/Parts";
import { site } from "@/lib/site";
import { cities, cityPath, locationsHub as hub } from "../../../content/locations";

export const metadata: Metadata = { title: hub.title, description: hub.meta, alternates: { canonical: "/locations/" }, openGraph: { title: hub.title, description: hub.meta, url: "/locations/", type: "website" } };

export default function Locations() {
  return (
    <>
      <JsonLd
        graph={[
          { "@type": "CollectionPage", name: hub.title, url: `${site.url}/locations/`, description: hub.meta, publisher: org, hasPart: cities.map((c) => ({ "@type": "WebPage", name: c.title, url: site.url + cityPath(c.slug) })) },
          crumbList([["Locations"]], "/locations/"),
        ]}
      />
      <section className={s.hero}>
        <div className="wrap">
          <h1 className={s.h1}>
            {hub.h1[0]} <span className="h-2nd">{hub.h1[1]}</span>
          </h1>
          <p className={`lede ${s.lede}`}>{hub.lede}</p>
        </div>
        <div className={`wrap ${s.below}`}>
          <Atlas />
        </div>
      </section>

      <Office />

      <Invite h2={hub.invite.h2} lede={hub.invite.lede} />
    </>
  );
}
