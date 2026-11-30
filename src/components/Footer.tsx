import Link from "next/link";
import { site, socials, whatsappHref } from "@/lib/site";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "./SocialIcons";

const socialIcon = { LinkedIn: LinkedInIcon, Facebook: FacebookIcon, Instagram: InstagramIcon } as const;

const pillarLinks = [
  { href: "/ai-edge", label: "The AI Edge" },
  { href: "/operations-core/erp", label: "Enterprise Resource Planning" },
  { href: "/operations-core/ai-integration", label: "AI Integration" },
  { href: "/adoption-standard", label: "The Adoption Standard" },
];

const firmLinks = [
  { href: "/approach", label: "Approach" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-(--line) bg-[#0C0B0A] text-[#E9E4D8]">
      <div className="mx-auto w-full max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2 flex flex-col gap-5">
            <span className="flex flex-col leading-none" style={{ fontFamily: "var(--font-serif)" }}>
              <span className="text-xl font-medium tracking-tight text-white">MorningEdge</span>
              <span className="mt-1 text-xs font-medium uppercase tracking-[0.22em] text-[#B4AE9E]">Systems</span>
            </span>
            <p className="max-w-xs text-sm leading-relaxed text-[#B4AE9E]">
              We build business operations. We make the people produce more, and we put the company on one system. Two products. One outcome.
            </p>
            <div className="flex flex-col gap-1.5 text-sm">
              <a href={`mailto:${site.email}`} className="text-[#B4AE9E] transition-colors hover:text-white">
                {site.email}
              </a>
              <a href={site.phoneHref} className="text-[#B4AE9E] transition-colors hover:text-white">
                {site.phone}
              </a>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="text-[#B4AE9E] transition-colors hover:text-white">
                WhatsApp {site.whatsappDisplay}
              </a>
              <span className="text-[#B4AE9E]">{site.location}</span>
            </div>
            <div className="flex items-center gap-2">
              {socials.map((s) => {
                const Icon = socialIcon[s.label];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`MorningEdge on ${s.label}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#B4AE9E] transition-colors hover:border-white/40 hover:text-white"
                  >
                    <Icon />
                  </a>
                );
              })}
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MorningEdge on WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#B4AE9E] transition-colors hover:border-white/40 hover:text-white"
              >
                <WhatsAppIcon size={18} />
              </a>
            </div>
          </div>

          <nav className="flex flex-col gap-3" aria-label="Services">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A8578]">What we do</p>
            {pillarLinks.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm text-[#B4AE9E] transition-colors hover:text-white">
                {l.label}
              </Link>
            ))}
          </nav>

          <nav className="flex flex-col gap-3" aria-label="Firm">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A8578]">Firm</p>
            {firmLinks.map((l) => (
              <Link key={l.href} href={l.href} className="text-sm text-[#B4AE9E] transition-colors hover:text-white">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <p aria-hidden="true" className="footer-wordmark mt-16 select-none">MorningEdge</p>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-[#8A8578] md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} {site.legalName} ({site.rc}). All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/legal/privacy" className="transition-colors hover:text-white">Privacy</Link>
            <Link href="/legal/terms" className="transition-colors hover:text-white">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
