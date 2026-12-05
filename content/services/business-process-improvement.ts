import type { Service } from "./types";

export const processImprovement: Service = {
  slug: "business-process-improvement",
  name: "Business process improvement",
  area: "operations",
  line: "The best way to do each job, written down and followed.",
  topic: "improving our processes",
  title: "Business Process Improvement Consulting",
  meta: "Business process improvement consulting: standard operating procedures, checklists and handovers your team will use. Schedule a free consultation.",
  h1: ["Good work, whoever does it.", "Business process improvement consulting."],
  lede: "We study how jobs move through your business, agree the best way with your team and make it the everyday way.",
  included: {
    h2: "What you get from business process improvement.",
    items: [
      ["Process maps", "How each job moves today, across every department it touches."],
      ["Standard operating procedures", "Short written steps, in the words your team uses."],
      ["Quality checklists", "The few checks that catch errors early, placed where they matter."],
      ["Handover rules", "What must be complete before work passes to the next team."],
      ["Operating measures", "Time, rework and on-time delivery, tracked for each process."],
      ["Team training", "Sessions at the place of work, led with your supervisors."],
    ],
  },
  plan: {
    h2: "How a better process becomes routine.",
    steps: [
      ["Tell us which work matters most to customers.", "An honest view of where we can help."],
      ["Walk us through real jobs, start to finish.", "Maps that show delays and repeated work."],
      ["Choose which processes to improve first.", "The new steps, agreed with the people involved."],
      ["Run the new process on live work.", "Written procedures and a trained team."],
      ["Review the measures with supervisors.", "Adjustments where the work shows a need."],
    ],
  },
  connect: {
    h2: "A settled process is ready for a system.",
    text: "Once everyone works the same way, software can carry the reminders, records and repeated steps.",
    related: ["operations-management-system", "business-process-automation", "organisational-structure-consulting"],
  },
  questions: {
    h2: "Process improvement, explained.",
    items: [
      ["What are standard operating procedures?", "Standard operating procedures are written instructions that describe how to carry out a routine task in the same way each time. A good procedure names who does the work, the steps in order and the checks to make. It is short enough to use while the job is being done."],
      ["How do you document business processes?", "Start by following one real job from beginning to end and noting each step, person and document. Compare that with a few other jobs to find differences. Agree the best sequence with the people who do the work, write it in plain steps, then test it before sharing it widely."],
      ["How much does business process improvement cost?", "The cost of business process improvement depends on how many processes are covered, how many departments and locations they cross, and how much is already written down. Improving one process takes less work than covering a full operation. A free consultation gives you a clear estimate."],
      ["What do we receive from a process improvement engagement?", "You receive process maps, standard operating procedures, quality checklists and handover rules for the work we cover. Each process has a small set of measures, and your team is trained on the new steps. Your team can update the documents as the work changes."],
      ["How does StraViTech get processes followed day to day?", "We write each procedure with the people who do the job, then run it on live work before it becomes standard. Supervisors get a short checklist and a measure to watch. Where it helps, we build the steps into the software your team already uses."],
      ["What changes when every job follows a defined process?", "Results depend less on who is on duty. Handovers need fewer calls, new people become useful sooner and supervisors spend more time improving work. Planning gets easier too, because similar jobs take a similar amount of time."],
      ["How do we get started with business process improvement?", "Schedule a free consultation and pick one process that customers notice, such as dispatch or service. Describe how it runs on a good day. We will discuss what makes that day work and how to repeat it."],
    ],
  },
  invite: { h2: "Make your best day the normal day.", lede: "Choose one process and tell us how it runs when everything goes well." },
};

/** The opening: one month of a distributor's orders, from the order to dispatch. Figures match process/orders.ts. */
export const monthOfOrders = {
  title: "How a month of orders settles into one good way of working",
  note: "An example, for a distributor. Each line is one order, from the order to dispatch.",
  scale: "Hours from order to dispatch",
  legend: ["Work", "Waiting"],
  nextDay: "Within 24 hours",
  average: "Average",
  steps: [
    ["286", "orders this month", "Today one takes 10 hours and another 43, depending on who handles it."],
    ["4", "handovers, each one complete", "The next team receives the order with its details, so nothing waits for a call."],
    ["41", "errors caught where they start", "A check at picking stops a wrong item before it is packed and sent."],
    ["281", "dispatched in 8 to 10 hours", "Whoever handles them. The other five waited for stock, each with a date."],
  ],
} as const;

/** The second section: one order, SO-4127, through a day's work. */
export const processAtWork = {
  h2: ["The same good work,", "on every shift."],
  lede: "Here is one order for a retail chain, from the store shelf to the delivery van.",
  pick: {
    h3: "Catch errors where they start.",
    text: "A short check at picking stops a wrong item before it is packed.",
    title: "Pick list",
    id: "SO-4127",
    head: ["Item", "Ordered", "Picked"],
    rows: [
      ["Steel water bottle, 1 L", "48", "48"],
      ["Lunch box, 3 tier", "24", "24"],
      ["Flask, 500 ml", "36", "36"],
      ["Bottle brush", "60", "60"],
    ],
    /** the row picked short, and how many were picked at first */
    short: [2, "30"],
    found: "6 short",
    done: "Checked at picking",
  },
  pack: {
    h3: "Same standard, whoever packs.",
    text: "A new packer follows the same written steps as the most experienced one.",
    sop: "SOP-07 Packing · 6 steps",
    people: [
      ["Senior packer", "6 years", "SO-4126", "38 min"],
      ["New packer", "First day", "SO-4127", "41 min"],
    ],
    done: "Packed",
  },
  handover: {
    h3: "Hand over work complete.",
    text: "Dispatch receives every order with what it needs, so no one calls back to ask.",
    title: "Ready for dispatch",
    id: "SO-4127",
    fields: [
      ["Cartons", "12, sealed and labelled"],
      ["Invoice", "INV-2291 printed"],
      ["Address", "Central warehouse, gate 3"],
      ["Deliver by", "Fri, 6 Dec"],
    ],
    button: "Pass to dispatch",
    done: "With dispatch, 3:40 pm",
  },
  week: {
    h3: "Watch every process each week.",
    text: "Supervisors see time, rework and on-time delivery, and act on what changes.",
    title: "Order to dispatch",
    unit: "Average hours, by week",
    target: "Next day",
    weeks: [
      ["W1", 26],
      ["W2", 24],
      ["W3", 19],
      ["W4", 14],
      ["W5", 11],
      ["W6", 9],
    ],
    measures: [
      ["Caught at picking", "41"],
      ["Within 24 hours", "98%"],
    ],
  },
} as const;

/** The third section: the six parts, added one by one to the map of the dispatch process. */
export const processMap = {
  title: "Order to dispatch",
  version: "Version 3, agreed with the team",
  lanes: [
    ["Sales", "4 of 4 trained"],
    ["Stores", "6 of 6 trained"],
    ["Packing", "9 of 9 trained"],
    ["Accounts", "3 of 3 trained"],
    ["Dispatch", "5 of 5 trained"],
  ],
  steps: [
    ["Check order", "SOP-01 · 4 steps"],
    ["Pick", "SOP-03 · 5 steps"],
    ["Pack", "SOP-07 · 6 steps"],
    ["Invoice", "SOP-09 · 3 steps"],
    ["Dispatch", "SOP-11 · 5 steps"],
  ],
  /** quality checks: on which step, and what is checked */
  checks: [
    [1, "Item and quantity"],
    [2, "Seal and label"],
  ],
  handover: "Complete",
  measures: [
    ["9 h", "order to dispatch"],
    ["41", "caught at picking"],
    ["98%", "within 24 hours"],
  ],
} as const;
