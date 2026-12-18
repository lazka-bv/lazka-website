import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Diensten",
  description: "Bouw, renovatie en elektrotechniek in één team. Lazka uit Drunen werkt aan woningen en bedrijfspanden in de regio.",
  alternates: { canonical: "/diensten" },
};

export default function DienstenPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Breadcrumbs trail={[["/diensten", "Diensten"]]} />
          <h1 className="display">Bouw, renovatie en elektra.</h1>
          <p className="lead">
            Bij een verbouwing lopen bouw en elektra door elkaar. Bij Lazka zitten ze in één team, met één planning en één aanspreekpunt voor u.
          </p>
        </div>
      </section>
      <section className="section section--tight">
        <div className="wrap">
          <ul className="services">
            {services.map((s) => (
              <li key={s.slug} className="service">
                <h2 className="service__title">
                  <Link href={`/diensten/${s.slug}`}>{s.title.replace("Elektrotechniek", "Elektro\u00ADtechniek")}</Link>
                </h2>
                <p className="service__summary">{s.summary}</p>
                <ul className="service__items">
                  {s.items.map((it) => (
                    <li key={it.title}>{it.title}</li>
                  ))}
                </ul>
                <span className="service__more" aria-hidden="true">
                  Meer over {s.title.toLowerCase()}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
