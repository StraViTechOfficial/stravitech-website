import type { Service } from "./types";

export const customCrm: Service = {
  slug: "custom-crm-development",
  name: "Custom CRM development",
  area: "operations",
  line: "Every enquiry, quotation and follow-up in one sales pipeline.",
  topic: "a custom CRM",
  title: "Custom CRM Development Company",
  meta: "Custom CRM development for your sales process: one pipeline for enquiries, quotations and follow-ups. Schedule a free consultation.",
  h1: ["Every enquiry followed up.", "Custom CRM development."],
  lede: "We build a CRM around the way you sell, so each enquiry has an owner, a next step and a date.",
  included: {
    h2: "What you get from custom CRM development.",
    items: [
      ["Sales pipeline", "Your own stages, with the value and next step of every deal."],
      ["Customer records", "Contacts, calls, quotations and orders, together on one page."],
      ["Enquiry capture", "Enquiries from your website, email and WhatsApp arrive in one list."],
      ["Follow-up reminders", "Each open deal has a date, and the owner hears about it first."],
      ["Quotations", "Prepared from your price list, with every version kept."],
      ["Sales reports", "Wins, losses and forecast, for the team or for one person."],
    ],
  },
  plan: {
    h2: "How your CRM is planned and built.",
    steps: [
      ["Tell us how a sale usually happens.", "An honest view of where we can help."],
      ["Walk us through recent deals, won and lost.", "A map of your sales process and its gaps."],
      ["Agree the stages, fields and reports.", "Screens to try and a release plan."],
      ["Test it on live enquiries with your sales team.", "A working CRM, your records in it and a trained team."],
      ["Run the weekly sales review from it.", "Regular reviews and improvements."],
    ],
  },
  connect: {
    h2: "A won deal is the start of an order.",
    text: "Your CRM can pass the details straight to the people who deliver and bill the work. These services continue from there.",
    related: ["custom-erp-development", "business-process-automation", "custom-software-development"],
  },
  questions: {
    h2: "Custom CRM, explained.",
    items: [
      ["What is a CRM system?", "A CRM system is software that keeps a company’s customer information and sales activity in one place. CRM stands for customer relationship management. It records contacts, enquiries, quotations and follow-ups, so that everyone who deals with a customer sees the same history and knows the next step."],
      ["Custom or ready-made CRM: which suits a growing business?", "A ready-made CRM suits a business with a standard sales process that can adapt to the software. A custom CRM suits one with its own stages, pricing rules or approvals, or one that needs sales linked closely to orders and billing. The deciding factor is how much of your process is particular to you."],
      ["How much does a custom CRM cost?", "The cost of a custom CRM depends on the number of users and roles, your quotation rules, the reports you need and the systems it connects to. Moving existing customer records also affects the work involved. A free consultation gives you a clear estimate."],
      ["What does a StraViTech custom CRM include?", "It includes a sales pipeline, customer records, enquiry capture, follow-up reminders, quotations and reports. Access is set by role, so salespeople, managers and accounts each see what they need. We move in your existing records and train the team before it goes live."],
      ["How does StraViTech build a CRM around the way we sell?", "We follow several of your recent deals from the first enquiry to the order. That shows the real stages, the questions customers ask and the moments where a deal waits. Your sales team tries the screens early, and the CRM goes live with the words they already use."],
      ["What changes once the business runs on its own CRM?", "Each enquiry has someone looking after it. Managers can see which deals need help while there is time to give it, and customers speak to people who know their history. Sales reviews are about the next step, because the figures are already there."],
      ["How do we get started with custom CRM development?", "Schedule a free consultation and describe your last won deal, from the first message to the order. Tell us where its details were kept along the way. That is enough to outline your pipeline and discuss a first release."],
    ],
  },
  invite: { h2: "Give every good enquiry the reply it deserves.", lede: "Tell us how you sell. We will talk through a CRM that keeps up with it." },
};

/** The opening: one quarter of an office interiors company's enquiries, from the first message to the decision. Figures match crm/enquiries.ts. */
export const quarterOfEnquiries = {
  title: "How a quarter of enquiries comes into one pipeline",
  note: "An example, for an office interiors company. The height of the flow is the number of enquiries: 180 in one quarter, from the first message to the decision.",
  channels: ["Website", "Email", "WhatsApp"],
  stages: ["Enquiry", "Meeting", "Site visit", "Quotation", "Won"],
  legend: ["Went quiet", "Lost, with a reason", "Open, with a date"],
  quiet: "No next step",
  won: "Won",
  report: ["₹4.96 crore", "18 open · ₹2.88 crore"],
  steps: [
    ["180", "enquiries this quarter", "They arrive by website, email and WhatsApp. With no shared list, 52 go quiet without anyone deciding."],
    ["5", "stages, the same for every enquiry", "Every enquiry moves through one pipeline with an owner, and everyone can see where it stands."],
    ["52", "enquiries that no longer go quiet", "Each has a next date, and its owner hears about it first. It ends in a decision, or stays open with a date."],
    ["₹2.88", "crore in open quotations", "Each one has a closing date, so the forecast is in the pipeline before anyone asks for it."],
  ],
} as const;

/** The second section: one enquiry, ENQ-1042, a 120-seat office for a software company, through daily work. */
export const crmAtWork = {
  h2: ["One enquiry,", "followed all the way."],
  lede: "Here is one enquiry, a 120-seat office for a software company, from its first message to a new owner.",
  record: {
    h3: "The whole conversation on one record.",
    text: "The website form, the emails and the WhatsApp messages about one enquiry are kept together, in order.",
    id: "ENQ-1042",
    customer: "Software company",
    facts: [
      ["Contact", "Facilities head"],
      ["Project", "120-seat office"],
      ["Area", "8,400 sq ft"],
      ["Owner", "Senior sales executive"],
    ],
    /** channel, what it says, when; newest first in the finished state */
    entries: [
      ["whatsapp", "Please send the quotation with the layout.", "Mon 14 Dec"],
      ["email", "Re: Layout options for the new office", "Sat 12 Dec"],
      ["visit", "Site visit: floor measured, two layouts agreed", "Thu 10 Dec"],
      ["call", "Call: budget and move-in date discussed", "Mon 7 Dec"],
      ["web", "Website form: 120 seats, 8,400 sq ft", "Fri 4 Dec"],
    ],
    count: "entries",
  },
  reminder: {
    h3: "The follow-up comes up on its date.",
    text: "Each open enquiry has a next date, and its owner sees it first thing that morning.",
    day: "Today · Mon 14 Dec",
    items: [
      ["ENQ-1042", "Send the revised layout and quotation"],
      ["ENQ-1038", "Confirm the site visit time"],
      ["ENQ-1029", "Ask about the board’s decision"],
    ],
    next: "Next",
    date: "Thu 17 Dec · Call about the quotation",
  },
  forecast: {
    h3: "The forecast adds itself up.",
    text: "When a quotation goes out, its value joins the open quotations for the month it should close.",
    quote: ["Q-1042", "Quotation sent", "₹18,00,000"],
    title: "Open quotations",
    count: ["17", "18"],
    value: ["₹2.70 crore", "₹2.88 crore"],
    month: "Likely to close in January",
    /** the other 17 open quotations, in ₹ lakh: 270 in all */
    others: [24, 9, 16, 21, 12, 18, 14, 27, 11, 15, 19, 8, 22, 13, 17, 10, 14],
  },
  handover: {
    h3: "A new owner starts with the full history.",
    text: "When an account changes hands, the next person has every call, quotation and promise made so far.",
    owner: ["Owner", "Senior sales executive", "Sales executive"],
    moves: [
      ["History", "7 entries"],
      ["Quotation", "Q-1042, version 2"],
      ["Next follow-up", "Thu 17 Dec"],
    ],
    message: "Hello, I’m now looking after your office project. Thursday’s call stands as planned.",
    sent: "Sent on WhatsApp",
  },
} as const;

/** The third section: the six parts drawn as one map of the CRM; the view moves to each part as it is read. Figures match crm/enquiries.ts and crmAtWork. */
export const salesDesk = {
  pipeline: {
    title: "Pipeline",
    stages: [
      ["Meeting", "5", "₹80 lakh"],
      ["Site visit", "6", "₹96 lakh"],
      ["Quotation", "18", "₹2.88 crore"],
      ["Won", "31", "₹4.96 crore"],
    ],
    deal: ["ENQ-1042", "Next: call", "Thu 17 Dec"],
  },
  record: {
    title: "Software company",
    contact: "Facilities head",
    counts: [
      ["Contacts", "2"],
      ["Calls", "1"],
      ["Quotations", "2"],
      ["Orders", "0"],
    ],
    latest: "Site visit: floor measured, two layouts agreed",
  },
  capture: {
    title: "Enquiries this quarter",
    total: "180",
    channels: [
      ["Website", "78"],
      ["Email", "54"],
      ["WhatsApp", "48"],
    ],
  },
  reminders: {
    title: "Follow-ups this week",
    owner: "Senior sales executive",
    days: [
      ["Mon", "14", 3],
      ["Tue", "15", 5],
      ["Wed", "16", 2],
      ["Thu", "17", 4],
      ["Fri", "18", 6],
      ["Sat", "19", 1],
    ],
    marked: 3,
    item: ["Thu 17 Dec", "ENQ-1042 · Call about the quotation"],
  },
  quote: {
    title: "Q-1042",
    versions: [
      ["Version 1", "₹19,20,000"],
      ["Version 2", "₹18,00,000"],
    ],
    lines: [
      ["Workstations × 120", "₹9,60,000"],
      ["Cabins × 4", "₹3,20,000"],
      ["Meeting rooms × 2", "₹2,40,000"],
      ["Electrical and lighting", "₹2,80,000"],
    ],
    note: "From the price list, before GST",
  },
  reports: {
    title: "This quarter",
    views: ["Team", "One person"],
    rows: [
      ["Won", "31", "₹4.96 crore"],
      ["Open", "29", "18 quotations"],
      ["Lost", "120", "With a reason"],
    ],
  },
} as const;
