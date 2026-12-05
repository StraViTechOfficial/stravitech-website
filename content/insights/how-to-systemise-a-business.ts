import type { Guide } from "./types";

export const systemise: Guide = {
  slug: "how-to-systemise-a-business",
  title: "How to Systemise a Business: A Practical Guide",
  meta: "How to systemise a business: choose the work to start with, map how it really runs, give each step an owner, build it into your tools and measure it weekly.",
  h1: "How to systemise a business",
  area: "operations",
  line: "Six steps that make recurring work run the same way every time, without the owner checking it.",
  answer:
    "To systemise a business, write down how each piece of recurring work should be done, give every step one owner, and build those steps into the tools your team already uses, so the work runs the same way without anyone checking it. Start with the work that repeats most often and goes wrong most often, then measure it every week.",
  published: "2026-12-05",
  updated: "2026-12-05",
  sections: [
    {
      id: "meaning",
      h2: "What systemising a business means",
      blocks: [
        { p: "A system is a way of doing a recurring job that does not depend on who does it or on anyone remembering. Raising a quotation, paying a supplier, onboarding a new employee and closing the month are all recurring jobs. Each one can run on a system, or on the memory of a few people." },
        { p: "Every working system has five parts:" },
        {
          list: [
            "A trigger: the event that starts the work, such as an invoice arriving or an order being confirmed.",
            "Steps: the order in which the work is done, written as it should happen.",
            "An owner for each step: one role that does it and answers for it.",
            "A standard for done: what a finished step looks like, so anyone can check it.",
            "A record: where the work and its decisions are kept, so they can be found later.",
          ],
        },
        { p: "A written procedure that nobody follows is not a system. Systemising is finished when the work actually runs that way, week after week." },
      ],
    },
    {
      id: "signs",
      h2: "Signs a business needs systems",
      blocks: [
        { p: "The need shows up as growth, not as failure. A business that grew on the judgement of its founders reaches a size where that judgement cannot be in every room. Common signs:" },
        {
          list: [
            "The owner or a few senior people are the route for most decisions, so work waits for them.",
            "The same questions are asked every week: where is this order, who approved that payment.",
            "Work slows or stops when one person is on leave.",
            "Monthly numbers are put together by hand, and arrive after the month they describe.",
            "New joiners learn by watching someone, and each learns a slightly different way.",
          ],
        },
      ],
    },
    {
      id: "list",
      h2: "Step 1: List the recurring work",
      blocks: [
        { p: "Write down every piece of work that happens again and again, across sales, operations, purchase, accounts and people. Name each one by what it produces: a sent quotation, a paid supplier, a dispatched order. The list is usually longer than anyone expects." },
        { p: "Do this with the people who do the work, not only with managers. They know the jobs that never appear on an organisation chart, such as chasing a signature or re-entering an order into a second sheet." },
      ],
    },
    {
      id: "choose",
      h2: "Step 2: Choose where to start",
      blocks: [
        { p: "Systemising everything at once spreads attention too thin. Score each job on two questions: how often does it happen, and what does it cost when it goes wrong? Start with the jobs that score high on both." },
        {
          table: {
            caption: "For example, in a trading business",
            head: ["Recurring work", "How often", "When it goes wrong", "Start"],
            rows: [
              ["Supplier invoice to payment", "Daily", "Late fees, paying twice, angry suppliers", "First"],
              ["Customer quotation", "Daily", "Slow replies and lost orders", "Second"],
              ["Month-end close", "Monthly", "Late numbers, decisions made blind", "Third"],
              ["Hiring a new employee", "A few times a quarter", "Slow joining, uneven training", "Later"],
            ],
          },
        },
      ],
    },
    {
      id: "map",
      h2: "Step 3: Map how the work really runs",
      blocks: [
        { p: "Follow one real example from trigger to finish and write down every step, who did it and where it waited. Map what happens, not what should happen. The waits, the repeated checks and the steps that live in someone's head are what the system will remove." },
        { figure: "invoice" },
        { p: "The map almost always shows the same patterns: a step that exists only to make up for an earlier one, an approval that has no limit so everything goes to the top, and a record split across chat, email and paper." },
      ],
    },
    {
      id: "standard",
      h2: "Step 4: Agree one standard and one owner per step",
      blocks: [
        { p: "Rewrite the map as it should run. For each step, agree what done looks like and which role owns it. Owners are roles, such as Accounts or Department head, so the system survives people changing jobs." },
        { p: "This is also where decision limits are set. If every payment needs the owner's approval, the system will wait for the owner. A limit, such as department heads approving up to an agreed amount, lets most of the work move on its own while the large decisions still reach the top." },
      ],
    },
    {
      id: "build",
      h2: "Step 5: Build it into the tools",
      blocks: [
        { p: "A standard kept in a document fades within months. A standard built into the way work moves holds. Use the lightest tool that makes the right way the easy way:" },
        {
          list: [
            "A checklist or template, where the steps are simple and the risk is low.",
            "A form with required fields, so work cannot move on with information missing.",
            "An approval route with limits, so requests reach the right person and leave a record.",
            "Custom software, where the work spans several teams, needs one record, or runs at volume.",
          ],
        },
        { p: "Automation comes after the steps are agreed. Automating a confused process only makes the confusion faster." },
      ],
    },
    {
      id: "measure",
      h2: "Step 6: Measure it every week",
      blocks: [
        { p: "Give every system one or two measures and look at them weekly: for supplier payments, the days from invoice received to paid and the number paid late; for quotations, the hours from enquiry to quotation sent. A weekly review catches drift early, and shows where the next change should go." },
        { p: "Then move to the next job on the list. A business is systemised one piece of work at a time." },
      ],
    },
    {
      id: "mistakes",
      h2: "Common mistakes",
      blocks: [
        {
          list: [
            "Buying software first and fitting the business to it, before the steps and owners are agreed.",
            "Mapping the ideal process instead of the real one, so the real problems never appear.",
            "Starting ten systems at once and finishing none.",
            "Leaving the system itself without an owner, so nobody updates it when the business changes.",
          ],
        },
      ],
    },
  ],
  applies: {
    text: "This is the work our process improvement and automation teams do with clients: we map how the work really runs, agree the steps and owners with your team, and build them into the tools, from approval routes to custom software. It sits inside the Operations area of every growth plan.",
    services: ["business-process-improvement", "business-process-automation", "operations-management-system"],
  },
  questions: [
    [
      "What should you systemise first in a business?",
      "Start with the recurring work that happens most often and costs the most when it goes wrong, such as supplier payments, quotations or order dispatch. One job finished properly teaches the team the method, and the next one goes faster.",
    ],
    [
      "Do you need software to systemise a business?",
      "Not always. Simple, low-risk work can run on a checklist or a form. Software earns its place when work crosses several teams, needs one shared record or runs at volume. The steps and owners come first; the tool is chosen to hold them.",
    ],
  ],
};
