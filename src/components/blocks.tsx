import { type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Container, ButtonLink } from "@/components/primitives";

/**
 * The layout vocabulary shared by every inner page, so a section reads the same
 * wherever it appears: ruled rows instead of cards, one gold hairline to open a
 * list, large serif for the statements that matter, flat grounds that alternate.
 */

export const h2 =
  "text-[2rem] leading-[1.08] tracking-[-0.025em] sm:text-5xl lg:text-[3.4rem]";
export const serif = { fontFamily: "var(--font-serif)" } as const;
export const textLink =
  "inline-flex items-center gap-2 border-b border-(--gold)/50 pb-1 text-sm font-medium text-(--ink) transition-colors duration-200 hover:border-(--gold) hover:text-(--gold)";

/** A full-width band. `alt` takes the deeper black so neighbouring bands alternate. */
export function Band({
  alt = false,
  children,
  className = "",
}: {
  alt?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`border-b border-(--line) ${alt ? "bg-(--ground-2)" : ""} ${className}`}>
      <Container className="py-24 lg:py-32">{children}</Container>
    </section>
  );
}

/** Heading on the left, which holds its place on large screens; content on the right. */
export function Split({
  title,
  lead,
  children,
}: {
  title: ReactNode;
  lead?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <Reveal className="lg:sticky lg:top-32">
          <h2 className={h2}>{title}</h2>
          {lead && <div className="mt-6 text-[16px] leading-relaxed text-(--ink-soft)">{lead}</div>}
        </Reveal>
      </div>
      <div className="lg:col-span-7">{children}</div>
    </div>
  );
}

/** Running prose in the reading measure. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <Reveal delay={80}>
      <div className="measure flex flex-col gap-5 text-[16.5px] leading-relaxed text-(--ink-soft)">
        {children}
      </div>
    </Reveal>
  );
}

export type LedgerItem = { name: string; body: string; aside?: string };

/** Ruled rows: a name, a description, and optionally a figure on the right. */
export function Ledger({
  items,
  numbered = false,
}: {
  items: LedgerItem[];
  numbered?: boolean;
}) {
  return (
    <ol className="border-t border-(--gold)/40">
      {items.map((it, i) => (
        <li key={it.name}>
          <Reveal delay={(i % 4) * 50}>
            <div className="grid grid-cols-1 gap-3 border-b border-(--line) py-8 md:grid-cols-12 md:gap-8">
              <div className="flex items-baseline gap-4 md:col-span-4">
                {numbered && (
                  <span className="text-sm tabular-nums text-(--gold)" style={serif} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                )}
                <h3 className="text-[1.35rem] leading-snug">{it.name}</h3>
              </div>
              <p className={`text-[15.5px] leading-relaxed text-(--ink-soft) ${it.aside ? "md:col-span-6" : "md:col-span-8"}`}>
                {it.body}
              </p>
              {it.aside && (
                <p className="text-sm font-medium text-(--gold) md:col-span-2 md:text-right">{it.aside}</p>
              )}
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

const colClass = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
} as const;

/** Short statements opened by a gold hairline. */
export function Principles({
  items,
  cols = 3,
}: {
  items: [string, string][];
  cols?: 2 | 3;
}) {
  return (
    <div className={`grid grid-cols-1 gap-x-12 gap-y-12 ${colClass[cols]}`}>
      {items.map(([t, d], i) => (
        <Reveal key={t} delay={(i % cols) * 80}>
          <div className="border-t border-(--gold)/50 pt-6">
            <h3 className="text-[1.5rem] leading-snug">{t}</h3>
            <p className="mt-4 text-[15.5px] leading-relaxed text-(--ink-soft)">{d}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/** Label and value pairs in ruled rows. */
export function Facts({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="border-t border-(--line)">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 border-b border-(--line) py-4 text-[15px]">
          <dt className="text-(--ink-faint)">{k}</dt>
          <dd className="text-(--ink)">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A text-only opening for pages that carry no photograph. */
export function TextHero({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <section className="hero-texture relative overflow-hidden border-b border-(--line)">
      <Container className="relative py-24 lg:py-36">
        <div className="rise h-px w-16 bg-(--gold)" />
        <h1 className="rise mt-8 max-w-5xl text-balance text-[2.5rem] leading-[1.03] tracking-[-0.03em] [--d:80ms] sm:text-6xl lg:text-[5rem]">
          {title}
        </h1>
        {children && (
          <div className="rise measure mt-9 text-lg leading-relaxed text-(--ink-soft) [--d:200ms] sm:text-xl">
            {children}
          </div>
        )}
      </Container>
    </section>
  );
}

/** The closing band: one statement, one paragraph, the actions. */
export function CtaBand({
  title,
  children,
  primary = { href: "/contact", label: "Book a Consultation" },
  secondary,
}: {
  title: ReactNode;
  children: ReactNode;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="relative overflow-hidden">
      <Container className="py-24 lg:py-36">
        <Reveal className="max-w-4xl">
          <h2 className="text-[2.2rem] leading-[1.06] tracking-[-0.025em] sm:text-5xl lg:text-[3.75rem]">
            {title}
          </h2>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-(--ink-soft)">{children}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href={primary.href} size="lg">
              {primary.label} <ArrowRight size={17} />
            </ButtonLink>
            {secondary && (
              <ButtonLink href={secondary.href} variant="secondary" size="lg">
                {secondary.label}
              </ButtonLink>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/** A quiet text link with a gold underline. */
export function TextLink({
  href,
  children,
  external = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  const props = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <Link href={href} className={textLink} {...props}>
      {children}
    </Link>
  );
}
