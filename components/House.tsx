"use client";

import { useEffect, useRef, useState } from "react";

const layers = ["Constructie", "Installatie en elektra", "Afwerking"] as const;

/**
 * A section drawing of a house that builds itself. On load the construction
 * is drawn in outline; then the construction fills, the installations run
 * through it and the finishing makes it a home. Scrolling drives the build;
 * a visitor who stays put sees it finish slowly by itself. Forward only:
 * once built it stays built. With reduced motion, or without
 * JavaScript, the house is shown finished.
 */
export function House() {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setP(1);
      return;
    }
    let a = 0;
    let b = 1;
    const measure = () => {
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top + window.scrollY;
      a = Math.max(0, top - vh * 0.85);
      b = a + Math.max(vh * 0.3, 220);
    };
    // Without scrolling, the build runs by itself after the outline is drawn.
    const t0 = performance.now() + 2400;
    const duration = 6000;
    let tick = 0;
    const run = (now: number) => {
      const v = Math.min(1, Math.max(0, (now - t0) / duration));
      setP((prev) => Math.max(prev ?? 0, v));
      if (v < 1) tick = requestAnimationFrame(run);
    };
    tick = requestAnimationFrame(run);

    let frame = 0;
    const update = () => {
      frame = 0;
      const v = Math.min(1, Math.max(0, (window.scrollY - a) / (b - a)));
      setP((prev) => Math.max(prev ?? 0, v));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(tick);
    };
  }, []);

  const seg = (i: number) => (p === null ? undefined : Math.min(1, Math.max(0, p * 3 - i)));
  const style =
    p === null ? undefined : ({ "--p1": seg(0), "--p2": seg(1), "--p3": seg(2) } as React.CSSProperties);

  return (
    <figure ref={ref} className="house" style={style} data-impeccable-ignore="hard-offset-shadow">
      <svg viewBox="0 0 560 470" role="img" aria-labelledby="house-title">
        <title id="house-title">
          Doorsnede van een woning: constructie, installatie en elektra, en afwerking, gebouwd door één team
        </title>
        <defs>
          <pattern id="house-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="6" stroke="currentColor" strokeWidth="1.5" />
          </pattern>
        </defs>

        {/* Afwerking, behind: the rooms become rooms */}
        <g className="house__a">
          <rect x="126" y="298" width="170" height="108" className="house__room" />
          <rect x="304" y="298" width="110" height="108" className="house__room" />
          <rect x="126" y="190" width="170" height="96" className="house__room" />
          <rect x="304" y="190" width="110" height="96" className="house__room" />
          <polygon points="126,178 270,66 414,178" className="house__room" />
        </g>

        {/* Constructie: drawn in outline on load, filled on scroll */}
        <g className="house__c">
          <path pathLength={1} style={{ "--d": 0 } as React.CSSProperties} d="M10 420 H100 M440 420 H550" />
          <rect pathLength={1} style={{ "--d": 1 } as React.CSSProperties} x="110" y="406" width="320" height="14" />
          <rect pathLength={1} style={{ "--d": 1 } as React.CSSProperties} x="100" y="420" width="36" height="30" className="house__found" />
          <rect pathLength={1} style={{ "--d": 1 } as React.CSSProperties} x="404" y="420" width="36" height="30" className="house__found" />
          <rect pathLength={1} style={{ "--d": 2 } as React.CSSProperties} x="110" y="190" width="16" height="216" />
          <rect pathLength={1} style={{ "--d": 2 } as React.CSSProperties} x="414" y="190" width="16" height="216" />
          <rect pathLength={1} style={{ "--d": 3 } as React.CSSProperties} x="126" y="286" width="74" height="12" />
          <rect pathLength={1} style={{ "--d": 3 } as React.CSSProperties} x="296" y="286" width="118" height="12" />
          <rect pathLength={1} style={{ "--d": 3 } as React.CSSProperties} x="296" y="298" width="8" height="24" />
          <rect pathLength={1} style={{ "--d": 3 } as React.CSSProperties} x="296" y="190" width="8" height="12" />
          <rect pathLength={1} style={{ "--d": 4 } as React.CSSProperties} x="110" y="178" width="320" height="12" />
          <polygon
            pathLength={1}
            style={{ "--d": 5 } as React.CSSProperties}
            points="86,194 258,36 282,36 454,194 428,194 270,62 112,194"
          />
        </g>

        {/* Afwerking: windows, stairs, kitchen, bath, bed */}
        <g className="house__a">
          <g className="house__window">
            <rect x="110" y="330" width="16" height="50" />
            <rect x="110" y="214" width="16" height="48" />
            <rect x="414" y="330" width="16" height="36" />
            <rect x="414" y="214" width="16" height="36" />
            <path d="M118 330 V380 M118 214 V262 M422 330 V366 M422 214 V250" />
          </g>
          <path d="M200 406 h12 v-13.5 h12 v-13.5 h12 v-13.5 h12 v-13.5 h12 v-13.5 h12 v-13.5 h12 v-13.5 h12 v-13.5" />
          <path d="M200 286 V250 H296 M224 286 V250 M248 286 V250 M272 286 V250" />
          <rect x="140" y="384" width="50" height="22" />
          <rect x="132" y="266" width="60" height="20" />
          <rect x="132" y="252" width="6" height="14" />
          <rect x="340" y="370" width="74" height="36" />
          <rect x="350" y="312" width="64" height="22" />
          <rect x="330" y="264" width="84" height="22" />
          <path d="M304 226 H414 M304 236 H414 M304 246 H414 M304 256 H414 M324 226 V264 M344 226 V264 M364 226 V264 M384 226 V264 M404 226 V264" className="house__tiles" />
        </g>

        {/* Installatie en elektra: copper, through the whole house */}
        <g className="house__i">
          <polygon pathLength={1} points="330,69 415,147 419,142.6 334,64.6" />
          <rect pathLength={1} x="306" y="336" width="16" height="30" className="house__box" />
          <path pathLength={1} d="M314 336 V194 H360 V200" />
          <circle pathLength={1} cx="360" cy="205" r="5" />
          <path pathLength={1} d="M314 336 V302 H170 V308" />
          <circle pathLength={1} cx="170" cy="313" r="5" />
          <path pathLength={1} d="M400 150 V344 H322" />
          <path pathLength={1} d="M520 436 H394 V258 H382" />
          <path pathLength={1} d="M314 366 V430 H47 V420" />
          <rect pathLength={1} x="40" y="372" width="14" height="48" />
          <path pathLength={1} d="M322 352 H332 V346 H338 V358 H332 V352" />
        </g>
      </svg>
      <figcaption>
        <ol className="house__legend">
          {layers.map((l, i) => (
            <li key={l} className={p === null || (seg(i) ?? 0) > 0 ? "is-on" : undefined}>
              {l}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
