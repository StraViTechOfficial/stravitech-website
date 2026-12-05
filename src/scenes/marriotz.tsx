import { Accounts, Btn, Cards, Choose, Dash, Doc, Entry, Form, inr, InvoiceItems, type Item, Items, List, type NavItem, RailGroup, Scroll, Sheet, SheetEnd } from "@/components/kit/Accounts";
import { Cursor } from "@/components/kit/Cursor";
import { MacWindow } from "@/components/kit/Mac";
import type { Play, Step } from "@/lib/scene";

/**
 * Marriotz's document system: a quotation is made for a client, printed, and converted into the tax invoice.
 * The screens follow the real app; every client, amount and number is sample data.
 */
export const marriotzSteps: readonly Step[] = [
  { id: "start", ms: 2000 },
  { id: "toNew", ms: 900 },
  { id: "new", ms: 250 },
  { id: "quote", ms: 800 },
  { id: "toClient", ms: 800 },
  { id: "open", ms: 900 },
  { id: "toOption", ms: 800 },
  { id: "client", ms: 1500 },
  { id: "items", ms: 900 },
  ...Array.from({ length: 8 }, (_, i) => ({ id: `row${i + 1}`, ms: 260 })),
  { id: "sum", ms: 1300 },
  { id: "toFinish", ms: 900 },
  { id: "finish", ms: 250 },
  { id: "finished", ms: 900 },
  { id: "toPrint", ms: 800 },
  { id: "print", ms: 2400 },
  { id: "toConvert", ms: 900 },
  { id: "convert", ms: 250 },
  { id: "invoice", ms: 1500 },
  { id: "toIssue", ms: 900 },
  { id: "issue", ms: 250 },
  { id: "issued", ms: 900 },
  { id: "totals", ms: 4200 },
  { id: "toDashboard", ms: 900 },
  { id: "dashboard", ms: 2800 },
];
export const marriotzLabel =
  "Marriotz's document system. From the dashboard, a new quotation is started, a client is chosen and eight items are priced. The finished quotation is shown as a printed page, then converted into a tax invoice with the same items, tax and the amount payable. The dashboard counts go up.";

const company = "Marriotz Electromech & Engineering Projects";
const logo = "/img/clients/colour/marriotz.webp";

const docs: NavItem[] = [
  { id: "quotations", icon: "file-text", label: "Quotations" },
  { id: "proforma", icon: "file-spreadsheet", label: "Proforma" },
  { id: "invoices", icon: "receipt", label: "Tax Invoices" },
  { id: "orders", icon: "shopping-cart", label: "Purchase Orders" },
  { id: "debit", icon: "circle-minus", label: "Debit Notes" },
  { id: "credit", icon: "circle-plus", label: "Credit Notes" },
  { id: "challans", icon: "truck", label: "Delivery Challans" },
];

const clients: [string, string][] = [
  ["Auto Parts Plant", "Pune"],
  ["Food Processing Unit", "Vapi, Gujarat"],
  ["Cold Storage Unit", "Nashik"],
  ["Commercial Tower", "Mumbai"],
];

const items: Item[] = [
  { name: "22 kV metering kiosk, indoor", hsn: "8537", unit: "Nos", qty: 1, supply: 268000, service: 14500 },
  { name: "Transformer, 630 kVA", hsn: "8504", unit: "Nos", qty: 1, supply: 912000, service: 38000 },
  { name: "Main LT panel, 1000 A", hsn: "8537", unit: "Nos", qty: 1, supply: 485000, service: 22000 },
  { name: "HT cable, 185 sq mm", hsn: "8544", unit: "Mtr", qty: 120, supply: 2450, service: 180 },
  { name: "LT cable, 240 sq mm", hsn: "8544", unit: "Mtr", qty: 240, supply: 1680, service: 120 },
  { name: "Chemical earthing pit", hsn: "8538", unit: "Nos", qty: 8, supply: 5400, service: 1850 },
  { name: "Capacitor panel, 150 kVAr", hsn: "8532", unit: "Nos", qty: 1, supply: 186000, service: 9500 },
  { name: "Testing and commissioning", hsn: "9983", unit: "Job", qty: 1, supply: 0, service: 65000 },
];
const gross = items.reduce((n, i) => n + i.qty * (i.supply + i.service), 0);
const tax = gross * 0.18;
const net = gross + tax;
/** `net` written out; change it with the items. */
const words = "Thirty-three lakh ten thousand six hundred and eight rupees only";

const work: [string, string][] = [
  ["Work activity", "HT/LT infrastructure"],
  ["Work location", "Vapi, Gujarat"],
];
const consignee = ["Food Processing Unit", "Industrial Estate, Vapi, Gujarat", "Kind attn: Projects head"];

export function Marriotz({ scene }: { scene: Play }) {
  const { at, is, still } = scene;
  const invoice = at("invoice");
  const page = at("dashboard") || !at("quote") ? "dashboard" : invoice ? "invoices" : "quotations";
  const printed = at("print");
  const chosen = at("client");
  const rows = items.filter((_, i) => at(`row${i + 1}`)).length;
  const done = at("dashboard");
  const going = is("toNew") || is("new") ? "new" : is("toClient") || is("open") ? "client" : is("toOption") ? "option" : is("toFinish") || is("finish") || is("toIssue") || is("issue") ? "finish" : is("toPrint") ? "print" : is("toConvert") || is("convert") ? "convert" : is("toDashboard") ? "dashboard" : "rest";
  const number = invoice ? (at("issued") ? "INV/26-27/043" : "DRAFT/26-27/012") : at("finished") ? "MEEP/26-27/119" : "DRAFT/26-27/011";

  return (
    <>
      <MacWindow>
        <Accounts company={company} logo={logo} docs={docs} active={page} hover={going === "dashboard" ? "dashboard" : null}>
          {page === "dashboard" ? (
            <Dash
              key="dashboard"
              tools={
                <>
                  <Btn icon="scroll-text" cur="new" hover={is("toNew")} press={is("new")}>
                    New Quotation
                  </Btn>
                  <Btn icon="file-spreadsheet">New Proforma Invoice</Btn>
                  <Btn icon="receipt">New Tax Invoice</Btn>
                  <Btn icon="shopping-cart">New Purchase Order</Btn>
                </>
              }
            >
              <Cards
                items={[
                  { icon: "scroll-text", label: "Quotation", n: done ? 119 : 118, drafts: 4 },
                  { icon: "file-spreadsheet", label: "Proforma invoices", n: 37, drafts: 2 },
                  { icon: "receipt", label: "Tax invoices", n: done ? 43 : 42, drafts: 3 },
                ]}
              />
              <Cards
                items={[
                  { icon: "shopping-cart", label: "Purchase orders", n: 64 },
                  { icon: "circle-minus", label: "Debit notes", n: 3, drafts: 1 },
                  { icon: "circle-plus", label: "Credit notes", n: 2 },
                  { icon: "truck", label: "Delivery challans", n: 29, drafts: 1 },
                ]}
              />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, height: 258 }}>
                <List
                  boxed
                  icon="indian-rupee"
                  title="Totals"
                  rows={[
                    ["Sales (tax invoiced)", `₹${inr(18462300 + (done ? net : 0))}`],
                    ["Quoted (open)", "₹6,42,18,500"],
                    ["Proforma (awaiting)", "₹36,20,000"],
                    ["Purchases (PO)", "₹48,75,000"],
                    ["Quote conversion", done ? "42/119 · 35%" : "41/118 · 35%"],
                  ]}
                />
                <List
                  icon="chart-column"
                  title="Top Client"
                  rows={[["Cold Storage Unit", "62,40,000"], ["Auto Parts Plant", "48,15,000"], ...(done ? [["Food Processing Unit", inr(net)] as [string, string]] : []), ["Commercial Tower", "31,90,000"]]}
                />
                <List icon="users" title="Active clients" rows={[[done ? "Food Processing Unit" : "Auto Parts Plant", "04-12-2026"], ["Cold Storage Unit", "02-12-2026"], ["Commercial Tower", "28-11-2026"], ["Hospital Campus", "21-11-2026"]]} />
                <List icon="building-2" title="Active vendors" rows={[["Cable supplier", "03-12-2026"], ["Panel manufacturer", "27-11-2026"], ["Transformer works", "19-11-2026"]]} />
              </div>
            </Dash>
          ) : (
            <Doc
              key={page}
              title={invoice ? "Tax Invoice" : "Quotation"}
              no={number}
              done={invoice ? at("issued") : at("finished")}
              view={printed ? "print" : "edit"}
              action={
                (invoice ? at("issued") : at("finished")) ? (
                  <Btn dark icon="pen-line">
                    Revise
                  </Btn>
                ) : (
                  <Btn dark icon="check" cur="finish" press={is("finish") || is("issue")}>
                    Finish
                  </Btn>
                )
              }
              rail={
                <>
                  {invoice && (
                    <RailGroup title="Linked documents">
                      <Btn icon="file-text">Quotation 119</Btn>
                    </RailGroup>
                  )}
                  <RailGroup title="Convert to">
                    {!invoice && <Btn>Proforma Invoice</Btn>}
                    {!invoice && (
                      <Btn cur="convert" hover={is("toConvert")} press={is("convert")}>
                        Tax Invoice
                      </Btn>
                    )}
                    <Btn>Delivery Challan</Btn>
                    <Btn icon="clipboard-list">Delivery status</Btn>
                  </RailGroup>
                </>
              }
            >
              {invoice ? (
                <Scroll key="invoice" slow to={at("totals") ? 168 : 0}>
                  <Sheet company={company} logo={logo} strap="Government Licensed Electrical Contractors & Suppliers" kind="Tax invoice" to={consignee} facts={[["Invoice no.", number], ["Date", "4 Dec 2026"], ["Quotation no.", "MEEP/26-27/119"], ...work]}>
                    <InvoiceItems items={items} gst={18} />
                    <SheetEnd words={words} sign={company} rows={[["Gross sub-total", inr(gross)], ["IGST 18%", inr(tax)], ["Round off", "0"], ["Net payable value", `₹${inr(net)}`]]} />
                  </Sheet>
                </Scroll>
              ) : printed ? (
                <Scroll key="print" to={at("toConvert") ? 60 : 0}>
                  <Sheet company={company} logo={logo} strap="Government Licensed Electrical Contractors & Suppliers" kind="Quotation" to={consignee} facts={[["Quotation no.", number], ["Date", "4 Dec 2026"], ["Ref no.", "BOQ"], ...work]}>
                    <Items print items={items} shown={items.length} sum />
                  </Sheet>
                </Scroll>
              ) : (
                <Scroll key="edit" to={at("items") ? 172 : 0}>
                  <div style={{ display: "grid", gap: 10, padding: 12 }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1.35fr 1fr", gap: 10 }}>
                      <Form title="Client details" tone="client">
                        {chosen ? <Entry wide label="Organization name" value="Food Processing Unit" /> : <Choose open={at("open")} hover={is("toOption") ? 1 : -1} options={clients} />}
                        <Entry label="GSTIN" value={chosen ? "24XXXXX0000X1Z5" : ""} />
                        <Entry label="Contact person" value={chosen ? "Projects head" : ""} />
                        <Entry wide label="Registered address" value={chosen ? "Industrial Estate, Vapi, Gujarat" : ""} />
                        <Entry label="Payment terms" value={chosen ? "30 days" : ""} />
                        <Entry label="State" value={chosen ? "Gujarat" : ""} />
                      </Form>
                      <Form title="Quote reference" tone="ref">
                        <Entry label="Quotation no." value={number} />
                        <Entry label="Date" value="4 Dec 2026" />
                        <Entry label="Ref no." value={chosen ? "BOQ" : ""} />
                        <Entry label="Ref date" value={chosen ? "2 Dec 2026" : ""} />
                        <Entry wide label="Work activity" value={chosen ? "HT/LT infrastructure" : ""} />
                        <Entry wide label="Work location" value={chosen ? "Vapi, Gujarat" : ""} />
                      </Form>
                    </div>
                    <Form title="Items & pricing" tone="items">
                      <Items items={items} shown={rows} sum={at("sum")} />
                    </Form>
                  </div>
                </Scroll>
              )}
            </Doc>
          )}
        </Accounts>
      </MacWindow>
      <span data-cur="rest" style={{ position: "absolute", left: 1168, top: 560 }} />
      <Cursor to={going} press={is("new") || is("open") || is("finish") || is("convert") || is("issue")} hidden={still || !at("toNew") || at("dashboard")} />
    </>
  );
}
