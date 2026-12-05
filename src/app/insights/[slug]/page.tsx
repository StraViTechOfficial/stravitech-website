import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuidePage } from "@/components/doc/GuidePage";
import { crumbList, faqPage, org } from "@/components/pages/Parts";
import { JsonLd } from "@/components/services/Parts";
import { site } from "@/lib/site";
import { findGuide, guidePath, guides } from "../../../../content/insights";
import { findService, servicePath } from "../../../../content/services";

export const ensureStatic = "navigation";
export const instant = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const g = findGuide((await params).slug);
  if (!g) return {};
  const url = guidePath(g.slug);
  return {
    title: g.title,
    description: g.meta,
    alternates: { canonical: url },
    openGraph: { title: g.title, description: g.meta, url, type: "article", publishedTime: g.published, modifiedTime: g.updated },
  };
}

export default async function Page({ params }: PageProps<"/insights/[slug]">) {
  const g = findGuide((await params).slug);
  if (!g) notFound();
  const path = guidePath(g.slug);
  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "Article",
            headline: g.h1,
            description: g.meta,
            url: site.url + path,
            datePublished: g.published,
            dateModified: g.updated,
            author: org,
            publisher: org,
            about: g.applies.services.map((slug) => ({ "@type": "Service", name: findService(slug)!.name, url: site.url + servicePath(slug) })),
          },
          crumbList([["Insights", "/insights/"], [g.h1]], path),
          ...(g.questions.length ? [faqPage(g.questions)] : []),
        ]}
      />
      <GuidePage guide={g} />
    </>
  );
}
