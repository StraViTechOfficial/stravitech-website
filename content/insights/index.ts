import { customVsReady } from "./custom-vs-off-the-shelf-software";
import { systemise } from "./how-to-systemise-a-business";
import { raci } from "./raci-matrix";

export type { Guide } from "./types";
export { minutes } from "./types";

/** Newest first. */
export const guides = [systemise, customVsReady, raci];
export const findGuide = (slug: string) => guides.find((g) => g.slug === slug);
export const guidePath = (slug: string) => `/insights/${slug}/`;

export const insightsHub = {
  title: "Insights: Guides on Growing a Business Through Its Systems",
  meta: "Plain guides on systemising work, choosing software and setting decision rights, written for leaders of established businesses.",
  h1: ["Guides on growing a business through its systems.", "Plain answers to the questions leaders ask before they change how the business runs."],
  invite: { h2: "Have a question these guides do not answer?", lede: "Bring it to a free conversation. We will look at how your business runs and tell you honestly where we would start." },
} as const;
