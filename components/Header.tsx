"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { Close, Menu, Phone } from "./Icons";
import { services } from "@/lib/content";
import { site } from "@/lib/site";

const links = [
  ["/werkwijze", "Werkwijze"],
  ["/projecten", "Projecten"],
  ["/over-ons", "Over ons"],
  ["/contact", "Contact"],
] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);

  return (
    <header className="site-header">
      <a className="skip" href="#inhoud">
        Naar de inhoud
      </a>
      <div className="site-header__bar">
        <Link href="/" aria-label="Lazka, naar de homepage" className="site-header__logo">
          <Logo width={148} ink="currentColor" tagline={false} />
        </Link>
        <nav aria-label="Hoofdmenu" className="site-header__nav">
          <Link href="/diensten" aria-current={current("/diensten")}>
            Diensten
          </Link>
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={current(href)}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="site-header__actions">
          <a className="site-header__phone" href={site.phoneHref}>
            <Phone size={18} />
            {site.phoneDisplay}
          </a>
          <Link href="/contact" className="btn btn--primary btn--small">
            Gratis opname aanvragen
          </Link>
          <button
            type="button"
            className="site-header__toggle"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <Close size={22} /> : <Menu size={22} />}
            <span>{open ? "Sluiten" : "Menu"}</span>
          </button>
        </div>
      </div>
      <div id="menu" className="menu" hidden={!open}>
        <nav aria-label="Menu" className="menu__inner">
          <p className="menu__group">Diensten</p>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/diensten/${s.slug}`} aria-current={current(`/diensten/${s.slug}`)}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
          <ul>
            {links.map(([href, label]) => (
              <li key={href}>
                <Link href={href} aria-current={current(href)}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="menu__contact">
            <Link href="/contact" className="btn btn--primary">
              Gratis opname aanvragen
            </Link>
            <a href={site.phoneHref}>
              <Phone size={18} />
              {site.phoneDisplay}
            </a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
