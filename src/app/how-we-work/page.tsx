import type { Metadata } from "next";
import { Areas } from "@/components/how/Areas";
import { Questions, questions, Start } from "@/components/how/Close";
import { Clients } from "@/components/how/Clients";
import { Hero } from "@/components/how/Hero";
import { Idea } from "@/components/how/Idea";
import { Motion } from "@/components/how/Motion";
import { Stages } from "@/components/how/Stages";

export const metadata: Metadata = {
  title: "How We Grow Businesses: Four Areas, Five Stages",
  description: "How StraViTech plans and builds growth: four areas of your business, five stages from a free first conversation to measured results.",
  alternates: { canonical: "/how-we-work/" },
};

const faq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: questions.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
};

export default function HowWeWork() {
  return (
    <Motion>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <Hero />
      <Idea />
      <Areas />
      <Stages />
      <Clients />
      <Questions />
      <Start />
    </Motion>
  );
}
