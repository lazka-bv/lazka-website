"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The region around Drunen on an aerial photo, with a line drawn from Drunen to
 * every town Lazka works in. Town positions are real coordinates (PDOK
 * Locatieserver, woonplaats centroids) projected onto the photo, which covers
 * the bounding box below in Web Mercator (PDOK luchtfoto, Actueel_ortho25).
 */
const box = { west: 4.97, east: 5.6, south: 51.505, north: 51.815 };

const merc = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
const project = (lon: number, lat: number) => ({
  x: ((lon - box.west) / (box.east - box.west)) * 100,
  y: ((merc(box.north) - merc(lat)) / (merc(box.north) - merc(box.south))) * 100,
});

type Side = "left" | "right" | "above" | "below";
const towns: { name: string; lon: number; lat: number; side: Side }[] = [
  { name: "Heusden", lon: 5.1412, lat: 51.7356, side: "above" },
  { name: "Waalwijk", lon: 5.0689, lat: 51.6943, side: "below" },
  { name: "'s-Hertogenbosch", lon: 5.2957, lat: 51.71, side: "right" },
  { name: "Vught", lon: 5.2795, lat: 51.6501, side: "right" },
  { name: "Tilburg", lon: 5.0453, lat: 51.5727, side: "right" },
  { name: "Boxtel", lon: 5.3083, lat: 51.584, side: "right" },
  { name: "Oss", lon: 5.5217, lat: 51.7649, side: "left" },
];
const home = { name: "Drunen", lon: 5.1348, lat: 51.6682 };

const H = 100 / 1.2607; // the photo's height in the same units as its width (100)

/** The contact page's opening: the map with the town list beside it. Hovering a town lights its line. */
export function Here({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <section className="here" aria-labelledby="here-title">
      <figure className="here__map">
        <Region active={active} />
        <figcaption>
          Luchtfoto:{" "}
          <a href="https://www.beeldmateriaal.nl/" rel="noopener" target="_blank">
            Beeldmateriaal Nederland
          </a>{" "}
          (CC BY 4.0)
        </figcaption>
      </figure>
      <div className="here__text">
        {children}
        <ul className="here__towns" aria-label="Plaatsen waar we werken">
          {[home, ...towns].map((t) => (
            <li
              key={t.name}
              onMouseEnter={() => setActive(t.name)}
              onMouseLeave={() => setActive(null)}
              className={t.name === home.name ? "is-home" : undefined}
            >
              {t.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Region({ active, eager = false }: { active?: string | null; eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const o = project(home.lon, home.lat);
  const points = towns
    .map((t) => {
      const p = project(t.lon, t.lat);
      return { ...t, ...p, d: Math.hypot(p.x - o.x, ((p.y - o.y) * H) / 100) };
    })
    .sort((a, b) => a.d - b.d);

  return (
    <div ref={ref} className={`region${inView ? " is-in" : ""}`} data-active={active ?? undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/regio-luchtfoto-beeldmateriaal.webp"
        alt=""
        width={1600}
        height={1269}
        className="region__photo"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        decoding="async"
      />
      <svg viewBox={`0 0 100 ${H}`} className="region__lines" aria-hidden="true" preserveAspectRatio="none">
        {points.map((p, i) => (
          <line
            key={p.name}
            x1={o.x}
            y1={(o.y * H) / 100}
            x2={p.x}
            y2={(p.y * H) / 100}
            pathLength={1}
            className={active === p.name ? "on" : undefined}
            style={{ "--i": i } as React.CSSProperties}
          />
        ))}
      </svg>
      <span className="region__home" style={{ left: `${o.x}%`, top: `${o.y}%` }}>
        <span className="region__pulse" aria-hidden="true" />
        <span className="region__label region__label--below">Drunen</span>
      </span>
      {points.map((p, i) => (
        <span
          key={p.name}
          className={`region__town${active === p.name ? " is-active" : ""}`}
          style={{ left: `${p.x}%`, top: `${p.y}%`, "--i": i } as React.CSSProperties}
        >
          <span className={`region__label region__label--${p.side}`}>{p.name}</span>
        </span>
      ))}
    </div>
  );
}
