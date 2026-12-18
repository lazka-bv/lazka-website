import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { Faq, faqJsonLd } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Maatlijn } from "@/components/Maatlijn";
import { faqs, intakePoints, intakeSpans, promises, steps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Werkwijze",
  description:
    "Zo werkt Lazka: reactie binnen één werkdag, een gratis opname, een offerte binnen 5 werkdagen en meerwerk alleen na uw akkoord.",
  alternates: { canonical: "/werkwijze" },
};

const werkwijzeFaqs = faqs.filter((f) => /meerwerk|vrijblijvend|precies/i.test(f.q));

export default function WerkwijzePage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Breadcrumbs trail={[["/werkwijze", "Werkwijze"]]} />
          <h1 className="display">Zo werken we.</h1>
          <p className="lead">
            Bouwen is spannend genoeg. Daarom werken we in vier vaste stappen, en spreken we vooraf af wat u van ons krijgt. Op papier, zodat u
            er later op kunt terugvallen.
          </p>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="start-title">
        <div className="wrap">
          <h2 id="start-title" className="h3">
            Van aanvraag tot offerte
          </h2>
          <Maatlijn caption="Van aanvraag tot offerte" points={intakePoints} spans={intakeSpans} total="Gratis en vrijblijvend" />
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="stappen-title">
        <div className="wrap">
          <h2 id="stappen-title" className="sr-only">
            De vier stappen
          </h2>
          <ol className="stage-list">
            {steps.map((s, i) => (
              <li key={s.title} className="stage">
                <span className="stage__nr" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="stage__body">
                  <h3 className="h3">{s.title}</h3>
                  <p className="stage__promise">{s.promise}</p>
                  <p>{s.text}</p>
                </div>
                <div className="stage__get">
                  <h4>U krijgt</h4>
                  <p>{s.get}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="afspraken-title">
        <div className="wrap split">
          <div>
            <h2 id="afspraken-title" className="h2">
              Onze afspraken met u
            </h2>
            <p className="muted-light">
              Deze afspraken gelden voor elk project, groot of klein. Valt er onderweg iets tegen, dan hoort u het direct van ons.
            </p>
          </div>
          <dl className="ledger">
            {promises.map((p) => (
              <div key={p.label}>
                <dt>{p.label}</dt>
                <dd>{p.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" aria-label="Vragen over onze werkwijze">
        <div className="wrap narrow">
          <Faq items={werkwijzeFaqs} title="Vragen over de werkwijze" />
        </div>
      </section>

      <CtaBand />
      <JsonLd data={faqJsonLd(werkwijzeFaqs)} />
    </>
  );
}
