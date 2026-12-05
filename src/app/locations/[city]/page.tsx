import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CityPage } from "@/components/locations/CityPage";
import { crumbList, faqPage, org } from "@/components/pages/Parts";
import { JsonLd } from "@/components/services/Parts";
import { site } from "@/lib/site";
import { cities, cityPath, findCity, office } from "../../../../content/locations";

export const ensureStatic = "navigation";
export const instant = false;
export const generateStaticParams = () => cities.map(({ slug }) => ({ city: slug }));

export async function generateMetadata({ params }: PageProps<"/locations/[city]">): Promise<Metadata> {
  const c = findCity((await params).city);
  if (!c) return {};
  const url = cityPath(c.slug);
  return { title: c.title, description: c.meta, alternates: { canonical: url }, openGraph: { title: c.title, description: c.meta, url, type: "website" } };
}

export default async function Page({ params }: PageProps<"/locations/[city]">) {
  const c = findCity((await params).city);
  if (!c) notFound();
  const path = cityPath(c.slug);
  const url = site.url + path;
  // the office is in Pune: only that page carries the business with its address (local-intent §5)
  const place = c.office
    ? {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#office`,
        name: site.name,
        url,
        telephone: "+91 96653 38508",
        email: site.email,
        parentOrganization: org,
        address: { "@type": "PostalAddress", streetAddress: "S.no.125, Nashik–Pune Hwy, Sadgurunagar, Bhosari", addressLocality: "Pimpri-Chinchwad", addressRegion: "Maharashtra", postalCode: "411039", addressCountry: "IN" },
        geo: { "@type": "GeoCoordinates", latitude: office.lat, longitude: office.lng },
        areaServed: { "@type": "City", name: c.name },
      }
    : { "@type": "Service", name: `Business growth consulting, software and digital marketing in ${c.name}`, serviceType: "Software development", url, provider: org, areaServed: { "@type": "City", name: c.name } };
  return (
    <>
      <JsonLd graph={[place, crumbList([["Locations", "/locations/"], [c.name]], path), faqPage(c.questions)]} />
      <CityPage city={c} />
    </>
  );
}
