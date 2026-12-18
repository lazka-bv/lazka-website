import Link from "next/link";
import { Bouwbord } from "@/components/Bouwbord";
import { CtaBand } from "@/components/CtaBand";
import { Faq, faqJsonLd } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Maatlijn } from "@/components/Maatlijn";
import { Reviews } from "@/components/Reviews";
import { Pin } from "@/components/Icons";
import { faqs, intakePoints, intakeSpans, projects, services, steps } from "@/lib/content";
import { site } from "@/lib/site";

export default function Home() {
  const featured = projects[0];
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap">
          <div className="hero__text">
            <h1 id="hero-title" className="display">
              Eén team voor bouw, renovatie en elektra.
            </h1>
            <p className="lead">
              Lazka bouwt, verbouwt en transformeert woningen en bedrijfspanden in Drunen en omgeving. U heeft één aanspreekpunt, en u weet vooraf
              wat er gebeurt en wat het kost.
            </p>
            <div className="btn-row">
              <Link href="/contact" className="btn btn--primary">
                Gratis opname aanvragen
              </Link>
              <Link href="/werkwijze" className="btn btn--line">
                Zo werken we
              </Link>
            </div>
          </div>
          <Maatlijn
            animate
            caption="Van aanvraag tot offerte"
            points={intakePoints}
            spans={intakeSpans}
            total="Gratis en vrijblijvend"
          />
        </div>
      </section>

      <section className="section" id="diensten" aria-labelledby="diensten-title">
        <div className="wrap">
          <div className="section__head">
            <h2 id="diensten-title" className="h2">
              Wat we doen
            </h2>
            <p>
              Bij een verbouwing lopen bouw en elektra door elkaar. Bij ons zitten ze in één team: korte lijnen, één planning en één aanspreekpunt.
            </p>
          </div>
          <ul className="services">
            {services.map((s) => (
              <li key={s.slug} className="service">
                <h3 className="service__title">
                  <Link href={`/diensten/${s.slug}`}>{s.title.replace("Elektrotechniek", "Elektro\u00ADtechniek")}</Link>
                </h3>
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

      <section className="section section--concrete" aria-labelledby="werkwijze-title">
        <div className="wrap">
          <div className="section__head">
            <h2 id="werkwijze-title" className="h2">
              Vier stappen, en bij elke stap weet u wat u krijgt.
            </h2>
            <p>
              <Link href="/werkwijze" className="link-strong">
                Lees hoe we werken
              </Link>
            </p>
          </div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title} className="step">
                <span className="step__nr" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{s.title}</h3>
                <p className="step__promise">{s.promise}</p>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {featured && (
        <section className="section" aria-labelledby="project-title">
          <div className="wrap">
            <div className="section__head">
              <h2 id="project-title" className="h2">
                Waar we nu aan werken
              </h2>
              <p>Bestaande bouw nieuw leven inblazen: dit project ontwikkelen en bouwen we zelf.</p>
            </div>
            <Bouwbord project={featured} />
          </div>
        </section>
      )}

      <section className="proof" aria-labelledby="proof-title">
        <div className="wrap proof__grid">
          <h2 id="proof-title" className="proof__title">
            We zeggen wat we doen, en doen wat we zeggen.
          </h2>
          <div className="proof__fact">
            <p className="proof__number">
              96<span>%</span>
            </p>
            <p className="proof__label">binnen planning</p>
            <p>Valt er iets tegen, dan hoort u het direct van ons. Meerwerk voeren we alleen uit na uw akkoord, op een vooraf afgesproken prijs.</p>
          </div>
        </div>
      </section>

      <Reviews />

      <section className="section" aria-labelledby="regio-title">
        <div className="wrap split">
          <div>
            <h2 id="regio-title" className="h2">
              Vanuit Drunen, in de hele regio.
            </h2>
            <p className="muted">Ons kantoor staat aan {site.street} in Drunen. Van daaruit werken we onder meer in:</p>
            <ul className="towns">
              {site.towns.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p>
              <a href={site.mapsUrl} className="link-icon" rel="noopener" target="_blank">
                <Pin size={18} />
                {site.street}, {site.postalCode} {site.city}
              </a>
            </p>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      <CtaBand />
      <JsonLd data={faqJsonLd(faqs)} />
    </>
  );
}
