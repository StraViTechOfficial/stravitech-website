import type { Service } from "./types";

export const googleProfile: Service = {
  slug: "google-business-profile",
  name: "Google Business Profile management",
  area: "presence",
  line: "A complete, current profile on Google Search and Maps.",
  topic: "our Google Business Profile",
  title: "Google Business Profile Management Services",
  meta: "Google Business Profile management services: accurate details, photos, posts and review replies on Search and Maps. Schedule a free consultation.",
  h1: ["A good first impression, on Search and Maps.", "Google Business Profile management."],
  lede: "We keep your company’s details, photos, services and replies in good order, where many buyers look first.",
  included: {
    h2: "What you get from profile management.",
    items: [
      ["Profile set-up", "Ownership, verification, categories and contact details."],
      ["Services and products", "Clear descriptions of what you offer, in buyer words."],
      ["Photos", "A current set, with guidance for taking good ones."],
      ["Posts", "Regular news, projects and offers."],
      ["Review replies", "Drafted in your company’s voice and sent with your approval."],
      ["Profile reporting", "Calls, direction requests and website visits from the profile."],
    ],
  },
  plan: {
    h2: "How your profile is put in order.",
    steps: [
      ["Tell us which locations you want to show.", "An honest view of where we can help."],
      ["Give us access to your current profile.", "A list of missing, old and conflicting details."],
      ["Confirm your services, hours and photos.", "A profile plan and posting calendar."],
      ["Approve the first posts and replies.", "A complete profile and a review request to share."],
      ["Send us news and photos from your work.", "Regular posts, replies and reports."],
    ],
  },
  connect: {
    h2: "From the map to your website.",
    text: "Interested buyers often visit your website next. These services help it confirm what your profile promises.",
    related: ["seo", "website-design-development", "digital-marketing"],
  },
  questions: {
    h2: "Google Business Profile, explained.",
    items: [
      ["What is a Google Business Profile (Google My Business)?", "A Google Business Profile is a free listing that shows a company on Google Search and Google Maps. It was previously called Google My Business. The listing can include the address, hours, phone number, services, photos, posts and customer reviews, and the business can manage these details itself."],
      ["How do you rank in the Google map results?", "Google says its local results are based mainly on relevance, distance and prominence. Complete and accurate details help Google match a profile to a search. Reviews, links and mentions can support prominence. Distance depends on the searcher, and Google decides the final order."],
      ["How much does Google Business Profile management cost?", "The cost of Google Business Profile management depends on the number of locations, the condition of the current profiles, how often you post and how many reviews need replies. The listing itself is free from Google. A free consultation gives you a clear estimate for the management work."],
      ["What does StraViTech’s profile management include?", "It includes set-up, service descriptions, photos, posts, review replies and regular reports. We also compare your details with other listings and correct differences. You approve replies and posts until you are comfortable with the voice."],
      ["How do reviews and posts strengthen the profile?", "Reviews tell buyers what it is like to work with you, and thoughtful replies show that you listen. Posts add recent projects and news. Together they give people more to judge than an address, and they help keep the profile current."],
      ["How do we get started with Google Business Profile management?", "Schedule a free consultation, then search for your company name on Google. Note anything that is old, missing or wrong. We will go through the profile together and agree what to update first."],
    ],
  },
  invite: { h2: "Welcome customers before they arrive.", lede: "Search for your company name, then tell us what you would like people to see." },
};

/** The opening: one month of searches near a tile and bathware showroom, and where its profile showed. Figures match profile/searches.ts. */
export const nearbySearches = {
  title: "How a month of nearby searches comes to the profile",
  note: "An example, for a tile and bathware showroom. Each hexagon is about 0.8 km across, shaded by the searches made there.",
  scale: "November · 9,840 searches within 8 km",
  legend: ["Fewer", "More searches"],
  showroom: "Showroom",
  rings: [3, 6],
  shown: "Searches where the profile showed",
  acted: "Calls, directions and website visits",
  key: ["Showed before", "Shows now"],
  actions: ["Calls", "Direction requests", "Website visits"],
  steps: [
    ["9,840", "searches nearby in a month", "People within 8 km searched for tiles, bathroom fittings and sanitaryware."],
    ["1,920", "searches where the profile showed", "It named one category, kept old opening hours and listed no services. 186 people called, asked for directions or visited the website."],
    ["4,310", "searches where it shows now", "Its services, hours and photos are complete, so Google has more to match. Google still decides where and in what order it shows."],
    ["412", "calls, direction requests and website visits", "168 calls, 131 direction requests and 113 website visits came from the profile in the month."],
  ],
} as const;

/** The second section: one week of the showroom's profile, Monday 7 to Sunday 13 December. */
export const profileAtWork = {
  h2: ["One profile,", "kept current week by week."],
  lede: "Here is one week of a tile and bathware showroom’s profile, early in December.",
  name: "Tile and bathware showroom",
  hours: {
    h3: "Holiday hours, set before the holiday.",
    text: "Christmas hours go up two weeks ahead, so no one drives to a closed door.",
    title: "Opening hours",
    week: [
      ["Mon – Sat", "10 am – 8:30 pm"],
      ["Sunday", "11 am – 6 pm"],
    ],
    special: "Special hours",
    days: [
      ["Fri 25 Dec", "Christmas", "11 am – 5 pm"],
      ["Thu 31 Dec", "New Year’s Eve", "10 am – 6 pm"],
    ],
    add: "Add date",
    preview: "As searchers see it on 25 Dec",
    status: ["Open", "Closes 5 pm"],
    note: "Holiday hours",
    old: "Closes 8:30 pm",
  },
  services: {
    h3: "Services in the words buyers use.",
    text: "Each service is named the way people search for it, not only the shop’s category.",
    category: ["Category", "Tile store"],
    title: "Services",
    items: ["Floor tiles", "Wall tiles", "Bathroom fittings", "Sanitaryware", "Kitchen sinks", "Outdoor anti-skid tiles"],
    count: ["0 listed", "6 listed"],
  },
  review: {
    h3: "Every review gets a reply.",
    text: "Replies are drafted in the showroom’s voice and sent once the owner approves.",
    who: "Interior contractor",
    when: "2 days ago",
    stars: 4,
    body: "Wide range and helpful staff. Delivery took two days longer than promised.",
    from: "Reply from the owner",
    reply: "Thank you. We’re sorry the delivery ran late; we now confirm dates when you order.",
    approve: ["Approve and send", "Replied · Tue 8 Dec"],
  },
  post: {
    h3: "Something new to see each week.",
    text: "A post with a photo shows the latest range, so the profile looks as active as the showroom.",
    title: "Updates",
    draft: "Scheduled · Thu 10 Dec",
    posts: [
      ["Thu 10 Dec", "Large-format marble-look tiles, 120 × 240 cm, now on display.", "Learn more"],
      ["Thu 3 Dec", "Rain shower sets from two new brands in the bath gallery.", "Learn more"],
      ["Thu 26 Nov", "Outdoor anti-skid tiles for terraces and ramps.", "Call now"],
    ],
    live: "Posted",
  },
} as const;

/** The third section: the six parts drawn as one profile, assembled as they are read. Figures match nearbySearches and profileAtWork. */
export const profileCard = {
  name: profileAtWork.name,
  verified: "Verified",
  rating: ["4.6", "238 reviews"],
  categories: "Tile store · Bathroom supply store",
  open: ["Open", "Closes 8:30 pm"],
  buttons: ["Call", "Directions", "Website"],
  address: ["Address", "Ground floor, Plot 14"],
  services: profileAtWork.services.items,
  photos: ["Photos", "28 by the owner · 61 by visitors"],
  post: profileAtWork.post.posts[0],
  review: { who: profileAtWork.review.who, body: profileAtWork.review.body, from: profileAtWork.review.from, reply: profileAtWork.review.reply, stars: profileAtWork.review.stars },
  replied: "238 of 238 replied",
  report: {
    title: "November, from the profile",
    figures: [
      ["Calls", "168"],
      ["Direction requests", "131"],
      ["Website visits", "113"],
    ],
    shown: ["Searches where it showed", "4,310"],
  },
} as const;
