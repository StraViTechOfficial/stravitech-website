import Link from "next/link";
import { site } from "@/lib/site";

/** Home. Built section by section (docs/status.md); the hero scene is the next piece of work. */
export default function Home() {
  return (
    <section className="wrap" style={{ paddingBlock: "clamp(72px, 14vh, 160px)" }} aria-labelledby="hero-title">
      <h1 id="hero-title" style={{ maxWidth: "12.5em" }}>
        Growth does not happen by chance, it is by choice.
      </h1>
      <p className="lede" style={{ marginTop: 28, fontFamily: "var(--f-display)", fontSize: "var(--t-h3)" }}>
        It requires a structured system.
        <br />
        We design and build it.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 36 }}>
        <Link className="btn" href={site.cta.href}>
          {site.cta.label}
        </Link>
        <a className="btn btn--line" href={site.whatsapp.href}>
          {site.whatsapp.label}
        </a>
      </div>
      <p className="quiet" style={{ marginTop: 16 }}>
        Pick a time that suits you. We confirm within 24 hours.
      </p>
    </section>
  );
}
