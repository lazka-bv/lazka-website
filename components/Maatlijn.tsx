import type { CSSProperties } from "react";

type Point = { title: string; note?: string };

/**
 * A dimension line, as on a building drawing: points on a line, with the
 * time between them written on the line. Used for promises that are measured
 * in time, so every label is a real commitment.
 */
export function Maatlijn({
  points,
  spans,
  total,
  caption,
  animate = false,
}: {
  points: Point[];
  spans: string[];
  total?: string;
  caption: string;
  animate?: boolean;
}) {
  return (
    <figure className={animate ? "maat maat--animate" : "maat"} style={{ "--n": spans.length, "--cols": spans.length + 1 } as CSSProperties}>
      <figcaption className="sr-only">{caption}</figcaption>
      <ol className="maat__track">
        {points.map((p, i) => (
          <li key={p.title} className="maat__step" style={{ "--i": i } as CSSProperties}>
            <span className="maat__point">{p.title}</span>
            {p.note && <span className="maat__note">{p.note}</span>}
            {i < spans.length && (
              <span className="maat__span">
                <span className="sr-only">daarna, </span>
                {spans[i]}
              </span>
            )}
          </li>
        ))}
      </ol>
      {total && (
        <p className="maat__total">
          <span>{total}</span>
        </p>
      )}
    </figure>
  );
}
