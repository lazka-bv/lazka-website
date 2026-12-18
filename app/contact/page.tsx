import type { Metadata } from "next";
import { Here } from "@/components/Region";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
  description: "Bel, mail of kom langs bij Lazka aan De Bosschen 12 in Drunen.",
};

const opnameMail = `mailto:${site.email}?subject=${encodeURIComponent("Aanvraag gratis opname")}`;
const route = "https://www.google.com/maps/dir/?api=1&destination=De+Bosschen+12+5151+RT+Drunen";

export default function ContactPage() {
  return (
    <main id="inhoud">
      <Here>
        <h1 id="here-title" className="here__title">
          Vanuit Drunen actief in het hart van Brabant
        </h1>
        <p className="here__lead">
          Ons kantoor staat aan De Bosschen in Drunen. Van daaruit bouwen en verbouwen we in de hele regio, tot in Breda, Tilburg, Boxtel en Oss.
        </p>
      </Here>

        <section className="ways" aria-label="Contact">
          <ul className="ways__list">
            <li>
              <h2>Bel</h2>
              <a href={site.phoneHref} className="ways__big">
                {site.phoneDisplay}
              </a>
              <p>Maandag tot en met vrijdag 07:30 tot 17:00, zaterdag op afspraak.</p>
            </li>
            <li>
              <h2>Mail</h2>
              <a href={`mailto:${site.email}`} className="ways__big">
                {site.email}
              </a>
              <p>U hoort binnen één werkdag van ons.</p>
            </li>
            <li>
              <h2>Kom langs</h2>
              <address className="ways__big">
                {site.street}
                <br />
                {site.postalCode} {site.city}
              </address>
              <p>
                <a href={route} rel="noopener" target="_blank">
                  Plan uw route
                </a>
              </p>
            </li>
          </ul>
          <div className="ways__opname" id="opname">
            <p>Liever meteen een afspraak? De opname op locatie is gratis en vrijblijvend.</p>
            <a href={opnameMail} className="button">
              Vraag een gratis opname aan
            </a>
          </div>
          <dl className="ways__facts">
            <div>
              <dt>Bedrijf</dt>
              <dd>{site.name}</dd>
            </div>
            <div>
              <dt>KvK</dt>
              <dd>{site.kvk}</dd>
            </div>
            <div>
              <dt>BTW</dt>
              <dd>{site.btw}</dd>
            </div>
          </dl>
        </section>
    </main>
  );
}
