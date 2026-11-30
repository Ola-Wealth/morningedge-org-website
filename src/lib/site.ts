export const site = {
  name: "MorningEdge Systems",
  legalName: "MorningEdge Dynamic Systems Limited",
  rc: "RC 9652432",
  url: "https://www.morningedgesystems.com",
  email: "hello@morningedgesystems.com",
  phone: "+234 915 782 9728",
  phoneHref: "tel:+2349157829728",
  whatsapp: "2349157829728",
  whatsappDisplay: "0915 782 9728",
  whatsappMessage:
    "Hello MorningEdge, I found you through your website. I'd like to talk about how you can help my business.\n\nMy name:\nCompany:\nWhat I need help with:",
  location: "Lagos, Nigeria",
  registeredOffice: "1, Epic Place, Lekki-Epe Expressway, Epe, Lagos State",
  cohortUrl: "https://aiedge.morningedgesystems.com",
  linkedin: "https://www.linkedin.com/company/morningedgesystems",
  facebook: "https://www.facebook.com/morningedgesystems",
  instagram: "https://www.instagram.com/morningedgesystems",
  brandLine: "Make More. Waste Less. Compete Better.",
  conviction: "Execution is not an accident. It is architecture.",
  founded: "Founded 2022. Incorporated as MorningEdge Dynamic Systems Limited in 2026.",
};

/** WhatsApp link with the templated opening message filled in. */
export const whatsappHref = (text: string = site.whatsappMessage) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const socials = [
  { label: "LinkedIn", href: site.linkedin },
  { label: "Facebook", href: site.facebook },
  { label: "Instagram", href: site.instagram },
] as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
];

/** Where "Book a Consultation" goes, everywhere on the site. */
export const cta = { href: "/contact", label: "Book a Consultation" };
