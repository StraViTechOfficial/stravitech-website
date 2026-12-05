/** The four areas, one emblem each: a plan, a frame, working floors, a sign. The cyan part is what we bring. */
export type AreaId = "vision" | "structure" | "operations" | "presence";

const marks: Record<AreaId, React.ReactNode> = {
  vision: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="1.5" />
      <path stroke="var(--cyan)" d="M7.5 18V8.5h6V18" strokeDasharray="2 1.6" />
      <path stroke="var(--cyan)" d="M17 18V8.5M16 8.5h2M16 18h2" />
    </>
  ),
  structure: (
    <>
      <path d="M5 21V4M12 21V4M19 21V4M5 4h14M5 9.5h14M5 15h14" />
      <path stroke="var(--cyan)" d="M12 15l7-5.5" />
    </>
  ),
  operations: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="1" />
      <path d="M8.5 7h2M13.5 12h2M8.5 17h2M13.5 17h2" />
      <path stroke="var(--cyan)" d="M13.5 7h2M8.5 12h2" strokeWidth="2.5" />
    </>
  ),
  presence: (
    <>
      <path d="M8 9.5V12M16 9.5V12M10.5 21v-4h3v4" />
      <rect x="5" y="12" width="14" height="9" rx="1" />
      <rect stroke="var(--cyan)" fill="var(--cyan)" x="4" y="4" width="16" height="5.5" rx="1" />
    </>
  ),
};

export const Emblem = ({ area, size = 20, ...rest }: { area: AreaId; size?: number } & React.SVGProps<SVGSVGElement>) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>
    {marks[area]}
  </svg>
);
