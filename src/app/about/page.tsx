import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { Band, Split, Prose, Ledger, Facts, TextHero, CtaBand, TextLink, h2, serif } from "@/components/blocks";
import { site, cta } from "@/lib/site";

const TITLE = "About MorningEdge Systems | Business Performance Firm, Lagos";
const DESCRIPTION =
  "MorningEdge is a Lagos business performance firm improving productivity and operations through AI, automation and business systems. Founder-led by Olamilekan E. Wealth, ERPNext-certified.";

export const metadata: Metadata = {
  // absolute: the brand is already in the title, so skip the template suffix.
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${site.url}/about` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${site.url}/about` },
};

const differences = [
  { name: "The business comes first.", body: "We start with the problem in front of you and choose the technology after." },
  { name: "Diagnosis before any build.", body: "We understand the organisation before we recommend anything." },
  { name: "People and systems together.", body: "A system nobody uses returns nothing, so adoption is part of every engagement." },
  { name: "Measured execution.", body: "We set a baseline, agree the indicators and report against them at day 30, 60 and 90." },
  { name: "Built around your business.", body: "We fit the technology to your processes." },
];

export default function AboutPage() {
  return (
    <>
      <TextHero title="Better business performance is built.">
        <p>
          MorningEdge helps organisations raise productivity, run tighter operations and compete harder
          through AI, automation and business systems.
        </p>
        <p className="mt-5">
          We work with owners, executives and their teams to find where the business is losing output, then
          build and measure what fixes it.
        </p>
      </TextHero>

      {/* ── PHILOSOPHY ── */}
      <Band alt>
        <Split title="Better people. Better systems. Better business performance.">
          <Prose>
            <p>
              A business cannot scale on individual effort alone. It needs people with the right capabilities,
              processes that hold steady, and systems that show what is happening.
            </p>
            <p>So we work on two connected fronts:</p>
            <ul className="border-t border-(--line)">
              <li className="border-b border-(--line) py-4">
                <span className="text-(--ink)">People:</span> workforce productivity, AI training and team
                enablement.
              </li>
              <li className="border-b border-(--line) py-4">
                <span className="text-(--ink)">Systems:</span> AI integration, automation, ERP and business
                applications.
              </li>
            </ul>
            <p>The result is a business better equipped to execute, grow and scale.</p>
          </Prose>
        </Split>
      </Band>

      {/* ── MISSION AND VISION ── */}
      <Band>
        <div className="grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-16">
          <Reveal>
            <div className="border-t border-(--gold)/50 pt-6">
              <p className="text-sm text-(--gold)">Mission</p>
              <p className="mt-5 text-[1.75rem] leading-[1.2] text-(--ink) lg:text-[2.1rem]" style={serif}>
                To help businesses make more, waste less and compete better, through people and systems that
                work together.
              </p>
            </div>
          </Reveal>
          <Reveal delay={90}>
            <div className="border-t border-(--gold)/50 pt-6">
              <p className="text-sm text-(--gold)">Vision</p>
              <p className="mt-5 text-[1.75rem] leading-[1.2] text-(--ink) lg:text-[2.1rem]" style={serif}>
                To be the firm African businesses trust to turn technology into measurable performance.
              </p>
            </div>
          </Reveal>
        </div>
      </Band>

      {/* ── WHAT MAKES US DIFFERENT ── */}
      <Band alt>
        <Split
          title="What makes us different."
          lead="We claim only what we have delivered. Partner track record is cited as partner track record."
        >
          <Ledger items={differences} numbered />
        </Split>
      </Band>

      {/* ── LEADERSHIP ── */}
      <Band>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <div className="gilt">
              <div className="photo-frame aspect-[4/5]">
                <Image
                  src="/pictures/IMG_686.jpeg"
                  alt="Olamilekan E. Wealth, founder of MorningEdge"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-sm text-(--gold)">Leadership</p>
              <h2 className={`${h2} mt-4`}>Olamilekan E. Wealth</h2>
              <p className="mt-3 text-lg text-(--ink-soft)">Founder and Lead Consultant</p>
            </Reveal>
            <div className="mt-8">
              <Prose>
                <p>
                  Olamilekan is a business operations executive and AI systems consultant. He works with
                  founders and executives to design the systems that turn effort into output, and he leads
                  scoping, architecture and the adoption contract on every MorningEdge engagement.
                </p>
                <p>
                  He is ERPNext-certified, and has trained corporate teams on practical AI in the workplace.
                  Implementation and engineering are carried by a specialist delivery network under signed
                  agreements, with back-to-back service levels. That keeps the capability deep and the
                  accountability with one person.
                </p>
              </Prose>
            </div>
            <Reveal className="mt-8">
              <TextLink href={site.linkedin} external>
                MorningEdge on LinkedIn
              </TextLink>
            </Reveal>
          </div>
        </div>
      </Band>

      {/* ── WHERE WE WORK ── */}
      <Band alt>
        <Split title="Where we work.">
          <Prose>
            <p>
              MorningEdge is based in Lagos and works with organisations across Nigeria, on site and remotely.
              Our programmes already run virtually for participants outside Lagos. We aim to serve businesses
              across Africa as the firm grows.
            </p>
          </Prose>
          <Reveal className="mt-10">
            <Facts
              rows={[
                ["Registered entity", `${site.legalName}, ${site.rc}`],
                ["Founded", site.founded],
                ["Registered office", site.registeredOffice],
              ]}
            />
          </Reveal>
        </Split>
      </Band>

      <CtaBand title="Let's build a business that performs better." primary={{ href: cta.href, label: "Start a Conversation" }}>
        Tell us where the business is losing output. We will tell you plainly whether we can help.
      </CtaBand>
    </>
  );
}
