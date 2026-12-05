import type { Metadata } from "next";
import { LegalPage } from "@/components/doc/LegalPage";
import { terms } from "../../../content/legal";

export const metadata: Metadata = { title: terms.title, description: terms.meta, alternates: { canonical: "/terms/" } };

export default function Page() {
  return <LegalPage doc={terms} />;
}
