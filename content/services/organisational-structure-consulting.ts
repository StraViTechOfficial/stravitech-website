import type { Service } from "./types";

export const organisationalStructure: Service = {
  slug: "organisational-structure-consulting",
  name: "Organisational structure consulting",
  area: "structure",
  line: "Clear roles, written authority and decisions made at the right level.",
  topic: "our organisational structure",
  title: "Organisational Structure Consulting",
  meta: "Organisational structure consulting that makes roles, authority and accountability clear as your company grows. Schedule a free consultation.",
  h1: ["Every role clear, every decision owned.", "Organisational structure consulting."],
  lede: "We define who is responsible for what, who can decide and how your leadership team reviews the business.",
  included: {
    h2: "What you get from organisational structure consulting.",
    items: [
      ["Organisation chart", "Departments, roles and reporting lines, drawn for the work you do now and next."],
      ["Role descriptions", "What each role is responsible for and how its results are measured."],
      ["Authority matrix", "Which decisions each level can take, with limits for spending and discounts."],
      ["Accountability matrix", "One accountable person for every process that crosses departments."],
      ["Leadership meetings", "A fixed calendar, agenda and set of numbers for each review."],
      ["Leadership development plan", "The skills each head needs to take on more of the business."],
    ],
  },
  plan: {
    h2: "How the new structure is put in place.",
    steps: [
      ["Describe how the company is organised today.", "An honest view of where we can help."],
      ["Let us speak with department heads.", "A map of who decides what at present."],
      ["Agree roles and limits of authority.", "The chart, the roles and both matrices."],
      ["Introduce the changes to your teams.", "Managers trained to use their authority."],
      ["Raise the cases the structure did not foresee.", "Regular reviews and updated roles."],
    ],
  },
  connect: {
    h2: "Written authority works best with a system behind it.",
    text: "Once it is clear who approves what, an approval system can send each request to the right person. Structure also depends on clear goals and processes.",
    related: ["approval-workflow-system", "growth-strategy-consulting", "business-process-improvement"],
  },
  questions: {
    h2: "Organisational structure, explained.",
    items: [
      ["What is organisational structure, and why does it matter as a company grows?", "Organisational structure is the way a company divides responsibility, authority and reporting lines. In a small team people can settle these in conversation. As departments and locations are added, unwritten arrangements lead to delays and duplicated work. A clear structure lets more people make good decisions without asking first."],
      ["What is a RACI (responsibility) matrix?", "A RACI matrix is a table that shows who is responsible, accountable, consulted and informed for each task or decision. Tasks form the rows and roles form the columns. It is most useful for work that crosses departments, where each task needs exactly one accountable person."],
      ["How much does organisational structure consulting cost?", "The cost of organisational structure consulting depends on the number of departments, roles and locations, and on how much is already documented. Defining authority for a leadership team takes less work than redesigning a whole company. A free consultation gives you a clear estimate."],
      ["What do we receive from an organisational structure engagement?", "You receive an organisation chart, written role descriptions and two matrices: one for authority and one for accountability. A leadership meeting calendar and a development plan for your department heads complete the set. Each document is written for daily use by managers."],
      ["How does StraViTech set who decides what?", "We start with the decisions your company made recently: purchases, discounts, hiring and customer commitments. For each type we look at who had the facts and who carried the result. You then agree a level and a limit for each one, and we write them into the authority matrix."],
      ["What changes when every decision has an owner?", "Work moves on while the owner is busy elsewhere. Managers act within limits they understand, and exceptions reach the right person with the facts attached. Reviews become shorter because everyone knows who will answer each question."],
      ["How do we get started with organisational structure consulting?", "Schedule a free consultation and tell us how responsibility is shared today. An existing organisation chart helps, even a rough one. We will discuss which decisions matter most to your growth and where to begin."],
    ],
  },
  invite: { h2: "Build a leadership team that can carry more.", lede: "Tell us how your company is organised and what you want it to take on next." },
};

/** The opening: a manufacturer of 120 people. 6 departments of 18, 42, 9, 12, 10 and 22 under their heads; 140 decisions a week, of which teams take 84, heads 47 and the owner 9. */
export const decisionsByLevel = {
  title: "How each decision finds the level that can take it",
  note: "An example, for a manufacturer of 120 people. Each dot is one person, each square one decision.",
  owner: "Owner",
  levels: ["Owner", "Heads", "Teams"],
  departments: [
    ["Sales", 18, 3, 9, 14],
    ["Production", 42, 6, 11, 30],
    ["Purchase", 9, 3, 7, 6],
    ["Stores", 12, 3, 6, 9],
    ["Accounts", 10, 2, 8, 7],
    ["Service", 22, 4, 6, 18],
  ],
  steps: [
    ["140", "decisions a week", "Today every one of them waits for the owner."],
    ["6", "heads of department", "Each person reports to one of them."],
    ["131", "decided below the owner", "Each type of decision has a level and a limit."],
    ["9", "left for the owner", "The ones that need the owner, with the facts attached."],
  ],
} as const;

/** The second section: four scenes from daily work once the structure is written down. */
export const structureAtWork = {
  h2: ["A structure your managers", "can work by."],
  lede: "Here is what changes in daily work once roles and authority are written down.",
  decide: {
    h3: "Know which decisions are yours.",
    text: "Each type of decision has a level and a limit, so managers act without checking first.",
    request: "8% discount",
    detail: "Order of ₹4,80,000",
    levels: [
      ["Owner", "Above 10%"],
      ["Head of sales", "Up to 10%"],
      ["Sales executive", "Up to 3%"],
    ],
    decider: 1,
    done: "Approved",
  },
  name: {
    h3: "Give every task one name.",
    text: "Work that crosses departments has one person accountable for it.",
    roles: ["Production", "Stores", "Sales"],
    /** the first row starts with two people accountable */
    rows: [
      ["Dispatch on time", "C", "A", "I"],
      ["Promise a date", "C", "I", "A"],
      ["Count the stock", "I", "A", ""],
    ],
    legend: "A: accountable · C: consulted · I: informed",
  },
  role: {
    h3: "Write the role before the person joins.",
    text: "A new supervisor starts with responsibilities, limits and measures on one page.",
    title: "Stores supervisor",
    reports: "Reports to the head of stores",
    lines: [
      ["Responsible for", "Receiving and issuing stock"],
      ["Can approve", "Issues up to ₹50,000"],
      ["Measured by", "Stock accuracy"],
    ],
  },
  review: {
    h3: "Review the business on a fixed day.",
    text: "Leadership meets every Monday and each head brings the same number each week.",
    title: "Leadership review",
    when: "Every Monday, 9:30",
    rows: [
      ["Head of sales", "Orders", "96", "of 100", "done"],
      ["Head of production", "Dispatched on time", "94%", "of 95%", "wait"],
      ["Head of accounts", "Collected", "₹38.2 L", "of ₹36 L", "done"],
      ["Head of service", "Complaints open", "12", "under 15", "done"],
    ],
    action: "Head of production to add a second shift on Thursday",
  },
} as const;

/** The third section: the six documents, bound as one handbook. */
export const handbook = { title: "Structure handbook", company: "Your business" } as const;
