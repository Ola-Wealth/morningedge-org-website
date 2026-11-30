import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, TrendingUp, Wallet, Gauge, Users, Layers } from "lucide-react";
import Reveal from "@/components/Reveal";
import Watermark from "@/components/Watermark";
import { Container, ButtonLink } from "@/components/primitives";
import { h2, serif, textLink } from "@/components/blocks";
import { site, cta } from "@/lib/site";

export const metadata: Metadata = {
  description:
    "We help Nigerian businesses make more, waste less and compete better, with AI adoption training, AI agents and workflow automation, and ERPNext. Lagos, from five staff upwards.",
  alternates: { canonical: site.url },
};

/** Section 2: the three places a business loses money, each with its opportunity. */
const problems = [
  {
    icon: TrendingUp,
    title: "Revenue that slips away",
    items: [
      "Enquiries that never get a reply",
      "Follow-up that depends on someone remembering",
      "Customer records spread across phones, inboxes and spreadsheets",
      "A sales process nobody has written down",
    ],
    opportunity: "More revenue from the demand you already have.",
  },
  {
    icon: Wallet,
    title: "Cost that hides in the work",
    items: [
      "The same task done by hand every week",
      "Work done twice because two teams keep two records",
      "Nobody can say what is in stock without counting it",
      "Senior people buried in administration",
    ],
    opportunity: "A lower cost of running the business.",
  },
  {
    icon: Gauge,
    title: "Limits on how fast you can move",
    items: [
      "Decisions wait for someone to pull the numbers together",
      "Staff own tools they have never been shown how to use",
      "Systems that do not talk to each other",
      "Growth that means hiring more people to do the same manual work",
    ],
    opportunity: "A business that performs better as it grows.",
  },
];

/** Section 3: the three service categories. Full detail lives on /services. */
const categories = [
  {
    n: "01",
    title: "Revenue Growth & Business Automation",
    line: "Sharper sales execution and customer follow-up, with the routine work automated.",
    services: [
      "AI-powered sales and customer workflows",
      "CRM and lead management",
      "Workflow and process automation",
      "Custom intelligent applications",
    ],
    outcome: "More sales handled with the same team.",
    href: "/services#revenue",
  },
  {
    n: "02",
    title: "Operational Efficiency & Business Systems",
    line: "Your finances, stock, purchasing and operations in one connected system.",
    services: [
      "ERPNext implementation",
      "Business operations centralisation",
      "AI-powered process automation",
      "Reporting and visibility",
    ],
    outcome: "More control, less waste.",
    href: "/services#operations",
  },
  {
    n: "03",
    title: "Workforce Productivity & Enterprise AI",
    line: "Your staff and managers trained to do more of their work with AI, in the tools already on their desks.",
    services: [
      "Microsoft 365 Copilot training",
      "Enterprise AI enablement",
      "Department-specific AI training",
      "AI adoption strategy",
    ],
    outcome: "More output from the people you already employ.",
    href: "/services#workforce",
  },
];

const steps = [
  { n: "1", t: "Diagnose", d: "We study how the business runs today, find where time and money leak, and record a baseline." },
  { n: "2", t: "Build", d: "We configure or build what the business needs, around how your people already work." },
  { n: "3", t: "Adopt", d: "We train the teams who will use it, inside their real work." },
  { n: "4", t: "Measure", d: "We track usage and the indicators we agreed at day 30, 60 and 90, and adjust." },
];

/**
 * Drawn from the end of programme review of the Vatebra engagement. Every line
 * traces to a response; nothing here is invented.
 */
const outcomes = [
  {
    title: "Prompting became a method.",
    body: "People stopped typing one-line requests and started giving context, role, task, format and tone.",
  },
  {
    title: "The work moved into tools already on the desk.",
    body: "Drafting documents, building decks, analysing spreadsheets and handling mail, with no new software bought.",
  },
  {
    title: "Repeat work became a routine.",
    body: "A salesperson now turns daily activity into a weekly report in a set format. Internal audit drafts policy. A product team generates test cases.",
  },
];

// Client logos. Files are trimmed copies of the originals in
// Sales & Marketing Assets/Company Profile/img/logos/. Each sits on a white
// tile because the source files carry white backgrounds.
const clients = [
  { name: "Vatebra", src: "/clients/vatebra.png", w: 1200, h: 302, className: "h-auto max-h-9 w-auto max-w-full object-contain sm:max-h-10" },
  { name: "Focus Energies", src: "/clients/focus-energies.png", w: 738, h: 276, className: "h-auto max-h-11 w-auto max-w-full object-contain sm:max-h-12" },
  { name: "BRG Academy, Billionaire Realtors Group", src: "/clients/brg-academy.png", w: 420, h: 280, className: "h-auto max-h-16 w-auto max-w-full object-contain sm:max-h-20" },
  { name: "Urban Living", src: "/clients/urban-living.png", w: 225, h: 225, className: "h-auto max-h-14 w-auto rounded-lg object-contain sm:max-h-16" },
];

const quotes = [
  { text: "“It was eye opening for me. I felt I was already AI savvy till the class exposed gaps.”", role: "Enterprise sales" },
  { text: "“I gained practical experience using tools like Microsoft Copilot and learned how AI can improve my productivity, problem solving and technical skills.”", role: "Systems and networks" },
  { text: "“That using Microsoft Copilot for work is safe for keeping company data.”", role: "Customer service" },
];

const audiences = [
  "Small and growing businesses",
  "Mid-sized companies",
  "Large enterprises and institutions",
  "Leadership teams and individual departments",
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="hero-texture relative overflow-hidden border-b border-(--line)">
        <Watermark className="-right-40 -top-32 lg:-right-24 lg:-top-20" size={780} />
        <Container className="relative pt-16 pb-16 lg:pt-24 lg:pb-24">
          <div className="text-center">
            <h1 className="hero-title rise text-balance text-[2.6rem] leading-[1.04] tracking-[-0.03em] sm:text-6xl lg:text-[4.5rem]">
              {/* Each phrase stays whole, so a line only ever breaks between them. */}
              <span className="whitespace-nowrap">Make More.</span>{" "}
              <span className="whitespace-nowrap">Waste Less.</span>{" "}
              <span className="whitespace-nowrap">Compete Better.</span>
            </h1>
            <p className="hero-sub rise mx-auto mt-6 max-w-3xl text-lg leading-relaxed [--d:120ms] sm:mt-8 sm:text-xl sm:leading-[1.5] lg:text-[1.35rem]">
              We help businesses increase revenue capacity, cut operating costs and get more done with the
              people they already have. We do it through AI, automation and business systems that your
              staff actually use.
            </p>
            <div className="rise mt-9 flex flex-wrap justify-center gap-3 [--d:240ms]">
              <ButtonLink href={cta.href} size="lg">
                {cta.label} <ArrowRight size={17} />
              </ButtonLink>
              <ButtonLink href="/services" variant="secondary" size="lg">
                See Our Services
              </ButtonLink>
            </div>
          </div>

          <div className="rise mt-14 [--d:380ms] lg:mt-20">
            <div className="gilt">
              <div className="photo-frame aspect-[16/10] sm:aspect-[21/9]">
                <Image
                  src="/pictures/hero-bg.jpeg"
                  alt="A leadership team in a working session around a boardroom table"
                  fill
                  priority
                  className="object-cover object-[center_40%]"
                  sizes="(max-width: 1280px) 100vw, 1152px"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── CLIENTS ── */}
      <section className="border-b border-(--line)" aria-labelledby="clients-heading">
        <Container className="py-14 lg:py-16">
          <Reveal>
            <p id="clients-heading" className="text-center text-sm text-(--ink-faint)">
              Organisations we have worked with
            </p>
          </Reveal>
          <Reveal delay={80}>
            {/* Two identical groups make the seamless loop. Each group repeats the
                set twice so one group is always wider than the screen. Only the
                first group is announced to screen readers. */}
            <div className="marquee mt-8" role="region" aria-label="Client logos">
              <div className="marquee-track">
                {[0, 1].map((group) => (
                  <ul key={group} className="marquee-group" aria-hidden={group === 1 ? true : undefined}>
                    {[...clients, ...clients].map((c, i) => (
                      <li
                        key={`${c.name}-${i}`}
                        aria-hidden={i >= clients.length ? true : undefined}
                        className="flex h-24 w-48 flex-shrink-0 items-center justify-center rounded-2xl border border-(--line) bg-white px-6 sm:h-28 sm:w-60"
                      >
                        <Image
                          src={c.src}
                          alt={group === 0 && i < clients.length ? c.name : ""}
                          width={c.w}
                          height={c.h}
                          className={c.className}
                          sizes="240px"
                          loading="eager"
                        />
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── THE PROBLEMS ── */}
      <section className="border-b border-(--line) bg-(--ground-2)">
        <Container className="py-24 lg:py-32">
          <Reveal>
            <h2 className={`${h2} max-w-4xl`}>
              Your business is probably losing money in places nobody has looked.
            </h2>
          </Reveal>
          <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-14 md:grid-cols-3">
            {problems.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={i * 90}>
                  <div className="flex h-full flex-col">
                    <div className="flex items-center gap-3 border-b border-(--gold)/40 pb-5">
                      <Icon size={20} strokeWidth={1.5} className="text-(--gold)" aria-hidden="true" />
                      <h3 className="text-[1.45rem] leading-snug">{p.title}</h3>
                    </div>
                    <ul className="flex-1">
                      {p.items.map((item) => (
                        <li key={item} className="border-b border-(--line) py-4 text-[16px] leading-relaxed text-(--ink)">
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 text-[15px] leading-relaxed text-(--ink-soft)">
                      <span className="text-(--gold)">The opportunity: </span>
                      {p.opportunity}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ── WHAT WE DO ── */}
      <section className="border-b border-(--line)">
        <Container className="py-24 lg:py-32">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <h2 className={`${h2} max-w-3xl`}>
                Practical technology, measured by what it changes in the business.
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <Link href="/services" className={textLink}>
                See all services <ArrowRight size={15} className="text-(--gold)" />
              </Link>
            </Reveal>
          </div>

          <ol className="mt-16 border-t border-(--gold)/40">
            {categories.map((c, i) => (
              <li key={c.n}>
                <Reveal delay={i * 60}>
                  <Link
                    href={c.href}
                    className="group grid grid-cols-1 gap-6 border-b border-(--line) py-10 md:grid-cols-12 md:gap-8 lg:py-12"
                  >
                    <div className="md:col-span-5">
                      <span className="text-sm tabular-nums text-(--gold)" style={serif}>{c.n}</span>
                      <h3 className="mt-3 text-[1.7rem] leading-snug transition-colors duration-200 group-hover:text-(--gold) lg:text-[2rem]">
                        {c.title}
                      </h3>
                      <p className="mt-4 text-[15.5px] leading-relaxed text-(--ink-soft)">{c.line}</p>
                    </div>
                    <div className="md:col-span-6">
                      <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                        {c.services.map((s) => (
                          <li key={s} className="border-b border-(--line) py-3 text-[15px] text-(--ink)">{s}</li>
                        ))}
                      </ul>
                      <p className="mt-5 text-[15px] italic text-(--ink)" style={serif}>
                        Outcome: {c.outcome}
                      </p>
                    </div>
                    <span className="hidden md:col-span-1 md:flex md:justify-end md:pt-8">
                      <ArrowRight size={20} className="text-(--gold) transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ── PEOPLE AND SYSTEMS ── */}
      <section className="border-b border-(--line) bg-(--ground-2)">
        <Container className="py-24 lg:py-32">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="reveal-unveil lg:col-span-5">
              <div className="photo-frame aspect-[4/5]">
                <Image
                  src="/pictures/IMG_342_2.jpeg"
                  alt="A facilitator presenting to a team in a working session"
                  fill
                  className="object-cover object-[center_20%]"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </Reveal>
            <div className="lg:col-span-7">
              <Reveal>
                <h2 className={h2}>Technology only pays off when it changes how the business performs.</h2>
              </Reveal>
              <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2">
                <Reveal delay={60}>
                  <div className="border-t border-(--gold)/50 pt-6">
                    <div className="flex items-center gap-3">
                      <Users size={20} strokeWidth={1.5} className="text-(--gold)" aria-hidden="true" />
                      <h3 className="text-[1.5rem]">People</h3>
                    </div>
                    <p className="mt-4 text-[15.5px] leading-relaxed text-(--ink-soft)">
                      We equip your workforce to produce more, using AI and better working methods.
                    </p>
                  </div>
                </Reveal>
                <Reveal delay={120}>
                  <div className="border-t border-(--gold)/50 pt-6">
                    <div className="flex items-center gap-3">
                      <Layers size={20} strokeWidth={1.5} className="text-(--gold)" aria-hidden="true" />
                      <h3 className="text-[1.5rem]">Systems</h3>
                    </div>
                    <p className="mt-4 text-[15.5px] leading-relaxed text-(--ink-soft)">
                      We build connected processes and business systems that hold the work and the numbers.
                    </p>
                  </div>
                </Reveal>
              </div>
              <Reveal delay={160}>
                <p className="mt-10 text-lg leading-relaxed text-(--ink)">
                  A business performs well when its people know how to use its tools and its systems are
                  built around the work. MorningEdge works on both, in the same engagement.
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ── HOW WE DELIVER ── */}
      <section className="border-b border-(--line)">
        <Container className="py-24 lg:py-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <h2 className={h2}>We measure whether the work gets used.</h2>
                <p className="mt-7 text-[16px] leading-relaxed text-(--ink-soft)">
                  Most providers leave once the training ends or the software goes live. We stay until we
                  can show you the change in how people work.
                </p>
              </div>
            </div>
            <div className="lg:col-span-7">
              <ol className="border-b border-(--line)">
                {steps.map((s, i) => (
                  <li key={s.n}>
                    <Reveal delay={i * 60}>
                      <div className="grid grid-cols-[3.5rem_1fr] gap-6 border-t border-(--line) py-9 lg:grid-cols-[5rem_1fr] lg:gap-8 lg:py-10">
                        <span className="text-[3rem] leading-[0.9] text-(--gold) lg:text-[4.25rem]" style={serif} aria-hidden="true">
                          {s.n}
                        </span>
                        <div>
                          <h3 className="text-3xl">{s.t}</h3>
                          <p className="mt-3 text-[16px] leading-relaxed text-(--ink-soft)">{s.d}</p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
              <Reveal>
                <div className="mt-12 border-l border-(--gold)/60 pl-6">
                  <p className="text-[1.4rem] leading-snug text-(--ink)" style={serif}>The Adoption Standard</p>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-(--ink-soft)">
                    We write a usage target into the contract, measured against the baseline at day 30, 60 and 90.
                  </p>
                  <Link href="/adoption-standard" className={`${textLink} mt-6`}>
                    How the Adoption Standard works <ArrowRight size={15} className="text-(--gold)" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ── EVIDENCE ── */}
      <section className="border-b border-(--line) bg-(--ground-2)">
        <Container className="py-24 lg:py-32">
          <Reveal>
            <h2 className={`${h2} max-w-3xl`}>Results are better than promises.</h2>
            <p className="measure mt-6 text-[16px] leading-relaxed text-(--ink-soft)">
              What changed after an eight-session programme with Vatebra, in the words of the people who
              sat in it, credited by role.
            </p>
          </Reveal>

          <Reveal className="mt-16">
            <figure className="border-y border-(--line) py-12 lg:py-16">
              <blockquote
                className="max-w-4xl text-[1.75rem] italic leading-[1.2] tracking-[-0.01em] text-(--ink) sm:text-4xl lg:text-[3.1rem]"
                style={serif}
              >
                {quotes[0].text}
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-4 text-sm text-(--ink-faint)">
                <span className="h-px w-10 bg-(--gold)" aria-hidden="true" />
                {quotes[0].role}
              </figcaption>
            </figure>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-3">
            {outcomes.map((o, i) => (
              <Reveal key={o.title} delay={i * 80}>
                <div className="border-t border-(--gold)/50 pt-6">
                  <h3 className="text-[1.35rem] leading-snug">{o.title}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-(--ink-soft)">{o.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
            {quotes.slice(1).map((q, i) => (
              <Reveal key={q.role} delay={i * 80}>
                <figure>
                  <blockquote className="text-xl italic leading-snug text-(--ink) lg:text-2xl" style={serif}>
                    {q.text}
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-4 text-sm text-(--ink-faint)">
                    <span className="h-px w-10 bg-(--gold)" aria-hidden="true" />
                    {q.role}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="measure mt-16 border-t border-(--line) pt-6 text-[13.5px] leading-relaxed text-(--ink-faint)">
              Eighteen participants responded to the end-of-programme review. Nine had already used what
              they learned on real work. Self-rated confidence rose for eleven.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ── WHO WE WORK WITH ── */}
      <section className="border-b border-(--line)">
        <Container className="py-24 lg:py-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className={h2}>Built for businesses ready to perform better.</h2>
                <p className="mt-7 text-[16px] leading-relaxed text-(--ink-soft)">
                  From five-person firms to multi-entity groups. The work decides the fit, not the headcount.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Reveal delay={80}>
                <ul className="border-t border-(--gold)/40">
                  {audiences.map((a) => (
                    <li key={a} className="border-b border-(--line) py-5 text-[1.2rem] text-(--ink)" style={serif}>
                      {a}
                    </li>
                  ))}
                </ul>
                <p className="mt-8 text-[15px] leading-relaxed text-(--ink-soft)">
                  <span className="text-(--ink)">Sectors we have worked in:</span> energy services, technology,
                  real estate, financial services and professional services.
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* ── CLOSING ── */}
      <section className="relative overflow-hidden">
        <Watermark className="-bottom-40 -left-44 lg:-left-28" size={720} />
        <Container className="relative py-24 lg:py-36">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="text-[2.2rem] leading-[1.08] tracking-[-0.025em] text-(--ink) sm:text-5xl lg:text-[3.5rem]">
                Your next stage of growth needs better systems.
              </h2>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-(--ink-soft)">
                Let&apos;s find where your business can raise productivity, cut waste and get more value from
                the technology it already pays for.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href={cta.href} size="lg">
                  {cta.label} <ArrowRight size={17} />
                </ButtonLink>
              </div>
            </div>
            <Reveal className="reveal-unveil lg:col-span-5">
              <div className="photo-frame aspect-[4/3]">
                <Image
                  src="/pictures/IMG_342_1.jpeg"
                  alt="A working session in progress"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
