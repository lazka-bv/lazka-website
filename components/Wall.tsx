"use client";

import { useEffect, useRef, useState } from "react";

const layers = [
  { id: "afwerking", name: "Afwerking", team: "Renovatie", text: "Stucwerk, tegels, de keuken: wat u straks ziet." },
  { id: "installatie", name: "Installatie", team: "Domotica en elektra", text: "Leidingen, dozen en groepen: wat u straks gebruikt." },
  { id: "constructie", name: "Constructie", team: "Bouw", text: "Muren, balken en fundering: wat alles draagt." },
] as const;

/**
 * A wall taken apart into its three layers, one per trade. It opens once, when
 * it comes into view; with reduced motion it is shown open straight away.
 */
export function Wall() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpen(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOpen(true);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`wall${open ? " is-open" : ""}`} data-active={active ?? undefined}>
      <svg viewBox="110 16 680 350" role="img" aria-labelledby="wall-title wall-desc" className="wall__drawing">
        <title id="wall-title">Een muur in drie lagen</title>
        <desc id="wall-desc">Van voor naar achter: de afwerking, de installatie en de constructie.</desc>
        <defs>
          <pattern id="brick" width="48" height="24" patternUnits="userSpaceOnUse">
            <path d="M0 0.5H48M0 12.5H48M24 0.5V12.5M0.5 12.5V24.5M48 12.5V24.5" stroke="currentColor" strokeWidth="1" fill="none" />
          </pattern>
          <pattern id="tile" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M0 0.5H30M0.5 0V30" stroke="currentColor" strokeWidth="0.75" fill="none" />
          </pattern>
        </defs>
        <g className="wall__layer wall__layer--afwerking" data-layer="afwerking">
          <rect x="150" y="30" width="56" height="300" className="wall__fill" />
          <rect x="150" y="190" width="56" height="140" fill="url(#tile)" className="wall__pattern" />
          <rect x="150.5" y="30.5" width="55" height="299" className="wall__edge" />
        </g>
        <g className="wall__layer wall__layer--installatie" data-layer="installatie">
          <rect x="330" y="30" width="96" height="300" className="wall__fill" />
          <path d="M366 30V150M390 30V96" className="wall__wire" />
          <rect x="354" y="150" width="28" height="28" className="wall__box" />
          <circle cx="368" cy="164" r="6" className="wall__wire" />
          <path d="M390 96H404V240" className="wall__wire" />
          <rect x="390" y="240" width="28" height="28" className="wall__box" />
          <rect x="330.5" y="30.5" width="95" height="299" className="wall__edge" />
        </g>
        <g className="wall__layer wall__layer--constructie" data-layer="constructie">
          <rect x="560" y="30" width="200" height="300" className="wall__fill" />
          <rect x="560" y="30" width="200" height="300" fill="url(#brick)" className="wall__pattern" />
          <rect x="548" y="96" width="224" height="22" className="wall__beam" />
          <rect x="560.5" y="30.5" width="199" height="299" className="wall__edge" />
        </g>
        <path d="M110 350H790" className="wall__ground" />
      </svg>
      <ol className="wall__legend">
        {layers.map((l, i) => (
          <li key={l.id}>
            <button
              type="button"
              aria-pressed={active === l.id}
              onClick={() => setActive((a) => (a === l.id ? null : l.id))}
              onMouseEnter={() => setActive(l.id)}
              onMouseLeave={() => setActive(null)}
            >
              <span className="wall__nr" aria-hidden="true">
                {i + 1}
              </span>
              <span className="wall__name">{l.name}</span>
              <span className="wall__team">{l.team}</span>
              <span className="wall__text">{l.text}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
