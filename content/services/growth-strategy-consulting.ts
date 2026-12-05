import type { Service } from "./types";

export const growthStrategy: Service = {
  slug: "growth-strategy-consulting",
  name: "Growth strategy consulting",
  area: "vision",
  line: "One plan for the year, carried into each team’s week.",
  topic: "our growth strategy",
  title: "Growth Strategy and Planning Consulting",
  meta: "Growth strategy consulting that turns the year’s goals into weekly targets, with an owner for each. Schedule a free consultation with StraViTech.",
  h1: ["The year’s plan, in this week’s work.", "Growth strategy consulting."],
  lede: "We set the direction with you, break it into targets for every team and give you one place to see progress.",
  included: {
    h2: "What you get from growth strategy consulting.",
    items: [
      ["Growth direction", "Where the business is going, which customers it is for and what it will leave alone."],
      ["Ideal customer profile", "A written description of the customers worth pursuing, for sales and marketing to share."],
      ["Goal cascade", "Yearly goals broken down by quarter, month and week."],
      ["Team targets", "A clear measure and one owner for each target."],
      ["Scorecards", "The few numbers each role reviews, with the target beside the result."],
      ["Review rhythm", "A fixed agenda for weekly, monthly and quarterly reviews."],
    ],
  },
  plan: {
    h2: "How the strategy takes shape.",
    steps: [
      ["Tell us where you want the business to go.", "An honest view of where we can help."],
      ["Share current targets, results and plans.", "Findings on what helps and what holds growth back."],
      ["Choose the goals and their order.", "A growth plan with targets and owners."],
      ["Introduce the targets to your teams with us.", "Scorecards in use and reviews under way."],
      ["Review the numbers on the agreed days.", "Adjustments as results come in."],
    ],
  },
  connect: {
    h2: "A plan needs people who own it.",
    text: "Targets hold when roles are clear and the numbers behind them are current. Growth strategy often leads into these services.",
    related: ["organisational-structure-consulting", "business-process-improvement", "financial-system"],
  },
  questions: {
    h2: "Growth strategy, explained.",
    items: [
      ["What is growth strategy consulting?", "Growth strategy consulting helps a business decide where its growth will come from and what has to change to reach it. The work usually covers goals, target customers, priorities and measures. A useful strategy ends in specific targets with owners, so that teams can act on it week by week."],
      ["What is a goal cascade, and how does it work?", "A goal cascade breaks one large goal into smaller ones for each period and team. A yearly order target, for example, becomes a quarterly, monthly and weekly number, then a target for sales, production and dispatch. Each level adds up to the one above it, so daily work supports the year’s goal."],
      ["How much does growth strategy consulting cost?", "The cost of growth strategy consulting depends on the number of departments and locations involved, how much data already exists and whether scorecards need to be built. A focused plan for one business unit takes less work than a plan for a whole group. A free consultation gives you a clear estimate."],
      ["What do we receive from a growth strategy engagement?", "You receive a written growth plan, an ideal customer profile and goals broken down from the year to the week. Each target has an owner and a measure. Scorecards and a review agenda come with the plan, so your leadership team can start using it straight away."],
      ["How does StraViTech make sure the plan is carried out week by week?", "We build the plan around a weekly review. Each team sees its targets and results on a scorecard, and the review covers what is on track, what is behind and who will act. We join the early reviews with your department heads until the rhythm is settled."],
      ["What changes when the whole team works to one plan?", "Departments stop competing for attention. Sales knows what production can take on, production knows which orders matter most and leadership sees progress while there is still time to act. New ideas are compared with the plan, which makes decisions quicker."],
      ["How do we get started with growth strategy consulting?", "Schedule a free consultation and tell us where you want the business to be. Bring this year’s targets if you have them. We will talk through what is already working, then suggest a sensible first step."],
    ],
  },
  invite: { h2: "Give the year a clear direction.", lede: "Start with a conversation about where you want the business to go." },
};

/** The opening of the page: one year of orders, down to this week. 12 months of 4, 4 and 5 weeks; 16 orders a day, 6 days a week. */
export const yearOfOrders = {
  title: "How a goal for the year becomes this week’s work",
  note: "An example, for a manufacturer. Each dot is one order.",
  steps: [
    ["4,992", "orders this year", "One goal, agreed with you."],
    ["1,248", "this quarter", "Every month carries its share."],
    ["96", "this week", "Sixteen a day, known to every team."],
    ["91", "done at the weekly review", "The other five go into next week, each with an owner."],
  ],
} as const;

/** The second section: one goal, followed through four small scenes. */
export const planInUse = {
  h2: ["A growth plan", "your whole team can follow."],
  lede: "Here is how one goal moves through your business, from the first decision to the result.",
  choose: {
    h3: "Choose where to grow.",
    text: "We compare your options with you and agree on the one that comes first.",
    options: ["New location", "New product", "Larger customers", "Exports"],
    chosen: 2,
  },
  own: {
    h3: "Give the goal one owner.",
    text: "Everyone knows who to ask and who decides.",
    goal: "Ten larger customers",
    open: "Needs an owner",
    owner: "Head of sales",
    team: ["Accounts", "Service", "Sales", "Delivery"],
  },
  work: {
    h3: "Know what to do this week.",
    text: "The goal becomes a short list for the team.",
    list: "Sales, this week",
    tasks: ["Call ten companies", "Meet two buyers", "Send three proposals"],
  },
  review: {
    h3: "Put delays right early.",
    text: "A short review every week shows what is late while there is still time to act.",
    weeks: 8,
    late: 4,
    says: ["On track", "Week 4 is late", "Extra help added", "Goal reached"],
  },
} as const;
