/** One line-icon set (law 9): 16 px grid, 1.5 px stroke, text colour. Add icons here, nowhere else. */
const paths = {
  inbox: "M2.5 9.5h3l1 2h3l1-2h3M2.5 9.5l1.6-5.2a1 1 0 0 1 1-.8h5.8a1 1 0 0 1 1 .8l1.6 5.2v2.5a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1V9.5z",
  file: "M9 2.5H4.5a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V6L9 2.5zM9 2.5V6h3.5M5.8 8.5h4.4M5.8 10.8h4.4",
  users: "M6 7.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4zM2 13c0-2.1 1.8-3.6 4-3.6s4 1.5 4 3.6M10.6 2.9a2.2 2.2 0 0 1 0 4.2M11.4 9.6c1.5.4 2.6 1.7 2.6 3.4",
  card: "M2.5 4.5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-7zM2.5 6.8h11M5 10h2",
  chart: "M2.5 13.5h11M4.5 11V8M8 11V4.5M11.5 11V6.5",
  search: "M7.2 11.4a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4zM10.3 10.3l3.2 3.2",
  check: "M3.5 8.4l2.9 2.9 6.1-6.4",
  clock: "M8 13.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11zM8 5v3.2l2 1.3",
  arrow: "M3 8h10M9.2 4.2L13 8l-3.8 3.8",
  bell: "M4.2 11.5V7.3a3.8 3.8 0 0 1 7.6 0v4.2l1.2 1H3l1.2-1zM6.7 13.8a1.4 1.4 0 0 0 2.6 0",
  wrench: "M10.2 2.6a3.3 3.3 0 0 0-3.9 4.3L2.6 10.6a1.4 1.4 0 0 0 2 2l3.7-3.7a3.3 3.3 0 0 0 4.3-3.9L10.6 7 9 5.4l1.2-2.8z",
  calendar: "M3.5 3.5h9a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1zM2.5 6.5h11M5.5 2v2.5M10.5 2v2.5",
  building: "M3.5 13.5v-10a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v10M2 13.5h12M6 5.5h1M9 5.5h1M6 8h1M9 8h1M7 13.5v-2.5h2v2.5",
  pause: "M5.5 3.5v9M10.5 3.5v9",
  play: "M5 3.2v9.6l7.5-4.8L5 3.2z",
  whatsapp: "M8 2a6 6 0 0 0-5.2 9L2 14l3.1-.8A6 6 0 1 0 8 2zM6 5.7c0 2.2 2.1 4.3 4.3 4.3l.7-1.1-1.3-.6-.7.5a3.3 3.3 0 0 1-1.8-1.8l.5-.7L7 5 6 5.7z",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, size = 16 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
