import type { Service } from "./types";

export const financialSystem: Service = {
  slug: "financial-system",
  name: "Financial system and dashboards",
  area: "operations",
  line: "Cash, receivables and margins, visible every day.",
  topic: "a financial system",
  title: "Custom Financial Dashboards and Systems",
  meta: "A custom financial management system with dashboards for cash, receivables and margins, from the total to a single order. Schedule a free consultation.",
  h1: ["Know where the money stands today.", "Custom financial systems and dashboards."],
  lede: "See cash, receivables, spending and margins each day, in total and down to one order, customer or product.",
  included: {
    h2: "What you get from your financial system.",
    items: [
      ["Cash position", "Balances, expected receipts and planned payments in one view."],
      ["Receivables and payables", "What is due, to whom and for how long."],
      ["Spending", "Expenses by department, project or type, beside the budget."],
      ["Margins", "Revenue and cost for each order, customer and product."],
      ["Forecasts", "Coming weeks, based on open orders and known commitments."],
      ["Alerts", "A message when a number crosses a limit you set."],
    ],
  },
  plan: {
    h2: "How your dashboard gets its numbers.",
    steps: [
      ["Tell us which figures you wait for.", "An honest view of where we can help."],
      ["Show us your ledgers, tools and reports.", "A map of where each figure comes from."],
      ["Agree how each number is calculated.", "Dashboard designs and a release plan."],
      ["Check the new figures against known results.", "A working system and a trained team."],
      ["Use it in your regular reviews.", "Regular reviews and adjustments."],
    ],
  },
  proof: {
    h2: "Billing and ledger, kept together.",
    items: [{ client: "sara", text: "A billing and ledger system for an optical store." }],
  },
  connect: {
    h2: "Clear numbers begin where the work is recorded.",
    text: "A dashboard is as current as its source. These services keep the records behind it complete.",
    related: ["billing-invoicing-software", "custom-erp-development", "growth-strategy-consulting"],
  },
  questions: {
    h2: "Financial dashboards, explained.",
    items: [
      ["What is a financial dashboard?", "A financial dashboard is a screen that shows a company’s key financial figures in one place. It typically includes cash, revenue, expenses, receivables and profit margins. The figures come from accounting and operating records, and a good dashboard lets the reader open a total to see the detail behind it."],
      ["What should a management dashboard show?", "A management dashboard should show the few figures that lead to a decision. For most companies these are cash, receivables, orders in hand, margins and delivery performance. Each figure needs a comparison, such as a target or the previous month, and a way to see what caused the change."],
      ["How much does a custom financial dashboard cost?", "The cost of a custom financial dashboard depends on the number of figures, the systems they come from and the condition of the existing records. A dashboard reading from one source takes less work than one combining several. A free consultation gives you a clear estimate."],
      ["What does StraViTech’s financial system include?", "It includes views for cash, receivables, payables, spending and margins, with forecasts and alerts. Each total opens into the entries behind it. Access follows your roles, so a department head can see their own spending while leadership sees the whole company."],
      ["How does the dashboard get its figures from our existing records?", "We trace each figure to the place it is first recorded, such as your accounting software, billing system or a spreadsheet. Then we connect those sources and agree the calculation with your accounts team. They compare the new figures with known results before anyone relies on them."],
      ["What changes when cash, receivables and margins are visible every day?", "Decisions about purchases, prices and follow-up can be made earlier. Leadership sees which customers and products bring in profit, and accounts spends less time preparing reports. Reviews begin with the same figures in front of everyone."],
      ["How do we get started with a financial system?", "Schedule a free consultation and name the three figures you would like to see each morning. Tell us how you get them today. We will discuss where they come from and what it would take to show them daily."],
    ],
  },
  invite: { h2: "Start each morning with the numbers that matter.", lede: "Tell us the three figures you would look at first." },
};

/** The opening: 90 days of a contract catering company's money, in ₹ lakh. Figures match finance/days.ts. */
export const quarterOfCash = {
  title: "How 90 days of money come into view",
  note: "An example, for a contract catering company that runs 14 office canteens. Each bar is one day’s money in or out, and the line is the cash at the day’s end, in ₹ lakh.",
  scale: "1 October to 29 December, ₹ lakh",
  legend: ["In", "Out", "Cash"],
  months: ["Oct", "Nov", "Dec"],
  today: "Today, 30 Nov",
  unknown: "Not known yet",
  bank: "Bank balance only",
  floor: "Floor, ₹15 lakh",
  /** the day of the lowest cash ahead, before and after it is put right */
  lowDays: ["23 Dec", "7 Dec"],
  measures: ["Days with figures", "Lowest cash ahead"],
  steps: [
    ["18", "days before October’s figures arrive", "October’s books closed on 18 November. November shows only as a bank balance, without the receipts and payments behind it."],
    ["₹60.3", "lakh in cash today, with every reason", "Each receipt and payment shows the day it is recorded, so November is visible up to this morning."],
    ["₹7.4", "lakh on 23 December, under the floor", "Expected receipts and planned payments show the low point three weeks early: a ₹20 lakh kitchen line and GST fall due before three clients pay."],
    ["₹21.0", "lakh at the lowest point, above the floor", "Two late-paying clients are called now and pay on 8 December, and the kitchen line is paid in two halves."],
  ],
} as const;

/** The second section: one client's canteen, at a pharma company's office, through November's figures. Numbers match quarterOfCash and accountsTree. */
export const financeAtWork = {
  h2: ["One canteen,", "seen from every side of the money."],
  lede: "Here is November for one of the 14 canteens, at a pharma company’s office, from its margin to its bills, and the figures leadership sees each morning.",
  margin: {
    h3: "A margin for every client.",
    text: "Food and staff are recorded against each canteen, so each client’s margin shows on its own.",
    title: "Margin by canteen, November",
    head: ["Canteen", "Revenue", "Margin"],
    legend: ["Food", "Staff", "Other", "Margin"],
    /** canteen, revenue, shares of revenue: food, staff, other, margin (per cent) */
    rows: [
      ["IT services office", "₹15.6 lakh", [37, 35, 20, 8]],
      ["Bank head office", "₹11.5 lakh", [38, 36, 19, 7]],
      ["Hospital staff canteen", "₹10.4 lakh", [41, 34, 19, 6]],
      ["Engineering plant", "₹9.2 lakh", [36, 37, 18, 9]],
      ["Pharma office", "₹8.6 lakh", [52, 36, 11, 1]],
    ],
    more: "9 more canteens",
    note: "Food at 52% of revenue",
  },
  budget: {
    h3: "Spending beside the budget.",
    text: "When a canteen’s food bill passes 90% of its budget, the manager hears about it that day.",
    title: "Food, pharma office, November",
    spent: ["Spent by 21 Nov", "₹3.52 lakh"],
    limit: ["Budget", "₹3.90 lakh"],
    /** share of the budget spent, and the alert limit */
    share: 0.9,
    alert: ["Food at the pharma office has reached 90% of November’s budget.", "9 days left in the month"],
  },
  drill: {
    h3: "Every total opens into its entries.",
    text: "November’s food purchases open into what was bought, and each line into its bills.",
    total: ["Food bought, November", "₹47.4 lakh"],
    /** what was bought, ₹ lakh */
    rows: [
      ["Vegetables and fruit", "15.1"],
      ["Grains and oil", "13.2"],
      ["Dairy", "9.8"],
      ["Meat and eggs", "6.4"],
      ["Spices and others", "2.9"],
    ],
    open: 2,
    bills: [
      ["PB-3381", "28 Nov", "₹41,600"],
      ["PB-3352", "21 Nov", "₹39,800"],
      ["PB-3317", "14 Nov", "₹42,300"],
    ],
    more: "+ 21 more bills",
  },
  morning: {
    h3: "Three figures, every morning.",
    text: "At eight o’clock leadership gets the cash, the money due this week and the lowest point ahead.",
    head: ["Morning figures", "Mon, 30 Nov, 8:00"],
    figures: [
      ["Cash today", "₹60.3", "lakh, after November’s bills"],
      ["Due in this week", "₹21.5", "lakh from 3 clients"],
      ["Lowest ahead", "₹7.4", "lakh on 23 Dec, under the floor"],
    ],
    open: "See the days ahead",
  },
} as const;

/** The third section: the catering company's chart of accounts on 30 November. Each leaf: the part it belongs to, its name, its figure. */
export const accountsTree = {
  root: ["Chart of accounts", "Balances on 30 Nov · income and expenses for November"],
  groups: ["Assets", "Liabilities", "Income", "Expenses"],
  /** group, part, name, figure, expected (drawn dashed), alert */
  leaves: [
    [0, 0, "Bank and cash", "₹60.3 lakh", false, "Floor ₹15 lakh"],
    [0, 1, "Receivables, 14 clients", "₹109.6 lakh", false, ""],
    [1, 1, "Payables, 9 suppliers", "₹17.8 lakh", false, ""],
    [1, 4, "Salaries, due 7 Dec", "₹44.0 lakh", true, ""],
    [1, 4, "Kitchen line, due 15 Dec", "₹20.0 lakh", true, ""],
    [1, 4, "GST, due 20 Dec", "₹6.8 lakh", true, ""],
    [2, 3, "Canteen contracts, 14", "₹109.6 lakh", false, ""],
    [2, 3, "Counter takings", "₹12.6 lakh", false, ""],
    [3, 2, "Food", "₹47.4 lakh", false, "90% of budget"],
    [3, 2, "Staff", "₹44.0 lakh", false, ""],
    [3, 2, "Supplies and gas", "₹18.4 lakh", false, ""],
    [3, 2, "Rent and utilities", "₹5.2 lakh", false, ""],
  ],
  margin: ["Margin, November", "₹7.2 lakh · 5.9%"],
} as const;
