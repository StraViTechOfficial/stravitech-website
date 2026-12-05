import type { Section } from "./insights/types";

/**
 * Privacy policy and Terms (docs/templates other-pages §8). Plain, readable, short sections.
 * Drafted for legal review before launch. Facts used: the site sets no cookies and loads no third-party
 * scripts or fonts; the contact form and WhatsApp are the only ways it collects personal data.
 */

export type LegalDoc = { slug: "privacy" | "terms"; title: string; meta: string; h1: string; lede: string; updated: string; sections: Section[] };

export const privacy: LegalDoc = {
  slug: "privacy",
  title: "Privacy Policy",
  meta: "How StraViTech collects, uses and protects the personal data you share through its website, contact form and WhatsApp, and the rights you have over it.",
  h1: "Privacy policy",
  lede: "What we collect when you contact us, why, how long we keep it and the rights you have over it.",
  updated: "2026-12-05",
  sections: [
    {
      id: "who",
      h2: "Who we are",
      blocks: [
        { p: "StraViTech (\"we\", \"us\") runs stravitech.com. For the personal data described here we are the data fiduciary under India's Digital Personal Data Protection Act, 2023, and the controller under the EU and UK General Data Protection Regulation where it applies." },
        { p: "Our office: S.no.125, Nashik–Pune Hwy, Sadgurunagar, Bhosari, Pimpri-Chinchwad, Maharashtra 411039, India. Email: contact@stravitech.com." },
      ],
    },
    {
      id: "collect",
      h2: "What we collect",
      blocks: [
        { p: "We collect only what you choose to give us when you get in touch:" },
        {
          list: [
            "Through the contact form: your name and phone number, and if you add them, your email, company, preferred time, the topic you want to discuss and anything you write in your message.",
            "Through WhatsApp, phone or email: your name, number or address, and the messages you send us.",
          ],
        },
        { p: "Browsing the website does not require you to give us any personal data. The site sets no cookies, runs no advertising or tracking scripts, and loads its fonts and images from our own server. Like every website, our hosting provider keeps short-lived technical logs, such as IP addresses and the pages requested, to keep the site secure and working." },
      ],
    },
    {
      id: "use",
      h2: "How we use it",
      blocks: [
        {
          list: [
            "To reply to you, confirm a time and hold the conversation you asked for.",
            "To prepare for that conversation and, if we work together, to plan and deliver the work.",
            "To keep a record of our correspondence with you.",
          ],
        },
        { p: "We do not sell your data, share it for advertising, or add you to a mailing list. Our legal basis is your consent when you contact us, and, if we go on to work together, the steps needed to enter into and carry out that agreement." },
      ],
    },
    {
      id: "share",
      h2: "Who we share it with",
      blocks: [
        { p: "Only with the services that help us run the website and reply to you, such as our hosting, email and form providers, under terms that let them use it only on our behalf. Messages you send on WhatsApp are also handled by WhatsApp under its own privacy policy." },
        { p: "Some of these providers may store data outside India. Where they do, we use providers that protect it to the standard Indian law requires, and for GDPR, with appropriate safeguards." },
        { p: "We disclose personal data to authorities only when the law requires it." },
      ],
    },
    {
      id: "keep",
      h2: "How long we keep it",
      blocks: [
        { p: "If we do not go on to work together, we delete your enquiry within 12 months of our last contact, or sooner if you ask. If we do work together, we keep the correspondence for as long as the engagement lasts and afterwards for as long as tax and accounting law requires." },
      ],
    },
    {
      id: "rights",
      h2: "Your rights",
      blocks: [
        { p: "You can ask us at any time to:" },
        {
          list: [
            "tell you what personal data we hold about you and how we use it;",
            "correct, complete or update it;",
            "delete it, and withdraw the consent you gave;",
            "nominate someone to exercise these rights for you, as the DPDP Act allows.",
          ],
        },
        { p: "Under the GDPR you may also object to processing, ask us to restrict it, and ask for a copy of your data in a portable form. Write to contact@stravitech.com; we reply within 30 days." },
      ],
    },
    {
      id: "security",
      h2: "Security",
      blocks: [{ p: "The website is served over an encrypted connection. Access to enquiries is limited to the people at StraViTech who need it to reply to you or to do the work." }],
    },
    {
      id: "grievance",
      h2: "Questions and complaints",
      blocks: [
        { p: "For any question or complaint about how we handle your data, write to contact@stravitech.com with the subject line \"Privacy\". If you are not satisfied with our reply, you may complain to the Data Protection Board of India, or, under the GDPR, to the data protection authority where you live." },
      ],
    },
    {
      id: "changes",
      h2: "Changes to this policy",
      blocks: [{ p: "If we change how we handle personal data, for example by adding analytics, we will update this page and the date at the top before the change takes effect." }],
    },
  ],
};

export const terms: LegalDoc = {
  slug: "terms",
  title: "Terms of Use",
  meta: "The terms for using stravitech.com: the site's content, links to other sites, liability and the law that applies.",
  h1: "Terms of use",
  lede: "The terms for using this website. Work we do for a client is covered by a separate written agreement.",
  updated: "2026-12-05",
  sections: [
    {
      id: "about",
      h2: "About these terms",
      blocks: [
        { p: "These terms apply to your use of stravitech.com, run by StraViTech, S.no.125, Nashik–Pune Hwy, Sadgurunagar, Bhosari, Pimpri-Chinchwad, Maharashtra 411039, India. By using the site you accept them." },
        { p: "Consulting, software or marketing work for a client is always set out in its own written agreement. Nothing on this website is an offer or forms a contract." },
      ],
    },
    {
      id: "content",
      h2: "The content of this site",
      blocks: [
        { p: "The text, drawings, design and code of this website belong to StraViTech. Client names, logos and screens belong to their owners and are shown with their permission. You may read, share links to and quote short passages from the site with credit; please ask us before reusing anything else." },
      ],
    },
    {
      id: "information",
      h2: "Information on the site",
      blocks: [
        { p: "We write the site and its guides with care, to explain how we work and to help readers think through decisions about their business. They are general information, not advice for your particular situation. Decisions about your business should be taken on advice that considers it in full." },
      ],
    },
    {
      id: "use",
      h2: "Using the site",
      blocks: [{ p: "Please do not misuse the site: do not try to break into it, disrupt it, copy it in bulk by automated means for purposes other than search indexing, or use the contact form to send unsolicited messages." }],
    },
    {
      id: "links",
      h2: "Links to other sites",
      blocks: [{ p: "Some links lead to other websites, such as WhatsApp or Google Maps. We do not control them and are not responsible for their content or their handling of your data." }],
    },
    {
      id: "liability",
      h2: "Liability",
      blocks: [{ p: "We work to keep the site accurate and available, but we cannot promise it will always be either. To the extent the law allows, we are not liable for loss arising from the use of this website. Nothing in these terms limits liability that cannot be limited by law." }],
    },
    {
      id: "law",
      h2: "Law and disputes",
      blocks: [{ p: "These terms are governed by the laws of India. The courts at Pune, Maharashtra have jurisdiction over any dispute about them." }],
    },
    {
      id: "changes",
      h2: "Changes and contact",
      blocks: [{ p: "We may update these terms; the date at the top shows the latest version. Questions are welcome at contact@stravitech.com." }],
    },
  ],
};
