import type { ReactNode } from "react";

function Icon({ size = 24, children }: { size?: number; children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flex: "none" }}
    >
      {children}
    </svg>
  );
}

type P = { size?: number };

export const Arrow = ({ size = 18 }: P) => (
  <Icon size={size}>
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </Icon>
);
export const Person = ({ size }: P) => (
  <Icon size={size}>
    <path d="M12 12a4 4 0 100-8 4 4 0 000 8z" />
    <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" />
  </Icon>
);
export const Helmet = ({ size }: P) => (
  <Icon size={size}>
    <path d="M3 18h18v-2H3z" />
    <path d="M5 16v-2a7 7 0 0114 0v2" />
    <path d="M10 7.5V13" />
    <path d="M14 7.5V13" />
  </Icon>
);
export const Clipboard = ({ size }: P) => (
  <Icon size={size}>
    <path d="M9 4h6v3H9z" />
    <path d="M9 5H5v16h14V5h-4" />
    <path d="M9 14l2 2 4-4" />
  </Icon>
);
export const Hammer = ({ size }: P) => (
  <Icon size={size}>
    <path d="M14 4l6 6-3 3-6-6z" />
    <path d="M12.5 8.5L4 17v3h3l8.5-8.5" />
  </Icon>
);
export const Roller = ({ size }: P) => (
  <Icon size={size}>
    <path d="M4 4h13v5H4z" />
    <path d="M17 6.5h3V12h-9v3" />
    <path d="M9.5 15h3v6h-3z" />
  </Icon>
);
export const Bolt = ({ size }: P) => (
  <Icon size={size}>
    <path d="M13 3L5 14h6l-1 7 8-11h-6z" />
  </Icon>
);
export const Pin = ({ size }: P) => (
  <Icon size={size}>
    <path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z" />
    <path d="M12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
  </Icon>
);
export const Plus = ({ size }: P) => (
  <Icon size={size}>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </Icon>
);
export const Phone = ({ size }: P) => (
  <Icon size={size}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2" />
  </Icon>
);
export const Mail = ({ size }: P) => (
  <Icon size={size}>
    <path d="M3 6h18v12H3z" />
    <path d="M3 7l9 6 9-6" />
  </Icon>
);
