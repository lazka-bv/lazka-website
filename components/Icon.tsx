/**
 * A line icon from the brand kit (public/brand/icons), drawn in the current
 * text colour through a CSS mask, so one file serves every colour.
 */
export function Icon({ name, size = 20, className = "" }: { name: string; size?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`icon ${className}`}
      style={{ "--icon": `url(/brand/icons/svg/${name}.svg)`, "--size": `${size}px` } as React.CSSProperties}
    />
  );
}
