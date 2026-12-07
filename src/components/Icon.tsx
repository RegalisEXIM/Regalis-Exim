import type { SVGProps } from "react";

const P: Record<string, React.ReactNode> = {
  seed: <><path d="M12 3c4 3 5.5 7 4.5 11S12 21 12 21s-3.5-3-4.5-7S8 6 12 3z" /><path d="M12 6v13M9.5 9.5 12 12l2.5-2.5M9.5 13.5 12 16l2.5-2.5" /></>,
  // A small cluster of three cumin seeds, each with a lengthwise ridge and a tiny tail
  cumin: <><path d="M2.5 13Q10.93 11.93 12 3.5Q3.57 4.57 2.5 13ZM3.93 11.58Q7.67 8.67 10.58 4.93M12 3.5l1.13 -1.13" /><path d="M11.5 12Q18.22 15.16 21.5 8.5Q14.78 5.34 11.5 12ZM13 11.48Q16.7 10.82 20 9.03M21.5 8.5l1.51 -0.53" /><path d="M3.5 21Q11.53 23.97 16.5 17Q8.47 14.03 3.5 21ZM5.45 20.4Q10.18 19.57 14.55 17.6M16.5 17l1.53 -0.47" /></>,
  // Cumin cleaning & Sortex: seeds dropping from a hopper through a scan beam, with a sparkle
  sortex: <><path d="M3 3h18l-6.5 7v2.5h-5V10z" /><path d="M2.5 16.5h4.5M17 16.5h4.5" /><path d="M9.6 14.6Q12.6 17.2 10.9 21Q7.9 18.4 9.6 14.6Z" /><path d="M13.4 17Q16.4 19.6 14.7 23Q11.7 20.4 13.4 17Z" /><path d="M19.6 18.2l.6 1.8 1.8.6-1.8.6-.6 1.8-.6-1.8-1.8-.6 1.8-.6z" /></>,
  // Cumin cleaning machine: seeds into a hopper, angled sieve deck, impurities out left, clean seeds to a tray
  cleaning: <><path d="M10 3.4Q10.6 1.5 12 1.3Q11.4 3.2 10 3.4Z" /><path d="M13.2 3.1Q14.3 1.8 15.7 2.1Q14.7 3.6 13.2 3.1Z" /><path d="M8 5h8l-2.5 3.2h-3z" /><path d="M10.5 8.2V11.2M13.5 8.2V11.6" /><path d="M4.5 10.4L19.5 12.6V14.6L4.5 12.4Z" /><path d="M7 12.8V18M17.5 14.4V18M7 16.4h10.5" /><path d="M4 12.8Q2.6 14.2 2.8 16.4M1.9 15.5l.9 1 .9-1" /><circle cx="2" cy="19.5" r="0.5" /><circle cx="4.3" cy="20.5" r="0.6" /><circle cx="2.4" cy="22" r="0.35" /><path d="M20 14.6Q21.5 15.6 21.3 17.4M20.4 16.6l.9.9.9-1" /><path d="M16.2 20.2h7l-1.2 2h-4.6z" /><path d="M17.3 19.5Q18.5 18.4 19.7 19.2Q18.5 20.1 17.3 19.5Z" /><path d="M19.9 19.3Q21.1 18.2 22.3 19Q21.1 19.9 19.9 19.3Z" /></>,
  // Export packing: an open, tied jute sack heaped with cumin, with a seed mark on the front
  sack: <><path d="M7.6 10C5 12.6 4.2 16.2 5 20.4Q12 22.4 19 20.4C19.8 16.2 19 12.6 16.4 10" /><path d="M7.2 9.8l1.6 1 1.6-1 1.6 1 1.6-1 1.6 1 1.6-1" /><path d="M7.8 10.4C6.2 9.6 4.4 10.2 3.4 12.2M16.2 10.4C17.8 9.6 19.6 10.2 20.6 12.2" /><path d="M8 9.4C7.4 7.4 8.8 6.2 10 6.8C10.4 5 12.8 4.4 13.6 6.2C15 5.6 16.8 7 16 9.4" /><path d="M10 19.2Q15.1 17.63 14 12.4Q8.9 13.97 10 19.2ZM10.6 18.2L13.4 13.4" /></>,
  diamond: <><path d="M6.5 4.5h11L21 9.5 12 20.5 3 9.5z" /><path d="M3 9.5h18M9.5 4.5 8 9.5l4 11 4-11-1.5-5" /></>,
  gear: <><path d="M18.8 9.34L18.97 9.84L21.11 10.15L21.11 13.85L18.97 14.16L18.69 14.93L18.46 15.41L19.75 17.14L17.14 19.75L15.41 18.46L14.66 18.8L14.16 18.97L13.85 21.11L10.15 21.11L9.84 18.97L9.07 18.69L8.59 18.46L6.86 19.75L4.25 17.14L5.54 15.41L5.2 14.66L5.03 14.16L2.89 13.85L2.89 10.15L5.03 9.84L5.31 9.07L5.54 8.59L4.25 6.86L6.86 4.25L8.59 5.54L9.34 5.2L9.84 5.03L10.15 2.89L13.85 2.89L14.16 5.03L14.93 5.31L15.41 5.54L17.14 4.25L19.75 6.86L18.46 8.59Z" /><circle cx="12" cy="12" r="3.2" /></>,
  box: <><path d="M12 2.8l8.5 4.6v9.2L12 21.2l-8.5-4.6V7.4z" /><path d="M3.5 7.4 12 12l8.5-4.6M12 12v9.2M7.8 5.1l8.4 4.6v3.4" /><path d="M14.3 15.3v2.6M13.2 17l1.1 1.1 1.1-1.1" /></>,
  arrowCircle: <><circle cx="12" cy="12" r="9.5" /><path d="M7.5 12h8.5M12.5 8.5 16 12l-3.5 3.5" /></>,
  // Specification sheet with check-marked lines and an award rosette
  specAward: <><path d="M12.5 21H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h9l4 4v2.4" /><path d="M14 3v4h4" /><path d="M7 6.8h4.5" /><path d="M6.2 10.6l1 1 1.7-2M10.6 10.8h3.4M6.2 14.4l1 1 1.7-2M10.6 14.6h2M6.2 18.2l1 1 1.7-2M10.6 18.4h1.6" /><path d="M17.6 11.55Q18.79 10.94 19.39 12.13Q20.71 12.34 20.5 13.66Q21.45 14.6 20.5 15.54Q20.71 16.86 19.39 17.07Q18.79 18.26 17.6 17.65Q16.41 18.26 15.81 17.07Q14.49 16.86 14.7 15.54Q13.75 14.6 14.7 13.66Q14.49 12.34 15.81 12.13Q16.41 10.94 17.6 11.55Z" /><path d="M17.6 13.15L18.02 14.12L19.07 14.22L18.28 14.92L18.51 15.95L17.6 15.42L16.69 15.95L16.92 14.92L16.13 14.22L17.18 14.12Z" /><path d="M16 17.9l-.9 4.4 2.5-1.3 2.5 1.3-.9-4.4" /></>,
  // Clear communication: two speech bubbles, one with dots, and a check badge
  chatCheck: <><path d="M4.5 3h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H8.6l-3.4 3.3V13h-.7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" /><circle cx="6.1" cy="8" r="0.55" /><circle cx="9.5" cy="8" r="0.55" /><circle cx="12.9" cy="8" r="0.55" /><path d="M16.5 7.4h2.6a2 2 0 0 1 2 2v2.4M9.9 13v2.1a2 2 0 0 0 2 2h.5v3l3-3" /><circle cx="18.4" cy="17.4" r="3.3" /><path d="M16.9 17.5l1 1 2-2.2" /></>,
  // Flexible packing: a large jute sack with a leaf mark and a smaller labelled sack
  sacks: <><path d="M4.6 3.4Q5.4 2.4 6.3 3.2Q7.2 2.4 8.1 3.2Q9 2.4 9.9 3.2Q10.8 2.4 11.4 3.4L10.2 6.2M4.6 3.4L5.8 6.2M5.3 6.4h5.4" /><path d="M5.8 6.6C2.6 8.8 1.6 13 2 18.6Q2.2 20.4 4 20.6H12.3M10.2 6.6C12.1 7.7 13.4 9.2 14.1 11" /><path d="M5.7 16.3Q5.3 11.9 9.6 11.1Q10 15.5 5.7 16.3ZM6 16L9.2 11.5" /><path d="M14.4 11Q15.1 10.2 15.9 10.9Q16.7 10.2 17.5 10.9Q18.3 10.2 19.1 10.9Q19.9 10.2 20.6 11L19.7 13M14.4 11L15.3 13M14.8 13.2h5.4" /><path d="M15.3 13.4C13.1 14.6 12.6 17 12.9 19.6Q13.1 21 14.6 21.1H20.4Q21.9 21 22.1 19.6C22.4 17 21.9 14.6 19.7 13.4" /><path d="M15.9 17h3.2M16.3 18.6h2.4" /></>,
  // Export-ready: container ship on waves in front of a globe
  shipGlobe: <><path d="M13.63 14A6 6 0 1 1 17.37 14" /><path d="M9.6 8.3h11.8M10.5 5h10M15.5 2.3V14M15.5 2.3Q11.8 8.3 13.6 14M15.5 2.3Q19.2 8.3 17.4 14" /><path d="M3 11.9h6.6v2.3H3zM5.2 11.9v2.3M7.4 11.9v2.3M4.2 9.6h4.4v2.3H4.2zM6.4 9.6v2.3M5.3 7.3h2.2v2.3H5.3z" /><path d="M2.2 14.3H19.5L22 13.2 20.4 17.6H5.3Q3.3 16.5 2.2 14.3Z" /><circle cx="19" cy="15.5" r="0.35" /><path d="M2 19.8q1.25-1 2.5 0t2.5 0 2.5 0 2.5 0 2.5 0 2.5 0 2.5 0 2.5 0M4.5 22.2q1.25-1 2.5 0t2.5 0 2.5 0 2.5 0 2.5 0 2.5 0" /></>,
  leaf: <><path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z" /><path d="M5 19 14 10" /></>,
  sprout: <><path d="M12 21v-8" /><path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6zM12 11c0-4 3-7 7-7 0 4-3 7-7 7z" /></>,
  ship: <><path d="M3 15l2 5h14l2-5-9-3-9 3z" /><path d="M6 13V8h12v5M12 4v4M9 8V6h6v2" /></>,
  container: <><rect x="3" y="6" width="18" height="12" rx="1" /><path d="M7 9v6M11 9v6M15 9v6M19 9v6" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" /></>,
  shield: <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3z" /><path d="m9 12 2 2 4-4" /></>,
  check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>,
  badge: <><circle cx="12" cy="9" r="6" /><path d="m9 14-2 7 5-3 5 3-2-7" /><path d="m10 9 1.5 1.5L14 8" /></>,
  package: <><path d="M4 8l8-4 8 4v8l-8 4-8-4V8z" /><path d="M4 8l8 4 8-4M12 12v8M8 6l8 4" /></>,
  scale: <><path d="M12 4v16M6 20h12M5 8h14" /><path d="M5 8l-3 6h6L5 8zM19 8l-3 6h6l-3-6z" /></>,
  truck: <><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></>,
  document: <><path d="M7 3h7l5 5v13H7z" /><path d="M14 3v5h5M10 13h6M10 17h6" /></>,
  sparkle: <><path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z" /></>,
  factory: <><path d="M3 21V10l6 4v-4l6 4V5h4v16H3z" /><path d="M7 17h2M12 17h2" /></>,
  handshake: <><path d="m3 11 4-4 5 2 5-2 4 4-8 8-10-8z" /><path d="m9 13 2 2M12 12l3 3" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  phone: <><path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  pin: <><path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></>,
  whatsapp: <><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7L4 20z" /><path d="M9 9c0 3 3 6 6 6l1-1.5-2-1-1 1c-1 0-2.5-1.5-2.5-2.5l1-1-1-2L9 9z" /></>,
  filter: <><path d="M4 5h16l-6 7v6l-4 2v-8L4 5z" /></>,
  flask: <><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" /><path d="M7 15h10" /></>,
  anchor: <><circle cx="12" cy="5" r="2" /><path d="M12 7v14M5 13a7 7 0 0 0 14 0M8 11h8" /></>,
  chart: <><path d="M4 20V4M4 20h16" /><path d="m7 15 4-4 3 3 5-6" /></>,
  star: <><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2.5.6 4 2.8 4 6" /></>,
  calculator: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15v3M8 18h.01M12 18h.01" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  warehouse: <><path d="M3 21V9l9-5 9 5v12" /><path d="M7 21v-8h10v8M7 17h10" /></>,
  tag: <><path d="M3 12V4h8l10 10-8 8L3 12z" /><circle cx="7.5" cy="7.5" r="1.5" /></>,
  arrowRight: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  arrowLeft: <><path d="M19 12H5M11 6l-6 6 6 6" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
};

export const ICON_NAMES = Object.keys(P);

export default function Icon({ name, ...rest }: { name?: string } & SVGProps<SVGSVGElement>) {
  const node = (name && P[name]) || P.seed;
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
      {node}
    </svg>
  );
}
