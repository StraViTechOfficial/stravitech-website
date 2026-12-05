/**
 * Contact and Thank you: final words (docs/templates/other-pages.md §4–5, docs/cta-system.md §3).
 * The form is a prototype: it checks the two required fields and opens the thank-you page; nothing is sent yet.
 */

export const contact = {
  title: "Schedule a Free Consultation",
  meta: "Schedule a free consultation with StraViTech. Pick a time that suits you, tell us where your business is going, and we confirm within 24 hours.",
  h1: ["Schedule a free consultation.", "Tell us where the business is going."],
  lede: "Pick a time that suits you. We confirm within 24 hours.",
  next: {
    h2: "What happens next",
    steps: [
      "We confirm your call time within 24 hours.",
      "A free conversation about your business and where it is going.",
      "If it makes sense to continue, we suggest the next step. If not, you still leave with a clearer view.",
    ],
  },
  clients: "Systems we built run every day at Krisha Mechatronics, Marriotz, Sara Optics and Offertag.",
  ways: {
    h2: "Other ways to reach us",
    whatsapp: "Message us on WhatsApp",
    whatsappLine: "The same 24-hour reply.",
    maps: "Open in Google Maps",
  },
  form: {
    label: "Schedule your call",
    required: "Required",
    fields: {
      name: "Name",
      phone: "Phone or WhatsApp",
      phoneHint: "With country code, for example +91 98765 43210",
      email: "Email",
      company: "Company",
      time: "Preferred time for the call",
      timeHint: "For example, Tuesday afternoon",
      topic: "What would you like to talk about?",
      whatsapp: "I prefer WhatsApp",
    },
    topicPrefill: (topic: string) => `I'd like to talk about ${topic}.`,
    errors: {
      summary: "Two details are needed before we can schedule your call.",
      name: "Enter your name.",
      phone: "Enter a phone number with its country code.",
    },
    submit: "Schedule my call",
    privacy: "We use your details only to arrange this call.",
    privacyLink: "Privacy policy",
  },
} as const;

export const thankYou = {
  title: "Thank You",
  h1: ["Thank you.", "We'll confirm your call within 24 hours."],
  sooner: "Prefer to talk sooner?",
  wait: {
    h2: "While you wait",
    links: [
      ["How we work", "/how-we-work/", "The four areas and the five stages behind every plan"],
      ["Services", "/services/", "Sixteen services, grouped by area"],
      ["About us", "/about/", "Who we are and what we believe"],
    ],
  },
} as const;
