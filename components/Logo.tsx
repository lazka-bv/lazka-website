type Props = {
  /** Colour of the letters. The A's roof is always copper. */
  ink?: string;
  roof?: string;
  width?: number;
  tagline?: boolean;
  className?: string;
};

/** The LAZKA wordmark, drawn from the logo's own paths. */
export function Logo({ ink = "#fffef8", roof = "#b58768", width = 176, tagline = true, className }: Props) {
  return (
    <span className={className} style={{ display: "inline-flex", flexDirection: "column", gap: 4, width }}>
      <svg viewBox="14 20 555 85" role="img" aria-label="Lazka" style={{ display: "block", width: "100%", height: "auto" }}>
        <path transform="matrix(1,0,0,-1,80.3992,90.941)" d="M0 0V-12.916H-64.809V69.628H-48.922V0Z" fill={ink} />
        <path transform="matrix(1,0,0,-1,320.8882,90.1849)" d="M0 0V-13.673H-80.665V0L-23.285 55.917H-80.665V68.872H0L-.001 55.917-57.997 0Z" fill={ink} />
        <path transform="matrix(1,0,0,-1,371.4602,103.8574)" d="M0 0H-15.206V82.544H0V41.453L47.032 82.544H68.097L23.713 45.941 70.179 0H51.892L13.291 37.061 0 26.349Z" fill={ink} />
        <path transform="matrix(1,0,0,-1,175.2565,103.8574)" d="M0 0-15.121 24.194-30.242 0Z" fill={ink} />
        <path transform="matrix(1,0,0,-1,510.3563,42.5021)" d="M0 0C.295 .493 1.01 .49 1.3-.006L37.285-61.355H57.375L9.229 21.189H-8.199L-56.562-61.355H-36.717Z" fill={ink} />
        <path transform="matrix(1,0,0,-1,525.884,103.8574)" d="M0 0-15.121 24.194-30.242 0Z" fill={ink} />
        <path transform="matrix(1,0,0,-1,0,205.984)" d="M151.529 184.671 103.166 102.127H123.011L159.728 163.482C160.024 163.975 160.738 163.971 161.029 163.476L197.014 102.127H217.104L168.958 184.671Z" fill={roof} />
      </svg>
      {tagline && (
        <svg viewBox="0 0 555 34" aria-hidden="true" style={{ display: "block", width: "100%", height: "auto" }}>
          <rect x="0" y="0" width="555" height="2" fill={roof} />
          <text
            x="0"
            y="30"
            textLength="555"
            lengthAdjust="spacing"
            fill={ink}
            style={{ fontFamily: "var(--font-grotesk), Arial, sans-serif", fontSize: 22, letterSpacing: "0.08em" }}
          >
            BOUW  |  RENOVATIE  |  ELEKTROTECHNIEK
          </text>
        </svg>
      )}
    </span>
  );
}
