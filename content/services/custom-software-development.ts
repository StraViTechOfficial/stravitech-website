import type { Service } from "./types";

export const customSoftware: Service = {
  slug: "custom-software-development",
  name: "Custom software development",
  area: "operations",
  line: "Business software shaped by the way your teams work.",
  topic: "custom software",
  title: "Custom Software Development Company",
  meta: "Custom software development for established businesses. We study how your work runs, then build the system around it. Schedule a free consultation.",
  h1: ["Software that fits how you work.", "Custom software development."],
  lede: "We learn the work first, with the people who do it. Then we design, build and introduce the system they need.",
  included: {
    h2: "What you get from custom software development.",
    items: [
      ["Work study", "Time with your teams, so the system reflects real jobs and exceptions."],
      ["Screen designs", "Working drafts your team can try before the build begins."],
      ["Web application", "One system that opens in the browser, in the office or on site."],
      ["Connections", "Links to the accounting, email and other tools you keep."],
      ["Roles and access", "Each person sees the records and actions their role needs."],
      ["Data transfer and training", "Your existing records moved in, and each team shown its part."],
    ],
  },
  plan: {
    h2: "How your software is planned and built.",
    steps: [
      ["Describe the work you want to improve.", "An honest view of where we can help."],
      ["Show us the jobs, tools and exceptions.", "Findings on what the system must handle."],
      ["Try the drafts and set the priorities.", "Agreed screens and a release plan."],
      ["Test each release with the people who will use it.", "Working software and a trained team."],
      ["Use it on live work and share what you notice.", "Regular reviews and improvements."],
    ],
  },
  proof: {
    h2: "Built for the way these companies work.",
    items: [
      { client: "krisha", text: "Customers raise service requests in an app, and the office assigns and follows each one in an admin panel." },
      { client: "dalal", text: "A property listing platform, with its own app." },
      { client: "marriotz", text: "Quotations, invoices and delivery challans stay linked, however long the item list." },
    ],
  },
  connect: {
    h2: "You may already know the system you need.",
    text: "These pages describe the systems businesses ask for most often, and what each one covers.",
    related: ["custom-crm-development", "custom-erp-development", "mobile-app-development", "operations-management-system"],
  },
  questions: {
    h2: "Custom software, explained.",
    items: [
      ["What is custom software development?", "Custom software development is the process of designing and building software for the needs of one organisation. It covers studying the work, designing the screens, writing and testing the software, then training the people who will use it. Common examples include order systems, customer portals and internal management tools."],
      ["Custom or off-the-shelf software: which suits a growing business?", "Off-the-shelf software suits standard work such as email or basic accounting. Custom software suits work that sets a business apart, has unusual rules or crosses several departments. Many growing businesses use both, with a custom system connecting the ready-made tools they want to keep."],
      ["How much does custom software development cost?", "The cost of custom software development depends on the number of user roles, screens and rules, the systems it connects to and the records to be moved. Building in releases lets you begin with the most useful part. A free consultation gives you a clear estimate."],
      ["What kinds of software does StraViTech build?", "We build the systems a business runs on: sales and customer management, orders, billing, service requests, approvals and reporting. We also build customer portals and mobile apps. Clients use our systems for field service, project billing, retail billing and property listings."],
      ["How does StraViTech build software around how our business works?", "We spend time with the people who do the work and follow real jobs, including the difficult ones. From that we draft the screens and let your team try them. The build starts once they recognise their own work in the drafts, and each release is tested on real cases."],
      ["What changes when the business runs on software built for it?", "People stop working around their tools. Information is entered once, each role sees what it needs and managers can check progress themselves. As the business adds products, branches or services, the system can be extended to match."],
      ["How do we get started with custom software development?", "Schedule a free consultation and describe one job your current tools make harder than it should be. A spreadsheet or form your team relies on is a useful starting point. We will discuss what a first release could cover."],
    ],
  },
  invite: { h2: "Picture your busiest day, running on one system.", lede: "Tell us how the work runs now. We will talk through what could be built around it." },
};

/** The opening: one month of a solar installation company's jobs, typed into five tools, then kept in one system. Figures match software/jobs.ts. */
export const monthOfJobs = {
  title: "How a month of jobs comes into one system",
  note: "An example, for a solar installation company. Each mark is one job’s details, in one tool or in the one system.",
  scale: "This month’s 64 jobs, by job number",
  legend: ["Entry", "Waiting"],
  tools: ["Quotation sheet", "Purchase register", "Site schedule", "Accounts", "Phone group"],
  record: "Job record",
  expert: "Senior engineer",
  rule: "Rule",
  entries: "Entries typed",
  waiting: "Waiting on one person",
  report: ["This month", "kW", "64 jobs · ₹5.78 crore"],
  steps: [
    ["64", "jobs this month", "Each one is typed into five tools, from the quotation sheet to accounts: 320 entries in all."],
    ["256", "entries no one types again", "Each job is entered once, and every team works from the same record."],
    ["11", "special cases, no longer waiting", "Board approvals, roof strengthening and part payments follow rules built into the system."],
    ["1,284", "kW in this month’s report", "Jobs, capacity and value add up as the work is done. No one has to assemble them."],
  ],
} as const;

/** The second section: one job, JOB-2418, a 48 kW rooftop system for a school, through a day's work. */
export const softwareAtWork = {
  h2: ["Work that fits", "into one system."],
  lede: "Here is one job, a 48 kW rooftop system for a school, from the site survey to the month’s report.",
  sheet: {
    h3: "Everything the job needs, in the job.",
    text: "The survey sheet kept beside the old software becomes part of the record.",
    file: "Site survey JOB-2418.xlsx",
    rows: [
      ["Roof", "Metal sheet"],
      ["Usable area", "520 sq m"],
      ["Connection", "Three-phase"],
      ["Inverter room", "Ground floor"],
    ],
    record: "JOB-2418",
    customer: "School campus",
    section: "Site",
    done: "Sheet moved into the job",
  },
  once: {
    h3: "Typed once, used everywhere.",
    text: "The system size is entered once, and every document takes it from there.",
    field: "System size",
    value: "48 kW",
    docs: [
      ["Quotation", "Q-2418", "48 kW rooftop system", "₹21,60,000"],
      ["Purchase order", "PO-1187", "88 panels, 545 W", "2 inverters"],
      ["Site schedule", "JOB-2418", "Crew of 6", "4 days"],
    ],
  },
  rules: {
    h3: "The exceptions are built in.",
    text: "A metal roof and a three-phase line add their own steps, without asking the senior engineer.",
    fields: [
      ["Roof", "Metal sheet"],
      ["Connection", "Three-phase"],
    ],
    steps: ["Site survey", "Panel layout", "Installation", "Handover"],
    /** steps a rule adds: after which step, the step, and the rule */
    added: [
      [1, "Structural check", "Metal roof"],
      [2, "Net meter approval", "Three-phase"],
    ],
  },
  report: {
    h3: "Reports are ready when you open them.",
    text: "When a job is commissioned, the month’s figures move with it.",
    job: ["JOB-2418", "School campus · 48 kW"],
    status: ["Installing", "Commissioned"],
    title: "This month",
    figures: [
      ["Commissioned", "41", "42"],
      ["Capacity commissioned", "812 kW", "860 kW"],
      ["Billed", "₹3,65,40,000", "₹3,87,00,000"],
    ],
    /** jobs by stage, before and after */
    stages: [
      ["Survey", 9, 9],
      ["Design", 6, 6],
      ["Installing", 8, 7],
      ["Commissioned", 41, 42],
    ],
    total: "64 jobs",
  },
} as const;

/** The third section: one screen of the job system, from the first notes to the working application. */
export const jobScreen = {
  notes: {
    title: "Work study",
    caption: "14 jobs followed with sales, design and site teams",
    steps: ["Site survey", "Quotation", "Purchase", "Installation", "Handover"],
    waits: [
      [1, "Survey sheet retyped for the quote"],
      [3, "Approval waits for the senior engineer"],
    ],
  },
  draft: "Draft 3 · tried by the site team",
  app: {
    id: "JOB-2418",
    name: "School campus · 48 kW",
    stage: "Installing",
    fields: [
      ["Roof", "Metal sheet"],
      ["Connection", "Three-phase"],
      ["Panels", "88 × 545 W"],
      ["Value", "₹21,60,000"],
      ["Crew", "Site team 2, 6 people"],
      ["Installation", "4 days"],
    ],
    steps: ["Survey", "Layout", "Structural check", "Installation", "Net meter approval", "Handover"],
    /** steps done; the next is under way */
    done: 3,
  },
  links: [
    ["Accounting", "Invoice INV-3307"],
    ["Email", "Quotation sent"],
    ["WhatsApp", "Crew told the date"],
  ],
  roles: ["Owner", "Sales", "Site engineer", "Accounts"],
  role: 2,
  hidden: "Hidden for this role",
  moved: ["2,316", "past jobs moved in"],
  teams: ["Sales", "Design", "Site", "Accounts"],
  trained: "trained",
} as const;
