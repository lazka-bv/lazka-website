import Image from "next/image";
import Link from "next/link";
import { InView } from "@/components/InView";
import { Wall } from "@/components/Wall";
import { services, worst } from "@/lib/concept";
import { site } from "@/lib/site";

const opnameMail = `mailto:${site.email}?subject=${encodeURIComponent("Aanvraag gratis opname")}&body=${encodeURIComponent(
  "Waar gaat het om (nieuwbouw, renovatie, domotica, service en onderhoud)?\n\nWat ik wil:\n\nPlaats:\n\nNaam:\nTelefoon:\n",
)}`;

const trust = ["Eén vast aanspreekpunt", "Vakmensen in eigen huis", "Van eerste schets tot oplevering"];

export default function Home() {
  return (
    <main id="inhoud">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__text">
          <h1 id="hero-title" className="hero__title">
            Verbouwen is een ervaring. Wij zorgen dat het een goede is.
          </h1>
          <p className="hero__lead">
            U woont of werkt er middenin. Daarom regelen we niet alleen wat er gebouwd wordt, maar ook hoe het gaat: wie u belt, wanneer u iets
            hoort en wat het kost.
          </p>
          <div className="hero__actions">
            <Link href="/contact" className="button">
              Contact
            </Link>
            <a href="#diensten" className="button button--line">
              Bekijk onze diensten
            </a>
          </div>
        </div>
        <InView className="score" threshold={0.2}>
          <div className="score__grid" aria-hidden="true">
            {Array.from({ length: 100 }, (_, i) => (
              <span key={i} className={i < 96 ? "on" : undefined} style={{ "--i": i } as React.CSSProperties} />
            ))}
          </div>
          <p className="score__number">
            96% <span>binnen planning</span>
          </p>
          <p className="score__text">Geen belofte, maar wat we meten. Valt er iets tegen, dan hoort u het direct van ons.</p>
        </InView>
      </section>

      <ul className="trust" aria-label="Wat u van ons krijgt">
        {trust.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <section className="section" id="diensten" aria-labelledby="diensten-title">
        <div className="section__head">
          <h2 id="diensten-title" className="section__title">
            Wat we doen
          </h2>
          <p>Vier diensten, één team. Wat u ook laat bouwen of verbouwen, u heeft één aanspreekpunt en dezelfde afspraken.</p>
        </div>
        <ul className="services">
          {services.map((s) => (
            <li key={s.id} id={s.id} className="service">
              <h3 className="service__name">{s.name}</h3>
              <p className="service__lead">{s.lead}</p>
              {s.body.map((t) => (
                <p key={t}>{t}</p>
              ))}
              <h4 className="service__label">{s.pointsLabel}</h4>
              <ul className="service__points">
                {s.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--paper" id="werkwijze" aria-labelledby="werkwijze-title">
        <div className="section__head">
          <h2 id="werkwijze-title" className="section__title">
            Eén team, tot achter de muur
          </h2>
          <p>
            U ziet straks alleen de buitenste laag. Daarachter zitten de installatie en de constructie. Wij werken aan alle drie, in één team,
            dus we plannen ze ook samen.
          </p>
        </div>
        <Wall />
      </section>

      <section className="section section--copper" aria-labelledby="ergste-title">
        <div className="section__head">
          <h2 id="ergste-title" className="section__title">
            Wat kan er misgaan?
          </h2>
          <p>We beginnen bij het ergste wat u over verbouwen hoort. Daar hebben we onze afspraken op gemaakt.</p>
        </div>
        <InView as="ul" className="worst" threshold={0.2}>
          {worst.map((w, i) => (
            <li key={w.fear} className="worst__row" style={{ "--i": i } as React.CSSProperties}>
              <p className="worst__fear">
                <span className="sr-only">Wat u vreest: </span>
                <s>{w.fear}</s>
              </p>
              <p className="worst__answer">
                <span className="sr-only">Wat wij doen: </span>
                {w.answer}
              </p>
            </li>
          ))}
          <li className="worst__row worst__row--open">
            <p className="worst__fear" aria-label="Uw eigen zorg">
              <span className="worst__blank" aria-hidden="true" />
            </p>
            <p className="worst__answer">
              Staat uw grootste zorg er niet bij? <Link href="/contact">Vertel het ons</Link>, dan zeggen we eerlijk wat we eraan doen.
            </p>
          </li>
        </InView>
      </section>

      <section className="project" id="projecten" aria-labelledby="project-title">
        <div className="project__text">
          <p className="project__kicker">Eigen ontwikkeling, realisatie 2026 tot 2027</p>
          <h2 id="project-title" className="project__title">
            Grotestraat 133, Drunen
          </h2>
          <p>
            Een voormalige slagerij wordt een bedrijfsruimte met twee appartementen. Dit project ontwikkelen en bouwen we zelf, van ontwerp tot
            oplevering.
          </p>
          <Link href="/contact" className="button button--light">
            Ook een pand met plannen?
          </Link>
        </div>
        <figure className="project__photo">
          <Image
            src="/images/grotestraat-133-impressie.webp"
            alt="Impressie van Grotestraat 133 in Drunen: een bakstenen pand met een glazen pui op de begane grond en appartementen erboven"
            width={1920}
            height={1546}
            sizes="(min-width: 900px) 60vw, 100vw"
          />
          <figcaption>Impressie: bedrijfsruimte en twee appartementen</figcaption>
        </figure>
      </section>

      <section className="section jobs" aria-labelledby="jobs-title">
        <div className="jobs__inner">
          <h2 id="jobs-title" className="section__title">
            Werken bij Lazka
          </h2>
          <div>
            <p>
              Bouw, renovatie en elektra in één team. Bij ons zie je het hele project, van de eerste opname tot de oplevering, en werk je samen
              met de andere vakken in plaats van na ze. Nu zoeken we een installatiemonteur, een stukadoor, een tegelzetter en een metselaar.
            </p>
            <Link href="/vacatures" className="button">
              Bekijk vacatures
            </Link>
          </div>
        </div>
      </section>

      <section className="begin" aria-labelledby="begin-title">
        <div className="begin__head">
          <div>
            <h2 id="begin-title" className="begin__title">
              Begin waar u wilt.
            </h2>
            <p>Bel, mail of vraag direct een opname aan. De opname is gratis en vrijblijvend, de offerte volgt binnen 5 werkdagen.</p>
          </div>
          <Image
            src="/images/lazka-bus.jpg"
            alt="De zwarte Lazka-bus met de tekst We are builders, bij een bouwplaats"
            width={440}
            height={230}
            className="begin__bus"
          />
        </div>
        <ul className="begin__ways">
          <li>
            <a href={site.phoneHref}>
              <span>Bel</span>
              {site.phoneDisplay}
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`}>
              <span>Mail</span>
              {site.email}
            </a>
          </li>
          <li>
            <a href={opnameMail}>
              <span>Of vraag direct een</span>
              gratis opname aan
            </a>
          </li>
        </ul>
      </section>
    </main>
  );
}
