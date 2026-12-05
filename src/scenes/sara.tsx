import { Cursor } from "@/components/kit/Cursor";
import { MacWindow } from "@/components/kit/Mac";
import { Btn, Card, Field, type Line, Lines, lineTotal, Options, Period, Preview, Report, Reports, Row, rs, Search, Shop, Stats, type Tab, Table, Totals } from "@/components/kit/Shop";
import { type Play, type Step, useTyped } from "@/lib/scene";

/**
 * Sara Optics's billing system: a customer is chosen, lenses, frame and case go on one bill, it is paid and printed.
 * The screens follow the real app; every customer, amount and number is sample data.
 */
export const saraSteps: readonly Step[] = [
  { id: "start", ms: 1900 },
  { id: "toNew", ms: 800 },
  { id: "new", ms: 250 },
  { id: "bill", ms: 700 },
  { id: "toCustomer", ms: 800 },
  { id: "open", ms: 500 },
  { id: "toOption", ms: 700 },
  { id: "customer", ms: 900 },
  { id: "item", ms: 1300 },
  { id: "power", ms: 900 },
  { id: "price", ms: 700 },
  { id: "toAdd", ms: 800 },
  { id: "add", ms: 250 },
  { id: "lenses", ms: 1700 },
  { id: "frame", ms: 1100 },
  { id: "fitting", ms: 800 },
  { id: "case", ms: 800 },
  { id: "billed", ms: 900 },
  { id: "toPaid", ms: 800 },
  { id: "paid", ms: 1300 },
  { id: "toPreview", ms: 800 },
  { id: "preview", ms: 250 },
  { id: "page", ms: 2600 },
  { id: "toPrint", ms: 800 },
  { id: "print", ms: 250 },
  { id: "done", ms: 1300 },
  { id: "toBills", ms: 800 },
  { id: "bills", ms: 2400 },
  { id: "toReports", ms: 800 },
  { id: "reports", ms: 3400 },
];
export const saraLabel =
  "Sara Optics's billing system. A new bill is started and a customer is chosen. A pair of lenses with their power, a frame, the fitting and a case are added, the payment is entered and the bill is previewed and printed. It joins the list of bills, and the reports include it.";

const shop = "SARA OPTICS";
const customer = "Architect";
const phone = "98XXX XX204";
const customers = ["Accountant · 98XXX XX187", `${customer} · ${phone}`, "Bank manager · 98XXX XX156", "Bookshop owner · 98XXX XX092"];
const old = 500;
const paid = 4850;

const power: [string, string, string] = ["-2.25", "-0.50", "90"];
const lines: Line[] = [
  { item: "Blue Cut 1.56", eye: "R", power, qty: 0.5, rate: 1850 },
  { item: "Blue Cut 1.56", eye: "L", power, qty: 0.5, rate: 1850 },
  { item: "Rimless Frame TR90", qty: 1, rate: 2450, off: 200 },
  { item: "Fitting", qty: 1, rate: 100 },
  { item: "Hard case", qty: 1, rate: 150 },
];
const total = lines.reduce((n, l) => n + lineTotal(l), 0);

type Bill = { no: number; date: string; who: string; total: number; paid: number };
const bills: Bill[] = [
  { no: 318, date: "04/12/26", who: customer, total, paid },
  { no: 317, date: "04/12/26", who: "Bookshop owner", total: 2100, paid: 2100 },
  { no: 316, date: "04/12/26", who: "Bank manager", total: 3450, paid: 3450 },
  { no: 315, date: "04/12/26", who: "School teacher", total: 4900, paid: 3000 },
  { no: 314, date: "03/12/26", who: "Chef", total: 1950, paid: 1950 },
  { no: 313, date: "03/12/26", who: "Civil engineer", total: 5150, paid: 4000 },
  { no: 312, date: "02/12/26", who: "Music teacher", total: 2550, paid: 2550 },
  { no: 311, date: "02/12/26", who: "Pharmacist", total: 550, paid: 550 },
  { no: 310, date: "01/12/26", who: "College student", total: 1950, paid: 1950 },
  { no: 309, date: "01/12/26", who: "Accountant", total: 4900, paid: 4900 },
  { no: 308, date: "30/11/26", who: "Photographer", total: 5400, paid: 4000 },
  { no: 307, date: "30/11/26", who: "Lawyer", total: 3300, paid: 3300 },
  { no: 306, date: "28/11/26", who: "Dance teacher", total: 2100, paid: 2100 },
  { no: 305, date: "28/11/26", who: "Electrician", total: 1250, paid: 1250 },
];

/* reports: label, bills, billed, received */
type Sum = [string, number, number, number];
const sum = (label: string, rows: Bill[]): Sum => [label, rows.length, rows.reduce((n, b) => n + b.total, 0), rows.reduce((n, b) => n + b.paid, 0)];
const months: Sum[] = [
  sum("Dec 2026", bills.filter((b) => b.date.includes("/12/"))),
  ["Nov 2026", 70, 208350, 206900],
  ["Oct 2026", 72, 221600, 214750],
  ["Sep 2026", 61, 179900, 182350],
  ["Aug 2026", 57, 168450, 161200],
  ["Jul 2026", 48, 142300, 131800],
];
const days = [...new Set(bills.map((b) => b.date))].slice(0, 5).map((d) => sum(d, bills.filter((b) => b.date === d)));
const all = (i: 1 | 2 | 3) => months.reduce((n, m) => n + m[i], 0);
const dues = rs(all(2) - all(3));
const money = (rows: Sum[]) => rows.map(([label, n, billed, received]) => [label, n, rs(billed), rs(received)]);

export function Sara({ scene }: { scene: Play }) {
  const { at, is, still } = scene;
  const page: Tab = at("reports") ? "reports" : at("bills") || !at("bill") ? "history" : "bill";
  const done = at("done");
  const chosen = at("customer") && !done;
  const typedItem = useTyped(lines[0].item, at("item") && !at("lenses"), still, 60);
  const typedPaid = useTyped(String(paid), at("paid") && !done, still, 110);

  const count = done ? 0 : at("billed") ? 5 : at("case") ? 4 : at("fitting") ? 3 : at("lenses") ? 2 : 0;
  const shown = lines.slice(0, count);
  // what the item form holds: the lenses first, then each line about to be added
  const lens = at("item") && !at("lenses");
  const next = at("frame") && !at("billed") ? lines[count] : undefined;
  const priced = lens && at("price") ? lines[0] : next;
  const box = (i: number) => (lens && at("power") ? power[i] : "");

  const going =
    is("toNew") || is("new") ? "tab-bill" : is("toCustomer") || is("open") ? "customer" : is("toOption") ? "option" : is("toAdd") || is("add") ? "add" : is("toPaid") || is("paid") ? "paid" : is("toPreview") || is("preview") ? "preview" : is("toPrint") || is("print") ? "print" : is("toBills") ? "tab-history" : is("toReports") ? "tab-reports" : null;
  const press = is("new") || is("open") || is("add") || is("preview") || is("print");

  return (
    <>
      <MacWindow>
        <Shop name={shop} active={page} hover={is("toNew") || is("new") ? "bill" : is("toBills") ? "history" : is("toReports") ? "reports" : null} toast={is("lenses") ? "Added R and L lines" : is("done") ? "Bill 318 finished" : null}>
          {page === "bill" && (
            <>
              <Card>
                <Row>
                  <Field label="Customer" end="+ Add new customer" value={chosen ? customers[1] : ""} hint="Select customer…" focus={is("open") || is("toOption")} cur="customer">
                    {(is("open") || is("toOption")) && <Options rows={customers} active={is("toOption") ? 1 : 0} cur="option" />}
                  </Field>
                  <Field label="Bill No. (auto)" value={done ? 319 : 318} w={120} off />
                  <Field label="Date" value="04/12/2026" w={180} />
                </Row>
              </Card>
              <Card>
                <Row>
                  <Field label="Item description" value={lens ? typedItem : next?.item} hint="e.g. CR KRT HC / Fitting" focus={is("item")}>
                    {is("item") && typedItem.length > 2 && <Options rows={[lines[0].item]} active={0} />}
                  </Field>
                  <Field label="Eye" value={lens && at("power") ? "Both" : "—"} w={96} pick off={!!next} />
                  <Field label="Spherical" value={box(0)} hint={next ? "" : "-2.25"} w={88} off={!!next} />
                  <Field label="Cylinder" value={box(1)} hint={next ? "" : "-0.50"} w={88} off={!!next} />
                  <Field label="Axis" value={box(2)} hint={next ? "" : "90"} w={88} off={!!next} />
                  <Field label="Addition" hint={next ? "" : "+1.75"} w={88} off={!!next} />
                </Row>
                <Row>
                  <Field label="Qty" value="1" w={96} num />
                  <Field label="Rate" value={priced?.rate} w={96} num />
                  <Field label="Discount" value={String(priced?.off ?? 0)} w={96} num />
                  <Field label="Amount" value={priced && (priced.rate - (priced.off ?? 0)).toFixed(2)} w={110} num off />
                  <span style={{ marginRight: "auto" }} />
                  <Btn main cur="add" press={is("add")}>
                    Add to Bill ⏎
                  </Btn>
                </Row>
              </Card>
              <Card fill>
                <Lines lines={shown} />
              </Card>
              <Totals old={chosen ? old : 0} total={shown.reduce((n, l) => n + lineTotal(l), 0)} paid={Number(typedPaid)} typed={typedPaid} focus={is("toPaid") || is("paid")} />
              <Row>
                <Btn>Save</Btn>
                <Btn main>Finish &amp; Print</Btn>
                <Btn cur="preview" press={is("preview")}>
                  Preview
                </Btn>
              </Row>
              {at("page") && !done && <Preview shop={shop} place="Pune, Maharashtra" customer={customer} phone={phone} facts={["BILL", "Bill No.: 318", "Date: 04/12/26", "Time: 5:42 PM"]} lines={lines} old={old} paid={paid} press={is("print")} />}
            </>
          )}
          {page === "history" && (
            <Card fill>
              <Search>Search bill no / customer…</Search>
              <Table head={["Bill No.", "Date", "Customer", "Grand Total"]} left={3} links={["View", "Re-print"]} fresh={done} rows={bills.slice(done ? 0 : 1).map((b) => [b.no, b.date, b.who, rs(b.total)])} />
            </Card>
          )}
          {page === "reports" && (
            <>
              <Card>
                <Period options={["Today", "This Month", "Last Month", "This Year", "All Time", "Custom"]} active="This Year" note="Showing: 01/01/26 – 04/12/26" />
              </Card>
              <Stats items={[["Billed", rs(all(2))], ["Received", rs(all(3)), "paid"], ["Bills", String(all(1))], ["Total Dues (as of today)", dues, "due"]]} />
              <Reports>
                <Report title="Pending payments" note={`— 11 customers, ${dues} total`}>
                  <Table
                    head={["Customer", "Phone", "Due"]}
                    left={2}
                    rows={[["Hotel manager", "98XXX XX118", rs(4800)], ["Retired officer", "98XXX XX043", rs(4250)], ["Interior designer", "98XXX XX171", rs(3900)], ["Tailor", "98XXX XX065", rs(3200)], ["Shopkeeper", "98XXX XX139", rs(2400)]]}
                  />
                </Report>
                <Report title="Top items">
                  <Table head={["Item", "Qty", "Sales"]} rows={[["Progressive HD", 62, rs(297600)], ["Blue Cut 1.56", 118, rs(218300)], ["Rimless Frame TR90", 71, rs(166550)], ["Titanium Frame Premium", 41, rs(131200)], ["CR KRT HC", 96, rs(43200)]]} />
                </Report>
                <Report title="Monthly summary">
                  <Table head={["Month", "Bills", "Billed", "Received"]} rows={money(months)} />
                </Report>
                <Report title="Daily totals">
                  <Table head={["Date", "Bills", "Billed", "Received"]} rows={money(days)} />
                </Report>
              </Reports>
            </>
          )}
        </Shop>
      </MacWindow>
      <Cursor to={going} press={press} hidden={still || !at("toNew") || at("reports")} />
    </>
  );
}
