import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import ServiceTrail from "@/components/ServiceTrail";
import { Container, ButtonLink } from "@/components/primitives";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Enterprise AI and ERP Systems for Nigerian Businesses",
  description:
    "Enterprise AI systems and ERP for Nigerian businesses. ERPNext implementation for naira, VAT and multi-entity groups, plus AI integration: agents, workflow automation and AI built on your own documents. Lagos.",
  alternates: { canonical: `${site.url}/operations-core` },
  openGraph: { title: "Enterprise AI and ERP Systems for Nigerian Businesses | MorningEdge Systems", description: "Enterprise AI systems and ERP for Nigerian businesses. ERPNext implementation for naira, VAT and multi-entity groups, plus AI integration: agents, workflow automation and AI built on your own documents. Lagos.", url: `${site.url}/operations-core` },
};

const lines = [
  {
    title: "Enterprise Resource Planning",
    line: "One system holding every operation and every naira.",
    body: "A centralised operating system built on ERPNext. Open source, so you own the system and pay only for the work. Configured for Nigerian reality: naira, VAT, WHT, FIRS, multi-entity consolidation, NDPA.",
    buyer: "Managing Director, Group CEO, Finance Director",
    href: "/operations-core/erp",
  },
  {
    title: "AI Integration",
    line: "AI placed inside the work itself.",
    body: "Two kinds of work. Agents and automation placed inside the workflows you already run, which is what people mean by AI adoption: support cases answered and closed, invoices read and posted, exceptions flagged, reports produced. And AI built on your own documents and records, answering from your material with the source attached, inside your own environment. A department head can sign a pilot.",
    buyer: "Managing Director, COO, Head of Customer Experience",
    href: "/operations-core/ai-integration",
  },
];

export default function OperationsCorePage() {
  return (
    <>
      <ServiceTrail category="Operational Efficiency & Business Systems" anchor="operations" page="The Operations Core" path="/operations-core" />
      <PageHero
        title="Software that does the work."
        lead="The Operations Core is our software work. We put the operation on one system, and we place AI and automation inside the workflows you already run, so the system holds the work instead of a person holding it in a spreadsheet. You can start with either."
        image="/pictures/about-header.jpg"
        alt="A team reviewing the operation together at a table"
        imagePosition="object-[center_30%]"
        secondary={{ href: "/adoption-standard", label: "The Adoption Standard" }}
      />

      {/* TWO LINES */}
      <section className="border-b border-(--line)">
        <Container className="py-20 lg:py-24">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {lines.map((l, i) => (
              <Reveal key={l.title} delay={i * 100}>
                <Link
                  href={l.href}
                  className="card-sheen group flex h-full flex-col rounded-2xl border border-(--line) bg-(--surface) p-8 shadow-soft hover-lift hover:border-(--navy-text)/40 lg:p-10"
                >
                  <h2 className="text-2xl">{l.title}</h2>
                  <p className="mt-2 text-lg text-(--navy-text)" style={{ fontFamily: "var(--font-serif)" }}>{l.line}</p>
                  <p className="mt-4 text-[15px] leading-relaxed text-(--ink-soft)">{l.body}</p>
                  <div className="mt-6 border-t border-(--line) pt-6">
                    <p className="text-xs font-semibold uppercase tracking-wide text-(--ink-faint)">Buyer</p>
                    <p className="mt-1 text-sm text-(--ink)">{l.buyer}</p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-(--navy-text)">
                    Explore {l.title}
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* THE RULES */}
      <section className="border-b border-(--line)">
        <Container className="py-20 lg:py-24">
          <Reveal>
            <h2 className="mt-5 max-w-2xl text-3xl leading-tight sm:text-4xl">How we work on every build.</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {[
              ["Nobody buys a build without a diagnostic.", "The diagnostic is paid, and its fee is credited to the build. It sets the baseline every promise is measured against."],
              ["Support and running costs are quoted inside the build.", "The cost of keeping the system alive is on the table from the first proposal, never sold afterwards."],
              ["No agent goes live without a pilot.", "The pilot proves the work is contained before you commit to the full build."],
              ["We claim only what we have delivered.", "Partner track record is cited as partner track record. We call a go-live ours only once we have delivered it."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={(i % 2) * 100}>
                <div className="flex flex-col gap-2 border-t-2 border-(--navy-text) pt-5">
                  <h3 className="text-lg">{t}</h3>
                  <p className="text-sm leading-relaxed text-(--ink-soft)">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="section-glow">
        <Container className="py-20 lg:py-28">
          <Reveal className="max-w-3xl">
            <h2 className="text-3xl leading-tight sm:text-4xl">One system. One version of the numbers.</h2>
            <p className="mt-6 text-lg leading-relaxed text-(--ink-soft)">
              A diagnostic tells you what to build and what to leave alone. It is credited to the build if
              you go ahead. Start there.
            </p>
            <div className="mt-10">
              <ButtonLink href="/contact">Book a Consultation <ArrowRight size={16} /></ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
