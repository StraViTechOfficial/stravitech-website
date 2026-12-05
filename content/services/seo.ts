import type { Service } from "./types";

export const seo: Service = {
  slug: "seo",
  name: "SEO and AI search",
  area: "presence",
  line: "Pages and profiles that search engines and AI assistants can understand.",
  topic: "SEO and AI search",
  title: "SEO and AI Search Services",
  meta: "SEO services for Google and AI assistants: useful pages, sound structure and consistent company details. Schedule a free consultation.",
  h1: ["Easier to find when buyers search.", "SEO and AI search services."],
  lede: "We learn what your buyers ask, answer it clearly on your site and help search engines and AI assistants read it.",
  included: {
    h2: "What you get from our SEO services.",
    items: [
      ["Search research", "The words and questions buyers use, and what each one means."],
      ["Page improvements", "Clearer titles, headings, answers and links across your site."],
      ["New pages and guides", "Useful content for the searches your site does not yet answer."],
      ["Technical work", "Speed, structure and data that help search engines read every page."],
      ["AI search", "Facts and answers arranged so that AI assistants can quote them."],
      ["Search reporting", "Searches, visits and enquiries, with the next actions."],
    ],
  },
  plan: {
    h2: "How search visibility is built.",
    steps: [
      ["Tell us what buyers should find you for.", "An honest view of where we can help."],
      ["Give us access to your site and its data.", "Findings on content, structure and competitors."],
      ["Choose the services and searches that matter most.", "A search plan with clear priorities."],
      ["Check facts in new and improved pages.", "Published pages and technical improvements."],
      ["Share which enquiries were useful.", "Regular reports and the next set of pages."],
    ],
  },
  connect: {
    h2: "Search rewards a clear website and a complete profile.",
    text: "Search engines look at your whole presence. These services strengthen the parts they read.",
    related: ["website-design-development", "google-business-profile", "digital-marketing"],
  },
  questions: {
    h2: "SEO and AI search, explained.",
    items: [
      ["What is SEO?", "SEO is the practice of improving a website so that search engines can understand it and show it to people looking for related information. SEO stands for search engine optimisation. It includes useful content, clear page structure, technical quality and mentions from other trusted websites."],
      ["What is generative engine optimisation (GEO)?", "Generative engine optimisation is the practice of making information easy for AI search tools to find, understand and cite. It builds on SEO. Common steps include direct answers, clear facts, structured data and consistent company details across the web. Each AI tool chooses its own sources."],
      ["How do businesses get recommended by ChatGPT and other AI assistants?", "AI assistants draw on their training and, in many cases, on current web pages. A business is easier for them to mention when its website explains its services clearly and other trusted sites describe it in the same way. Reviews, directories and published projects can all help."],
      ["How much does SEO cost?", "The cost of SEO depends on the size and condition of the website, the number of services to cover, the competition for those searches and the amount of new content needed. Work usually continues over several months. A free consultation gives you a clear estimate."],
      ["What’s included in StraViTech’s SEO and AI search work?", "It includes search research, page improvements, new content, technical work and regular reports. For AI search, we also arrange your company facts and answers so they are simple to quote. You see each priority and the reason for it before work begins."],
      ["How does StraViTech make a business easier to find in Google and AI answers?", "We start with the questions buyers ask before choosing a supplier. Your experts give us the facts, and we turn them into clear pages. Then we improve the structure, speed and company details around those pages, so people and search tools can both rely on them."],
      ["How do we get started with SEO?", "Schedule a free consultation and tell us three things you would like buyers to find you for. Try searching for them before we speak. We will discuss what appears, why it might and what your site could add."],
    ],
  },
  invite: { h2: "Answer the questions your next customer is asking.", lede: "Tell us three things you would like to be found for." },
};

/** The opening: a cold-chain logistics company's positions for 24 searches over 26 weeks, drawn as a bump chart. Positions match seo/positions.ts. */
export const searchPositions = {
  title: "How a site’s positions move over 26 weeks of search work",
  note: "An illustration, not a client’s results, for a cold-chain logistics company. Search engines decide positions, which move every week, and no position can be promised.",
  scale: "24 searches, the site’s position each week",
  legend: ["One search", "Work under way"],
  pages: ["Page 1", "Page 2", "Page 3", "Not in the top 30"],
  short: ["Page 1", "Page 2", "Page 3", "Below 30"],
  week: "Week",
  /** where each kind of work goes live */
  marks: [
    [5, "14 pages improved"],
    [13, "8 new pages and guides"],
    [21, "Facts for AI answers"],
  ],
  marked: "pharma cold chain transport",
  first: "On the first page",
  none: "Not in the top 30",
  steps: [
    ["24", "searches buyers use", "Research finds what buyers type before choosing a cold-chain partner. Today the site is on the first page for 2, both with the company’s name."],
    ["14", "pages improved", "Each existing page gets a title, headings and answers that say what it offers, and its searches start to find it."],
    ["8", "new pages and guides", "Searches no page answered get one of their own, from pharma transport at 2 to 8 °C to blast freezing."],
    ["11", "searches on the first page by week 26", "Two guides are still outside the top 30. The report follows visits and enquiries as well as positions, and sets the next pages."],
  ],
} as const;

/** The second section: the work behind one search, pharma cold chain transport, in four scenes. */
export const seoAtWork = {
  h2: ["One search,", "answered properly."],
  lede: "Here is one search, pharma cold chain transport, from the research that found it to the report that follows it.",
  research: {
    h3: "Found for what you do, as well as your name.",
    text: "Research lists the searches buyers make and decides which page should answer each one.",
    title: "Search research",
    cols: ["Search", "The buyer wants", "Answered by"],
    /** search, intent, page; the page fills in */
    rows: [
      ["pharma cold chain transport", "To hire", "New: Pharma transport"],
      ["cold chain logistics company", "To compare", "Home"],
      ["GDP compliant pharma logistics", "To compare", "New: GDP handling"],
      ["cold chain audit checklist", "To learn", "New guide"],
      ["reefer truck on hire", "To hire", "Fleet"],
    ],
    marked: 0,
  },
  page: {
    h3: "Each service has a page of its own.",
    text: "One long services page becomes a page for each service, written around what its buyers ask.",
    before: "Services",
    list: ["Pharma", "Frozen food", "Dairy", "Cold storage", "Reefer trucks", "Packaging"],
    title: "Pharma cold chain transport",
    headings: ["Temperature held at 2 to 8 °C", "GDP-compliant handling and records", "Live temperature data for every trip", "Questions buyers ask"],
  },
  ai: {
    h3: "AI assistants can quote you.",
    text: "Plain facts and direct answers make the page easy for an assistant to read and cite.",
    question: "Which cold chain companies move vaccines at 2 to 8 °C?",
    answer: "Specialist cold chain carriers use refrigerated trucks with temperature logging. One such company describes 2 to 8 °C transport with GDP-compliant handling and live temperature data for each trip.",
    source: "yourcompany.in · Pharma cold chain transport",
    facts: [
      ["Temperature", "2 to 8 °C"],
      ["Standard", "GDP"],
      ["Data", "Live, every trip"],
    ],
  },
  report: {
    h3: "Reports follow each search to enquiries.",
    text: "Each report shows which searches brought visits and enquiries, and what to do next.",
    title: "Report · weeks 23 to 26",
    cols: ["Search", "Position", "Visits", "Enquiries"],
    /** search, position, visits, enquiries */
    rows: [
      ["pharma cold chain transport", "4", "118", "6"],
      ["cold chain logistics company", "3", "164", "4"],
      ["temperature controlled transport", "5", "92", "3"],
      ["reefer truck on hire", "6", "71", "2"],
    ],
    next: ["Next", "Add a guide on temperature data for audits"],
  },
} as const;

/** The third section: one search result for pharma cold chain transport, drawn and labelled part by part as each part is read. */
export const searchResult = {
  query: "pharma cold chain transport",
  ai: {
    label: "AI answer",
    text: "Pharma cold chain transport keeps medicines at 2 to 8 °C from the plant to the pharmacy, using refrigerated trucks and live temperature data.",
    source: "yourcompany.in",
  },
  site: "Your company",
  path: ["yourcompany.in", "services", "pharma-cold-chain"],
  title: "Pharma cold chain transport at 2 to 8 °C, GDP compliant",
  description: "Refrigerated trucks with live temperature data for every trip. GDP-compliant handling, records ready for audits.",
  links: ["Temperature monitoring", "Guide: choosing a cold chain partner", "Request a quote"],
  speed: ["1.4 s on a phone", "Structured data read"],
  period: "Weeks 23 to 26",
  report: [
    ["Shown", "1,240"],
    ["Visits", "118"],
    ["Enquiries", "6"],
  ],
  /** each part's label beside the drawing, in the order of the six parts */
  labels: ["The search buyers make", "Title and description", "A guide and its links", "Address, speed and data", "Quoted in the AI answer", "Followed to enquiries"],
} as const;
