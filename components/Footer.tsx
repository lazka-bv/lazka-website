import Link from "next/link";
import { Logo } from "./Logo";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__brand">
        <Logo width={190} />
        <p>Uw specialist in bouw, renovatie en elektrotechniek. Van sloop tot oplevering.</p>
        <strong>Wij bouwen aan morgen.</strong>
      </div>
      <div className="site-footer__col">
        <h2>Diensten</h2>
        <Link href="/#diensten">Bouw</Link>
        <Link href="/#diensten">Renovatie</Link>
        <Link href="/#diensten">Elektrotechniek</Link>
      </div>
      <div className="site-footer__col">
        <h2>Lazka</h2>
        <Link href="/#projecten">Projecten</Link>
        <Link href="/#werkwijze">Werkwijze</Link>
        <Link href="/#over">Over Lazka</Link>
        <Link href="/contact">Contact</Link>
      </div>
      <div className="site-footer__col">
        <h2>Contact</h2>
        <p>
          {site.street}
          <br />
          {site.postalCode} {site.city}
        </p>
        <a href={site.phoneHref}>{site.phone}</a>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </div>
      <div className="site-footer__legal">
        <span>© {new Date().getFullYear()} Lazka B.V.</span>
        <Link href="/privacy">Privacyverklaring</Link>
      </div>
    </footer>
  );
}
