import type { Service } from "./types";

export const digitalMarketing: Service = {
  slug: "digital-marketing",
  name: "Digital marketing",
  area: "presence",
  line: "Search, social media and campaigns, planned around your sales goals.",
  topic: "digital marketing",
  title: "Digital Marketing Agency for Businesses",
  meta: "Digital marketing services planned around your sales goals, with each channel measured by the enquiries it brings. Schedule a free consultation.",
  h1: ["Marketing measured in enquiries.", "Digital marketing services."],
  lede: "We choose the channels your buyers use, give them a reason to get in touch and track what each one brings.",
  included: {
    h2: "What you get from our digital marketing.",
    items: [
      ["Marketing plan", "Goals, buyers, channels and a calendar for the coming months."],
      ["Messages and content", "Posts, pages and articles that answer what buyers ask."],
      ["Social media", "Regular, useful updates on the networks your buyers use."],
      ["Paid campaigns", "Advertising for chosen products or services, reviewed as results arrive."],
      ["Profiles and listings", "Correct, matching details wherever your company appears."],
      ["Enquiry reporting", "What each channel brought, and what to do next."],
    ],
  },
  plan: {
    h2: "How your marketing is planned and run.",
    steps: [
      ["Tell us what you want to sell more of.", "An honest view of where we can help."],
      ["Share how your recent customers found you.", "Findings on buyers, channels and competitors."],
      ["Choose the goals and approve the messages.", "A marketing plan and calendar."],
      ["Review content and answer new enquiries.", "Published content, live campaigns and tracking."],
      ["Tell us which enquiries became customers.", "Regular reports and an updated plan."],
    ],
  },
  connect: {
    h2: "Every channel leads back to your website.",
    text: "Marketing brings people to your door. These services help them find it and feel confident when they arrive.",
    related: ["seo", "website-design-development", "google-business-profile"],
  },
  questions: {
    h2: "Digital marketing, explained.",
    items: [
      ["What is digital marketing for a B2B business?", "Digital marketing for a B2B business is the use of online channels to reach and inform other companies that may buy from it. Common channels are search, LinkedIn, email and the company website. Because several people often take part in a purchase, useful information matters as much as advertising."],
      ["How much does a digital marketing agency charge?", "Digital marketing agencies usually charge according to the number of channels, the amount of content and the level of reporting. Advertising spend is normally separate and paid to the platform. The right scope depends on your goals and market. A free consultation gives you a clear estimate."],
      ["What does StraViTech’s digital marketing include?", "It includes a marketing plan, content, social media, paid campaigns, listings and enquiry reports. You may need all of these or only a few. The plan starts with what you want to sell and who buys it, then selects the channels that fit."],
      ["How does StraViTech plan digital marketing around the business’s goals?", "We begin with your sales target and the customers you would like more of. Then we look at how similar customers found you and what they asked before buying. Each channel gets a clear purpose, and we review it against the enquiries it produces."],
      ["What changes when enquiries arrive through more channels?", "Sales has a wider choice of customers and relies less on any one source. You learn which messages bring serious buyers and can put more effort there. People who hear about you through a contact also find a company that looks active and current."],
      ["How do we get started with digital marketing?", "Schedule a free consultation and tell us about your last five new customers. How they found you and why they chose you will shape the plan. We will suggest the channels worth trying first."],
    ],
  },
  invite: { h2: "Meet the buyers beyond your network.", lede: "Tell us which customers you would like more of, and we will talk about where to find them." },
};

/** The opening: six months of an industrial water treatment company's enquiries, by channel, before and after a plan. Figures match marketing/enquiries.ts. */
export const enquiriesByChannel = {
  title: "How a plan changes where enquiries come from",
  note: "An example, for an industrial water treatment company. Each dot is one enquiry, on the day it arrived.",
  scale: "Enquiries by the day they arrived",
  channels: ["Referrals", "Search", "LinkedIn", "Email", "Search ads"],
  months: ["Apr", "May", "Jun", "Jul", "Aug", "Sep"],
  plan: "Plan begins",
  key: ["Enquiry", "From a new channel"],
  quotedKey: ["Asked for a quotation", "Did not"],
  total: "Enquiries in the quarter",
  share: "Through referrals",
  steps: [
    ["62", "enquiries in a quarter", "April to June. Almost all came from people who already knew the company."],
    ["48", "of them through referrals", "Search brought 11 and LinkedIn 3. Buyers who had never met the company rarely found it."],
    ["156", "enquiries the next quarter", "With a plan from July: articles shared on LinkedIn, a monthly newsletter and search ads. Referrals held at 51, and 105 came through the other channels."],
    ["41", "asked for a quotation", "Referrals 19, search 9, LinkedIn 6, search ads 4 and email 3. The next plan puts more into search and LinkedIn."],
  ],
} as const;

/** The second section: one quarter of the plan, July to September, aimed at more orders from hotels and hospitals. */
export const marketingAtWork = {
  h2: ["One quarter’s plan,", "measured in enquiries."],
  lede: "Here is one quarter of marketing for a water treatment company that wants more orders from hotels and hospitals.",
  article: {
    h3: "Articles that answer what buyers ask.",
    text: "An article on what buyers want to know brings questions from the people who decide.",
    company: "Water treatment company",
    followers: "2,140 followers",
    date: "Thu 6 Aug",
    title: "What a sewage treatment plant costs a 120-room hotel",
    read: "6 min read",
    reactions: ["0", "86"],
    reacted: "reactions",
    comments: [
      ["Chief engineer, hotel group", "Useful. Does the figure include the tertiary filter?"],
      ["Facilities head, hospital", "Could you send the costing for a 200-bed hospital?"],
    ],
    enquiry: "New enquiry · LinkedIn",
  },
  newsletter: {
    h3: "A newsletter that brings replies.",
    text: "Each month’s issue has one useful idea, and replies go straight to sales.",
    subject: "Monsoon checks for your effluent plant",
    to: "1,240 contacts",
    send: ["Send Tue 4 Aug", "Sent Tue 4 Aug"],
    stats: [
      ["Opened", "0", "538"],
      ["Replies", "0", "7"],
    ],
    replies: [
      ["Plant manager, textile mill", "Can your team visit next week?"],
      ["Maintenance head, dairy", "Please quote for a yearly service contract."],
    ],
  },
  ads: {
    h3: "Ad spend follows the enquiries.",
    text: "Every three weeks the budget moves towards the ad that brings serious buyers.",
    budget: "Daily budget · ₹1,800",
    review: "Review after 3 weeks",
    ads: [
      ["Sewage treatment plants for hotels", "6 enquiries", "₹900", "₹1,440"],
      ["Water treatment plant maintenance", "1 enquiry", "₹900", "₹360"],
    ],
    share: [50, 80],
    moved: "Budget moved to the first ad",
  },
  report: {
    h3: "Reports count enquiries, not likes.",
    text: "The quarter’s report shows what each channel brought and what to change next.",
    title: "July to September",
    reach: [
      ["Impressions", "1,84,000"],
      ["Reactions", "2,310"],
      ["New followers", "412"],
    ],
    reachNote: "Reach, for context",
    enquiries: "Enquiries by channel",
    total: ["Total", "156"],
    quoted: ["Asked for a quotation", "41"],
    next: "Next quarter: more into search and LinkedIn",
  },
} as const;

/** The third section: September's content calendar, one layer for each part, with the enquiries each week brought. Figures match marketing/enquiries.ts. */
export const contentCalendar = {
  month: "September plan",
  goal: "Goal: 12 quotations from hotels and hospitals",
  days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  weeks: [
    [31, 1, 2, 3, 4],
    [7, 8, 9, 10, 11],
    [14, 15, 16, 17, 18],
    [21, 22, 23, 24, 25],
    [28, 29, 30, 1, 2],
  ],
  enquiries: "Enquiries",
  total: "Enquiries in September",
  /** part, week, day, channel, what */
  entries: [
    [1, 0, 1, "Email", "Newsletter: water reuse"],
    [1, 0, 3, "Article", "Water for cooling towers"],
    [2, 0, 4, "LinkedIn", "Article, shared"],
    [2, 1, 0, "LinkedIn", "Site photos: hotel STP"],
    [4, 1, 4, "Profile", "New photos and services"],
    [2, 2, 2, "LinkedIn", "Engineer’s tip"],
    [1, 2, 3, "Guide", "Choosing an STP size"],
    [2, 3, 0, "LinkedIn", "Guide, shared"],
    [4, 3, 4, "Listings", "Details checked"],
    [2, 4, 0, "LinkedIn", "Plant handover photos"],
    [5, 4, 2, "Report", "Quarter report"],
  ],
  ads: ["Search ads", "Hotel and hospital STPs · ₹1,800 a day"],
} as const;
