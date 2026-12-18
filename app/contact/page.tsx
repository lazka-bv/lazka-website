import type { Metadata } from "next";
import Image from "next/image";
import { Foot } from "@/components/Foot";
import { Top } from "@/components/Top";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact | Lazka",
  description: "Bel, mail of kom langs bij Lazka aan De Bosschen 12 in Drunen.",
};

const opnameMail = `mailto:${site.email}?subject=${encodeURIComponent("Aanvraag gratis opname")}`;
const route = "https://www.google.com/maps/dir/?api=1&destination=De+Bosschen+12+5151+RT+Drunen";

export default function ContactPage() {
  return (
    <>
      <Top page="contact" />
      <main id="inhoud">
        <section className="here" aria-labelledby="here-title">
          <figure className="here__photo">
            <Image
              src="/images/drunen-luchtfoto-airpro-waalwijk.webp"
              alt="Drunen vanuit de lucht: daken, straten en de kerk, met de polder op de achtergrond"
              width={1200}
              height={1200}
              sizes="(min-width: 900px) 55vw, 100vw"
              priority
            />
            <figcaption>
              Luchtfoto: <a href="https://airpro-waalwijk.weebly.com/" rel="noopener" target="_blank">Airpro Waalwijk</a> (
              <a href="https://www.youtube.com/channel/UClzPacf4oTt-raOlXoNp6mQ" rel="noopener" target="_blank">
                YouTube
              </a>
              )
            </figcaption>
          </figure>
          <div className="here__text">
            <h1 id="here-title" className="here__title">
              Hier bouwen we.
            </h1>
            <p className="here__lead">Vanuit Drunen, voor Drunen, Waalwijk, &apos;s-Hertogenbosch en de dorpen ertussen.</p>
          </div>
        </section>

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
          <div className="ways__opname">
            <p>Liever meteen een afspraak? De opname op locatie is gratis en vrijblijvend.</p>
            <a href={opnameMail} className="ways__button">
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
      <Foot />
    </>
  );
}
