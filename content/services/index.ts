import { approvalWorkflow } from "./approval-workflow-system";
import { billing } from "./billing-invoicing-software";
import { automation } from "./business-process-automation";
import { processImprovement } from "./business-process-improvement";
import { customCrm } from "./custom-crm-development";
import { customErp } from "./custom-erp-development";
import { customSoftware } from "./custom-software-development";
import { digitalMarketing } from "./digital-marketing";
import { financialSystem } from "./financial-system";
import { googleProfile } from "./google-business-profile";
import { growthStrategy } from "./growth-strategy-consulting";
import { mobileApps } from "./mobile-app-development";
import { operationsSystem } from "./operations-management-system";
import { organisationalStructure } from "./organisational-structure-consulting";
import { seo } from "./seo";
import type { AreaId, Service } from "./types";
import { website } from "./website-design-development";

export type { Service } from "./types";

/** Menu order (docs/ia-spec.md §2). */
export const services: Service[] = [
  growthStrategy,
  organisationalStructure,
  approvalWorkflow,
  processImprovement,
  customSoftware,
  mobileApps,
  customCrm,
  customErp,
  billing,
  financialSystem,
  operationsSystem,
  automation,
  digitalMarketing,
  website,
  seo,
  googleProfile,
];

export const areas: { id: AreaId; name: string; line: string }[] = [
  { id: "vision", name: "Vision", line: "Where the business is going, and the targets that get it there." },
  { id: "structure", name: "Structure", line: "Who owns what, who decides, and how leadership reviews progress." },
  { id: "operations", name: "Operations", line: "How work, documents, approvals and money move through the business." },
  { id: "presence", name: "Presence", line: "How the market finds, judges and contacts the business." },
];

export const stages = ["Understand the business", "Identify the gaps", "Build the growth plan", "Put the plan into action", "Measure and improve"];

export const servicePath = (slug: string) => `/services/${slug}/`;
export const findService = (slug: string) => services.find((s) => s.slug === slug);

/** The Services page. */
export const hub = {
  title: "Consulting, Custom Software and Digital Marketing Services",
  meta: "Growth consulting, custom software and digital marketing services for established businesses, in four areas. Schedule a free consultation.",
  h1: ["Plan the growth. Build what carries it.", "Consulting, software and marketing."],
  lede: "Sixteen services in four areas of your business. Take the one you need now, or let a growth plan bring several together.",
  invite: { h2: "Start with a conversation, and choose later.", lede: "Tell us where the business is going. We will suggest which service makes sense first." },
} as const;
