import s from "./Building.module.css";

/** The business as a building in four parts: the blueprint, the frame, the working floors and the sign. Drawn finished. */
const X = [200, 260, 320, 380, 440];
const FLOOR = 40;
const TOP = 140;
const GROUND = 420;
const LIT = new Set([1, 6, 10, 11, 15, 16, 21, 25, 28, 30, 34, 39, 40, 43, 45]);

export const Building = () => (
  <g className={s.building}>
    <path data-b="ground" className={s.ground} d="M40 420H600" />

    <g data-part="operations">
      {Array.from({ length: 7 }, (_, f) => (
        <rect key={f} data-b="floor" className={s.floor} x="200" y={TOP + f * FLOOR} width="240" height={FLOOR} />
      ))}
      {Array.from({ length: 56 }, (_, i) => {
        const f = Math.floor(i / 8);
        const n = i % 8;
        if (f === 6 && n > 1 && n < 6) return null; // the door
        return <rect key={i} data-b="window" className={LIT.has(i) ? s.lit : s.pane} x={X[n >> 1] + (n % 2 ? 33 : 9)} y={TOP + f * FLOOR + 12} width="18" height="16" />;
      })}
      <g data-b="door" className={s.door}>
        <rect x="294" y="384" width="52" height="36" />
        <path d="M294 384h26v36h-26z" />
        <path d="M320 384h26v36h-26z" />
      </g>
    </g>

    <g data-part="structure">
      {X.map((x) => (
        <path key={x} data-b="column" className={s.column} d={`M${x} ${GROUND}V${TOP}`} />
      ))}
      {Array.from({ length: 8 }, (_, f) => (
        <path key={f} data-b="beam" className={s.beam} d={`M200 ${TOP + f * FLOOR}H440`} />
      ))}
      <path data-b="brace" className={s.brace} d="M380 260L440 220" />
    </g>

    <g data-part="vision">
      <path data-b="pen" className={s.pen} d="M186 420V112H454V420" />
      <path data-b="plan" className={s.plan} d="M186 420V112H454V420" />
      <path data-b="dim" className={s.dim} d="M476 420V112M470 112h12M470 420h12M472 189h8M472 266h8M472 343h8" />
      {["186 420", "186 112", "454 112", "454 420"].map((at) => (
        <circle key={at} data-b="node" className={s.node} cx={at.split(" ")[0]} cy={at.split(" ")[1]} r="3.5" />
      ))}
    </g>

    <g data-part="presence">
      <path data-b="post" className={s.beam} d="M284 140V124M356 140V124" />
      <g data-b="sign" className={s.sign}>
        <rect x="246" y="90" width="148" height="34" rx="2" />
        <text x="320" y="112.5" textAnchor="middle">
          Your business
        </text>
      </g>
      {[226, 268, 372, 412].map((x) => (
        <g key={x} data-b="person" className={s.person}>
          <circle cx={x} cy="398" r="4.5" />
          <path d={`M${x - 4.5} 420v-11a4.5 4.5 0 0 1 9 0v11z`} />
        </g>
      ))}
    </g>
  </g>
);
