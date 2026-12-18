import Link from "next/link";
import { Logo } from "./Logo";
import { services } from "@/lib/content";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__grid">
        <div className="site-footer__brand">
          <Logo width={210} ink="currentColor" />
          <p>Bouw, renovatie en elektrotechniek in één team, vanuit Drunen.</p>
        </div>
        <nav aria-label="Diensten" className="site-footer__col">
          <h2>Diensten</h2>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/diensten/${s.slug}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Lazka" className="site-footer__col">
          <h2>Lazka</h2>
          <ul>
            <li>
              <Link href="/werkwijze">Werkwijze</Link>
            </li>
            <li>
              <Link href="/projecten">Projecten</Link>
            </li>
            <li>
              <Link href="/over-ons">Over ons</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </nav>
        <div className="site-footer__col">
          <h2>Contact</h2>
          <address>
            {site.name}
            <br />
            {site.street}
            <br />
            {site.postalCode} {site.city}
          </address>
          <ul>
            <li>
              <a href={site.phoneHref}>{site.phoneDisplay}</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap site-footer__legal">
        <span>© {new Date().getFullYear()} {site.name}</span>
        {site.kvk && <span>KvK {site.kvk}</span>}
        {site.btw && <span>BTW {site.btw}</span>}
        <Link href="/privacy">Privacyverklaring</Link>
      </div>
    </footer>
  );
}
