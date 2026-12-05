import type { Metadata } from "next";
import { LegalPage } from "@/components/doc/LegalPage";
import { privacy } from "../../../content/legal";

export const metadata: Metadata = { title: privacy.title, description: privacy.meta, alternates: { canonical: "/privacy/" } };

export default function Page() {
  return <LegalPage doc={privacy} />;
}
