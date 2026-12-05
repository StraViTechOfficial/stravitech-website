import { Cursor } from "@/components/kit/Cursor";
import { type Deal, DealCard, DealPanel, DealSite, Listing, Suggest } from "@/components/kit/Deals";
import { MacWindow } from "@/components/kit/Mac";
import { type Play, type Step, useTyped } from "@/lib/scene";

/**
 * Offertag's deals site: a shopper looks through the top deals, searches for footwear and opens a deal.
 * The screens and photos follow the real site; titles and prices are sample data.
 */
export const offertagSteps: readonly Step[] = [
  { id: "start", ms: 2200 },
  { id: "browse", ms: 2600 },
  { id: "toSearch", ms: 800 },
  { id: "search", ms: 2600 },
  { id: "toAll", ms: 800 },
  { id: "all", ms: 250 },
  { id: "results", ms: 2200 },
  { id: "toDeal", ms: 900 },
  { id: "deal", ms: 250 },
  { id: "open", ms: 2600 },
  { id: "toBuy", ms: 900 },
  { id: "buy", ms: 250 },
  { id: "end", ms: 2400 },
];
export const offertagLabel =
  "Offertag's deals website. A shopper scrolls through the top deals from many stores and searches for footwear. The matching deals are listed together, and one opens with its photo, price, saving and a button to buy it at the store.";

const top: Deal[] = [
  { photo: "earbuds", title: "Open-ear wireless earbuds with charging case", cat: "Earphones", store: "Amazon", age: "4 min", price: 799, mrp: 2899 },
  { photo: "soundbar", title: "Bluetooth soundbar with subwoofer, 220 W", cat: "Speaker", store: "Flipkart", age: "9 min", price: 4872, mrp: 16999 },
  { photo: "lens", title: "35 mm camera lens for low light", cat: "Electronics", store: "Amazon", age: "41 min", price: 23990, mrp: 101990, pinned: true },
  { photo: "watch", title: "Steel chronograph watch", cat: "Watch", store: "Myntra", age: "13 min", price: 12998, mrp: 32495 },
  { photo: "trolley", title: "Cabin trolley bag, hard shell", cat: "Luggage", store: "Amazon", age: "21 min", price: 1599, mrp: 6999 },
  { photo: "boots", title: "Lace-up boots with block heels", cat: "Footwear", store: "Ajio", age: "23 min", price: 399, mrp: 3895 },
  { photo: "drive", title: "Portable hard drive, 1 TB", cat: "Computers", store: "Jiomart", age: "29 min", price: 7999, mrp: 17999 },
  { photo: "scale", title: "Glass weighing machine", cat: "Personal Care", store: "Blinkit", age: "38 min", price: 199, mrp: 1899 },
  { photo: "fan", title: "Ceiling fan with remote, 1200 mm", cat: "Kitchen", store: "Amazon", age: "44 min", price: 2799, mrp: 6499 },
  { photo: "keyboard", title: "Wireless keyboard and mouse set", cat: "Computers", store: "Amazon", age: "52 min", price: 1293, mrp: 4499 },
  { photo: "headphones", title: "Wireless headphones, 40-hour battery", cat: "Headphones", store: "Amazon", age: "1 h", price: 1999, mrp: 4999 },
  { photo: "press", title: "French press coffee maker, 350 ml", cat: "Kitchen", store: "Amazon", age: "1 h", price: 459, mrp: 900 },
];
const boots = top[5];
const footwear: Deal[] = [
  { photo: "runner", title: "Men's lightweight running shoe", cat: "Footwear", store: "Amazon", age: "6 min", price: 2014, mrp: 6499 },
  { photo: "trainer", title: "Road running shoe", cat: "Footwear", store: "Amazon", age: "14 min", price: 2324, mrp: 7499 },
  boots,
  { photo: "mesh", title: "Men's mesh running shoe", cat: "Footwear", store: "Amazon", age: "1 h", price: 1385, mrp: 3299 },
  { photo: "sneaker", title: "Men's everyday sneaker", cat: "Footwear", store: "Amazon", age: "3 h", price: 1250, mrp: 2499 },
];
const cats = ["Electronics", "Mobile", "Clothing", "Footwear", "Kitchen"];
const stores = ["Amazon", "Flipkart", "Myntra", "Ajio"];
const word = "footwear";

export function Offertag({ scene }: { scene: Play }) {
  const { at, is, still } = scene;
  const results = at("results");
  const query = useTyped(word, at("search"), still, 85);
  const going = is("toSearch") || is("search") ? "search" : is("toAll") || is("all") ? "all" : is("toDeal") || is("deal") ? "deal" : is("toBuy") || is("buy") || is("end") ? "buy" : null;
  const press = is("all") || is("deal") || is("buy");

  return (
    <>
      <MacWindow>
        <DealSite
          tab={results ? undefined : "Top"}
          query={query}
          focus={at("search") && !results}
          suggest={at("search") && !results && query.length > 3 && <Suggest query={query} cat="Footwear" deals={footwear.slice(0, 3)} hover={is("toAll")} press={is("all")} />}
          panel={at("open") && <DealPanel of={boots} points={["Block heels for all-day wear", "Evenings out and winter travel"]} press={is("buy")} />}
        >
          <Listing key={results ? "results" : "top"} title={results ? `Results for “${word}”` : "Top deals"} star={!results} to={at("browse") && !results ? 372 : 0} cats={cats} stores={stores}>
            {(results ? footwear : top).map((i) => (
              <DealCard key={i.photo} of={i} cur={results && i === boots ? "deal" : undefined} hover={i === boots && (is("toDeal") || is("deal"))} />
            ))}
          </Listing>
        </DealSite>
      </MacWindow>
      <Cursor to={going} press={press} hidden={still || !at("toSearch")} />
    </>
  );
}
