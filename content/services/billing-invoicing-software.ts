import type { Service } from "./types";

export const billing: Service = {
  slug: "billing-invoicing-software",
  name: "Billing and invoicing software",
  area: "operations",
  line: "Quotations, invoices and payments that follow your billing rules.",
  topic: "billing software",
  title: "Custom Billing and Invoicing Software",
  meta: "Custom billing and invoicing software that follows your rates, taxes and documents, with payments in view. Schedule a free consultation.",
  h1: ["Bills that match how you sell.", "Custom billing and invoicing software."],
  lede: "From the quotation to the last payment, your documents stay linked and follow the way you charge.",
  included: {
    h2: "What you get from your billing software.",
    items: [
      ["Quotations", "Prepared from your items and rates, with every revision kept."],
      ["Invoices and challans", "Created from the accepted quotation, in your own format."],
      ["Taxes and rates", "GST rates, discounts and customer prices applied by rule."],
      ["Customer ledger", "Bills, receipts and balance on one page for each customer."],
      ["Payment follow-up", "Due dates, reminders and part payments in one list."],
      ["Reports and exports", "Sales, tax and outstanding amounts, ready for your accountant."],
    ],
  },
  plan: {
    h2: "How your billing system is built.",
    steps: [
      ["Tell us how you charge your customers.", "An honest view of where we can help."],
      ["Share sample bills, including the difficult ones.", "A list of rules the software must follow."],
      ["Check the document formats and calculations.", "Agreed screens and printed layouts."],
      ["Compare new bills with your current ones.", "Working software, opening balances and a trained team."],
      ["Bill from it and tell us what to adjust.", "Regular reviews and improvements."],
    ],
  },
  proof: {
    h2: "Two businesses, two ways of billing.",
    items: [
      { client: "marriotz", text: "Project bills with long item lists. A quotation converts to a proforma or tax invoice, then to a delivery challan." },
      { client: "sara", text: "Billing for an optical store, with frames, lenses and cases on one bill." },
    ],
  },
  connect: {
    h2: "Each bill adds to a larger picture.",
    text: "Billing records can feed your dashboards, your accounts and the rest of your operation.",
    related: ["financial-system", "custom-erp-development", "business-process-automation"],
  },
  questions: {
    h2: "Billing software, explained.",
    items: [
      ["What is billing and invoicing software?", "Billing and invoicing software is a system that prepares bills, calculates taxes and records payments. It stores customers, items and prices, so each document can be made quickly and consistently. Many systems also handle quotations, delivery documents, customer balances and reports for accounting."],
      ["How much does custom billing software cost?", "The cost of custom billing software depends on your document types, pricing and tax rules, the number of users and locations, and the accounting tools it connects to. Moving past bills and balances adds to the work. A free consultation gives you a clear estimate."],
      ["What does StraViTech’s billing and invoicing software include?", "It includes quotations, invoices, delivery challans, customer ledgers, payment follow-up and reports. Tax rates, discounts and customer prices follow your rules. Documents print in your own format, and each one links back to the quotation or order it came from."],
      ["How is the software built around how our business bills?", "We ask for a set of real bills, especially the ones that take the longest. They show your item lists, special rates and exceptions. We build those rules in, then your accounts team prepares the same bills in the new system and compares the results."],
      ["What changes when billing, ledger and payments sit in one system?", "Invoices can go out as soon as the work is complete. When a customer asks about their balance, the answer is on one page. Your team knows which payments to follow up, and the figures sent to your accountant match the bills."],
      ["How do we get started with billing and invoicing software?", "Schedule a free consultation and have one of your longest bills to hand. Tell us what makes it slow to prepare. We will talk through the rules behind it and what a system would need to do."],
    ],
  },
  invite: { h2: "Finish the job and send the bill.", lede: "Bring one complicated invoice. It is the best place for us to start." },
};

/** The opening: a month of a road freight company's invoices by days from delivery to payment. Figures match billing/invoices.ts. */
export const monthOfInvoices = {
  title: "How a month of invoices gets paid sooner",
  note: "An example, for a road freight company. Each square is one trip’s invoice, placed by the days from delivery to payment.",
  scale: "December’s 240 invoices",
  legend: ["Invoice", "Disputed"],
  axis: "Days from delivery to payment",
  average: "Average",
  marked: "LR-5031",
  measures: ["Average days to payment", "Paid within 45 days"],
  steps: [
    ["63", "days from delivery to payment", "December’s 240 trips are billed together on 5 January. 31 bills then wait on a disputed rate or charge."],
    ["21", "days sooner, billed on delivery", "Each invoice goes out the day the signed delivery receipt comes back, with the receipt attached."],
    ["26", "disputes that never start", "Freight and extra charges come from each customer’s contract. Five damage claims remain."],
    ["32", "days, on average, to be paid", "Reminders go out before each due date, and every receipt settles its bills. ₹1.27 crore arrives 31 days sooner."],
  ],
} as const;

/** The second section: one trip, LR-5031, a full truck of paint for a paint maker, from delivery to payment. */
export const billingAtWork = {
  h2: ["One trip,", "from delivery to payment."],
  lede: "Here is one trip, 740 km in a 32 ft truck for a paint maker, from the signed delivery receipt to the money in the bank.",
  delivery: {
    h3: "Billed the day it is delivered.",
    text: "When the signed delivery receipt comes back, the invoice goes out with the receipt attached.",
    slip: ["Delivery receipt", "LR-5031"],
    fields: [
      ["Consignee", "Paint maker, depot"],
      ["Packages", "980 pails"],
      ["Received", "4 Dec, 14:20"],
    ],
    stamp: ["Received", "in good order"],
    list: "Bills to send",
    rows: [
      ["LR-5029", "Tile maker", "Sent 3 Dec"],
      ["LR-5030", "Tyre dealer", "Sent 4 Dec"],
      ["LR-5031", "Paint maker", "Sent 4 Dec, 14:35"],
      ["LR-5032", "Paper mill", "In transit"],
    ],
    waiting: "Waiting for receipt",
    invoice: "INV-2611",
  },
  rate: {
    h3: "The contract rate, every time.",
    text: "Freight and extra charges come from the customer’s rate card, so the bill matches what was agreed.",
    title: "Rate card, paint maker",
    trucks: ["20 ft", "32 ft single axle", "32 ft multi-axle"],
    slabs: [
      ["Up to 500 km", "₹24,000", "₹31,500", "₹39,000"],
      ["500–800 km", "₹36,500", "₹47,000", "₹58,500"],
      ["800–1,200 km", "₹52,000", "₹66,500", "₹82,000"],
    ],
    /** the slab and truck of LR-5031 */
    pick: [1, 2],
    lines: [
      ["Freight, 740 km", "₹58,500"],
      ["Detention, 2 days after 24 h free", "₹4,000"],
      ["Loading", "₹1,500"],
    ],
    total: ["Taxable value", "₹64,000"],
  },
  remind: {
    h3: "A reminder before it is due.",
    text: "Three days before the due date, the customer gets the invoice and the delivery receipt again.",
    /** day, what happens; the gap stands for the days between */
    days: [
      ["4 Dec", "Invoiced"],
      ["31 Dec", "Reminder"],
      ["1 Jan", ""],
      ["2 Jan", "Paid"],
      ["3 Jan", "Due"],
    ],
    gap: "26 days",
    message: ["INV-2611 · ₹64,000", "Due on 3 Jan. Invoice and delivery receipt attached."],
  },
  settle: {
    h3: "Each receipt settles the right bills.",
    text: "A payment that covers several invoices is matched to each one, and what is left stays open.",
    bank: ["NEFT from paint maker", "2 Jan", "₹2,20,000"],
    head: ["Invoice", "Due", "Amount", "Open"],
    /** invoice, due, amount, open after the receipt */
    rows: [
      ["INV-2588", "31 Dec", "₹61,200", "—"],
      ["INV-2597", "2 Jan", "₹57,800", "—"],
      ["INV-2611", "3 Jan", "₹64,000", "—"],
      ["INV-2630", "6 Jan", "₹58,300", "₹21,300"],
      ["INV-2652", "9 Jan", "₹62,400", "₹62,400"],
    ],
    /** how many rows the receipt settles in full; the next is part paid */
    settled: 3,
    part: "Part paid",
    balance: ["Balance", "₹3,03,700", "₹83,700"],
  },
} as const;

/** The third section: invoice INV-2611 for LR-5031, built part by part. Numbers match billingAtWork. */
export const invoicePaper = {
  from: "Freight carrier",
  title: "Tax invoice",
  quote: ["Rates from quotation Q-0388, revision 2", "Accepted 12 Oct"],
  meta: [
    ["Invoice", "INV-2611"],
    ["Date", "4 Dec 2026"],
    ["Bill to", "Paint maker"],
    ["Lorry receipt", "LR-5031"],
  ],
  attached: "Signed delivery receipt attached, 4 Dec 14:20",
  head: ["Description", "Qty", "Rate", "Amount"],
  lines: [
    ["Freight, 32 ft multi-axle, 740 km", "1", "₹58,500", "₹58,500"],
    ["Detention at unloading", "2 days", "₹2,000", "₹4,000"],
    ["Loading", "1", "₹1,500", "₹1,500"],
  ],
  taxable: ["Taxable value", "₹64,000"],
  tax: ["Tax payable on reverse charge", "Yes"],
  total: ["Invoice total", "₹64,000"],
  inWords: "Rupees sixty-four thousand only",
  ledger: [
    ["Previous balance", "₹1,19,000"],
    ["This invoice", "₹64,000"],
    ["Balance", "₹1,83,000"],
  ],
  due: [
    ["Due", "3 Jan 2027"],
    ["Reminder", "31 Dec"],
    ["Pay by", "NEFT or UPI"],
  ],
  report: "In December’s sales register and tax return data, exported for the accountant",
} as const;
