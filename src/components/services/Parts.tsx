import Link from "next/link";
import { site } from "@/lib/site";
import s from "./services.module.css";

const whatsapp = (topic?: string) =>
  topic ? `${site.whatsapp.href.split("?")[0]}?text=${encodeURIComponent(`Hi StraViTech, I'd like to schedule a free consultation about ${topic}.`)}` : site.whatsapp.href;

/** The two ways to get in touch. `topic` goes into the WhatsApp message. */
export const Contact = ({ topic }: { topic?: string }) => (
  <div>
    <div className={s.actions}>
      <Link className="btn" href={topic ? `${site.cta.href}?topic=${encodeURIComponent(topic)}` : site.cta.href}>
        {site.cta.label}
      </Link>
      <a className="btn btn--line" href={whatsapp(topic)}>
        {site.whatsapp.label}
      </a>
    </div>
    <p className={`quiet ${s.note}`}>Pick a time that suits you. We confirm within 24 hours.</p>
  </div>
);

export const Title = ({ lines: [outcome, service] }: { lines: readonly [string, string] }) => (
  <h1 className={s.h1}>
    {outcome} <span className="h-2nd">{service}</span>
  </h1>
);

export const Invite = ({ h2, lede, topic }: { h2: string; lede: string; topic?: string }) => (
  <section className="sec" aria-labelledby="invite-title">
    <div className={`wrap ${s.invite}`}>
      <h2 id="invite-title">{h2}</h2>
      <div>
        <p className="lede">{lede}</p>
        <Contact topic={topic} />
      </div>
    </div>
  </section>
);

export const JsonLd = ({ graph }: { graph: object[] }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }} />
);
