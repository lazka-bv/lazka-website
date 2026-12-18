import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { Faq, faqJsonLd } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { faqs, serviceBySlug, services, steps } from "@/lib/content";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = serviceBySlug((await params).slug);
  if (!s) return {};
  return {
    title: `${s.title} in Drunen en omgeving`,
    description: s.metaDescription,
    alternates: { canonical: `/diensten/${s.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const s = serviceBySlug((await params).slug);
  if (!s) notFound();
  const related = faqs.filter((f) => f.topics?.includes(s.slug) || /vrijblijvend/i.test(f.q));
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Breadcrumbs
            trail={[
              ["/diensten", "Diensten"],
              [`/diensten/${s.slug}`, s.title],
            ]}
          />
          <h1 className="display">{s.title.replace("Elektrotechniek", "Elektro\u00ADtechniek")}</h1>
          <p className="lead">{s.intro}</p>
          <div className="btn-row">
            <Link href={`/contact?soort=${encodeURIComponent(s.title)}`} className="btn btn--primary">
              Gratis opname aanvragen
            </Link>
            <a href={site.phoneHref} className="btn btn--line">
              Bel {site.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="werk-title">
        <div className="wrap">
          <h2 id="werk-title" className="h2">
            Waarvoor u ons kunt vragen
          </h2>
          <ul className="work-list">
            {s.items.map((it) => (
              <li key={it.title}>
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--concrete" aria-labelledby="aanpak-title">
        <div className="wrap">
          <div className="section__head">
            <h2 id="aanpak-title" className="h2">
              Zo pakken we het aan
            </h2>
            <p>
              <Link href="/werkwijze" className="link-strong">
                Alles over onze werkwijze
              </Link>
            </p>
          </div>
          <ol className="steps">
            {steps.map((st, i) => (
              <li key={st.title} className="step">
                <span className="step__nr" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{st.title}</h3>
                <p className="step__promise">{st.promise}</p>
                <p>{st.get}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-label={`Vragen over ${s.title.toLowerCase()}`}>
        <div className="wrap split">
          <Faq items={related} />
          <aside className="also" aria-labelledby="also-title">
            <h2 id="also-title" className="h3">
              Ook in hetzelfde team
            </h2>
            <ul>
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/diensten/${o.slug}`}>{o.title}</Link>
                  <p>{o.summary}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <CtaBand soort={s.title} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          serviceType: s.title,
          description: s.metaDescription,
          provider: { "@type": "GeneralContractor", name: site.name, url: site.url },
          areaServed: site.towns.map((name) => ({ "@type": "City", name })),
        }}
      />
      <JsonLd data={faqJsonLd(related)} />
    </>
  );
}
