import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieNotice from "@/components/CookieNotice";
import Clarity from "@/components/Clarity";
import WhatsAppButton from "@/components/WhatsAppButton";
import { site } from "@/lib/site";

const fraunces = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "MorningEdge Systems | AI Integration, AI Adoption and ERP in Nigeria",
    template: "%s | MorningEdge Systems",
  },
  description:
    "AI integration, AI adoption and enterprise AI systems for Nigerian businesses. We train your staff on Microsoft 365 Copilot, build AI agents and workflow automation, and implement ERPNext. Lagos, from five staff upwards.",
  keywords: [
    "business operations Nigeria",
    "ERPNext implementation Lagos",
    "Microsoft 365 Copilot training",
    "AI integration",
    "AI integration Nigeria",
    "AI adoption",
    "AI adoption Nigeria",
    "enterprise AI",
    "enterprise AI Nigeria",
    "AI systems",
    "AI agents Nigeria",
    "workflow automation Lagos",
    "RAG",
    "AI consulting Lagos",
    "AI enablement",
    "enterprise resource planning Nigeria",
    "operations consulting Lagos",
    "MorningEdge",
    "MorningEdge Systems",
  ],
  authors: [{ name: "Olamilekan E. Wealth", url: site.url }],
  creator: site.legalName,
  openGraph: {
    title: "MorningEdge Systems | Make More. Waste Less. Compete Better.",
    description:
      "We help businesses increase revenue capacity, cut operating costs and get more from their people, through AI, automation and business systems.",
    siteName: "MorningEdge Systems",
    url: site.url,
    type: "website",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: "MorningEdge Systems | Make More. Waste Less. Compete Better.",
    description:
      "AI, automation and business systems that help businesses make more, waste less and compete better.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  alternates: { canonical: site.url },
  // Paste the code from Google Search Console / Bing Webmaster Tools into these env vars.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "MorningEdge Systems",
  alternateName: "MorningEdge",
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/logo.png`,
  description:
    "Business performance firm in Lagos, Nigeria. AI adoption training, AI integration and workflow automation, CRM and ERPNext implementation.",
  email: site.email,
  telephone: site.phone,
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
  founder: { "@type": "Person", name: "Olamilekan E. Wealth" },
  foundingDate: "2022",
  areaServed: { "@type": "Country", name: "Nigeria" },
  knowsAbout: [
    "AI integration",
    "AI adoption",
    "Enterprise AI",
    "AI agents",
    "Workflow automation",
    "Retrieval-augmented generation (RAG)",
    "Microsoft 365 Copilot",
    "ERPNext",
    "Enterprise resource planning",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI adoption training (Microsoft 365 Copilot)", url: `${site.url}/ai-edge` } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI integration: agents and workflow automation", url: `${site.url}/operations-core/ai-integration` } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Native AI builds on your own documents (RAG)", url: `${site.url}/operations-core/ai-integration` } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "ERPNext implementation", url: `${site.url}/operations-core/erp` } },
    ],
  },
  sameAs: [site.linkedin, site.facebook, site.instagram],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* Dark is the house theme. Apply a saved light choice before first paint.
            Sets a data attribute React does not render, so hydration is unaffected. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var s=localStorage.getItem('me-theme');document.documentElement.setAttribute('data-theme',s==='light'?'light':'dark');}catch(e){}})();",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <CookieNotice />
        <Clarity />
      </body>
    </html>
  );
}
