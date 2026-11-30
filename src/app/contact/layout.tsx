import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Book a consultation with MorningEdge. Tell us about your business and the challenge in front of you, and we will reply within two business days.",
  alternates: { canonical: `${site.url}/contact` },
  openGraph: { title: "Book a Consultation | MorningEdge Systems", url: `${site.url}/contact` },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
