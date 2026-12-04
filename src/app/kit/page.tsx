import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { KitDemo } from "./KitDemo";

export const metadata: Metadata = { title: "Kit", robots: { index: false, follow: false } };

/** Internal page: the foundations and the mock kit in use. Not linked from the site, not indexed. */
export default function KitPage() {
  return (
    <>
      <section className="wrap" style={{ paddingBlock: "72px" }}>
        <p className="quiet">Internal · not indexed</p>
        <h1 style={{ marginTop: 12 }}>
          The kit. <span className="h-2nd">Every scene on the site is assembled from these parts.</span>
        </h1>
        <p className="lede" style={{ marginTop: 24, maxWidth: 640 }}>
          Foundations, the dark mock parts and the scene player, shown on two reference screens. Rules: DESIGN.md.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 32, alignItems: "center" }}>
          <Link className="btn" href={site.cta.href}>
            {site.cta.label}
          </Link>
          <a className="btn btn--line" href={site.whatsapp.href}>
            {site.whatsapp.label}
          </a>
          <Link className="btn btn--sm" href="#">
            Small
          </Link>
          <Link className="tlink" href="#">
            Text link
          </Link>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2>
            Two reference screens. <span className="h-2nd">Each plays a short story on a clock.</span>
          </h2>
          <div style={{ marginTop: 40 }}>
            <KitDemo />
          </div>
        </div>
      </section>
    </>
  );
}
