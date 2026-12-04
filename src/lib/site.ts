/** Site-wide facts and navigation. One place; pages never hard-code these. */
export const site = {
  name: "StraViTech",
  tagline: "Scaling businesses through strategy, vision and technology.",
  url: "https://stravitech.com",
  phone: { href: "tel:+919665338508", label: "096653 38508" },
  email: "contact@stravitech.com",
  hours: "9 am to 5 pm IST",
  address: "S.no.125, Nashik–Pune Hwy, Sadgurunagar, Bhosari, Pimpri-Chinchwad, Maharashtra 411039",
  cta: { label: "Schedule a free consultation", href: "/contact/" },
  whatsapp: {
    label: "Message us on WhatsApp",
    href: "https://wa.me/919665338508?text=" + encodeURIComponent("Hi StraViTech, I'd like to schedule a free consultation about my business."),
  },
} as const;

export const nav = [
  { label: "Services", href: "/services/" },
  { label: "How we work", href: "/how-we-work/" },
  { label: "Case studies", href: "/case-studies/" },
  { label: "About us", href: "/about/" },
] as const;

export const footerServices = [
  { label: "Growth strategy consulting", href: "/services/growth-strategy-consulting/" },
  { label: "Organisational structure consulting", href: "/services/organisational-structure-consulting/" },
  { label: "Approval workflow system", href: "/services/approval-workflow-system/" },
  { label: "Custom software development", href: "/services/custom-software-development/" },
  { label: "Custom CRM development", href: "/services/custom-crm-development/" },
  { label: "Website design and development", href: "/services/website-design-development/" },
  { label: "All services", href: "/services/" },
] as const;

export const footerCompany = [
  { label: "How we work", href: "/how-we-work/" },
  { label: "Case studies", href: "/case-studies/" },
  { label: "About us", href: "/about/" },
  { label: "Insights", href: "/insights/" },
  { label: "Contact", href: "/contact/" },
] as const;

export const footerLocations = [
  { label: "Pune", href: "/locations/pune/" },
  { label: "Mumbai", href: "/locations/mumbai/" },
  { label: "Bengaluru", href: "/locations/bengaluru/" },
  { label: "All locations", href: "/locations/" },
] as const;
