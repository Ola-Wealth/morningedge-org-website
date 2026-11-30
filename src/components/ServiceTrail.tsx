import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/primitives";
import { site } from "@/lib/site";

/**
 * The deeper product pages sit off the main menu. This trail ties each one back
 * to its service category on /services, for visitors and for search engines.
 */
export default function ServiceTrail({
  category,
  anchor,
  page,
  path,
}: {
  category: string;
  anchor: string;
  page: string;
  path: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Services", item: `${site.url}/services` },
      { "@type": "ListItem", position: 2, name: category, item: `${site.url}/services#${anchor}` },
      { "@type": "ListItem", position: 3, name: page, item: `${site.url}${path}` },
    ],
  };
  return (
    <nav aria-label="Breadcrumb" className="border-b border-(--line)">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Container className="py-4">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-(--ink-faint)">
          <li>
            <Link href="/services" className="transition-colors hover:text-(--gold)">Services</Link>
          </li>
          <li aria-hidden="true"><ChevronRight size={13} /></li>
          <li>
            <Link href={`/services#${anchor}`} className="transition-colors hover:text-(--gold)">{category}</Link>
          </li>
          <li aria-hidden="true"><ChevronRight size={13} /></li>
          <li aria-current="page" className="text-(--ink-soft)">{page}</li>
        </ol>
      </Container>
    </nav>
  );
}
