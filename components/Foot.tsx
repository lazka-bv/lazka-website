import Link from "next/link";
import { Logo } from "./Logo";
import { services } from "@/lib/concept";
import { site } from "@/lib/site";

/** The footer, as on lazka.nl: who we are, the services, the pages, how to reach us. */
export function Foot() {
  return (
    <footer className="foot">
      <div className="foot__grid">
        <div className="foot__brand">
          <Logo width={170} ink="currentColor" />
          <p>Bouw, renovatie en elektrotechniek in één team, vanuit Drunen.</p>
        </div>
        <nav aria-label="Diensten">
          <h2>Diensten</h2>
          <ul>
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/#${s.id}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Lazka">
          <h2>Lazka</h2>
          <ul>
            <li>
              <Link href="/#werkwijze">Werkwijze</Link>
            </li>
            <li>
              <Link href="/#projecten">Projecten</Link>
            </li>
            <li>
              <Link href="/vacatures">Vacatures</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              <Link href="/brand">Huisstijl</Link>
            </li>
          </ul>
        </nav>
        <div>
          <h2>Contact</h2>
          <address>
            {site.street}
            <br />
            {site.postalCode} {site.city}
          </address>
          <p>
            <a href={site.phoneHref}>{site.phoneDisplay}</a>
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
      </div>
      <div className="foot__base">
        <p>
          © 2026 {site.name} · KvK {site.kvk} · BTW {site.btw}
        </p>
        <Link href="/privacy">Privacyverklaring</Link>
      </div>
    </footer>
  );
}
