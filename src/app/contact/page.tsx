import type { Metadata } from "next";
import { Form } from "@/components/contact/Form";
import s from "@/components/contact/contact.module.css";
import { JsonLd } from "@/components/services/Parts";
import { site } from "@/lib/site";
import { contact as c } from "../../../content/contact";
import { mapsLink } from "../../../content/locations";

const url = `${site.url}/contact/`;

export const metadata: Metadata = {
  title: c.title,
  description: c.meta,
  alternates: { canonical: "/contact/" },
  openGraph: { title: c.title, description: c.meta, url: "/contact/", type: "website" },
};

const graph = [
  { "@type": "ContactPage", "@id": `${url}#page`, name: c.title, url, description: c.meta, about: { "@id": `${site.url}/#office` } },
  {
    "@type": "ProfessionalService",
    "@id": `${site.url}/#office`,
    name: site.name,
    url: site.url,
    image: `${site.url}/img/logo-mark-180.png`,
    telephone: site.phone.href.slice(4),
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "S.no.125, Nashik–Pune Hwy, Sadgurunagar, Bhosari",
      addressLocality: "Pimpri-Chinchwad",
      addressRegion: "Maharashtra",
      postalCode: "411039",
      addressCountry: "IN",
    },
    parentOrganization: { "@id": `${site.url}/#org` },
  },
];

/** Contact: two halves split by one rail (DESIGN.md page templates). Reasons and ways to reach us on the left, the form on the right. */
export default function Contact() {
  return (
    <>
      <JsonLd graph={graph} />
      <section className={s.page}>
        <div className={`wrap ${s.grid}`}>
          <div className={s.intro}>
            <h1 className={s.h1}>
              {c.h1[0]} <span className="h-2nd">{c.h1[1]}</span>
            </h1>
            <p className={`lede ${s.lede}`}>{c.lede}</p>
          </div>

          <div className={s.formCol}>
            <Form />
          </div>

          <div className={s.more}>
            <div className={s.block}>
              <h2 className={s.h2}>{c.next.h2}</h2>
              <ol className={s.steps}>
                {c.next.steps.map((step, i) => (
                  <li key={step}>
                    <span className={`num ${s.n}`}>{String(i + 1).padStart(2, "0")}</span>
                    <p>{step}</p>
                  </li>
                ))}
              </ol>
              <p className={s.clients}>{c.clients}</p>
            </div>

            <div className={s.block}>
              <h2 className={s.h2}>{c.ways.h2}</h2>
              <dl className={s.ways}>
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    <a className="tlink" href={site.whatsapp.href} target="_blank" rel="noopener" aria-label={`${c.ways.whatsapp} (opens WhatsApp)`}>
                      {c.ways.whatsapp}
                    </a>
                    <span className="quiet">{c.ways.whatsappLine}</span>
                  </dd>
                </div>
                <div>
                  <dt>Phone</dt>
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
                <div>
                  <dt>Office</dt>
                  <dd>
                    <address>{site.address}</address>
                    <span className="quiet">{site.hours}</span>
                    <a className="tlink" href={mapsLink} target="_blank" rel="noopener">
                      {c.ways.maps}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
