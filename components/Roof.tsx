"use client";

import { useEffect, useRef, useState } from "react";

/** The roof of the A in the Lazka logo, drawn as a line and then filled with copper when it comes into view. */
export function Roof({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDrawn(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg ref={ref} viewBox="96 14 128 97" className={`roof${drawn ? " is-in" : ""} ${className}`} aria-hidden="true">
      <path
        transform="matrix(1,0,0,-1,0,205.984)"
        d="M151.529 184.671 103.166 102.127H123.011L159.728 163.482C160.024 163.975 160.738 163.971 161.029 163.476L197.014 102.127H217.104L168.958 184.671Z"
        pathLength={1}
      />
    </svg>
  );
}
