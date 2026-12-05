import type { Guide } from "./types";

export const customVsReady: Guide = {
  slug: "custom-vs-off-the-shelf-software",
  title: "Custom vs Off-the-Shelf Software: How to Choose",
  meta: "Custom or off-the-shelf software? When each fits, how the costs compare over time, the middle path most businesses take, and the questions to ask first.",
  h1: "Custom vs off-the-shelf software: how to choose",
  area: "operations",
  line: "When a ready product fits, when custom software pays for itself, and the middle path most businesses take.",
  answer:
    "Off-the-shelf software suits work that runs the same way in most businesses, such as payroll, email or accounting. Custom software suits work that is particular to how your business operates, where a ready product would force you to change a process that sets you apart, or where several tools need to act as one. Many businesses use both: ready products for standard work and a custom system for the core.",
  published: "2026-12-05",
  updated: "2026-12-05",
  sections: [
    {
      id: "difference",
      h2: "The difference",
      blocks: [
        { p: "Off-the-shelf software is a ready product sold to many businesses, usually as a subscription per user. It is designed around the way most businesses do a job, and you adapt your process to it, within the settings it offers." },
        { p: "Custom software is built for one business, around the way that business works. It does what you specify, connects to the tools you already use, and belongs to you: the code and the data." },
      ],
    },
    {
      id: "ready",
      h2: "When off-the-shelf is the right choice",
      blocks: [
        {
          list: [
            "The work is the same in most businesses, and doing it differently gives you no advantage: payroll, email, accounting, video calls.",
            "A ready product covers nearly everything you need without workarounds.",
            "You need to start within days, and the cost of a poor fit is small.",
            "The product is mature, widely used and supported, so its rules are well tested.",
          ],
        },
      ],
    },
    {
      id: "custom",
      h2: "When custom software is the right choice",
      blocks: [
        {
          list: [
            "How you do the work is part of why customers choose you, and a ready product would flatten it.",
            "Your process has steps no product handles well, so the team keeps a spreadsheet beside the software.",
            "Several tools hold parts of the same work, and people copy data between them.",
            "Per-user fees grow with every hire, and the total keeps rising for features you do not use.",
            "You want to own the system and the data, and change it when the business changes.",
          ],
        },
      ],
    },
    {
      id: "check",
      h2: "A quick check",
      blocks: [
        { p: "Pick the lines that are true for the piece of work you are deciding about. It is a rough guide, not a verdict; the decision deserves a proper look at the process itself." },
        { figure: "chooser" },
      ],
    },
    {
      id: "costs",
      h2: "How the costs compare over time",
      blocks: [
        { p: "The two are paid for differently, which makes the first quote misleading. A subscription costs little to start and continues for as long as you use it, growing with the number of users. Custom software costs more at the start, then a smaller amount each year for hosting, support and changes." },
        {
          table: {
            head: ["", "Off-the-shelf", "Custom"],
            rows: [
              ["Fit to your process", "You adapt to the product", "The software follows your process"],
              ["Time to start", "Days", "Weeks to months, depending on scope"],
              ["How you pay", "A subscription per user, for as long as you use it", "A build cost, then yearly hosting and support"],
              ["Who owns it", "The vendor owns the product; your data sits in their system", "You own the code and the data"],
              ["Changes", "On the vendor's roadmap", "When your business needs them"],
              ["Connecting other tools", "Through the integrations it offers", "Built to connect with what you use"],
            ],
          },
        },
        { p: "Compare the total over five years, not the first year, and include the hidden cost of workarounds: the hours spent keeping side spreadsheets and copying data between tools." },
      ],
    },
    {
      id: "middle",
      h2: "The middle path",
      blocks: [
        { p: "The choice is rarely all or nothing. A common pattern keeps proven products for standard work and builds a custom system for the core of the business, connected to them. Accounts stay in the accounting software the auditors know; orders, stock, approvals and service run in a custom system that sends its entries across, so nothing is typed twice." },
        { p: "This keeps the custom part as small as it can be while putting the work that sets the business apart on software built for it." },
      ],
    },
    {
      id: "ask",
      h2: "Questions to ask before deciding",
      blocks: [
        {
          list: [
            "Which part of this work is the same as everyone else's, and which part is ours?",
            "What workarounds does the team use today, and what do they cost in hours each week?",
            "Which tools must this connect to, and who copies data between them now?",
            "How will the number of users change over the next three years?",
            "If we build, who owns the code and the data, and who supports it after go-live?",
          ],
        },
      ],
    },
  ],
  applies: {
    text: "We help businesses make this decision from how their work actually runs, then build the custom part where it pays: custom software, CRM and ERP, connected to the products you keep. You own the code and the data.",
    services: ["custom-software-development", "custom-crm-development", "custom-erp-development"],
  },
  questions: [
    [
      "Is custom software more expensive than off-the-shelf?",
      "It costs more at the start and usually less each year after, because there are no per-user fees. Over several years the totals can come close or reverse, especially for larger teams. Compare five-year totals, including the hours lost to workarounds.",
    ],
    [
      "Can custom software work with the tools we already use?",
      "Yes. Custom software is usually built to connect with the products a business keeps, such as its accounting software, email and WhatsApp, so data moves between them without being typed twice.",
    ],
  ],
};
