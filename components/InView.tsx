"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  as?: "div" | "ul" | "ol";
  className?: string;
  threshold?: number;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>;

/**
 * Adds `is-in` once the element scrolls into view, so CSS can play its
 * animation one time. With reduced motion it is in view straight away.
 */
export function InView({ as: Tag = "div", className = "", threshold = 0.35, children, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);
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
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  const Any = Tag as React.ElementType;
  return (
    <Any ref={ref} className={`${className}${inView ? " is-in" : ""}`} {...rest}>
      {children}
    </Any>
  );
}
