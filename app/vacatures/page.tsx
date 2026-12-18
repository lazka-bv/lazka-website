import type { Metadata } from "next";
import Link from "next/link";
import { services, vacatures } from "@/lib/concept";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Vacatures",
  alternates: { canonical: "/vacatures" },
  description: "Werken bij Lazka in Drunen: bouw, renovatie en elektrotechniek in één team.",
};

/** What each service means for someone who works on it. */
const werk: Record<string, string> = {
  nieuwbouw: "Woningen en bedrijfspanden, van casco tot oplevering.",
  renovatie: "Particuliere woningen, bedrijfspanden en onderhoud van woonwijken.",
  domotica: "Elektra en slimme installaties, vanaf de eerste tekening.",
  service: "Dagelijks onderhoud, voor één pand of een hele wijk.",
};

const sollicitatie = (functie?: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(functie ? `Sollicitatie: ${functie}` : "Open sollicitatie")}&body=${encodeURIComponent(
    "Wie ik ben:\n\nWat ik doe of wil doen:\n\nTelefoon:\n",
  )}`;

export default function VacaturesPage() {
  return (
    <main id="inhoud">
      <section className="page-head" aria-labelledby="page-title">
        <h1 id="page-title" className="page-head__title">
          Werken bij Lazka
        </h1>
        <p className="page-head__lead">
          Bij Lazka werken bouw, renovatie en elektra in één team. Je ziet het hele project, van de eerste opname tot de oplevering, en je werkt
          samen met de andere vakken in plaats van na ze.
        </p>
      </section>

      {vacatures.length > 0 && (
        <section className="section" aria-labelledby="open-title">
          <div className="section__head">
            <h2 id="open-title" className="section__title">
              We zoeken
            </h2>
            <p>Vakmensen voor ons eigen team.</p>
          </div>
          <ul className="vacatures">
            {vacatures.map((v) => (
              <li key={v.id} id={v.id} className="vacature">
                <h3>{v.title}</h3>
                {v.hours && <p className="vacature__hours">{v.hours}</p>}
                <p>{v.text}</p>
                {v.asks && v.asks.length > 0 && (
                  <ul>
                    {v.asks.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                )}
                <a href={sollicitatie(v.title)} className="button">
                  Solliciteer direct
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="section section--paper" aria-labelledby="vakken-title">
        <div className="section__head">
          <h2 id="vakken-title" className="section__title">
            Waar je aan werkt
          </h2>
          <p>Woningen en bedrijfspanden in Drunen, Waalwijk, &apos;s-Hertogenbosch en omgeving. Dit is ons werk:</p>
        </div>
        <ul className="vakken">
          {services.map((s) => (
            <li key={s.id}>
              <h3>{s.name}</h3>
              <p>{werk[s.id]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="sollicitatie-title">
        <div className="apply">
          <div>
            <h2 id="sollicitatie-title" className="section__title">
              {vacatures.length > 0 ? "Staat jouw vak er niet bij?" : "Stuur een open sollicitatie"}
            </h2>
            <p>
              Vertel kort wie je bent en wat je doet. Een cv mag, maar hoeft niet. Liever eerst even praten? Bel ons op{" "}
              <a href={site.phoneHref}>{site.phoneDisplay}</a>.
            </p>
          </div>
          <a href={sollicitatie()} className="button">
            Mail je sollicitatie
          </a>
        </div>
        <p className="apply__note">
          We gebruiken je gegevens alleen voor je sollicitatie. Lees meer in onze <Link href="/privacy">privacyverklaring</Link>.
        </p>
      </section>
    </main>
  );
}
