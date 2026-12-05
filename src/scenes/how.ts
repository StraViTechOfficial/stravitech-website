import type { AreaId } from "@/components/kit/Emblem";

/** Copy for How we work (content/how-we-work.md). `signs`: what changes, in the order its scene shows it. */
export const areas: { id: AreaId; name: string; word: string; title: string; signs: string[] }[] = [
  {
    id: "vision",
    name: "Vision",
    word: "Direction",
    title: "A growth strategy that becomes weekly targets.",
    signs: [
      "The plan is written and shared",
      "Every team works to one goal",
      "Progress is visible every week",
    ],
  },
  {
    id: "structure",
    name: "Structure",
    word: "Accountability",
    title: "A structure where every decision has an owner.",
    signs: [
      "Authority is written down",
      "Decisions are made where the work is",
      "Leadership meets on a fixed rhythm",
    ],
  },
  {
    id: "operations",
    name: "Operations",
    word: "Execution",
    title: "Every order, approval and payment in view.",
    signs: [
      "An alert comes before a date slips",
      "Every job follows one process",
      "Cash is visible every day",
    ],
  },
  {
    id: "presence",
    name: "Presence",
    word: "Visibility",
    title: "A market presence that matches your business.",
    signs: [
      "You are easier to find in search and AI",
      "The website shows what you can do",
      "Enquiries arrive through more channels",
    ],
  },
];

export const stages: { id: string; name: string; free?: boolean; line: string; you: string; get: string }[] = [
  { id: "book", name: "Understand the business", free: true, line: "Where your business is going, and what is holding it back.", you: "Tell us your plans", get: "An honest view of where we can help" },
  { id: "gaps", name: "Identify the gaps", line: "How work really moves, seen from inside your business.", you: "Walk us through the work", get: "Findings, area by area" },
  { id: "plan", name: "Build the growth plan", line: "What to fix first, and the goals to measure it by.", you: "Decide the priorities", get: "Your growth plan" },
  { id: "live", name: "Put the plan into action", line: "New ways of working, and the systems that keep them running.", you: "Test with your team", get: "Working systems and a trained team" },
  { id: "measure", name: "Measure and improve", line: "Progress against your goals, adjusted where needed.", you: "Review progress with us", get: "Support after go-live" },
];
