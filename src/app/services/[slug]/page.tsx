import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/services/Parts";
import { ServicePage } from "@/components/services/ServicePage";
import { site } from "@/lib/site";
import { findService, servicePath, services } from "../../../../content/services";

/** Every service page is complete HTML at build time, so there is nothing to stream while navigating. */
export const ensureStatic = "navigation";
export const instant = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const v = findService((await params).slug);
  if (!v) return {};
  const url = servicePath(v.slug);
  return { title: v.title, description: v.meta, alternates: { canonical: url }, openGraph: { title: v.title, description: v.meta, url, type: "website" } };
}

export default async function Page({ params }: PageProps<"/services/[slug]">) {
  const v = findService((await params).slug);
  if (!v) notFound();
  const url = site.url + servicePath(v.slug);
  const crumbs = [
    ["Home", `${site.url}/`],
    ["Services", `${site.url}/services/`],
    [v.name, url],
  ];
  return (
    <>
      <JsonLd
        graph={[
          { "@type": "Service", "@id": `${url}#service`, name: v.name, serviceType: v.name, description: v.meta, url, areaServed: ["India", "Worldwide"], provider: { "@type": "Organization", "@id": `${site.url}/#org`, name: site.name, url: site.url } },
          { "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
          { "@type": "FAQPage", mainEntity: v.questions.items.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })) },
        ]}
      />
      <ServicePage service={v} />
    </>
  );
}
