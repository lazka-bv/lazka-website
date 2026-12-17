import Link from "next/link";
import { Logo } from "./Logo";
import { Arrow } from "./Icons";

const links = [
  ["/#projecten", "Projecten"],
  ["/#diensten", "Diensten"],
  ["/#werkwijze", "Werkwijze"],
  ["/#over", "Over Lazka"],
] as const;

export function Header() {
  return (
    <header className="site-header">
      <a className="skip" href="#inhoud">
        Naar de inhoud
      </a>
      <Link href="/" aria-label="Lazka, naar de homepage" className="site-header__logo">
        <Logo width={190} />
      </Link>
      <nav aria-label="Hoofdmenu" className="site-header__nav">
        {links.map(([href, label]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
        <Link href="/contact" className="site-header__cta">
          Offerte aanvragen
          <Arrow />
        </Link>
      </nav>
    </header>
  );
}
