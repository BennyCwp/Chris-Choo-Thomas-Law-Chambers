import type { ReactNode } from "react";

export type IconName =
  | "conveyancing"
  | "corporate"
  | "dispute"
  | "criminal"
  | "employment"
  | "family"
  | "franchise"
  | "wills"
  | "phone"
  | "mail"
  | "pin"
  | "briefcase"
  | "clock"
  | "navigate";

// Every shape has pathLength={1} so the CSS can "draw" it (stroke-dashoffset 1 → 0).
const SHAPES: Record<IconName, ReactNode> = {
  conveyancing: (
    <>
      <path pathLength={1} d="M3 11l9-7 9 7" />
      <path pathLength={1} d="M5 10v10h14V10" />
      <path pathLength={1} d="M10 20v-6h4v6" />
    </>
  ),
  corporate: (
    <>
      <rect pathLength={1} x="4" y="3" width="16" height="18" />
      <path pathLength={1} d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2" />
    </>
  ),
  dispute: (
    <>
      <path pathLength={1} d="M12 3v18M7 21h10M4 7h16" />
      <path pathLength={1} d="M4 7l-2.5 6M4 7l2.5 6M1.5 13h5a2.5 2.5 0 0 1-5 0" />
      <path pathLength={1} d="M20 7l-2.5 6M20 7l2.5 6M17.5 13h5a2.5 2.5 0 0 1-5 0" />
    </>
  ),
  criminal: (
    <>
      <path pathLength={1} d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z" />
      <path pathLength={1} d="M9 12l2 2 4-4" />
    </>
  ),
  employment: (
    <>
      <circle pathLength={1} cx="9" cy="8" r="3" />
      <path pathLength={1} d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle pathLength={1} cx="17" cy="9" r="2.5" />
      <path pathLength={1} d="M16 14.2c2.9.4 5 2.8 5 5.8" />
    </>
  ),
  family: <path pathLength={1} d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  franchise: (
    <>
      <path pathLength={1} d="M4 9l1.5-5h13L20 9" />
      <path pathLength={1} d="M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0" />
      <path pathLength={1} d="M5 11v9h14v-9" />
      <path pathLength={1} d="M10 20v-5h4v5" />
    </>
  ),
  wills: (
    <>
      <path pathLength={1} d="M14 3H6v18h12V7z" />
      <path pathLength={1} d="M14 3v4h4" />
      <path pathLength={1} d="M9 12h6M9 16h4" />
    </>
  ),
  phone: <path pathLength={1} d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  mail: (
    <>
      <rect pathLength={1} x="3" y="5" width="18" height="14" rx="1" />
      <path pathLength={1} d="M3 7l9 6 9-6" />
    </>
  ),
  pin: (
    <>
      <path pathLength={1} d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle pathLength={1} cx="12" cy="10" r="3" />
    </>
  ),
  briefcase: (
    <>
      <rect pathLength={1} x="3" y="7" width="18" height="13" rx="1" />
      <path pathLength={1} d="M9 7V4h6v3M3 12h18" />
    </>
  ),
  clock: (
    <>
      <circle pathLength={1} cx="12" cy="12" r="9" />
      <path pathLength={1} d="M12 7v5l3 2" />
    </>
  ),
  navigate: <path pathLength={1} d="M3 11l18-8-8 18-2-8z" />,
};

type LineIconProps = {
  name: IconName;
  className?: string;
};

export default function LineIcon({ name, className = "h-7 w-7" }: LineIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={`line-icon ${className}`}>
      {SHAPES[name]}
    </svg>
  );
}
