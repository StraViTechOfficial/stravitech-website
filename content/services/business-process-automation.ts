import type { Service } from "./types";

export const automation: Service = {
  slug: "business-process-automation",
  name: "Business process automation",
  area: "operations",
  line: "Reminders, updates and data entry that run by themselves.",
  topic: "business process automation",
  title: "Business Process Automation Services",
  meta: "Business process automation services for reminders, data entry, documents and customer updates, with AI where it helps. Schedule a free consultation.",
  h1: ["Routine work that runs itself.", "Business process automation services."],
  lede: "We connect the tools you use and automate repeated steps, so your team can give its time to customers and decisions.",
  included: {
    h2: "What you get from business process automation.",
    items: [
      ["Connected tools", "Information moves between your software without being typed again."],
      ["Reading with AI", "Details picked out of emails and documents for a person to confirm."],
      ["Exceptions list", "Anything unusual is held for a person to decide."],
      ["Document handling", "Quotations, invoices and reports created from your records."],
      ["Customer messages", "Confirmations, updates and reminders by WhatsApp, email or SMS."],
      ["Scheduled reports", "The right figures sent to the right people at a set time."],
    ],
  },
  plan: {
    h2: "How a routine task becomes automatic.",
    steps: [
      ["Tell us which tasks repeat every day.", "An honest view of where we can help."],
      ["Show us the steps and the exceptions.", "A list of tasks worth automating, in order."],
      ["Agree what runs alone and what needs a person.", "A plan for each automation."],
      ["Run it beside the current method for a while.", "Working automations and a trained team."],
      ["Check the exceptions and suggest the next task.", "Regular reviews and improvements."],
    ],
  },
  connect: {
    h2: "Automation is strongest on a clear process.",
    text: "When the steps and the decisions are settled, a system can carry them out reliably. These services often come first or run alongside.",
    related: ["approval-workflow-system", "operations-management-system", "custom-crm-development"],
  },
  questions: {
    h2: "Business automation, explained.",
    items: [
      ["What is business process automation?", "Business process automation is the use of software to carry out repeated business tasks with little manual work. Examples include entering orders, sending reminders, creating invoices and preparing reports. The software follows agreed rules and passes unusual cases to a person, who makes the decision."],
      ["Which business processes can be automated first?", "Good first candidates are tasks that happen often, follow clear rules and use information already held in software. Payment reminders, order confirmations, data entry between systems and regular reports are common examples. Tasks with many exceptions are better automated after the process has been made simpler."],
      ["How much does business process automation cost?", "The cost of business process automation depends on the number of tasks, the tools to be connected and how many exceptions each task has. Messaging and AI services may add usage charges. A free consultation gives you a clear estimate and a sensible first task."],
      ["What does StraViTech automate, and where does AI help?", "We automate data entry, reminders, documents, customer messages and reports. AI helps where the input varies, such as reading an order from an email or sorting enquiries by subject. A person confirms the result wherever a mistake would matter."],
      ["How does StraViTech automate WhatsApp and other communication?", "We connect your messaging to the records behind it. When an order is dispatched or a payment falls due, the system sends the message you have approved. Replies reach the right person along with the customer’s details, so the conversation can continue naturally."],
      ["What changes when routine work runs on its own?", "Customers hear from you on time, records stay complete and fewer details are typed twice. Your team spends more of the day on customers, quality and improvement. As volume grows, the repeated work grows much more slowly."],
      ["How do we get started with business process automation?", "Schedule a free consultation and name one task your team repeats every day. Tell us where the information comes from and where it ends up. We will discuss whether it is a good first automation and what it would involve."],
    ],
  },
  invite: { h2: "Give your team its mornings back.", lede: "Name one task that repeats every day. We will talk through how it could run." },
};

/** The opening: a month of a commercial insurance broker's policies, step by step, done by hand and then by connected tools. Figures match automation/steps.ts. */
export const monthOfSteps = {
  title: "How a month of hand steps becomes a circuit",
  note: "An example, for a commercial insurance broker. Each line is one kind of step; each dot on it is one policy passing through.",
  scale: "This month’s 640 policies",
  legend: ["By hand", "Automatic", "Held for a person"],
  nodes: ["Insurers’ policy PDFs", "Read with AI", "Broking system", "Client, by email and WhatsApp", "Client folders", "Accounting", "Monday report", "Held for a person"],
  short: ["Policy PDFs", "AI reading", "Broking system", "Client", "Folders", "Accounting", "Report", "Held"],
  time: "Mon 8:00",
  routes: ["Typed in", "Policy sent", "Reminder", "Filed", "Commission", "Report"],
  typed: "Steps typed by hand",
  held: "Held for a person",
  steps: [
    ["3,200", "steps done by hand", "This month’s 640 policies took five each: details typed from the insurer’s PDF, the policy sent, a renewal reminder set, the file saved and the commission entered."],
    ["2,560", "steps that run on their own", "The broking system, email, WhatsApp and accounting are connected. Once a policy is confirmed, it sends, files, reminds and posts itself."],
    ["617", "policies read and confirmed in a click", "Each insurer’s PDF is read with AI. 23 with a premium that differs from the quote, or a detail the reading is unsure of, wait for a person."],
    ["8:00", "every Monday, the week’s report", "Renewals due, premiums placed and commission earned reach the directors before their meeting, from the same records."],
  ],
} as const;

/** The second section: one policy, POL-24871, fire cover for a cold-storage company, through the automations. */
export const automationAtWork = {
  h2: ["One policy,", "from the insurer’s PDF to the client in minutes."],
  lede: "Here is one policy, fire cover for a cold-storage company, as it arrives from the insurer and moves on by itself.",
  read: {
    h3: "The PDF is read for you to confirm.",
    text: "Each detail is picked out of the insurer’s document and placed in the record. One look, one click.",
    doc: "Policy schedule",
    insurer: "Insurer",
    lines: [
      ["Policy no.", "11020/31/26/004817"],
      ["Insured", "Cold-storage company"],
      ["Cover", "Fire and special perils"],
      ["Sum insured", "₹42,00,00,000"],
      ["Premium", "₹3,86,400"],
      ["Period", "1 Nov 2026 to 31 Oct 2027"],
    ],
    record: "New policy",
    fields: ["Policy no.", "Client", "Cover", "Sum insured", "Premium", "Renews"],
    values: ["11020/31/26/004817", "Cold-storage company", "Fire and special perils", "₹42.00 crore", "₹3,86,400", "31 Oct 2027"],
    confirm: "Confirm",
    saved: "Saved as POL-24871",
  },
  send: {
    h3: "The client has the policy the same hour.",
    text: "Once it is confirmed, the policy and a cover note go out by email and WhatsApp.",
    status: ["Confirmed", "POL-24871"],
    to: "Cold-storage company · Finance head",
    message: "Your fire policy for 2026–27 is issued. The policy schedule and our cover note are attached.",
    files: ["Policy schedule.pdf", "Cover note.pdf"],
    sent: "Sent 11:42 by email and WhatsApp",
    read: "Read 11:50",
  },
  held: {
    h3: "Anything unusual waits for a person.",
    text: "A premium that differs from the quote is held, with the reason, until the account manager decides.",
    title: "Held for a person",
    count: "1 today",
    policy: ["POL-24877", "Warehouse, burglary cover"],
    rows: [
      ["Quoted", "₹72,600"],
      ["On the policy", "₹78,100"],
    ],
    reason: "₹5,500 above the quote",
    note: "Insurer added cover for stock in transit, as the client asked",
    decide: "Approve and send",
    done: "Approved by the account manager",
  },
  report: {
    h3: "The report arrives before the meeting.",
    text: "Every Monday at 8:00 the week’s figures reach the directors, drawn from the same records.",
    clock: ["7:58", "8:00"],
    day: "Mon 9 Nov",
    from: "Monday report",
    subject: "Week of 2 to 7 November",
    title: "Weekly report",
    figures: [
      ["Policies placed", "152"],
      ["Premium placed", "₹2.31 crore"],
      ["Commission", "₹26.4 lakh"],
      ["Renewals in 30 days", "218"],
    ],
    held: "Held and decided this week: 6",
  },
} as const;

/** The third section: the rule that handles POL-24871, built one block at a time. Each block belongs to one part. */
export const policyRule = {
  name: "New policy from an insurer",
  on: "On · ran 640 times this month",
  run: "Last run: POL-24871, 11:41",
  /** part, kind, what the block does, its setting, what it did for POL-24871 */
  blocks: [
    [0, "When", "An insurer emails a policy PDF", "Shared policies mailbox", "Mail from the insurer, 11:41"],
    [1, "Read", "Pick out the policy details with AI", "Policy no., insured, cover, sum insured, premium, period", "6 of 6 details read"],
    [2, "If", "Premium differs from the quote", "Or a detail is unsure · hold for the account manager", "Matches quote Q-3318"],
    [3, "Then", "File the policy, write the cover note, post the commission", "Client folder · cover note · accounting", "Cover note CN-24871 · commission posted"],
    [4, "Then", "Send to the client and set the renewal reminder", "Email and WhatsApp · 30 days before renewal", "Sent 11:42 · reminder 1 Oct 2027"],
    [5, "Then", "Add to the Monday report", "Directors · Mondays at 8:00", "Report of 9 Nov"],
  ],
  held: "Held",
} as const;
