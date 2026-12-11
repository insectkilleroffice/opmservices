import type { ReactNode, SVGProps } from "react";

const PATHS = {
  termite: (
    <>
      <circle cx="12" cy="5.5" r="2.5" />
      <circle cx="12" cy="10" r="2" />
      <ellipse cx="12" cy="16.5" rx="3.2" ry="4.5" />
      <path d="M10 4 7.5 2M14 4l2.5-2M10 10H6L4 8M14 10h4l2-2M9 14l-4 1M15 14l4 1M9.5 19 6 21.5M14.5 19l3.5 2.5M9.5 15.5h5M9.5 18h5" />
    </>
  ),
  bug: (
    <>
      <path d="M8 9a4 4 0 0 1 8 0v6a4 4 0 0 1-8 0zM12 9v10M8 9h8" />
      <path d="M9.5 5.5 7 2M14.5 5.5 17 2M8 11 4 9M16 11l4-2M8 14H3.5M16 14h4.5M8 17l-4 3M16 17l4 3" />
    </>
  ),
  bed: <path d="M3 5v15M3 16h18v4M21 16v-4a3 3 0 0 0-3-3h-7v7M7 9.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />,
  mosquito: (
    <>
      <circle cx="7" cy="11" r="2" />
      <path d="M8.5 12.5c3 1 6 4 8.5 7-4-1-7.5-3-8.5-7zM5.5 9.5 2 6M10 10c1-5 5-7 10-6-1 4-4 7-10 6zM9 14l-3 3v4M12 16l-1 5M14 14l5 1 2 3" />
    </>
  ),
  rat: (
    <>
      <path d="M3 17c0-5 4-8 8-8 3 0 5 1.5 6 3l4 3-2 2H7" />
      <path d="M3 17c0 3 3 3 6 3h8M3 17h4M13 9a2.5 2.5 0 1 1 4 1.5" />
      <circle cx="16.5" cy="14" r=".6" fill="currentColor" />
    </>
  ),
  spray: <path d="M8 9h6l1 3v9H7v-9zM9 9V5h4v4M13 5h2M18 3h.01M21 5h.01M18 7h.01M21 1.5h.01M21 8.5h.01M7 15h8" />,
  ant: (
    <>
      <circle cx="12" cy="6" r="2.5" />
      <circle cx="12" cy="11.5" r="2" />
      <ellipse cx="12" cy="17.5" rx="3" ry="4" />
      <path d="M10.5 4 8 2M13.5 4 16 2M10 11 6 9l-2 2M14 11l4-2 2 2M10 12.5 6.5 15 5 19M14 12.5l3.5 2.5L19 19" />
    </>
  ),
  chat: <path d="M4 5h16v11H10l-5 4v-4H4zM8 10.5h.01M12 10.5h.01M16 10.5h.01" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5M8 10.5l2 2 3.5-3.5" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
    </>
  ),
  tag: <path d="M3 3h8l10 10-8 8L3 11zM7.5 7.5h.01" />,
  shield: <path d="M12 3 4 6v6c0 5 3.5 7.5 8 9 4.5-1.5 8-4 8-9V6zM8.5 12l2.5 2.5 4.5-5" />,
  pin: <path d="M12 21s-7-6-7-11.5a7 7 0 0 1 14 0C19 15 12 21 12 21zM12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z" />,
  box: <path d="M3 8h18v12H3zM2 4h20v4H2zM10 12h4" />,
  users: <path d="M9 4a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 5a3 3 0 0 1 0 6M18 14.5c2.5.7 3.5 2.7 3.5 5.5" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  wind: <path d="M3 8h10a2.5 2.5 0 1 0-2.5-2.5M3 12h15a3 3 0 1 1-3 3M3 16h7" />,
  home: <path d="m3 11 9-8 9 8M5 9.5V21h14V9.5M10 21v-6h4v6" />,
  building: <path d="M4 21V4h10v17M14 9h6v12M2 21h20M7 8h1M10 8h1M7 12h1M10 12h1M7 16h1M10 16h1M17 13h.01M17 17h.01" />,
  arrow: <path d="M7 17 17 7M8 7h9v9" />,
  back: <path d="M19 12H5M11 6l-6 6 6 6" />,
  restart: <path d="M4 12a8 8 0 1 0 2.5-5.8L4 8.5M4 3.5v5h5" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  send: <path d="M21 3 10 14M21 3l-7 18-4-7-7-4z" />,
  phone: <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />,
  mail: <path d="M3 5h18v14H3zM3 6l9 7 9-7" />,
  facebook: <path d="M14 21v-8h3l.5-3.5H14V7.5c0-1 .5-1.8 2-1.8h1.7V2.6S16.4 2.4 15 2.4c-2.7 0-4.4 1.6-4.4 4.6v2.5h-3V13h3v8z" />,
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  messenger: <path d="M12 3c-5 0-9 3.7-9 8.5 0 2.6 1.2 4.9 3.2 6.4V21l3-1.6c.9.2 1.8.4 2.8.4 5 0 9-3.7 9-8.5S17 3 12 3zM6.5 14l4-4.5 2.5 2.5 4.5-2.5-4 4.5-2.5-2.5z" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof PATHS;

export function Icon({ name, ...props }: { name: IconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {PATHS[name]}
    </svg>
  );
}
