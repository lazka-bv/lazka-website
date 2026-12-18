/**
 * The Lazka logo with its tagline, from the brand kit (public/brand). The
 * tagline there is outlined, so it renders the same in every browser; the old
 * inline version set it as SVG text, which Safari on iPhone garbled.
 */
type Props = { width?: number; tone?: "wit" | "grafiet"; className?: string };

const RATIO = 554.141 / 131.467;

export function Logo({ width = 176, tone = "wit", className }: Props) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/brand/logos/svg/lazka-logo-${tone}.svg`}
      alt="Lazka, bouw, renovatie, elektrotechniek"
      width={width}
      height={Math.round(width / RATIO)}
      className={className}
      style={{ display: "block", width, height: "auto" }}
    />
  );
}
