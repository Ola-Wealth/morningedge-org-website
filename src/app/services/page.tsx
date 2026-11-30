import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import Faq from "@/components/Faq";
import { Container, ButtonLink } from "@/components/primitives";
import { h2, serif, textLink, CtaBand } from "@/components/blocks";
import { site, cta } from "@/lib/site";

const TITLE = "Business AI, Automation and ERPNext Services in Nigeria";
const DESCRIPTION =
  "AI adoption training on Microsoft 365 Copilot, AI agents and workflow automation, CRM, ERPNext implementation and custom AI builds for Nigerian businesses. Diagnosed first, measured after.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${site.url}/services` },
  openGraph: { title: `${TITLE} | MorningEdge Systems`, description: DESCRIPTION, url: `${site.url}/services` },
};

const revenue = [
  ["AI-powered sales automation", "Automates repetitive sales tasks and keeps follow-up on time."],
  ["CRM implementation", "Puts customers, pipeline and relationships in one place."],
  ["Workflow automation", "Connects processes and removes manual hand-offs."],
  ["AI-powered customer service", "Answers and routes customer enquiries faster, with a person in charge."],
  ["Custom software development", "Builds the application your business needs when nothing on the market fits."],
] as const;

const operations = [
  "ERPNext implementation and configuration",
  "Finance and accounting processes",
  "Inventory and procurement",
  "Sales and customer management",
  "Business process automation",
  "Management reporting",
];

const workforce = [
  "Microsoft 365 Copilot training",
  "Company-wide AI training and enablement",
  "Department programmes: Finance and Internal Audit, HR, Product, Brand and Communications, Sales",
  "Executive AI workshops (The Boardroom Edge)",
  "AI readiness and adoption consulting",
  "AI governance and responsible use, including NDPA",
];

const custom = [
  "Internal knowledge assistants that answer with sources attached",
  "Document capture and processing",
  "Automated reporting",
  "AI-powered business applications",
  "Integrations between the systems you already run",
];

const steps = [
  { n: "1", t: "Diagnose", d: "We study how the business runs, find where time and money leak, and record a baseline." },
  { n: "2", t: "Build", d: "We configure or build what the business needs, around how your people already work." },
  { n: "3", t: "Adopt", d: "We train the teams who will use it, inside their real work." },
  { n: "4", t: "Measure", d: "We track usage against the baseline at day 30, 60 and 90, and adjust." },
];

const faqs = [
  {
    q: "What size of business do you work with?",
    a: "From about five staff upwards. Small firms usually start with automation or Copilot training. Groups of 50 to 500 staff usually come to us for ERP. The work decides the fit.",
  },
  { q: "Do we need to be using AI already?", a: "No. Most of our clients start with tools they already own and have never opened." },
  {
    q: "Can you work with the software we already have?",
    a: "Yes. We start from what is in place and connect to it where we can. We recommend replacing a system only when the diagnostic shows it costs more to keep.",
  },
  {
    q: "Do you train entire organisations on Microsoft Copilot?",
    a: "Yes, company-wide or one department at a time, with programmes for each function.",
  },
  {
    q: "Can you implement ERPNext for our business?",
    a: "Yes. We configure it for Nigerian tax and reporting, migrate your data and train your teams. You own the system.",
  },
  {
    q: "How do you decide what we need?",
    a: "Through the diagnostic. We study how the business runs, show you where the losses are, and recommend the work that pays back first.",
  },
  {
    q: "How do you measure success?",
    a: "We record a baseline before delivery, write a usage target into the contract, and measure it at day 30, 60 and 90.",
  },
  {
    q: "Do you provide ongoing support?",
    a: "Yes. Support and running are priced inside the build from the start, so you know the full cost before you sign.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "MorningEdge Systems services",
  itemListElement: [
    "Revenue Growth & Business Automation",
    "Operational Efficiency & Business Systems",
    "Workforce Productivity & Enterprise AI",
    "Custom AI builds",
  ].map((name, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name,
      provider: { "@type": "ProfessionalService", name: site.name, url: site.url },
      areaServed: { "@type": "Country", name: "Nigeria" },
    },
  })),
};

/** Bulleted list with a gold check, used inside each service band. */
function Checks({ items }: { items: readonly string[] }) {
  return (
    <ul className="border-t border-(--line)">
      {items.map((it) => (
        <li key={it} className="flex gap-4 border-b border-(--line) py-4 text-[15.5px] leading-relaxed text-(--ink)">
          <Check size={17} strokeWidth={1.75} className="mt-1 flex-shrink-0 text-(--gold)" aria-hidden="true" />
          {it}
        </li>
      ))}
    </ul>
  );
}

/** "Who needs this" plus the two actions that close every service band. */
function BandFoot({
  who,
  action,
  more,
}: {
  who: string;
  action: string;
  more: { href: string; label: string };
}) {
  return (
    <Reveal>
      <div className="mt-12 grid grid-cols-1 gap-8 border-t border-(--gold)/40 pt-8 md:grid-cols-12">
        <p className="text-[15.5px] leading-relaxed text-(--ink-soft) md:col-span-7">
          <span className="text-(--ink)">Who needs this: </span>
          {who}
        </p>
        <div className="flex flex-wrap items-center gap-6 md:col-span-5 md:justify-end">
          <ButtonLink href={cta.href}>
            {action} <ArrowRight size={16} />
          </ButtonLink>
          <Link href={more.href} className={textLink}>
            {more.label} <ArrowRight size={15} className="text-(--gold)" />
          </Link>
        </div>
      </div>
    </Reveal>
  );
}

/** Number, category name and headline at the top of each service band. */
function BandHead({ n, kicker, title, children }: { n: string; kicker: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <p className="flex items-baseline gap-4 text-sm text-(--ink-faint)">
        <span className="tabular-nums text-(--gold)" style={serif}>{n}</span>
        {kicker}
      </p>
      <h2 className={`${h2} mt-5 max-w-3xl`}>{title}</h2>
      <div className="measure mt-7 flex flex-col gap-5 text-[16.5px] leading-relaxed text-(--ink-soft)">{children}</div>
    </Reveal>
  );
}

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />

      <PageHero
        title="The right technology, applied to the right business problem."
        lead="Every business has room to improve how it wins revenue, controls cost and gets work done. We bring AI, automation, business systems and staff training to the problems that matter most in yours."
        image="/pictures/training-workshop.jpg"
        alt="Participants working on laptops during a MorningEdge workshop"
        imagePosition="object-[center_35%]"
        primary={cta}
        secondary={{ href: "#revenue", label: "Start with the services" }}
      />

      {/* Jump links to each band */}
      <nav aria-label="Services on this page" className="border-b border-(--line)">
        <Container className="flex flex-wrap gap-x-8 gap-y-3 py-6 text-sm">
          {[
            ["#revenue", "Revenue Growth"],
            ["#operations", "Operations & Systems"],
            ["#workforce", "Workforce & Enterprise AI"],
            ["#custom", "Custom AI builds"],
            ["#approach", "How we deliver"],
            ["#faq", "Questions"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="text-(--ink-soft) transition-colors hover:text-(--gold)">
              {label}
            </a>
          ))}
        </Container>
      </nav>

      {/* ── 01 REVENUE ── */}
      <section id="revenue" className="scroll-mt-24 border-b border-(--line)">
        <Container className="py-24 lg:py-32">
          <BandHead n="01" kicker="Revenue Growth & Business Automation" title="Turn more of your opportunities into revenue.">
            <p>
              We help businesses win and keep more customers by tightening the sales process and automating
              the work around it.
            </p>
          </BandHead>
          <Reveal className="mt-14">
            <dl className="border-t border-(--gold)/40">
              {revenue.map(([name, body]) => (
                <div key={name} className="grid grid-cols-1 gap-2 border-b border-(--line) py-6 md:grid-cols-12 md:gap-8">
                  <dt className="text-[1.25rem] leading-snug text-(--ink) md:col-span-5" style={serif}>{name}</dt>
                  <dd className="text-[15.5px] leading-relaxed text-(--ink-soft) md:col-span-7">{body}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <BandFoot
            who="businesses losing enquiries, chasing follow-up by memory, or running sales out of spreadsheets and WhatsApp."
            action="Discuss your business challenge"
            more={{ href: "/operations-core/ai-integration", label: "Read more: AI Integration" }}
          />
        </Container>
      </section>

      {/* ── 02 OPERATIONS ── */}
      <section id="operations" className="scroll-mt-24 border-b border-(--line) bg-(--ground-2)">
        <Container className="py-24 lg:py-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <BandHead n="02" kicker="Operational Efficiency & Business Systems" title="Bring your operations under control.">
                <p>
                  As a business grows, running finance, stock, purchasing and sales on separate tools gets
                  harder every month. We put the operation on one system, so the numbers are visible,
                  accountable and in one place.
                </p>
                <p>
                  We build on <span className="text-(--ink)">ERPNext</span>, an open-source ERP. You own the
                  system and pay for the work, with no licence fee. We configure it for naira, VAT, WHT, FIRS
                  reporting, multi-entity consolidation and NDPA. Our lead is ERPNext-certified.
                </p>
              </BandHead>
            </div>
            <Reveal delay={80} className="lg:col-span-5 lg:pt-16">
              <Checks items={operations} />
            </Reveal>
          </div>
          <BandFoot
            who="growing companies and groups where information is scattered and nobody can say what the business made last month without a meeting."
            action="Talk about centralising your operations"
            more={{ href: "/operations-core/erp", label: "Read more: ERP" }}
          />
        </Container>
      </section>

      {/* ── 03 WORKFORCE ── */}
      <section id="workforce" className="scroll-mt-24 border-b border-(--line)">
        <Container className="py-24 lg:py-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <BandHead n="03" kicker="Workforce Productivity & Enterprise AI" title="Get more from the people you already employ.">
                <p>
                  Your staff spend hours on documents, reports, analysis, email and routine administration.
                  Most companies already pay for Microsoft 365 Copilot and its AI tools sit unused. We train
                  your people to use them in Outlook, Excel, Word, Teams and SharePoint, on their own work.
                </p>
                <p>
                  Every engagement starts with <span className="text-(--ink)">The Room</span>, a free session
                  for your leadership or one department.
                </p>
              </BandHead>
              <Reveal delay={60} className="mt-12">
                <div className="photo-frame aspect-[16/10]">
                  <Image
                    src="/pictures/training-stage.jpg"
                    alt="Olamilekan E. Wealth leading a corporate AI training session"
                    fill
                    className="object-cover object-[center_30%]"
                    sizes="(max-width: 1024px) 100vw, 55vw"
                  />
                </div>
              </Reveal>
            </div>
            <Reveal delay={80} className="lg:col-span-5 lg:pt-16">
              <Checks items={workforce} />
            </Reveal>
          </div>
          <BandFoot
            who="companies that want more output per head, more value from their Microsoft 365 licence, and AI skills inside the business."
            action="Book corporate AI training"
            more={{ href: "/ai-edge", label: "Read more: The AI Edge" }}
          />
        </Container>
      </section>

      {/* ── CUSTOM AI BUILDS ── */}
      <section id="custom" className="scroll-mt-24 border-b border-(--line) bg-(--ground-2)">
        <Container className="py-24 lg:py-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <BandHead n="+" kicker="Custom AI builds" title="A problem off-the-shelf software can't solve?">
                <p>
                  We design and build AI applications on your own documents, policies and records, kept inside
                  your environment under your own governance.
                </p>
                <p className="text-(--ink-faint)">Available within any of the three areas above.</p>
              </BandHead>
            </div>
            <Reveal delay={80} className="lg:col-span-6 lg:pt-16">
              <Checks items={custom} />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── HOW WE DELIVER ── */}
      <section id="approach" className="scroll-mt-24 border-b border-(--line)">
        <Container className="py-24 lg:py-32">
          <Reveal>
            <h2 className={`${h2} max-w-4xl`}>
              Diagnose <span className="text-(--gold)">→</span> Build <span className="text-(--gold)">→</span>{" "}
              Adopt <span className="text-(--gold)">→</span> Measure
            </h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 70}>
                <div className="border-t border-(--gold)/50 pt-6">
                  <span className="text-[2.75rem] leading-none text-(--gold)" style={serif} aria-hidden="true">{s.n}</span>
                  <h3 className="mt-4 text-2xl">{s.t}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-(--ink-soft)">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-16 grid grid-cols-1 gap-10 border-t border-(--line) pt-10 md:grid-cols-2 md:gap-16">
              <p className="text-[16px] leading-relaxed text-(--ink-soft)">
                Every build starts with a paid diagnostic. Its fee is credited in full against the build.
                Support and running costs are quoted inside the build, never sold after it. No AI agent goes
                live without a pilot.
              </p>
              <div>
                <p className="text-[16px] leading-relaxed text-(--ink-soft)">
                  We measure usage against the baseline at day 30, 60 and 90, and write the target into the
                  contract.
                </p>
                <Link href="/adoption-standard" className={`${textLink} mt-6`}>
                  The Adoption Standard <ArrowRight size={15} className="text-(--gold)" />
                </Link>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="scroll-mt-24 border-b border-(--line) bg-(--ground-2)">
        <Container className="py-24 lg:py-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h2 className={`${h2} lg:sticky lg:top-32`}>Frequently asked questions.</h2>
            </div>
            <div className="lg:col-span-8">
              <Faq items={faqs} />
            </div>
          </div>
        </Container>
      </section>

      <CtaBand title="Let's find what your business needs to perform better." primary={cta}>
        Tell us what is slowing the business down. We will tell you plainly whether we can help, and where we
        would start.
      </CtaBand>
    </>
  );
}
