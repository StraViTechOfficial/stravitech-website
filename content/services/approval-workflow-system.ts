import type { Service } from "./types";

export const approvalWorkflow: Service = {
  slug: "approval-workflow-system",
  name: "Approval workflow system",
  area: "structure",
  line: "Each request sent to the right person, with a record of every decision.",
  topic: "an approval workflow system",
  title: "Custom Approval Workflow System",
  meta: "A custom approval workflow system that routes each request, reminds the approver and records the decision. Schedule a free consultation.",
  h1: ["Every approval, on time and on record.", "A custom approval workflow system."],
  lede: "Purchases, payments, discounts and leave follow the rules you set, from the request to the final decision.",
  included: {
    h2: "What you get from your approval workflow system.",
    items: [
      ["Request forms", "One form for each type of request, asking only for what the approver needs."],
      ["Approval routes", "Steps based on amount, department or type, following your authority limits."],
      ["Reminders and stand-ins", "Waiting requests are raised again, and a deputy covers planned absence."],
      ["Approval on the phone", "Approvers see the facts and decide from wherever they are."],
      ["Task and leave requests", "Delegated work and time off follow the same clear path."],
      ["Decision history", "A searchable record for managers, accounts and auditors."],
    ],
  },
  plan: {
    h2: "How your approval system is built.",
    steps: [
      ["Tell us which approvals matter most.", "An honest view of where we can help."],
      ["Show us recent requests and how they moved.", "A map of each approval and its delays."],
      ["Agree who approves what, and up to which amount.", "The routes, forms and first release."],
      ["Test with one department, then the others.", "A working system and a trained team."],
      ["Use it daily and tell us what to adjust.", "Regular reviews and improvements."],
    ],
  },
  connect: {
    h2: "Good routes start with clear authority.",
    text: "The system enforces limits that your leadership has agreed. If those limits are still unwritten, we define them with you first.",
    related: ["organisational-structure-consulting", "business-process-automation", "operations-management-system"],
  },
  questions: {
    h2: "Approval workflows, explained.",
    items: [
      ["What is an approval workflow?", "An approval workflow is the set of steps a request passes through before it is accepted or declined. It defines who reviews the request, in which order and under which conditions. In software, the workflow moves each request automatically, reminds the next person and keeps a record of every decision."],
      ["How much does a custom approval workflow system cost?", "The cost of a custom approval workflow system depends on the number of request types, the rules behind each route and the systems it connects to, such as accounting. Starting with one approval takes less work than covering every department. A free consultation gives you a clear estimate."],
      ["What does StraViTech’s approval workflow system include?", "It includes request forms, approval routes, reminders, stand-ins for absent approvers and a full decision history. Approvers can decide on a phone or a computer. Delegated tasks and leave requests can follow the same path, so your team learns one way of asking."],
      ["How is the system set up around who approves what in our business?", "We begin with your authority limits. If they exist, we turn them into routes. If they do not, we look at recent decisions with your managers and agree the limits together. You can then change an approver or an amount as your team grows."],
      ["What changes when every approval has a route and a record?", "Requests move without anyone chasing them. Approvers decide with the facts in front of them, and the person who asked can see what happens next. When a question comes up months later, the answer is on the request itself."],
      ["How do we get started with an approval workflow system?", "Schedule a free consultation and choose one approval to talk through, such as purchases. Tell us who is involved and what they need to see. We will sketch how it could run and suggest a first release."],
    ],
  },
  invite: { h2: "Let good decisions move at full speed.", lede: "Bring one approval you would like to run smoothly. We will start there." },
};

/** The opening: one month of requests in a manufacturer. 412 requests: 318 under ₹25,000, 79 up to ₹2 lakh, 15 above. 23 wait a day and are raised again, 6 of them with a stand-in. 397 approved, 15 declined. */
export const monthOfRequests = {
  title: "How a month of requests reaches a decision",
  note: "An example, for a manufacturer. Each slip is one request.",
  inbox: "Requests",
  stations: ["Head of department", "Accounts", "Owner"],
  standIn: "Stand-in",
  routes: [
    ["Under ₹25,000", 318],
    ["₹25,000 to ₹2 lakh", 79],
    ["Above ₹2 lakh", 15],
  ],
  record: "On record",
  outcome: ["397 approved", "15 declined"],
  steps: [
    ["412", "requests this month", "Today each one waits until someone asks after it."],
    ["3", "routes, set by the amount", "Small purchases need one approver, large ones three."],
    ["23", "raised again", "A request that waits a day goes back to the approver, or to a stand-in."],
    ["412", "decisions on record", "Each with its name, date and reason."],
  ],
} as const;

/** The second section: one purchase request, from the person who asks to the auditor who checks. */
export const approvalAtWork = {
  h2: ["Every request moves", "without anyone chasing it."],
  lede: "Here is one purchase request, from the moment it is raised to the day someone checks it.",
  track: {
    h3: "See where every request is.",
    text: "The request shows who has it and since when.",
    id: "PR-2417",
    what: "Raw material, ₹1,86,000",
    steps: [
      ["Raised", "Stores", "9:05"],
      ["Head of production", "Approved", "9:40"],
      ["Accounts", "Approved", "11:15"],
      ["Owner", "Approved", "12:02"],
    ],
  },
  facts: {
    h3: "Decide with the facts in front of you.",
    text: "The quotation, the budget and past orders arrive with the request.",
    attached: [
      ["Quotation", "Supplier quote, 2 pages"],
      ["Budget", "₹1.86 L of ₹4.10 L left this month"],
      ["Last order", "₹1,72,000 from the same supplier"],
    ],
    decline: "Decline",
    approve: "Approve",
    done: "Approved by Accounts",
  },
  cover: {
    h3: "Nothing waits for a holiday.",
    text: "A waiting request is raised again, and a stand-in covers planned leave.",
    away: "Head of accounts",
    leave: "On leave until Monday",
    wait: "Waiting 24 hours",
    standIn: "Accounts manager",
    covering: "Covering this week",
  },
  history: {
    h3: "Find any decision in seconds.",
    text: "Every decision is kept with its name, date and reason.",
    search: "laptops",
    rows: [
      ["PR-2391", "Laptops for the design team", "Approved by the owner", "14 Nov", "Within the yearly IT budget"],
      ["PR-2288", "Laptop for the new accountant", "Approved by Accounts", "2 Oct", "Replaces a machine bought in 2019"],
      ["PR-2154", "Laptop bags", "Declined by Accounts", "21 Aug", "Covered by the existing supplier contract"],
    ],
  },
} as const;

/** The third section: the six parts, shown on one request. */
export const oneRequest = {
  tabs: ["Purchase", "Payment", "Task", "Leave"],
  id: "PR-2417",
  title: "Raw material",
  amount: "₹1,86,000",
  fields: [
    ["Supplier", "Regular steel supplier"],
    ["Item", "MS sheet, 2 mm, 1.2 tonnes"],
    ["Needed by", "12 Dec"],
  ],
  route: ["Head of production", "Accounts", "Owner"],
  reminder: "Raised again after 24 hours",
  standIn: "Stand-in: Accounts manager",
  decline: "Decline",
  approve: "Approve",
  phone: "Decide from your phone",
  history: [
    ["Head of production", "Approved", "9:40"],
    ["Accounts manager", "Approved", "11:15"],
    ["Owner", "Waiting since", "11:15"],
  ],
} as const;
