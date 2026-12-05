import type { Service } from "./types";

export const website: Service = {
  slug: "website-design-development",
  name: "Website design and development",
  area: "presence",
  line: "A website that shows what your company can do today.",
  topic: "a new website",
  title: "Website Design and Development Company",
  meta: "Website design and development for established companies: clear content, careful design and fast pages. Schedule a free consultation.",
  h1: ["A website as good as your work.", "Website design and development."],
  lede: "We plan, write, design and build a site that helps buyers understand your company and take the next step.",
  included: {
    h2: "What you get from our website development.",
    items: [
      ["Page plan", "The pages your buyers need, in an order that makes sense to them."],
      ["Writing", "Clear words about your work, prepared with the people who know it."],
      ["Design", "A look drawn from your company, its products and its customers."],
      ["Development", "Fast pages that work well on phones and for every visitor."],
      ["Online store or catalogue", "Products, details and orders, where your business needs them."],
      ["Search foundations", "Titles, structure and data that search engines can read."],
    ],
  },
  plan: {
    h2: "How your website comes together.",
    steps: [
      ["Tell us what buyers should understand.", "An honest view of where we can help."],
      ["Share your products, projects and customer questions.", "Findings on your current site and your market."],
      ["Review the page plan and first design.", "An agreed structure, look and tone."],
      ["Check the words and facts on each page.", "A finished website and a short training session."],
      ["Tell us what visitors ask about.", "Regular reviews and improvements."],
    ],
  },
  proof: {
    h2: "On the web for our clients.",
    items: [
      { client: "krisha", text: "A company website, alongside the customer app and admin panel we built." },
      { client: "offertag", text: "A website where shoppers search deals from many stores." },
      { client: "dalal", text: "A property listing platform for buyers and tenants to browse." },
    ],
  },
  connect: {
    h2: "Help the right people reach your new site.",
    text: "A good website gives your marketing somewhere to lead. These services bring visitors to it and connect it to your work.",
    related: ["seo", "digital-marketing", "custom-software-development"],
  },
  questions: {
    h2: "Business websites, explained.",
    items: [
      ["What makes a good business website?", "A good business website explains what a company does, who it serves and how to get in touch, within a few moments. It loads quickly, works on every screen size and supports its claims with real projects or customers. It also answers the questions buyers ask before they make contact."],
      ["How much does a business website cost?", "The cost of a business website depends on the number of pages, the amount of writing and photography, and features such as a catalogue, store or customer login. Connecting it to other systems adds to the work. A free consultation gives you a clear estimate."],
      ["What’s included in a StraViTech website?", "A StraViTech website includes the page plan, writing, design, development and search foundations. We can add a catalogue, an online store or a customer portal. Before it goes live, your team learns how to update everyday content."],
      ["How does StraViTech build a website that shows the company at its real size?", "We look for the evidence first: your projects, products, people, equipment and long-standing customers. The design gives that evidence room, and the writing explains it plainly. We speak with your sales team too, because they know what reassures a serious buyer."],
      ["What changes when the website starts bringing enquiries?", "First conversations begin further along, because the buyer already understands what you do. Sales can share a page as the introduction. You can also see which products people read about, which helps you decide what to promote."],
      ["How do we get started with a new website?", "Schedule a free consultation and show us a project you are proud of. Then look at how your current website presents it. We will discuss what a buyer should see and which pages would make the most difference."],
    ],
  },
  invite: { h2: "Show your best work to your next customer.", lede: "Tell us about a project you are proud of. We will start with that." },
};

/** The opening: one month of an industrial testing laboratory's 2,400 visits, falling through the page outline to where each one leaves. Figures match website/visits.ts. */
export const monthOfVisits = {
  title: "How a month of visits reaches an enquiry",
  note: "An example, for an industrial testing laboratory, with the same 2,400 visits before and after. Each dot is one visit, resting where it left the site. Every site’s figures differ.",
  scale: "This month’s 2,400 visits",
  legend: ["Visit", "Enquiry"],
  /** name, what it shows today, what it shows once rewritten */
  bands: [
    ["First screen", "A slogan and a photo", "The tests, and who they are for"],
    ["Services", "A list of 64 tests", "A page for each test"],
    ["About", "The company’s history", "Accreditation, a sample report"],
    ["Contact", "A form with 12 fields", "A quote form with 3 fields"],
  ],
  tray: ["Enquiries", "Sent from the site", "Each one names its test"],
  left: "left",
  read: "Read past the first screen",
  enquiries: "Enquiries",
  /** the month's enquiries by test group */
  tests: [
    ["Metals", 17],
    ["Polymers", 12],
    ["Calibration", 9],
    ["Construction", 8],
  ],
  steps: [
    ["2,400", "visits this month", "Engineers and buyers arrive from search and from links. On today’s site, 1,560 leave on the first screen and 9 send an enquiry."],
    ["1,420", "visits read past the first screen", "The first screen names the tests and who they are for, and each test has its own page with its method and standard."],
    ["370", "visits reach the quote form", "Accreditation and a sample report answer a buyer’s questions, and the form asks only for the test, the material and the quantity."],
    ["46", "enquiries, each naming its test", "Sales knows what each buyer needs before the first call: metals, polymers, calibration or construction materials."],
  ],
} as const;

/** The second section: the laboratory's site at work for one buyer, a quality engineer with 12 steel samples to test. */
export const websiteAtWork = {
  h2: ["One buyer,", "from the first screen to a quote."],
  lede: "Here is one buyer, a quality engineer at an auto parts maker, with 12 steel samples to test.",
  first: {
    h3: "The first screen says what you do today.",
    text: "The tests, the accreditation and the industries served show before anyone scrolls.",
    brand: "Your laboratory",
    nav: ["Tests", "Industries", "Accreditation"],
    cta: "Request a quote",
    old: ["Quality you can trust", "Since 1998"],
    headline: "Materials testing and calibration, accredited to ISO/IEC 17025.",
    sub: "Results in 3 to 5 working days, for automotive, infrastructure and engineering firms.",
    /** test group, number of tests: 64 in all */
    groups: [
      ["Metals", "24 tests"],
      ["Polymers", "16 tests"],
      ["Calibration", "14 tests"],
      ["Construction", "10 tests"],
    ],
  },
  link: {
    h3: "Sales replies with a link.",
    text: "One page explains the test, so answering a buyer’s question takes a minute.",
    to: ["To", "Quality engineer, auto parts maker"],
    subject: ["Subject", "Re: Tensile testing, 12 samples"],
    body: "Here is how we test it, with the turnaround:",
    url: "yourlab.in/tests/tensile-testing",
    title: "Tensile testing of metals · ASTM E8, IS 1608",
    description: "Yield strength, tensile strength and elongation. Results in 3 working days.",
    send: "Send",
    sent: "Sent 10:42 am",
  },
  update: {
    h3: "Your team keeps it current.",
    text: "A new test goes on the site the day the laboratory can run it.",
    title: "New test",
    fields: [
      ["Name", "Salt spray test"],
      ["Standard", "ASTM B117"],
      ["Group", "Metals"],
    ],
    publish: ["Publish", "Published"],
    list: "Metals on the site",
    count: ["24 tests", "25 tests"],
    rows: [
      ["Tensile test", "ASTM E8"],
      ["Hardness test", "ASTM E18"],
    ],
    added: ["Salt spray test", "ASTM B117"],
    fresh: "New",
  },
  quote: {
    h3: "Every page ends in a next step.",
    text: "Three questions turn a reader into an enquiry, and sales receives it complete.",
    page: "Tensile testing of metals",
    title: "Request a quote",
    fields: [
      ["Test", "Tensile test"],
      ["Material", "Steel, grade E250"],
      ["Samples", "12"],
    ],
    send: "Request a quote",
    thanks: "Sent. We reply within one working day.",
    inbox: "Enquiries · today",
    /** test, details, from which page, time; the first arrives */
    rows: [
      ["Tensile test", "Steel E250 · 12 samples", "Tensile testing page", "10:58 am"],
      ["Calibration", "Pressure gauges · 30", "Calibration page", "9:41 am"],
      ["Hardness test", "Gear blanks · 8", "Hardness testing page", "9:05 am"],
    ],
  },
} as const;

/** The third section: the six parts drawn into one site map of the laboratory's site, layer by layer as each is read. Counts match websiteAtWork (65 tests after the salt spray test). */
export const siteMap = {
  domain: "yourlab.in",
  label: "Site map",
  addresses: "sitemap.xml · 79 addresses",
  /** title, what the page says, address, thumbnail */
  home: ["Home", "The tests, the accreditation and who they serve", "/"],
  /** each section: its page, then the pages under it */
  sections: [
    {
      id: "tests",
      page: ["Tests", "65 tests in four groups", "/tests"],
      pages: [
        ["Metals", "25 tests, from tensile to salt spray", "/tests/metals"],
        ["Polymers", "16 tests, from melt flow to ageing", "/tests/polymers"],
        ["Calibration", "14 kinds of instrument", "/tests/calibration"],
        ["Construction", "10 tests for concrete and soil", "/tests/civil"],
      ],
    },
    {
      id: "proof",
      page: ["Accreditation", "ISO/IEC 17025 and its scope", "/accreditation"],
      pages: [
        ["Sample reports", "One for each test group", "/sample-reports"],
        ["Equipment", "Machines and their capacities", "/equipment"],
        ["The laboratory", "Its people and its history", "/about"],
      ],
    },
    {
      id: "quote",
      page: ["Request a quote", "Test, material and quantity", "/quote"],
      pages: [
        ["Sending samples", "Packing, labels and address", "/quote/samples"],
        ["Turnaround", "Working days for each test", "/quote/turnaround"],
      ],
    },
  ],
  catalogue: ["Test catalogue", "65 tests, each with its page", "/tests/all"],
  filters: ["Material", "Standard", "Days"],
  checks: [
    ["1.3 s", "to load on a phone"],
    ["Every screen", "phone, tablet and desktop"],
    ["Every visitor", "keyboard and screen reader"],
  ],
} as const;
