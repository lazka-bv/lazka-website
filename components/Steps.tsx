"use client";

import { useEffect, useRef, useState } from "react";
import { steps } from "@/lib/concept";

/**
 * The four steps of a job on one line. The line fills as the visitor scrolls
 * past, step by step, and stays filled once drawn; with reduced motion it is
 * shown full.
 */
export function Steps() {
  const ref = useRef<HTMLOListElement>(null);
  const [p, setP] = useState(0);
  const n = steps.length;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setP(1);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.45 - r.height;
      const v = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
      // Forward only: a drawing that is built stays built (Brand Look, motion).
      setP((prev) => Math.max(prev, v));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const pos = p * (n - 1);

  return (
    <ol ref={ref} className="steps">
      {steps.map((s, i) => (
        <li
          key={s.title}
          className={`step${pos >= i - 0.02 && p > 0 ? " is-on" : ""}`}
          style={{ "--f": Math.min(1, Math.max(0, pos - i)) } as React.CSSProperties}
        >
          <span className="step__node" aria-hidden="true" />
          {i < n - 1 && (
            <span className="step__seg" aria-hidden="true">
              <span />
            </span>
          )}
          <h3 className="step__title">{s.title}</h3>
          <p className="step__promise">{s.promise}</p>
          <p className="step__text">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
