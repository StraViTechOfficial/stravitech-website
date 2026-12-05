import s from "./photo.module.css";

/**
 * The showroom's photos, drawn as line pictures: no stock images.
 * 0 large-format tiles on a display wall · 1 a rain shower · 2 outdoor anti-skid tiles · 3 a kitchen sink · 4 a wash basin · 5 floor tiles laid in a room
 */
const pictures: React.ReactNode[] = [
  <>
    <path d="M0 62H120" />
    <rect x="14" y="10" width="28" height="48" />
    <rect x="46" y="10" width="28" height="48" />
    <rect x="78" y="10" width="28" height="48" />
    <path d="M18 22c6 4 10 2 16 8M50 40c8-6 12 2 20-4M82 18c6 8 12 6 20 14" data-faint="" />
  </>,
  <>
    <path d="M30 8H70V14" />
    <rect x="58" y="14" width="24" height="5" rx="1" />
    <path d="M62 26v6M70 26v8M78 26v6M66 40v6M74 40v6M62 50v5M70 52v6M78 50v5" data-faint="" />
    <path d="M0 66H120M20 66V80M100 66V80" />
    <path d="M10 8V66M110 8V66" data-faint="" />
  </>,
  <>
    <path d="M0 30L120 22M0 48L120 40M0 70L120 62M30 80L38 26M64 80L70 24M98 80L102 22" />
    <path d="M14 38h.01M50 34h.01M84 31h.01M20 58h.01M54 54h.01M88 51h.01" data-dots="" />
  </>,
  <>
    <path d="M6 46H114M6 46V52H114V46" />
    <rect x="34" y="50" width="52" height="16" rx="2" />
    <path d="M60 46V24c0-8 14-8 14 0V28" />
    <path d="M6 14H114M6 30H114" data-faint="" />
  </>,
  <>
    <path d="M36 40H84C84 56 74 62 60 62S36 56 36 40Z" />
    <path d="M60 62V80M60 40V30c0-6 10-6 10 0" />
    <rect x="44" y="6" width="32" height="20" rx="2" data-faint="" />
  </>,
  <>
    <path d="M0 44H120M0 44L-20 80M30 44L20 80M60 44V80M90 44L100 80M120 44L140 80M0 58H120" />
    <rect x="44" y="12" width="32" height="22" data-faint="" />
  </>,
];

export const Photo = ({ kind, className = "" }: { kind: number; className?: string }) => (
  <svg viewBox="0 0 120 80" preserveAspectRatio="xMidYMid slice" className={`${s.photo} ${className}`}>
    {pictures[kind % pictures.length]}
  </svg>
);
