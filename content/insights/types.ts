import type { AreaId } from "../services/types";

/** A block of an article: words, a list, a table, a note or one of the drawn figures. */
export type Block =
  | { p: string }
  | { list: string[]; ordered?: boolean }
  | { table: { head: string[]; rows: string[][]; caption?: string } }
  | { figure: "invoice" | "chooser" | "raci" }
  | { note: string };

export type Section = { id: string; h2: string; blocks: Block[] };

export type Guide = {
  slug: string;
  /** title tag: the question in the searcher's words */
  title: string;
  meta: string;
  h1: string;
  area: AreaId;
  /** one line for the Insights list */
  line: string;
  /** the short answer, first (seo-spec §3) */
  answer: string;
  published: string;
  updated: string;
  sections: Section[];
  applies: { text: string; services: string[] };
  questions: (readonly [string, string])[];
};

/** Words in an article, for its reading time. */
export function words(g: Guide) {
  const text = [g.answer, g.applies.text, ...g.sections.flatMap((s) => [s.h2, ...s.blocks.map((b) => ("p" in b ? b.p : "note" in b ? b.note : "list" in b ? b.list.join(" ") : "table" in b ? b.table.rows.flat().join(" ") : ""))])].join(" ");
  return text.split(/\s+/).length;
}
export const minutes = (g: Guide) => Math.max(3, Math.round(words(g) / 220) + 1);
