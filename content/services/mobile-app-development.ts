import type { Service } from "./types";

export const mobileApps: Service = {
  slug: "mobile-app-development",
  name: "Mobile app development",
  area: "operations",
  line: "Apps for customers and field teams, connected to your systems.",
  topic: "a mobile app",
  title: "Mobile App Development Company",
  meta: "Mobile app development for customers and field teams, connected to the systems your office already uses. Schedule a free consultation.",
  h1: ["Your business, in the right hands.", "Mobile app development."],
  lede: "Give customers and field teams the few things they need on a phone, connected to the records in your office.",
  included: {
    h2: "What you get from mobile app development.",
    items: [
      ["Customer apps", "Orders, service requests, documents and updates in one place."],
      ["Team apps", "Visits, tasks, reports and approvals for people away from a desk."],
      ["Admin panel", "The office view, where requests are assigned and followed."],
      ["Notifications", "A message when something changes or needs a reply."],
      ["Connection to your systems", "The app and the office work from the same records."],
      ["Store release", "Preparation and submission to the app stores."],
    ],
  },
  plan: {
    h2: "How your app reaches people’s phones.",
    steps: [
      ["Tell us who the app is for.", "An honest view of where we can help."],
      ["Let us see the work where it happens.", "A short list of what the app must do well."],
      ["Try the screens on your own phone.", "Agreed designs and a release plan."],
      ["Test with a small group of users.", "The released app, its admin panel and training."],
      ["Share what users ask for next.", "Regular reviews and improvements."],
    ],
  },
  proof: {
    h2: "Apps already doing the job.",
    items: [
      { client: "krisha", text: "Customers choose the machine, describe the problem and add photos. They see each step until the job closes, then rate the visit." },
      { client: "dalal", text: "Property listings on a platform and in an app." },
    ],
  },
  connect: {
    h2: "An app is one door into a larger system.",
    text: "Most of the work behind a useful app happens in the office. These services build that side.",
    related: ["custom-software-development", "operations-management-system", "website-design-development"],
  },
  questions: {
    h2: "Business apps, explained.",
    items: [
      ["What can a business app do for a company?", "A business app lets customers or staff complete common tasks on a phone. Customers can place orders, raise service requests and check progress. Staff can see their schedule, record visits and approve requests. The greatest benefit comes when the app shares records with the company’s other systems."],
      ["How much does it cost to develop a business app?", "The cost of developing a business app depends on the number of user types, the features each one needs, the phones it must support and the systems it connects to. An app for one clear task takes less work to build. A free consultation gives you a clear estimate."],
      ["What kinds of apps does StraViTech build?", "We build apps for customers and apps for teams. Customer apps handle service requests, orders and listings. Team apps handle visits, tasks, reports and approvals. Each one comes with an admin panel, so the office can manage what happens on the phones."],
      ["How does StraViTech build apps that connect with our existing systems?", "We first look at where your customer, product and job records live today. Then we plan how the app will read and update them, so nobody has to copy details across. If a system has no way to connect, we show you the practical options before design begins."],
      ["What changes when staff and customers have the app?", "Fewer questions need a phone call. Customers can see progress for themselves, field teams finish their reports before leaving the site and the office knows what is happening as it happens. The record of each job is complete on the day."],
      ["How do we get started with mobile app development?", "Schedule a free consultation and tell us who would open the app and what they would want to finish in a minute. That one task usually becomes the first release. We will discuss what it needs from your current systems."],
    ],
  },
  invite: { h2: "Put your service within a customer’s reach.", lede: "Tell us who the app is for and what they should be able to do with it." },
};

/** The opening: one working day of an air-conditioning service company, by the quarter hour. Figures match mobile/day.ts. */
export const dayOfService = {
  title: "How a day of service moves into the app",
  note: "An example, for an air-conditioning service company with 24 technicians and 96 visits a day. Each band is one kind of work, as it happens through the day.",
  scale: "One working day",
  above: "By phone and after hours",
  below: "In the app",
  close: "End of the working day",
  bands: {
    customers: ["Customers call to ask", "Customers check the app"],
    technicians: ["Technicians call for the next visit", "Next visit sent to the technician"],
    enquiries: ["New enquiries by phone"],
    reports: ["Reports written up at night", "Reports filed on site"],
  },
  calls: "Calls to the office",
  late: "Reports after 6 pm",
  steps: [
    ["178", "calls to the office in a day", "92 customers asking for an update, 72 technicians asking where to go next, 14 new enquiries. Then 96 reports are written up at night."],
    ["92", "customers who see it for themselves", "Each request shows its current step, from assigned to done, so no one calls to ask."],
    ["72", "next visits sent to the technician", "The office assigns them in the admin panel. Each arrives with the address and the unit’s history."],
    ["96", "reports filed on site, with photos", "Before the technician leaves. The office sees each visit close, and the day ends at six."],
  ],
} as const;

/** The second section: one service request, SR-3184, from a dental clinic, through a day's work. Times match across the four cards. */
export const appAtWork = {
  h2: ["The work, done", "where it happens."],
  lede: "Here is one request from a dental clinic, from the moment its air conditioner stops cooling to the report.",
  raise: {
    h3: "Ask for a visit in a minute.",
    text: "The clinic picks the unit from its own list, adds a photo and sends the request.",
    title: "Your units",
    units: [
      ["Reception", "Split AC, 2 ton", "Serviced 14 Aug"],
      ["Treatment room 1", "Split AC, 1.5 ton", "Serviced 14 Aug"],
      ["Treatment room 2", "Split AC, 1.5 ton", "Serviced 14 Aug"],
      ["Records room", "Window AC, 1 ton", "Serviced 2 Sep"],
    ],
    /** the unit the request is for */
    pick: 2,
    problem: ["Problem", "Not cooling"],
    photo: "Photo, 1",
    send: "Send request",
    sent: ["SR-3184 raised", "9:12 am"],
  },
  assign: {
    h3: "The visit finds the technician.",
    text: "The office assigns it, and it appears in the technician’s day with the unit’s history.",
    title: "Today · Technician 2",
    visits: [
      ["9:00", "Bank branch", "Service under contract", "Done"],
      ["11:00", "Office, 4th floor", "Water leak", "Done"],
      ["1:30", "Dental clinic", "Not cooling · Treatment room 2", "New"],
      ["4:00", "Restaurant", "Noisy outdoor unit", ""],
    ],
    /** the visit that arrives */
    added: 2,
    history: "Last visit 14 Aug · filter cleaned",
    from: "Assigned by the office, 9:20 am",
  },
  track: {
    h3: "The customer sees where it is.",
    text: "Each step shows as it happens, so no one has to call and ask.",
    id: "SR-3184",
    unit: "Treatment room 2 · Not cooling",
    steps: [
      ["Raised", "9:12 am"],
      ["Assigned", "9:20 am"],
      ["On the way", "1:05 pm"],
      ["At site", "1:30 pm"],
      ["Done", "2:40 pm"],
    ],
    /** what the request says at each step; the last is the finished state */
    now: ["Request received", "Technician 2 will visit at 1:30 pm", "Technician 2 is on the way", "Technician 2 is at your site", "Done. Your report is ready."],
  },
  report: {
    h3: "The report is filed on site.",
    text: "Checks, photos and the clinic’s sign-off go in before the technician leaves.",
    title: "Service report",
    id: "SR-3184",
    checks: [
      ["Filters cleaned", ""],
      ["Gas topped up", "600 g"],
      ["Drain line cleared", ""],
      ["Air at the vent", "12 °C"],
    ],
    photos: ["Before", "After"],
    sign: "Signed by the clinic",
    filed: ["Filed 2:38 pm", "Sent to the clinic and the office"],
  },
} as const;

/** The third section: the six parts around one shared record, lit as each is read. One moment, 2:40 pm, as SR-3184 closes. */
export const appSystem = {
  record: {
    title: "Shared records",
    rows: [
      ["Customers", "260"],
      ["Units", "1,140"],
      ["Visits today", "96"],
    ],
  },
  customer: {
    title: "Customer app",
    rows: [
      ["SR-3184", "Done"],
      ["Your units", "4"],
      ["Reorder", "Filters"],
    ],
  },
  team: {
    title: "Team app",
    rows: [
      ["1:30 pm", "Report filed"],
      ["4:00 pm", "Restaurant"],
      ["Visits today", "4"],
    ],
  },
  admin: {
    title: "Admin panel",
    rows: [
      ["Open requests", "31"],
      ["To assign", "3"],
      ["On site now", "18 of 24"],
      ["SR-3184", "Closed"],
    ],
  },
  /** one message to each app, as the request closes */
  notes: {
    customer: "Your report is ready",
    team: "Next visit, 4:00 pm",
    admin: "Report filed, SR-3184",
  },
  systems: [
    ["Accounting", "Invoice INV-7731"],
    ["Stock", "Gas, 600 g used"],
  ],
  stores: [
    ["App Store", "Version 1.0"],
    ["Google Play", "Version 1.0"],
  ],
  live: "Live",
} as const;
