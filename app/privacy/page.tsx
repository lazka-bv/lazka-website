import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacyverklaring",
  description: "Hoe Lazka B.V. omgaat met uw persoonsgegevens.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main id="inhoud">
      <section className="page-head">
        <h1 className="page-head__title">Privacy&shy;verklaring</h1>
        <p className="page-head__lead">Laatst bijgewerkt op 18 december 2026.</p>
      </section>
      <section className="section">
        <div className="prose">
        <p>
          Lazka B.V. ({site.street}, {site.postalCode} {site.city}) gaat zorgvuldig om met uw persoonsgegevens en houdt zich aan de Algemene
          Verordening Gegevensbescherming (AVG). Hieronder leest u welke gegevens wij verwerken en waarom.
        </p>

        <h2>Welke gegevens verwerken wij?</h2>
        <p>
          Als u ons mailt, belt of een aanvraag stuurt via deze website, verwerken wij uw naam, e-mailadres, telefoonnummer en de gegevens over uw
          project die u met ons deelt. Een aanvraag via het formulier gaat als e-mail vanuit uw eigen e-mailprogramma naar ons; de website zelf
          bewaart die gegevens niet.
        </p>

        <h2>Waarom verwerken wij deze gegevens?</h2>
        <p>
          Wij gebruiken uw gegevens alleen om contact met u op te nemen over uw aanvraag, een offerte op te stellen en, als u opdracht geeft, de
          overeenkomst uit te voeren.
        </p>

        <h2>Hoe lang bewaren wij uw gegevens?</h2>
        <p>
          Aanvragen die niet tot een opdracht leiden, verwijderen wij uiterlijk twaalf maanden na het laatste contact. Gegevens van klanten bewaren
          wij zo lang als de wettelijke bewaarplicht vereist.
        </p>

        <h2>Sollicitaties</h2>
        <p>
          Solliciteert u bij ons, dan gebruiken wij uw gegevens alleen voor die sollicitatie. Wij verwijderen ze uiterlijk vier weken na afloop
          van de procedure, of na een jaar als u ons toestemming geeft ze langer te bewaren.
        </p>

        <h2>Delen met derden</h2>
        <p>
          Wij verkopen uw gegevens nooit. Wij delen ze alleen met partijen die nodig zijn voor uw project, zoals een constructeur of
          kwaliteitsborger, en met dienstverleners die ons daarbij ondersteunen. Met hen maken wij afspraken over de bescherming van uw gegevens.
        </p>

        <h2>Deze website en cookies</h2>
        <p>
          Deze website plaatst geen cookies en gebruikt geen advertentie- of volgsoftware. De website draait bij Cloudflare; zoals elke webserver
          verwerkt Cloudflare technische gegevens zoals uw IP-adres om de site veilig en bereikbaar te houden.
        </p>

        <h2>Uw rechten</h2>
        <p>
          U kunt uw gegevens inzien, laten corrigeren of laten verwijderen door te mailen naar <a href={`mailto:${site.email}`}>{site.email}</a>.
          Bent u het niet eens met hoe wij met uw gegevens omgaan, dan kunt u een klacht indienen bij de Autoriteit Persoonsgegevens.
        </p>

        <h2>Contact</h2>
        <p>
          Lazka B.V., {site.street}, {site.postalCode} {site.city}
          <br />
          <a href={site.phoneHref}>{site.phoneDisplay}</a>
          <br />
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        </div>
      </section>
    </main>
  );
}
