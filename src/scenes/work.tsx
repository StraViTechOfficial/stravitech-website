import { type DealItem, Deals, Paid, rupees, ShopBill, Sums } from "@/components/kit/App";
import { type Play, type Step, useTyped } from "@/lib/scene";

/** Home, section 5: Sara Optics and Offertag, not on the page yet. */

/* ---------- Sara Optics and Offertag share one clock: one plays, the other rests finished ---------- */
export const pairSteps: readonly Step[] = [
  { id: "bill", ms: 900 },
  { id: "frame", ms: 900 },
  { id: "lenses", ms: 900 },
  { id: "case", ms: 900 },
  { id: "total", ms: 1100 },
  { id: "paid", ms: 2600 },
  { id: "deals", ms: 1000 },
  { id: "search", ms: 1500 },
  { id: "results", ms: 1500 },
  { id: "best", ms: 1500 },
  { id: "view", ms: 300 },
  { id: "viewed", ms: 2600 },
];

export const saraLabel = "A bill being made at an optical store. A frame, lenses and a case are added, the total appears and the bill is paid.";
export function Sara({ scene }: { scene: Play }) {
  const at = (id: string) => scene.at("deals") || scene.at(id);
  const items: [string, string, number][] = [["frame", "Full-rim frame", 2450], ["lenses", "Anti-glare lenses, pair", 1850], ["case", "Hard case", 220]];
  return (
    <ShopBill shop="Sara Optics" no="Bill 3381">
      <Sums
        rows={[
          ...items.map(([id, label, price]) => ({ label, value: rupees(price), show: at(id) })),
          { label: "Total", value: rupees(items.reduce((n, i) => n + i[2], 0)), show: at("total"), total: true },
        ]}
      />
      <Paid show={at("paid")}>Paid by UPI</Paid>
    </ShopBill>
  );
}

const top: DealItem[] = [
  { icon: "headphones", name: "Wireless headphones", store: "Electronics store", price: 1499, was: 3999 },
  { icon: "bag", name: "Everyday tote bag", store: "Fashion store", price: 649, was: 1799 },
  { icon: "lamp", name: "Bedside lamp", store: "Home store", price: 579, was: 1249 },
];
const shoes: DealItem[] = [
  { icon: "shoe", name: "Road running shoe", store: "Sports store", price: 2324, was: 5499 },
  { icon: "shoe", name: "Light running shoe", store: "Shoe store", price: 1899, was: 5999 },
  { icon: "shoe", name: "Trail running shoe", store: "Fashion store", price: 2780, was: 6499 },
];
export const offertagLabel = "A shopper searches a deals website for running shoes. The deals are listed together, the lowest price is marked, and the shopper opens it.";
export function Offertag({ scene }: { scene: Play }) {
  const playing = scene.at("deals") && !scene.still;
  const at = (id: string) => !playing || scene.at(id);
  const query = useTyped("running shoes", playing && scene.at("search"), !playing, 80);
  return <Deals placeholder="Search deals" query={query} title={at("results") ? "Deals on running shoes" : "Top deals"} items={at("results") ? shoes : top} best={at("best") ? 1 : undefined} press={scene.is("view")} />;
}
