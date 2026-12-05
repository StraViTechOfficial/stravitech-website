import type { Guide } from "./types";

export const raci: Guide = {
  slug: "raci-matrix",
  title: "What Is a RACI Matrix? With a Delegation of Authority Example",
  meta: "What a RACI matrix is, what Responsible, Accountable, Consulted and Informed mean, a worked purchase example, and how it pairs with a delegation of authority matrix.",
  h1: "What is a RACI matrix? With a delegation of authority example",
  area: "structure",
  line: "Who does the work, who owns the outcome, who is asked and who is told, with a worked example.",
  answer:
    "A RACI matrix is a table that lists the activities in a piece of work against the roles involved, and marks each role as Responsible (does the work), Accountable (owns the outcome and signs it off), Consulted (gives input before) or Informed (told after). Every activity has exactly one Accountable role. A delegation of authority matrix adds the limits: who may approve what, and up to which amount.",
  published: "2026-12-05",
  updated: "2026-12-05",
  sections: [
    {
      id: "letters",
      h2: "What the four letters mean",
      blocks: [
        {
          table: {
            head: ["Letter", "Means", "Per activity"],
            rows: [
              ["R · Responsible", "Does the work", "At least one"],
              ["A · Accountable", "Owns the outcome and signs it off; the work is not done until they say so", "Exactly one"],
              ["C · Consulted", "Asked for input before the work is done; a two-way conversation", "As few as possible"],
              ["I · Informed", "Told once it is done; a one-way update", "As needed"],
            ],
          },
        },
        { p: "One role can be both Responsible and Accountable, written A/R, when the person who does the work also owns the result." },
      ],
    },
    {
      id: "example",
      h2: "An example: buying something for the business",
      blocks: [
        { p: "Here is a RACI matrix for a purchase, from the request to the payment. Pick a role to see what it does, and what it only needs to hear about." },
        { figure: "raci" },
        { p: "Read down a column and you see a role's job in this process. Read across a row and you see who must be involved in an activity, and who has the final word." },
      ],
    },
    {
      id: "build",
      h2: "How to build a RACI matrix",
      blocks: [
        {
          ordered: true,
          list: [
            "Choose one piece of work with a clear start and end, such as a purchase, a new customer order or a month-end close.",
            "List its activities in order, each starting with a verb: raise, check, approve, pay.",
            "List the roles involved across the top. Use roles, not people's names, so the matrix survives job changes.",
            "For each activity, mark the one Accountable role first, then who does the work, then who is consulted and informed.",
            "Check the rules below, then walk through a real recent example to see if the matrix matches what should have happened.",
            "Agree it with the people named, and review it when the team or the process changes.",
          ],
        },
      ],
    },
    {
      id: "rules",
      h2: "Rules that keep it useful",
      blocks: [
        {
          list: [
            "Exactly one A per activity. Two owners means no owner.",
            "Every activity has at least one R. An activity nobody does will not happen.",
            "Keep the Cs few. Each one is a conversation the work waits for.",
            "A column full of As points to a bottleneck, often the founder. Move ownership down, with limits.",
            "A role with only Is may not need to be in this process at all.",
          ],
        },
      ],
    },
    {
      id: "authority",
      h2: "RACI and the delegation of authority matrix",
      blocks: [
        { p: "A RACI matrix says who approves. A delegation of authority matrix says up to what limit. Together they let most decisions be taken close to the work, while large ones still reach the top." },
        {
          table: {
            caption: "For example, for purchases",
            head: ["Purchase amount", "Approves", "Consulted", "Informed"],
            rows: [
              ["Up to ₹25,000", "Department head", "", "Finance"],
              ["₹25,001 to ₹2,00,000", "Finance head", "Department head", "Director"],
              ["Above ₹2,00,000", "Director", "Finance head", "Department head"],
            ],
          },
        },
        { p: "The same table form works for discounts, credit limits, refunds, hiring and contracts. The limits are a business decision; what matters is that they are written down, agreed and applied the same way every time." },
      ],
    },
    {
      id: "hold",
      h2: "Making it hold",
      blocks: [
        { p: "A matrix kept in a shared folder is forgotten by the next quarter. It holds when it is built into the way work moves: an approval route that sends each request to the right role by amount, reminders when it waits, a stand-in during leave, and a record of who approved what and when." },
      ],
    },
  ],
  applies: {
    text: "Our structure consulting writes decision rights and limits with your leadership, and our approval workflow system builds them into the way requests move, with a record of every decision. Both sit in the Structure area of a growth plan.",
    services: ["organisational-structure-consulting", "approval-workflow-system"],
  },
  questions: [
    [
      "What is the difference between Responsible and Accountable in RACI?",
      "Responsible is whoever does the work; there can be several. Accountable is the one role that owns the outcome and signs it off; there is exactly one per activity. The same role can be both.",
    ],
    [
      "What is a delegation of authority matrix?",
      "A delegation of authority matrix is a table that sets who may approve which decisions and up to what limit, such as purchases by amount. It lets decisions be taken at the right level without every one reaching the owner.",
    ],
  ],
};
