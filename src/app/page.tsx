import type { Metadata } from "next";
import { Clients } from "@/components/home/Clients";
import { Hero } from "@/components/home/Hero";
import { Invitation } from "@/components/home/Invitation";
import { Problems } from "@/components/home/Problems";
import { Process } from "@/components/home/Process";
import { Questions, questions } from "@/components/home/Questions";
import { Why } from "@/components/home/Why";
import { Work } from "@/components/home/Work";
import { site } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const org = `${site.url}/#org`;
const contact = { telephone: site.phone.href.slice(4), email: site.email, address: site.address };
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": org, name: site.name, url: site.url, logo: `${site.url}/img/logo-mark-180.png`, slogan: site.tagline, areaServed: ["India", "Worldwide"], ...contact },
    { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url, inLanguage: "en-GB", publisher: { "@id": org } },
    { "@type": "ProfessionalService", "@id": `${site.url}/#office`, name: site.name, url: site.url, image: `${site.url}/img/logo-mark-180.png`, parentOrganization: { "@id": org }, ...contact },
    { "@type": "FAQPage", mainEntity: questions.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
  ],
};

/** Home. Built section by section (docs/status.md). */
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Hero />
      <Clients />
      <Problems />
      <Process />
      <Work />
      <Why />
      <Questions />
      <Invitation />
    </>
  );
}
