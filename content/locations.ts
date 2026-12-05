/**
 * The location layer (docs/sitemap.md, local-intent in the archive; D49–D52).
 * Place names appear only here. Pune holds the office; Mumbai and Bengaluru are light pages:
 * the team works there and meets clients in person, and no office is claimed or implied (D51).
 * Coordinates are approximate centres of each place (to about a kilometre); distances are computed from them.
 */

export type Place = { key: string; name: string; lat: number; lng: number };
export type QA = readonly [string, string];

export type City = {
  slug: "pune" | "mumbai" | "bengaluru";
  name: string;
  office: boolean;
  title: string;
  meta: string;
  h1: readonly [string, string];
  lede: string;
  topic: string;
  /** what the drawing shows */
  plot: { label: string; centre?: Place; rings?: number[]; places: Place[]; step: number; note: string };
  work: { h2: readonly [string, string]; paras: string[]; steps: readonly [string, string][] };
  areas: { h2: readonly [string, string]; lines: Record<"vision" | "structure" | "operations" | "presence", string> };
  covered: string;
  questions: QA[];
  invite: { h2: string; lede: string };
  /** a short line for the Locations page */
  card: { what: string; line: string };
};

export const office: Place = { key: "office", name: "Office, Bhosari", lat: 18.626, lng: 73.846 };

export const mapsLink = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("StraViTech, Nashik–Pune Hwy, Sadgurunagar, Bhosari, Pimpri-Chinchwad, Maharashtra 411039");

export const pune: City = {
  slug: "pune",
  name: "Pune",
  office: true,
  title: "Software Development Company in Pune",
  meta: "StraViTech plans and builds software, systems and websites for businesses in Pune and Pimpri-Chinchwad, from its office in Bhosari. Schedule a free consultation.",
  h1: ["Software development company in Pune.", "Plans, systems and software for businesses across Pune and Pimpri-Chinchwad."],
  lede: "Our office is in Bhosari, on the Nashik–Pune highway. We study how your business runs, write a growth plan with you, and build the software and systems it needs, close enough to sit with your team while we do it.",
  topic: "my business in Pune",
  plot: {
    label: "From the office in Bhosari",
    centre: office,
    rings: [5, 10, 15],
    step: 0.05,
    note: "Straight-line distance from our office",
    places: [
      { key: "moshi", name: "Moshi", lat: 18.674, lng: 73.843 },
      { key: "chakan", name: "Chakan", lat: 18.761, lng: 73.864 },
      { key: "talawade", name: "Talawade", lat: 18.684, lng: 73.775 },
      { key: "chinchwad", name: "Chinchwad", lat: 18.645, lng: 73.793 },
      { key: "pimpri", name: "Pimpri", lat: 18.619, lng: 73.804 },
      { key: "wakad", name: "Wakad", lat: 18.599, lng: 73.766 },
      { key: "hinjewadi", name: "Hinjewadi", lat: 18.591, lng: 73.739 },
      { key: "baner", name: "Baner", lat: 18.559, lng: 73.787 },
      { key: "shivajinagar", name: "Shivajinagar", lat: 18.531, lng: 73.848 },
      { key: "kothrud", name: "Kothrud", lat: 18.507, lng: 73.808 },
      { key: "vimannagar", name: "Viman Nagar", lat: 18.568, lng: 73.914 },
      { key: "kharadi", name: "Kharadi", lat: 18.552, lng: 73.935 },
      { key: "hadapsar", name: "Hadapsar", lat: 18.509, lng: 73.926 },
    ],
  },
  work: {
    h2: ["Working with you in person.", "The plan is made inside your business, so we come to it."],
    paras: [
      "Most of what a growth plan needs is not in a document. It is in how an order moves from the sales desk to the factory floor, who signs a purchase, and where the numbers are put together at the end of the month. In Pune we see that first hand: we spend time at your office, plant or warehouse, with the people who do the work.",
      "Once the plan is agreed, the same closeness carries the build. Your team sees the software take shape in working sessions, tries it on real orders, and tells us what does not fit before it goes live. Training happens in the room, with your own data.",
    ],
    steps: [
      ["You call, message or write to us", "Tell us where you want the business to go. One line is enough to start."],
      ["We confirm a time within 24 hours", "At your office, or at ours in Bhosari if that is easier for you."],
      ["A free first conversation", "We listen to how the business runs today and give you an honest view of where to begin."],
    ],
  },
  areas: {
    h2: ["Four areas of your business.", "Take the one you need now, or let one plan bring them together."],
    lines: {
      vision: "A growth plan written with your leadership: the targets for the year, what to fix first and how each goal is reviewed every week.",
      structure: "Clear owners and decision limits as the team grows across sites, so purchases, discounts and hiring stop waiting for one person.",
      operations: "Custom software, CRM, ERP and automation built around how your orders, stock, approvals and invoices already move.",
      presence: "A website, search presence and Google Business Profile that show buyers in Pune and beyond the business you have become.",
    },
  },
  covered:
    "We work with businesses across Pune and Pimpri-Chinchwad, from Bhosari, Moshi, Chakan and Talawade in the north to Hinjewadi, Wakad and Baner in the west, and Shivajinagar, Kothrud, Viman Nagar, Kharadi and Hadapsar across the city.",
  questions: [
    [
      "How do you choose a software development company in Pune?",
      "Choose a company that can show real systems it has built and running for clients, asks how your business works before it quotes, and writes down what the software must do before building it. Meet the team that will build it. A company close to your office makes working sessions and training easier.",
    ],
    [
      "How can a Pune business grow its online visibility?",
      "Start with the basics buyers check first: a complete Google Business Profile with genuine reviews, a fast website that explains what you do in plain words, and pages that answer the questions your customers search for. Then measure enquiries month by month. We plan and build all three as one piece of work.",
    ],
    [
      "What does StraViTech do for businesses in Pune?",
      "We plan where the business goes next and build what carries it: growth plans, clear structure and approvals, custom software, CRM and ERP, automation, websites and search. The work starts with a study of how your business runs, and the plan decides what gets built.",
    ],
    [
      "How do Pune businesses get started with StraViTech?",
      "Call, message us on WhatsApp or fill in the contact form. We confirm a time within 24 hours and meet you for a free first conversation, at your office or ours in Bhosari. You leave it with an honest view of where to start.",
    ],
  ],
  invite: { h2: "Come and see us in Bhosari, or we come to you.", lede: "One free conversation about where you want to take the business, and an honest view of how we would get there with you." },
  card: { what: "Office and team", line: "Our office in Bhosari, Pimpri-Chinchwad, and the team that works from it." },
};

export const mumbai: City = {
  slug: "mumbai",
  name: "Mumbai",
  office: false,
  title: "Software Development Company in Mumbai",
  meta: "StraViTech plans and builds software, systems and websites for businesses in Mumbai. Our team works in the city and meets you in person. Schedule a free consultation.",
  h1: ["Software development company in Mumbai.", "Growth plans and the systems that carry them, for businesses across the city."],
  lede: "Part of our team works in Mumbai and meets clients in person, at their offices. We study how your business runs, plan where it goes next and build the software and systems that take it there.",
  topic: "my business in Mumbai",
  plot: {
    label: "Where we meet clients",
    step: 0.1,
    note: "Places we meet clients",
    places: [
      { key: "nariman", name: "Nariman Point", lat: 18.926, lng: 72.824 },
      { key: "parel", name: "Lower Parel", lat: 18.995, lng: 72.83 },
      { key: "bkc", name: "Bandra Kurla Complex", lat: 19.066, lng: 72.868 },
      { key: "andheri", name: "Andheri East", lat: 19.114, lng: 72.87 },
      { key: "powai", name: "Powai", lat: 19.118, lng: 72.906 },
      { key: "goregaon", name: "Goregaon", lat: 19.166, lng: 72.853 },
      { key: "thane", name: "Thane", lat: 19.218, lng: 72.978 },
      { key: "vashi", name: "Vashi", lat: 19.077, lng: 72.999 },
      { key: "bhiwandi", name: "Bhiwandi", lat: 19.281, lng: 73.048 },
      { key: "taloja", name: "Taloja", lat: 19.066, lng: 73.117 },
    ],
  },
  work: {
    h2: ["A team in the city, at your table.", "We meet you where the business is run."],
    paras: [
      "Many Mumbai businesses are run from one office while the work happens somewhere else: a warehouse in Bhiwandi, a plant in Taloja, a branch in Thane. Orders, stock and approvals travel between them by phone and spreadsheet, and the full picture reaches leadership late.",
      "Our team members in Mumbai meet you in person to understand that picture, from the head office to the sites. The plan is written with your leadership, and the systems are built by our specialist teams and brought back to you for working sessions as they take shape.",
    ],
    steps: [],
  },
  areas: {
    h2: ["Four areas of your business.", "One plan decides which comes first."],
    lines: {
      vision: "Targets your leadership agrees on, broken into the work for each quarter and reviewed against the numbers every week.",
      structure: "Decision limits and owners that work across the head office and every site, so approvals move without a phone call.",
      operations: "Software, CRM, ERP and automation that put orders, stock, invoices and approvals from every location in one system.",
      presence: "A website and search presence that match the size of the business, for buyers who check you before they call.",
    },
  },
  covered:
    "We meet clients across Mumbai and its region, from Nariman Point, Lower Parel and Bandra Kurla Complex to Andheri, Powai and Goregaon, and in Thane, Vashi, Bhiwandi and Taloja.",
  questions: [
    [
      "How do you choose a business growth firm in Mumbai?",
      "A business growth firm should study how your business runs before it recommends anything, write a plan with goals you can measure, and show work it has delivered for real clients. Ask who will carry out the plan and how progress is reviewed. Meeting the team in person helps you judge all of this.",
    ],
    [
      "What does StraViTech do for businesses in Mumbai?",
      "We plan where the business goes next and build what carries it: a growth plan, clear structure and approvals, custom software, CRM and ERP, automation, websites and search. Our team in Mumbai meets you in person; the work is delivered by our specialist teams.",
    ],
    [
      "How do Mumbai businesses get started with StraViTech?",
      "Call, message us on WhatsApp or fill in the contact form. We confirm a time within 24 hours and meet you for a free first conversation at your office. You leave it with an honest view of where to start.",
    ],
  ],
  invite: { h2: "Let us meet at your office in Mumbai.", lede: "One free conversation about where the business is going, and an honest view of how we would get there with you." },
  card: { what: "Team, meets clients in person", line: "Part of our team works in Mumbai and meets clients at their offices." },
};

export const bengaluru: City = {
  slug: "bengaluru",
  name: "Bengaluru",
  office: false,
  title: "Software Development Company in Bengaluru",
  meta: "StraViTech plans and builds custom software, systems and websites for businesses in Bengaluru. Our team works in the city and meets you in person. Schedule a free consultation.",
  h1: ["Software development company in Bengaluru.", "A plan for growth first, then the software that runs it."],
  lede: "Part of our team works in Bengaluru and meets clients in person, at their offices. We study how your business runs, plan where it goes next and build the custom software and systems that take it there.",
  topic: "my business in Bengaluru",
  plot: {
    label: "Where we meet clients",
    step: 0.1,
    note: "Places we meet clients",
    places: [
      { key: "peenya", name: "Peenya", lat: 13.029, lng: 77.52 },
      { key: "yeshwanthpur", name: "Yeshwanthpur", lat: 13.024, lng: 77.553 },
      { key: "hebbal", name: "Hebbal", lat: 13.036, lng: 77.597 },
      { key: "mgroad", name: "MG Road", lat: 12.976, lng: 77.605 },
      { key: "jayanagar", name: "Jayanagar", lat: 12.925, lng: 77.594 },
      { key: "koramangala", name: "Koramangala", lat: 12.935, lng: 77.625 },
      { key: "bellandur", name: "Bellandur", lat: 12.926, lng: 77.676 },
      { key: "whitefield", name: "Whitefield", lat: 12.97, lng: 77.75 },
      { key: "ecity", name: "Electronic City", lat: 12.845, lng: 77.66 },
      { key: "bommasandra", name: "Bommasandra", lat: 12.816, lng: 77.695 },
    ],
  },
  work: {
    h2: ["Software that follows the plan.", "Built for how your business works, explained in person."],
    paras: [
      "Bengaluru has no shortage of people who can write software. What a growing business often lacks is a clear decision about what the software should do, and why. Tools get added team by team, each one sound on its own, and the business ends up running across several systems that do not agree.",
      "Every engagement begins inside the business. Our team in Bengaluru meets you in person to understand how work, approvals and money move; the growth plan decides what to build, and our specialist teams build it to fit, with working sessions along the way.",
    ],
    steps: [],
  },
  areas: {
    h2: ["Four areas of your business.", "Technology runs through every one of them."],
    lines: {
      vision: "Where the business is going over the next year, the targets that measure it, and a weekly review that keeps them in sight.",
      structure: "Owners and decision rights that keep pace as teams multiply, so the founders are not the route for every approval.",
      operations: "Custom software, CRM, ERP and automation that replace overlapping tools with one system built around your process.",
      presence: "A website, search and AI search presence that explain the business clearly to the buyers comparing you.",
    },
  },
  covered:
    "We meet clients across Bengaluru, from Peenya, Yeshwanthpur and Hebbal in the north to MG Road, Jayanagar and Koramangala in the centre, and Bellandur, Whitefield, Electronic City and Bommasandra to the east and south.",
  questions: [
    [
      "How do you choose a custom software company in Bengaluru?",
      "Choose a company that asks how your business works before it talks about technology, writes down what the software must do and why, and can show custom systems running for real clients. Ask who owns the code and data when it is finished. The answer should be you.",
    ],
    [
      "What does StraViTech do for businesses in Bengaluru?",
      "We plan where the business goes next and build what carries it: a growth plan, clear structure and approvals, custom software, CRM and ERP, automation, websites and search. Our team in Bengaluru meets you in person; the work is delivered by our specialist teams.",
    ],
    [
      "How do Bengaluru businesses get started with StraViTech?",
      "Call, message us on WhatsApp or fill in the contact form. We confirm a time within 24 hours and meet you for a free first conversation at your office. You leave it with an honest view of where to start.",
    ],
  ],
  invite: { h2: "Let us meet at your office in Bengaluru.", lede: "One free conversation about what the business needs next, and an honest view of how we would build it with you." },
  card: { what: "Team, meets clients in person", line: "Part of our team works in Bengaluru and meets clients at their offices." },
};

export const cities = [pune, mumbai, bengaluru];
export const findCity = (slug: string) => cities.find((c) => c.slug === slug);
export const cityPath = (slug: string) => `/locations/${slug}/`;

/** The Locations page. Its drawing measures each city from the office. */
export const locationsHub = {
  title: "Locations: Pune, Mumbai and Bengaluru",
  meta: "Where StraViTech works: an office in Pune and team members in Mumbai and Bengaluru who meet clients in person. Businesses well beyond them, too.",
  h1: ["Where we work.", "Businesses we work with across these locations, and well beyond them."],
  lede: "Our office is in Pune, and part of our team works in Mumbai and Bengaluru, so we can meet you in person. Most of the work travels further: plans, software and websites are delivered wherever the business is.",
  plot: {
    centre: office,
    step: 2,
    places: [
      { key: "mumbai", name: "Mumbai", lat: 19.076, lng: 72.878 },
      { key: "bengaluru", name: "Bengaluru", lat: 12.972, lng: 77.595 },
    ],
  },
  invite: { h2: "Wherever the business is, start with one conversation.", lede: "Tell us where you want to take it. We meet in person where we can, and by video call everywhere else." },
} as const;
