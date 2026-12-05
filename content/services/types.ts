export type AreaId = "vision" | "structure" | "operations" | "presence";

/** One service page. Order here is order on the page. */
export type Service = {
  slug: string;
  /** as it appears in lists and breadcrumbs */
  name: string;
  area: AreaId;
  /** one line for the Services page and for related services */
  line: string;
  /** completes "Talk to us about …" and the WhatsApp message */
  topic: string;
  title: string;
  meta: string;
  /** the outcome, then the service in buyer words */
  h1: [string, string];
  lede: string;
  /** what the reader sees today, and what replaces it; left out where a drawing tells it */
  change?: { h2: string; rows: [string, string][] };
  included: { h2: string; items: [string, string][] };
  /** what you do and what you receive, for each of the five stages */
  plan: { h2: string; steps: [string, string][] };
  connect: { h2: string; text: string; related: string[] };
  /** real client work only */
  proof?: { h2: string; items: { client: string; text: string }[] };
  questions: { h2: string; items: [string, string][] };
  invite: { h2: string; lede: string };
};
