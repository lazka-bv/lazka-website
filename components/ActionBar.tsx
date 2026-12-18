"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "./Icons";
import { site } from "@/lib/site";

/** On phones: calling and requesting an opname stay one tap away. */
export function ActionBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/contact")) return null;
  return (
    <div className="action-bar">
      <a href={site.phoneHref} className="btn btn--line">
        <Phone size={18} />
        Bellen
      </a>
      <Link href="/contact" className="btn btn--primary">
        Gratis opname aanvragen
      </Link>
    </div>
  );
}
