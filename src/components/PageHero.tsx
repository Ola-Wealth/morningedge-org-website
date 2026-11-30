import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container, ButtonLink } from "@/components/primitives";
import Watermark from "@/components/Watermark";

export default function PageHero({
  title,
  lead,
  image,
  alt,
  imagePosition = "object-center",
  primary = { href: "/contact", label: "Book a Consultation" },
  secondary,
}: {
  title: string;
  lead: string;
  image: string;
  alt: string;
  imagePosition?: string;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="hero-texture relative overflow-hidden border-b border-(--line)">
      <Watermark className="-right-40 -top-32 lg:-right-24 lg:-top-20" size={720} />
      <Container className="relative pt-16 pb-16 lg:pt-24 lg:pb-24">
        {/* Row 1: headline, lead, CTAs, centered and spanning the width */}
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="rise text-balance text-[2.5rem] leading-[1.04] tracking-[-0.03em] sm:text-5xl lg:text-[4.25rem]">
            {title}
          </h1>
          <p className="rise mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-(--ink-soft) [--d:120ms] sm:text-xl">{lead}</p>
          <div className="rise mt-9 flex flex-wrap justify-center gap-3 [--d:240ms]">
            <ButtonLink href={primary.href} size="lg">
              {primary.label} <ArrowRight size={17} />
            </ButtonLink>
            {secondary && (
              <ButtonLink href={secondary.href} variant="secondary" size="lg">
                {secondary.label}
              </ButtonLink>
            )}
          </div>
        </div>

        {/* Row 2: the photograph, full width */}
        <div className="rise mt-14 [--d:380ms] lg:mt-20">
          <div className="gilt">
            <div className="photo-frame aspect-[16/10] sm:aspect-[21/9]">
              <Image
                src={image}
                alt={alt}
                fill
                priority
                className={`object-cover ${imagePosition}`}
                sizes="(max-width: 1280px) 100vw, 1152px"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
