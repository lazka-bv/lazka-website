import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { promises, team } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Over ons",
  description: "Lazka B.V. uit Drunen: bouw, renovatie en elektrotechniek in één team, met eigen vakmensen en vaste afspraken.",
  alternates: { canonical: "/over-ons" },
};

export default function OverOnsPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <Breadcrumbs trail={[["/over-ons", "Over ons"]]} />
          <h1 className="display">We are builders.</h1>
          <p className="lead">
            Lazka is een bouwbedrijf uit Drunen. We bouwen, verbouwen en transformeren woningen en bedrijfspanden, en we doen de elektra zelf.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap split">
          <div className="prose">
            <h2 className="h3">Eén team, van sloop tot oplevering</h2>
            <p>
              Bij een verbouwing hebben bouw en elektra elkaar steeds nodig. Een muur gaat eruit, de groepenkast moet mee, de keuken krijgt nieuwe
              aansluitingen. Daarom zitten bouw, renovatie en elektrotechniek bij Lazka in één team. Onze eigen vakmensen voeren het werk uit, en u
              houdt één vast aanspreekpunt.
            </p>
            <h2 className="h3">Ook onze eigen projecten</h2>
            <p>
              We ontwikkelen ook zelf. Aan de Grotestraat 133 in Drunen maken we van een voormalige slagerij een bedrijfsruimte met twee
              appartementen. <Link href="/projecten/grotestraat-133-drunen">Bekijk het project</Link>.
            </p>
          </div>
          <dl className="ledger ledger--light" aria-label="Onze afspraken">
            {promises.map((p) => (
              <div key={p.label}>
                <dt>{p.label}</dt>
                <dd>{p.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {team.length > 0 && (
        <section className="section section--concrete" aria-labelledby="team-title">
          <div className="wrap">
            <h2 id="team-title" className="h2">
              Wie u tegenkomt
            </h2>
            <ul className="team">
              {team.map((m) => (
                <li key={m.name}>
                  <p className="team__name">{m.name}</p>
                  <p>{m.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section section--ruled" aria-labelledby="gegevens-title">
        <div className="wrap split">
          <h2 id="gegevens-title" className="h2">
            Bedrijfsgegevens
          </h2>
          <dl className="ledger ledger--light">
            <div>
              <dt>Naam</dt>
              <dd>{site.name}</dd>
            </div>
            <div>
              <dt>Kantoor</dt>
              <dd>
                {site.street}, {site.postalCode} {site.city}
              </dd>
            </div>
            <div>
              <dt>Telefoon</dt>
              <dd>
                <a href={site.phoneHref}>{site.phoneDisplay}</a>
              </dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </dd>
            </div>
            {site.kvk && (
              <div>
                <dt>KvK</dt>
                <dd>{site.kvk}</dd>
              </div>
            )}
            {site.btw && (
              <div>
                <dt>BTW</dt>
                <dd>{site.btw}</dd>
              </div>
            )}
          </dl>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
