"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { site } from "@/lib/site";

const links = [
  ["/#diensten", "Diensten"],
  ["/#werkwijze", "Werkwijze"],
  ["/#projecten", "Projecten"],
  ["/vacatures", "Vacatures"],
] as const;

/** The site header, laid out as on lazka.nl: logo left, menu right, Contact as the one button. */
export function Top() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (href: string) => (pathname.replace(/\/$/, "") === href ? "page" : undefined);

  return (
    <header className={`top${open ? " is-open" : ""}`}>
      <div className="top__bar">
        <Link href="/" className="top__logo" aria-label="Lazka, naar de homepage">
          <Logo width={150} />
        </Link>
        <nav aria-label="Hoofdmenu" className="top__nav">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={current(href)} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <a href={site.phoneHref} className="top__phone">
            <Icon name="telefoon" size={18} />
            {site.phoneDisplay}
          </a>
          <Link href="/contact" className="top__contact" aria-current={current("/contact")} onClick={() => setOpen(false)}>
            Contact
          </Link>
        </nav>
        <button type="button" className="top__toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span className="top__burger" aria-hidden="true" />
          {open ? "Sluiten" : "Menu"}
        </button>
      </div>
      <nav id="menu" aria-label="Menu" className="menu" hidden={!open}>
        <ul>
          {links.map(([href, label]) => (
            <li key={href}>
              <Link href={href} aria-current={current(href)} onClick={() => setOpen(false)}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/contact" className="button button--copper" onClick={() => setOpen(false)}>
          Contact
        </Link>
        <p>
          <a href={site.phoneHref}>{site.phoneDisplay}</a>
          <br />
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </nav>
    </header>
  );
}
