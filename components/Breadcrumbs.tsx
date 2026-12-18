import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { site } from "@/lib/site";

export function Breadcrumbs({ trail }: { trail: [href: string, label: string][] }) {
  const all: [string, string][] = [["/", "Home"], ...trail];
  return (
    <>
      <nav aria-label="Kruimelpad" className="crumbs">
        <ol>
          {all.map(([href, label], i) =>
            i === all.length - 1 ? (
              <li key={href} aria-current="page">
                {label}
              </li>
            ) : (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ),
          )}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map(([href, label], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: label,
            item: `${site.url}${href === "/" ? "" : href}`,
          })),
        }}
      />
    </>
  );
}
