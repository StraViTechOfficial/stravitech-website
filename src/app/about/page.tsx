import type { Metadata } from "next";
import { Beliefs } from "@/components/about/Beliefs";
import { Invite, Method } from "@/components/about/Close";
import { Firm } from "@/components/about/Firm";
import { Hero } from "@/components/about/Hero";
import { Name } from "@/components/about/Name";
import { site } from "@/lib/site";

const description = "StraViTech is a business growth firm. We study how each business runs, plan where it goes next and build the systems that take it there.";

export const metadata: Metadata = {
  title: { absolute: "About StraViTech: A Business Growth Firm" },
  description,
  alternates: { canonical: "/about/" },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About StraViTech",
  url: `${site.url}/about/`,
  description,
  about: { "@type": "Organization", name: site.name, url: site.url, slogan: site.tagline },
};

export default function About() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Hero />
      <Firm />
      <Name />
      <Beliefs />
      <Method />
      <Invite />
    </>
  );
}
