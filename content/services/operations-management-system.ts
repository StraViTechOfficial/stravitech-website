import type { Service } from "./types";

export const operationsSystem: Service = {
  slug: "operations-management-system",
  name: "Operations management system",
  area: "operations",
  line: "Each job, promise and document, tracked until it is done.",
  topic: "an operations management system",
  title: "Custom Operations Management System",
  meta: "Custom operations management software that tracks each job, date and document, and raises an alert before work slips. Schedule a free consultation.",
  h1: ["See every job before it slips.", "A custom operations management system."],
  lede: "Jobs, field visits, documents and delivery dates sit in one place, each with an owner and a clear next step.",
  included: {
    h2: "What you get from your operations system.",
    items: [
      ["Service requests", "Raised by a customer or your team, then assigned and followed."],
      ["Job tracking", "The stage, owner and due date of everything in progress."],
      ["Field teams", "Visits, schedules and reports, updated from the site."],
      ["Quality checklists", "The right checks at the right step, with a record of each."],
      ["Documents", "One current version, found by job, customer or name."],
      ["Promise alerts", "A warning while there is still time to keep the date."],
    ],
  },
  plan: {
    h2: "How the system joins your daily work.",
    steps: [
      ["Tell us what you deliver and to whom.", "An honest view of where we can help."],
      ["Let us follow jobs through your teams.", "A map of stages, handovers and delays."],
      ["Agree the stages, owners and alerts.", "Screens to try and a release plan."],
      ["Run live jobs through it with one team.", "A working system and trained teams."],
      ["Use it to plan the day and review the week.", "Regular reviews and improvements."],
    ],
  },
  proof: {
    h2: "Every service request, from raised to resolved.",
    items: [{ client: "krisha", text: "A request reaches the admin panel with the machine, the problem and photos. The office assigns an engineer, who files the report that closes the job." }],
  },
  connect: {
    h2: "The system follows the process you choose.",
    text: "If each team works its own way today, we agree one good way first. Repeated steps can then be automated.",
    related: ["business-process-improvement", "business-process-automation", "mobile-app-development"],
  },
  questions: {
    h2: "Operations systems, explained.",
    items: [
      ["What is an operations management system?", "An operations management system is software that plans, assigns and tracks the work a company delivers. It shows which jobs are open, who is responsible and when each is due. Many systems also hold the documents, checklists and field reports that belong to each job."],
      ["How much does a custom operations management system cost?", "The cost of a custom operations management system depends on the types of work it tracks, the number of teams and locations, and whether field staff or customers need their own app. Starting with one type of job reduces the first release. A free consultation gives you a clear estimate."],
      ["What does StraViTech’s operations management system cover?", "It covers job tracking, service requests, field visits, delivery dates, documents and quality checks. Each item has an owner, a stage and a due date. Customers can have their own view, so they can raise a request and follow it themselves."],
      ["How does it fit the way our teams already work?", "We follow real jobs through each team before designing a screen. Steps that work well stay as they are, and the system uses your names for stages and documents. One team tries it on live work first, and their comments shape the version everyone receives."],
      ["What changes when every job, commitment and document is tracked in one place?", "Supervisors plan the day from one list and step in early when a date is at risk. Customers get an answer on the first call. Teams find the right document with the job, and leadership can see how much more work the business is able to take."],
      ["How do we get started with an operations management system?", "Schedule a free consultation and list the jobs your team has open today. Notice where you had to look or whom you had to ask. Those places show us what a first version should bring together."],
    ],
  },
  invite: { h2: "Say yes to more work, with the dates in view.", lede: "Tell us what you deliver. We will discuss how to see all of it in one place." },
};

/** The opening: one quarter of a fire safety contractor's jobs, day by day, then on one board. Figures match operations/jobs.ts. */
export const quarterOnOneBoard = {
  title: "How a quarter of jobs comes onto one board",
  note: "An example, for a fire safety contractor. Each row is one job, from order to handover; each square is one working day.",
  scale: "This quarter’s 48 jobs",
  legend: ["Working", "Waiting", "Promised date"],
  waiting: "Days waiting",
  late: "Handed over late",
  marked: "FS-2207",
  moved: "Date moved with the customer",
  handed: "Handed over",
  steps: [
    ["266", "days jobs waited, unseen", "This quarter’s 48 jobs stopped for drawings, material or a crew, and only the person waiting knew. 19 were handed over after the promised date."],
    ["157", "fewer days waiting", "Every job sits on one board in order of its promise, with its stage, owner and next step. A wait is seen the day it begins."],
    ["6", "alerts while there was time", "When a job is heading past its date, its owner hears while days remain. Five dates are kept and one is moved with the customer, in advance."],
    ["47", "of 48 handed over on the first date promised", "The other on the date agreed with its customer. The quarter’s report is ready on its last day."],
  ],
} as const;

/** The second section: one job, FS-2207, the fire alarm and sprinklers for a six-floor hospital block. Dates match jobs.ts. */
export const operationsAtWork = {
  h2: ["One job,", "from a late delivery to handover on time."],
  lede: "Here is one job, the fire alarm and sprinklers for a six-floor hospital block, promised for Monday 19 October.",
  alert: {
    h3: "A delay shows while there is time.",
    text: "When a late delivery pushes a job past its date, its owner hears that day, with days left to act.",
    job: "FS-2207",
    name: "Hospital block, 6 floors",
    stages: ["Drawings", "Material", "Installation", "Testing"],
    wait: "Pipes, floors 4–6",
    promise: "Handover Mon 19 Oct",
    alertDay: "Thu 1 Oct",
    alertLine: "Runs 2 days past its date",
    owner: "Project engineer",
    action: "Start floors 1–3 from stock",
    kept: "Back on date",
  },
  drawing: {
    h3: "Only the current drawing reaches the site.",
    text: "A new revision replaces the old one on the job, so the crew installs from the right sheet.",
    sheet: "FS-2207-SP-04",
    title: "Sprinkler layout, floor 4",
    revisions: [
      ["B", "Approved 25 Sep"],
      ["C", "Issued Tue 6 Oct"],
    ],
    superseded: "Superseded",
    current: "Current",
    site: "Crew 2, floor 4",
    opens: "Opens Rev C",
  },
  test: {
    h3: "Each check is recorded at its step.",
    text: "A floor is marked tested only when its pressure test is logged with the reading.",
    title: "Floor 4 · hydrostatic test",
    unit: "bar",
    reading: "13.8",
    held: "Held 2 h",
    checks: [
      ["Test pressure", "13.8 bar"],
      ["Held for 2 hours", "No drop"],
      ["Witnessed by", "Client engineer"],
    ],
    button: ["Mark floor 4 tested", "Floor 4 tested, Fri 16 Oct"],
  },
  call: {
    h3: "The customer gets an answer on the first call.",
    text: "When the customer phones, the job’s stage and date are already on the screen.",
    caller: "Hospital",
    role: "Project manager",
    ringing: "Incoming call",
    talking: "On call · 0:48",
    job: "FS-2207 · Hospital block",
    rows: [
      ["Stage", "Testing"],
      ["Floors tested", "1 to 4 of 6"],
      ["Next", "Floors 5 and 6, Mon 19 Oct"],
      ["Handover", "Mon 19 Oct"],
    ],
    onDate: "On date",
    answered: "Answered on the first call, Sat 17 Oct",
  },
} as const;

/** The third section: the job board on Sat 17 Oct. Jobs and stages come from jobs.ts; each column belongs to one part. */
export const jobBoard = {
  title: "Jobs",
  date: "Sat 17 Oct",
  columns: ["Requests", "Planned", "On site", "Testing", "Handed over"],
  open: "open jobs",
  more: "more",
  requests: [
    ["SR-0418", "Smoke detector fault, floor 2", "Hotel", "Today"],
    ["SR-0419", "Annual fire alarm service", "School", "19 Oct"],
    ["SR-0420", "Sprinkler head leaking", "Warehouse", "Today"],
  ],
  kinds: ["Office tower", "Warehouse", "Hotel", "Mall", "School", "Factory shed", "Apartments", "Data centre"],
  waiting: ["Drawings awaited", "Material awaited"],
  documents: "Handover file",
  checks: "floors tested",
  due: "Due",
  soon: "Due Mon",
} as const;
