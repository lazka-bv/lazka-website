import Image from "next/image";
import { Def } from "@/components/Def";
import { Logo } from "@/components/Logo";
import { Wall } from "@/components/Wall";
import { scales, wordList, worst } from "@/lib/concept";
import { site } from "@/lib/site";

const opnameMail = `mailto:${site.email}?subject=${encodeURIComponent("Aanvraag gratis opname")}&body=${encodeURIComponent(
  "Hoe groot is mijn plan (S, M, L of XL)?\n\nWat ik wil:\n\nPlaats:\n\nNaam:\nTelefoon:\n",
)}`;

export default function Concept() {
  return (
    <>
      <header className="top">
        <a href="#" className="top__logo" aria-label="Lazka, naar boven">
          <Logo width={132} ink="currentColor" tagline={false} />
        </a>
        <nav aria-label="Hoofdstukken" className="top__nav">
          <a href="#schaal">S M L XL</a>
          <a href="#muur">Achter de muur</a>
          <a href="#ergste">Wat kan misgaan</a>
          <a href="#woorden">Woorden</a>
          <a href="#begin" className="top__begin">
            Begin
          </a>
        </nav>
      </header>

      <main id="inhoud">
        <section className="open" aria-labelledby="open-title">
          <h1 id="open-title" className="open__title">
            Verbouwen is een ervaring.
          </h1>
          <div className="open__foot">
            <p className="open__lead">
              U woont er middenin. Daarom regelen we niet alleen wat er gebouwd wordt, maar ook hoe het gaat: wie u belt, wanneer u iets hoort en
              wat het kost.
            </p>
            <p className="open__who">
              Lazka, Drunen.
              <br />
              Bouw, renovatie en elektrotechniek in één team.
            </p>
          </div>
        </section>

        <section className="chapter" id="schaal" aria-labelledby="schaal-title">
          <div className="chapter__head">
            <h2 id="schaal-title" className="chapter__title">
              Hoe groot is uw plan?
            </h2>
            <p>We ordenen ons werk niet op vakgebied, maar op grootte. U denkt immers in een badkamer, niet in elektra en tegelwerk.</p>
          </div>
          <ol className="scales">
            {scales.map((s) => (
              <li key={s.size} className={`scale scale--${s.size.toLowerCase()}`}>
                <p className="scale__size" aria-hidden="true">
                  {s.size}
                </p>
                <div className="scale__body">
                  <h3>
                    <span className="sr-only">{s.size}: </span>
                    {s.name}
                  </h3>
                  <ul className="scale__examples">
                    {s.examples.map((e) => (
                      <li key={e}>{e}</li>
                    ))}
                  </ul>
                  <p className="scale__teams">
                    <span className="sr-only">Wie er aan werkt: </span>
                    {s.teams.join(", ")}
                  </p>
                </div>
                {s.word && <Def id={s.word} />}
              </li>
            ))}
          </ol>
          <p className="chapter__close">Hoe groot het ook is: één team, één aanspreekpunt, dezelfde afspraken.</p>
        </section>

        <section className="chapter chapter--paper" id="muur" aria-labelledby="muur-title">
          <div className="chapter__head">
            <h2 id="muur-title" className="chapter__title">
              Achter de muur
            </h2>
            <p>
              U ziet straks alleen de buitenste laag. Daarachter zitten de installatie en de constructie. Wij werken aan alle drie, in één team,
              dus we plannen ze ook samen.
            </p>
          </div>
          <Wall />
        </section>

        <section className="chapter chapter--orange" id="ergste" aria-labelledby="ergste-title">
          <div className="chapter__head">
            <h2 id="ergste-title" className="chapter__title">
              Wat kan er misgaan?
            </h2>
            <p>We beginnen bij het ergste wat u over verbouwen hoort. Daar hebben we onze afspraken op gemaakt.</p>
          </div>
          <ul className="worst">
            {worst.map((w) => (
              <li key={w.fear} className="worst__row">
                <p className="worst__fear">
                  <span className="sr-only">Wat u vreest: </span>
                  <s>{w.fear}</s>
                </p>
                <p className="worst__answer">
                  <span className="sr-only">Wat wij doen: </span>
                  {w.answer}
                </p>
                {w.word && <Def id={w.word} />}
              </li>
            ))}
            <li className="worst__row worst__row--open">
              <p className="worst__fear" aria-label="Uw eigen zorg">
                <span className="worst__blank" aria-hidden="true" />
              </p>
              <p className="worst__answer">
                Staat uw grootste zorg er niet bij? <a href="#begin">Vertel het ons</a>, dan zeggen we eerlijk wat we eraan doen.
              </p>
            </li>
          </ul>
        </section>

        <section className="chapter" id="planning" aria-labelledby="planning-title">
          <div className="fact">
            <div className="fact__grid" aria-hidden="true">
              {Array.from({ length: 100 }, (_, i) => (
                <span key={i} className={i < 96 ? "on" : undefined} />
              ))}
            </div>
            <div className="fact__text">
              <h2 id="planning-title" className="fact__number">
                96% <span>binnen planning</span>
              </h2>
              <p>
                Geen belofte, maar wat we meten. En de rest? Valt er iets tegen, dan hoort u het direct van ons, niet pas op de dag dat het af
                had moeten zijn.
              </p>
            </div>
          </div>
        </section>

        <section className="xl" aria-labelledby="xl-title">
          <figure className="xl__photo">
            <Image
              src="/images/grotestraat-133-impressie.webp"
              alt="Impressie van Grotestraat 133 in Drunen: een bakstenen pand met een glazen pui op de begane grond en appartementen erboven"
              width={1920}
              height={1546}
              sizes="100vw"
            />
            <figcaption>Impressie</figcaption>
          </figure>
          <div className="xl__text">
            <p className="xl__size" aria-hidden="true">
              XL
            </p>
            <h2 id="xl-title">Grotestraat 133, Drunen</h2>
            <p>
              Een voormalige slagerij wordt een bedrijfsruimte met twee appartementen. Dit project ontwikkelen en bouwen we zelf. Realisatie 2026
              tot 2027.
            </p>
          </div>
        </section>

        <section className="chapter chapter--paper" id="woorden" aria-labelledby="woorden-title">
          <div className="chapter__head">
            <h2 id="woorden-title" className="chapter__title">
              Bouwwoorden, gewoon uitgelegd
            </h2>
            <p>Wie gaat verbouwen, krijgt er een nieuwe taal bij. Hier staat wat de woorden betekenen, zonder vakjargon.</p>
          </div>
          <dl className="lexicon">
            {wordList.map((w) => (
              <div key={w.id} id={`woord-${w.id}`}>
                <dt>{w.term}</dt>
                <dd>{w.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="begin" id="begin" aria-labelledby="begin-title">
          <h2 id="begin-title" className="begin__title">
            Begin waar u wilt.
          </h2>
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
          <p className="begin__note">
            U hoort binnen één werkdag van ons. De opname is gratis en vrijblijvend, de offerte volgt binnen 5 werkdagen.
          </p>
        </section>
      </main>

      <footer className="foot">
        <Logo width={180} ink="currentColor" />
        <address>
          {site.name}, {site.street}, {site.postalCode} {site.city}
        </address>
        <p>Maandag tot en met vrijdag 07:30 tot 17:00, zaterdag op afspraak.</p>
        <a href="/privacy">Privacyverklaring</a>
      </footer>
    </>
  );
}
