import type { Service } from "./types";

export const customErp: Service = {
  slug: "custom-erp-development",
  name: "Custom ERP development",
  area: "operations",
  line: "Sales, stock, production and accounts on the same records.",
  topic: "a custom ERP",
  title: "Custom ERP Software Development",
  meta: "Custom ERP software development, introduced department by department, so your whole business works from the same records. Schedule a free consultation.",
  h1: ["Every department on the same page.", "Custom ERP development."],
  lede: "Orders, stock, purchasing, production and accounts share one system, introduced in stages your teams can manage.",
  included: {
    h2: "What you get from custom ERP development.",
    items: [
      ["Sales and orders", "Quotations, orders and delivery dates, linked from start to finish."],
      ["Stock", "Quantities by location, with movements recorded as they happen."],
      ["Purchasing", "Requests, vendor orders and receipts, matched to the need behind them."],
      ["Production or delivery", "Each job’s stage, materials and expected completion."],
      ["Accounts", "Invoices, payments and ledgers, posted from the work itself."],
      ["Management reports", "Margins, pending orders and stock value across the business."],
    ],
  },
  plan: {
    h2: "How an ERP arrives without a standstill.",
    steps: [
      ["Tell us how an order moves through the company.", "An honest view of where we can help."],
      ["Give us time with each department.", "A map of records, tools and repeated entry."],
      ["Choose which department goes first.", "A phased plan and agreed screens."],
      ["Test each phase on real orders.", "Working modules and trained teams, phase by phase."],
      ["Review each phase before the next begins.", "Regular reviews and improvements."],
    ],
  },
  connect: {
    h2: "Begin with the part you need first.",
    text: "An ERP can start as a single module and grow. Many businesses begin with money or with orders.",
    related: ["billing-invoicing-software", "financial-system", "custom-software-development"],
  },
  questions: {
    h2: "Custom ERP, explained.",
    items: [
      ["What is an ERP system?", "An ERP system is software that brings a company’s main activities into one shared set of records. ERP stands for enterprise resource planning. It usually covers sales, purchasing, stock, production and accounts, so an entry made by one department is immediately available to the others."],
      ["What is a custom ERP, and when is it the right choice?", "A custom ERP is an ERP system designed for one company’s processes. It is a good choice when standard packages need heavy changes, when several departments follow rules of their own or when a business wants to introduce modules in its own order. Standard packages suit companies with common processes."],
      ["How much does custom ERP development cost?", "The cost of custom ERP development depends on how many departments it covers, the rules in each, the records to be moved and the tools it must connect to. A phased plan spreads the work and shows results earlier. A free consultation gives you a clear estimate."],
      ["Which parts of the business can a StraViTech ERP connect?", "A StraViTech ERP can connect sales, stock, purchasing, production or service delivery, billing and accounts. Management reports draw on all of them. You choose which parts come first, and each new module uses the records already in place."],
      ["How does StraViTech build an ERP in phases?", "We begin with the records everyone shares: customers, products and vendors. Then one department goes live, usually the one that feeds the others. Its team settles in while we prepare the next phase, and you review the results before going further."],
      ["What changes when every department works from one system?", "Questions between departments become fewer. Sales can promise a date with confidence, purchasing sees what is coming and accounts works from completed entries. Leadership discusses what to do about a number, because everyone agrees on what it is."],
      ["How do we get started with custom ERP development?", "Schedule a free consultation and follow one order with us, from enquiry to payment. Count the places its details are entered. Those places show which departments should share records first, and where a first phase could begin."],
    ],
  },
  invite: { h2: "See the whole business in one system.", lede: "Follow one order with us, and we will discuss where a first phase could start." },
};

/** The opening: one month of a corrugated box maker's orders, kept by six departments, then in one set of records. Figures match erp/orders.ts. */
export const monthOnOneRecord = {
  title: "How a month of orders comes onto one set of records",
  note: "An example, for a corrugated box maker. Each square is one order, in one department’s records or in the shared ones.",
  scale: "This month’s 186 orders",
  legend: ["Order", "Copy that disagrees"],
  departments: ["Sales", "Purchase", "Stores", "Production", "Dispatch", "Accounts"],
  entries: "Entries typed",
  disagree: "Copies that disagree",
  marked: "SO-1093",
  raised: "9 purchase orders",
  report: [
    ["Invoiced", "158 · ₹2.84 crore"],
    ["In production", "21"],
    ["Paper on order", "7"],
  ],
  steps: [
    ["1,116", "entries for 186 orders", "Sales, purchase, stores, production, dispatch and accounts each keep their own copy of every order. 61 copies disagree."],
    ["930", "entries no one types again", "Each order is entered once. Every department reads the same record and adds its part."],
    ["23", "shortages raised in time", "Paper is checked while quoting, so nine purchase orders go out before the machines need it."],
    ["₹2.84", "crore billed from the work itself", "158 orders became invoices as they were dispatched. The month’s figures are ready on its last day."],
  ],
} as const;

/** The second section: one order, SO-1093, 12,000 printed cartons for a food brand, through the departments. */
export const erpAtWork = {
  h2: ["One order,", "seen the same way by everyone."],
  lede: "Here is one order, 12,000 printed cartons for a food brand, from the quotation to the invoice.",
  date: {
    h3: "A date sales can keep.",
    text: "Paper stock and the week’s machine time show while the quotation is made.",
    title: "Quotation Q-1093",
    customer: "Food brand",
    fields: [
      ["Item", "Five-ply carton, printed"],
      ["Quantity", "12,000"],
      ["Rate", "₹24.00"],
    ],
    delivery: ["Delivery", "Fri, 11 Dec"],
    stock: ["Kraft paper", "3.0 t in stock, 4.2 t needed", "Rest by Tue, 8 Dec"],
    machine: "Corrugator, next week",
    days: ["Mon 7", "Tue 8", "Wed 9", "Thu 10", "Fri 11", "Sat 12"],
    /** share of each day already booked, 0 to 1 */
    booked: [1, 0.85, 0.25, 0.25, 0.7, 0.5],
    paperIn: "Paper in",
    order: "Q-1093",
  },
  stock: {
    h3: "Shortages show in time to order.",
    text: "Reserving paper for the order raises the purchase before the floor runs short.",
    item: "Kraft paper, 140 GSM",
    unit: "Reels of 0.6 t",
    reserve: "For SO-1093",
    need: "7 reels, 4.2 t",
    short: "2 reels short",
    po: ["PO-0417", "10 reels, 6.0 t", "Due Tue, 8 Dec"],
    raised: "Raised to Purchase",
    onOrder: "On PO-0417, due Tue, 8 Dec",
    after: ["Free after receipt", "4.8 t"],
  },
  status: {
    h3: "Every department sees the same stage.",
    text: "When the floor finishes a stage, sales and accounts see it at once.",
    order: "SO-1093",
    stages: ["Corrugation", "Printing", "Die-cutting", "Packing", "Ready to dispatch"],
    /** the stage under way when the scene starts */
    from: 2,
    button: ["Die-cutting done", "Packing done"],
    views: [
      ["Production", "Floor"],
      ["Sales", "Delivery Fri, 11 Dec"],
      ["Accounts", "Invoice on dispatch"],
    ],
  },
  match: {
    h3: "Accounts posts from the work itself.",
    text: "Confirming the dispatch writes the invoice, matched to the order and the challan.",
    docs: [
      ["Order", "SO-1093"],
      ["Delivery challan", "DC-2291"],
      ["Invoice", "INV-1782"],
    ],
    rows: [
      ["Cartons", "12,000"],
      ["Rate", "₹24.00"],
      ["Value", "₹2,88,000"],
    ],
    confirm: "Confirm dispatch",
    dispatched: "Dispatched 11 Dec",
    posted: "Posted to the food brand’s ledger",
  },
} as const;

/** The third section: everything SO-1093 left in the records, module by module. Dates and numbers match erpAtWork. */
export const orderTrail = {
  order: "SO-1093",
  name: "Food brand · 12,000 cartons",
  modules: ["Sales", "Stock", "Purchasing", "Production", "Accounts", "Reports"],
  /** module, date, what happened, detail */
  rows: [
    [0, "2 Dec", "Quotation Q-1093", "12,000 cartons at ₹24.00"],
    [0, "3 Dec", "Order SO-1093", "Delivery promised for Fri, 11 Dec"],
    [1, "3 Dec", "Paper reserved", "3.0 t of 4.2 t, 1.2 t short"],
    [2, "3 Dec", "PO-0417", "6.0 t kraft paper, due 8 Dec"],
    [2, "8 Dec", "GRN-0233", "6.0 t received, matched to PO-0417"],
    [1, "9 Dec", "Paper issued", "4.2 t to the corrugator"],
    [3, "9 Dec", "Job JC-0561", "Corrugation and printing"],
    [3, "10 Dec", "Die-cut and packed", "12,000 cartons, 40 bundles"],
    [3, "11 Dec", "Dispatched", "Delivery challan DC-2291"],
    [0, "11 Dec", "Delivered", "On the promised date"],
    [4, "11 Dec", "Invoice INV-1782", "₹2,88,000, posted to the ledger"],
    [4, "8 Jan", "Payment received", "Matched to INV-1782"],
  ],
  report: {
    title: "December report",
    figures: [
      ["Margin on SO-1093", "21%"],
      ["Billed", "₹2.84 crore"],
      ["Pending orders", "28"],
      ["Stock value", "₹46.8 lakh"],
    ],
  },
} as const;
