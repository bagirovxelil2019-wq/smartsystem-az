// Bütün ikonlar inline SVG — xarici kitabxana yoxdur, sayt yüngül qalır.
const paths = {
  home: 'M3 10.5 12 3l9 7.5M5.25 9.75V21h13.5V9.75',
  building: 'M3 21h18M5 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M9 7h2M9 11h2M9 15h2M16 21V9h3a2 2 0 0 1 2 2v10',
  camera: 'M3 7.5A2.5 2.5 0 0 1 5.5 5h2l1.5-2h6L16.5 5h2A2.5 2.5 0 0 1 21 7.5v9A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9Zm9 9a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
  badge: 'M12 3 4 6v6c0 4.5 3.3 8.3 8 9 4.7-.7 8-4.5 8-9V6l-8-3Zm0 6.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm-3.5 7c.6-1.6 1.9-2.5 3.5-2.5s2.9.9 3.5 2.5',
  alarm: 'M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6Zm-2.5 16a2.5 2.5 0 0 0 5 0',
  network: 'M9 4.5h6v4H9v-4ZM3 15.5h6v4H3v-4Zm12 0h6v4h-6v-4ZM12 8.5v3m0 0H6v4m6-4h6v4',
  code: 'm9 7-5 5 5 5m6-10 5 5-5 5m-2-13-4 16',
  support: 'M4 13a8 8 0 0 1 16 0M4 13v3a2 2 0 0 0 2 2h1v-7H6a2 2 0 0 0-2 2Zm16 0v3a2 2 0 0 1-2 2h-1v-7h1a2 2 0 0 1 2 2Zm-3 7h-3',
  cart: 'M3 4h2l2.5 11h10L20 7H6m2 14a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm9 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
  hotel: 'M3 21V5a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v16M3 21h18M16 10h4a1 1 0 0 1 1 1v10M7 8h2m-2 4h2m-2 4h2m3-8h1m-1 4h1',
  factory: 'M3 21h18M4 21V11l5 3V11l5 3V8l5 3v10M7 17h1m4 0h1m4 0h1',
  health: 'M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10Zm-1.5-9.5h3m-1.5-1.5v3',
  layers: 'm12 3 9 5-9 5-9-5 9-5Zm9 9-9 5-9-5m18 4-9 5-9-5',
  doc: 'M7 3h7l5 5v13H7V3Zm7 0v5h5M10 13h7m-7 4h7',
  shield: 'M12 3 4 6v6c0 4.5 3.3 8.3 8 9 4.7-.7 8-4.5 8-9V6l-8-3Zm-3 8.5 2.5 2.5L16 9',
  wallet: 'M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8Zm0 3h18M16 15h2',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5l3.5 2',
  chart: 'M4 20h16M7 17V9m5 8V5m5 12v-6',
  check: 'm4.5 12.5 5 5 10-11',
  arrowRight: 'M4.5 12h15m0 0-6-6m6 6-6 6',
  arrowUpRight: 'M7 17 17 7m0 0H8m9 0v9',
  phone: 'M4 5a2 2 0 0 1 2-2h2l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v2a2 2 0 0 1-2 2A15 15 0 0 1 4 5Z',
  mail: 'M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Zm0 .5 9 6 9-6',
  pin: 'M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  whatsapp:
    'M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Zm-2.3 5.3c.3 0 .6.4.8.9.2.5.4.9.2 1.2-.2.3-.6.6-.4 1 .5 1 1.3 1.8 2.3 2.3.4.2.7-.2 1-.4.3-.2.7 0 1.2.2.5.2.9.5.9.8 0 .6-.5 1.2-1.1 1.4-.6.2-1.4 0-2.4-.5a9 9 0 0 1-3.8-3.8c-.5-1-.7-1.8-.5-2.4.2-.6.8-1 1.4-1Z',
  plus: 'M12 5v14m-7-7h14',
  minus: 'M5 12h14',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0c2.5-2.3 3.8-5.3 3.8-9S14.5 5.3 12 3m0 18c-2.5-2.3-3.8-5.3-3.8-9S9.5 5.3 12 3M3.5 9h17m-17 6h17',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'm6 6 12 12M18 6 6 18',
  spark: 'M12 3v4m0 10v4M3 12h4m10 0h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18',
  users: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 20c0-2.8 2.2-5 5-5s5 2.2 5 5m2-5c2.8 0 5 2.2 5 5',
  calc: 'M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm2 3h8v3H8V6Zm0 6h2v2H8v-2Zm4 0h2v2h-2v-2Zm4 0h2v6h-2v-6Zm-8 4h2v2H8v-2Zm4 0h2v2h-2v-2Z',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-4.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm0-3a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z',
  warning: 'M12 4 3 20h18L12 4Zm0 5v6m0 3v.5',
};

export default function Icon({ name, className = 'h-5 w-5', strokeWidth = 1.7 }) {
  const d = paths[name] || paths.spark;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
