import Image from "next/image";
import Link from "next/link";
import { Arrow, Bolt, Clipboard, Hammer, Helmet, Person, Phone, Pin, Plus, Roller } from "@/components/Icons";
import { site } from "@/lib/site";

const steps = [
  {
    nr: "01",
    title: "Opname",
    tag: "Gratis en vrijblijvend",
    text: "We bekijken de situatie op locatie en bespreken uw wensen en de mogelijkheden.",
    get: "Een afspraak op locatie en een eerlijk beeld van wat er kan.",
  },
  {
    nr: "02",
    title: "Plan",
    tag: "Binnen 5 werkdagen",
    text: "Werkzaamheden, planning en uitvoering worden uitgewerkt in een heldere offerte met vaste afspraken.",
    get: "Een heldere offerte met planning en vaste afspraken.",
  },
  {
    nr: "03",
    title: "Realisatie",
    tag: "Eigen vakmensen",
    text: "Onze eigen mensen voeren het project vakkundig en netjes uit. U houdt één vast aanspreekpunt.",
    get: "Eén vast aanspreekpunt, en meerwerk alleen na uw akkoord.",
  },
  {
    nr: "04",
    title: "Oplevering",
    tag: "Gereed voor gebruik",
    text: "Alles wordt gecontroleerd, opgeleverd en is gereed voor gebruik. Ook daarna blijven we bereikbaar.",
    get: "Een gecontroleerde oplevering, en ook daarna blijven we bereikbaar.",
  },
];

const services = [
  {
    icon: <Hammer size={36} />,
    title: "Bouw",
    text: "Van fundering en constructie tot timmerwerk en afbouw.",
    items: ["Nieuwbouw van woningen en bedrijfspanden", "Aanbouw, uitbouw en opbouw", "Constructief werk en draagmuren", "Timmerwerk en maatwerk"],
  },
  {
    icon: <Roller size={36} />,
    title: "Renovatie",
    text: "Een bestaand pand een nieuwe toekomst geven.",
    items: ["Sloop- en stripwerk", "Complete woningrenovatie", "Transformatie van bedrijfspanden", "Keukens, badkamers en zolders"],
  },
  {
    icon: <Bolt size={36} />,
    title: "Elektrotechniek",
    text: "Een goede installatie is de basis van elk gebouw.",
    items: ["Groepenkasten vervangen en uitbreiden", "Complete elektrische installaties", "Laadpalen voor thuis en bedrijf", "Zonnepanelen en thuisbatterijen"],
  },
];

const faqs = [
  ["Is een offerte vrijblijvend?", "Ja. De opname op locatie en de offerte zijn altijd gratis en zonder verplichtingen."],
  [
    "In welke regio werken jullie?",
    "Vanuit ons kantoor in Drunen werken wij in de regio 's-Hertogenbosch, Tilburg en omgeving. Ligt uw project verder weg? Neem gerust contact op, dan kijken we wat er mogelijk is.",
  ],
  [
    "Verzorgen jullie ook de elektra bij een verbouwing?",
    "Ja. Bouw, renovatie en elektrotechniek zitten bij ons onder één dak. Dat zorgt voor korte lijnen en één aanspreekpunt.",
  ],
  [
    "Hoe gaan jullie om met meerwerk?",
    "Meerwerk voeren we alleen uit na uw akkoord op een vooraf afgesproken prijs. Zo komt u niet voor verrassingen te staan.",
  ],
];

export default function Home() {
  return (
    <>
      <section aria-label="Intro" className="hero copper">
        <div className="hero__text">
          <h1 className="display h1">Altijd zicht op uw project.</h1>
          <p className="lead">
            Bouwen zonder omwegen. Bouw, renovatie en elektrotechniek onder één dak, met één vast aanspreekpunt. U weet vooraf wat er gebeurt en
            wat het kost, en als er iets verandert, hoort u het direct van ons.
          </p>
          <div className="btn-row">
            <Link href="/contact" className="btn btn--dark">
              Offerte aanvragen
              <Arrow />
            </Link>
            <Link href="#projecten" className="btn btn--outline">
              Bekijk projecten
              <Arrow />
            </Link>
          </div>
        </div>
        <aside className="promise" aria-labelledby="afspraken">
          <h2 id="afspraken">Onze afspraken</h2>
          <dl>
            <div>
              <dt>Opname op locatie</dt>
              <dd>Gratis en vrijblijvend</dd>
            </div>
            <div>
              <dt>Offerte</dt>
              <dd>Binnen 5 werkdagen</dd>
            </div>
            <div>
              <dt>Meerwerk</dt>
              <dd>Alleen na uw akkoord</dd>
            </div>
            <div>
              <dt>Reactie op uw aanvraag</dt>
              <dd>Binnen één werkdag</dd>
            </div>
          </dl>
        </aside>
      </section>

      <ul aria-label="Waarom Lazka" className="trust dark">
        <li>
          <span>
            <Person size={30} />
          </span>
          Eén aanspreekpunt
        </li>
        <li>
          <span>
            <Helmet size={30} />
          </span>
          Vakmensen in eigen huis
        </li>
        <li>
          <span>
            <Clipboard size={30} />
          </span>
          Van plan tot oplevering
        </li>
      </ul>

      <section id="werkwijze" className="section" aria-labelledby="werkwijze-titel">
        <div className="split-head">
          <h2 id="werkwijze-titel" className="display h2">
            Eén project. Eén resultaat.
          </h2>
          <p>Bouwen is spannend genoeg. Daarom werken we in vier heldere stappen, zodat u weet wat er gebeurt, wie er aan de slag is en wat het kost.</p>
        </div>
        <ol className="steps">
          {steps.map((s) => (
            <li key={s.nr}>
              <span aria-hidden="true" className="mono steps__nr">
                {s.nr}
              </span>
              <div className="steps__body">
                <div className="steps__title">
                  <h3 className="display">{s.title}</h3>
                  <span className="mono tag">{s.tag}</span>
                </div>
                {s.text}
              </div>
              <div className="steps__get">
                <strong>U krijgt</strong>
                <br />
                {s.get}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="projecten" className="projects" aria-label="Projecten">
        <div className="feature dark">
          <div className="feature__text">
            <span className="eyebrow">Uitgelicht, realisatie 2026 / 2027</span>
            <h2 className="display">
              Grotestraat 133
              <br />
              Drunen
            </h2>
            <p>
              Van voormalige slagerij naar een moderne bedrijfsruimte met twee appartementen. Een mooi voorbeeld van wat wij doen: bestaande bouw
              nieuw leven inblazen.
            </p>
            <Link href="/contact" className="btn btn--outline">
              Ook een pand met plannen?
              <Arrow />
            </Link>
          </div>
          <figure className="feature__media" style={{ margin: 0 }}>
            <Image
              src="/images/grotestraat-133-impressie.webp"
              alt="Impressie van Grotestraat 133 in Drunen: een bakstenen pand met een glazen pui"
              fill
              sizes="(max-width: 900px) 100vw, 60vw"
              priority={false}
            />
            <figcaption>Impressie: bedrijfsruimte en 2 appartementen</figcaption>
          </figure>
        </div>
      </section>

      <section id="diensten" className="section dark" aria-labelledby="diensten-titel">
        <h2 id="diensten-titel" className="display h2">
          Bouw en techniek onder één dak.
        </h2>
        <div className="services">
          {services.map((s) => (
            <div key={s.title} className="service">
              <span className="service__icon">{s.icon}</span>
              <h3 className="display">{s.title}</h3>
              <p>{s.text}</p>
              <ul>
                {s.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section copper proof" aria-label="Onze belofte">
        <h2 className="display h2">We zeggen wat we doen en doen wat we zeggen.</h2>
        <div className="proof__fact">
          <div>
            <strong>96%</strong>
            <span>binnen planning</span>
          </div>
          <p className="lead">Ook als iets tegenvalt, hoort u het direct van ons. Meerwerk voeren we alleen uit na uw akkoord, op een vooraf afgesproken prijs.</p>
        </div>
      </section>

      <section className="section region-faq" aria-label="Regio en veelgestelde vragen">
        <div className="region">
          <h2 className="display h2-small">Vanuit Drunen actief in de regio</h2>
          <ul className="towns">
            {site.towns.map((t) => (
              <li key={t}>
                <Pin size={17} />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="faq">
          <h2 className="display h2-small">Veelgestelde vragen</h2>
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={20} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="over" className="about" aria-labelledby="over-titel">
        <div className="about__media">
          <Image src="/images/lazka-bus.jpg" alt="De bus van Lazka bij een project in uitvoering" fill sizes="(max-width: 900px) 100vw, 480px" />
        </div>
        <div className="about__text">
          <h2 id="over-titel" className="display h2">
            We are builders.
          </h2>
          <p>Vertel ons wat u wilt bouwen. We komen bij u kijken, gratis en vrijblijvend.</p>
          <div className="btn-row">
            <Link href="/contact" className="btn btn--dark">
              Offerte aanvragen
              <Arrow />
            </Link>
            <a href={site.phoneHref} className="phone-link">
              <Phone size={20} />
              {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
