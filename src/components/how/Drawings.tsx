import type { AreaId } from "@/components/kit/Emblem";
import s from "./Drawings.module.css";

/*
 * One line drawing per area, on a 520 × 440 plane. Each part moves between its own two points of `--p`
 * (`--a` to `--b`), which the page sets from 0 to 1 as the area is read. Without motion `--p` stays 1: the finished drawing.
 */
type V = React.CSSProperties & Record<`--${string}`, string | number>;
const at = (a: number, b: number, more: Record<string, number> = {}): V => ({ "--a": a, "--b": b, ...Object.fromEntries(Object.entries(more).map(([k, v]) => [`--${k}`, v])) });
const deg = (y: number, x: number) => +((Math.atan2(y, x) * 180) / Math.PI).toFixed(1);

/* Vision: eight teams pull eight ways, then turn one by one towards the same goal */
const goal = [432, 206];
const teams: [number, number, number, string][] = [
  [84, 84, 150, "Sales"], [200, 62, -110, "Marketing"], [312, 116, 200, "Production"], [70, 200, -150, "Purchase"],
  [196, 184, 115, "Stores"], [306, 252, -70, "Dispatch"], [96, 320, 165, "Accounts"], [222, 332, -125, "Service"],
];
const Vision = () => (
  <>
    {[64, 42, 20].map((r) => (
      <circle key={r} className={s.ring} cx={goal[0]} cy={goal[1]} r={r} />
    ))}
    <circle className={`${s.k} ${s.done}`} style={at(0.8, 0.95)} cx={goal[0]} cy={goal[1]} r="7" />
    <text className={s.name} x={goal[0]} y={goal[1] + 96} textAnchor="middle">
      One goal
    </text>
    {teams.map(([x, y, off, name], i) => (
      <g key={name} transform={`translate(${x} ${y})`}>
        <g transform={`rotate(${deg(goal[1] - y, goal[0] - x)})`}>
          <g className={`${s.k} ${s.turn}`} style={at(0.06 + i * 0.07, 0.32 + i * 0.07, { r: off })}>
            <path className={s.arrow} d="M-26 0H26M16-9l10 9-10 9" />
          </g>
        </g>
        <text className={s.label} y="40" textAnchor="middle">
          {name}
        </text>
      </g>
    ))}
  </>
);

/* Structure: roles tangled across each other settle into one tree, and a request is decided one step up */
const roles: [number, number, number, string][] = [
  [260, 64, 96, "Owner"],
  [96, 190, 96, "Sales head"], [260, 190, 96, "Operations"], [424, 190, 96, "Finance"],
  [52, 316, 72, "Sales"], [138, 316, 72, "Marketing"], [218, 316, 72, "Production"], [302, 316, 72, "Stores"], [382, 316, 72, "Accounts"], [468, 316, 72, "Billing"],
];
const off = [[60, 150], [-50, 40], [150, 60], [-80, -40], [40, -130], [-30, -110], [110, -150], [-40, -60], [-110, 30], [-40, -150]];
const parentOf = (i: number) => (i <= 3 ? 0 : 1 + Math.floor((i - 4) / 2));
const tangles = [[1, 6], [2, 9], [3, 4], [0, 8], [5, 7], [4, 2], [9, 1], [6, 3], [0, 5], [8, 2]];
const elbow = (from: number, to: number) => {
  const [px, py] = roles[from];
  const [cx, cy] = roles[to];
  const m = (py + cy) / 2;
  return `M${cx} ${cy - 13}V${m}H${px}V${py + 13}`;
};
const Structure = () => (
  <>
    {tangles.map(([a, b], i) => (
      <path key={i} className={`${s.k} ${s.tangle}`} style={at(0.05, 0.3)} d={`M${roles[a][0] + off[a][0]} ${roles[a][1] + off[a][1]}L${roles[b][0] + off[b][0]} ${roles[b][1] + off[b][1]}`} />
    ))}
    {roles.slice(1).map((_, j) => (
      <path key={j} className={`${s.k} ${s.edge}`} style={at(0.3 + (j < 3 ? 0 : 0.1), 0.55 + (j < 3 ? 0 : 0.1))} d={elbow(parentOf(j + 1), j + 1)} pathLength={1} />
    ))}
    <path className={`${s.k} ${s.route}`} style={at(0.74, 0.88)} d={elbow(2, 6)} pathLength={1} />
    {roles.map(([x, y, w, name], i) => (
      <g key={name} transform={`translate(${x} ${y})`}>
        <g className={`${s.k} ${s.settle}`} style={at(0.08 + (i % 4) * 0.03, 0.42 + (i % 4) * 0.03, { x: off[i][0], y: off[i][1] })}>
          <rect className={s.role} x={-w / 2} y="-13" width={w} height="26" rx="4" />
          <text className={s.small} y="4.5" textAnchor="middle">
            {name}
          </text>
          {i === 2 && <rect className={`${s.k} ${s.done}`} style={at(0.86, 0.97)} x={-w / 2} y="-13" width={w} height="26" rx="4" />}
          {i === 2 && (
            <text className={`${s.k} ${s.small} ${s.onDone}`} style={at(0.86, 0.97)} y="4.5" textAnchor="middle">
              {name}
            </text>
          )}
        </g>
      </g>
    ))}
    <text className={`${s.k} ${s.note}`} style={at(0.8, 0.95)} x={roles[6][0]} y={roles[6][1] + 44} textAnchor="middle">
      Approved one step up
    </text>
  </>
);

/* Operations: orders queue behind one approval, then the way opens, they run evenly to payment, and the wait for cash shortens */
const track = 196;
const stations: [number, string][] = [[56, "Order"], [196, "Approval"], [326, "Dispatch"], [456, "Payment"]];
const Operations = () => (
  <>
    <text className={`${s.k} ${s.fade}`} style={at(0.2, 0.34)} x="36" y={track - 64}>
      Waiting for approval
    </text>
    <path className={s.track} d={`M36 ${track}H476`} />
    {stations.map(([x, name], i) => (
      <g key={name}>
        <circle className={s.station} cx={x} cy={track} r="10" />
        {i === 3 && <circle className={`${s.k} ${s.done}`} style={at(0.86, 0.97)} cx={x} cy={track} r="10" />}
        <text className={s.label} x={x} y={track + 40} textAnchor="middle">
          {name}
        </text>
      </g>
    ))}
    <g className={`${s.k} ${s.gate}`} style={at(0.22, 0.4)}>
      <path d={`M162 ${track - 34}V${track + 18}`} />
    </g>
    {Array.from({ length: 8 }, (_, i) => {
      const from = 144 - i * 15;
      const to = 456 - i * 50;
      return (
        <g key={i} className={`${s.k} ${s.run}`} style={at(0.3 + i * 0.045, 0.62 + i * 0.045, { x: from - to })}>
          <circle className={s.order} cx={to} cy={track - 32} r="6.5" />
        </g>
      );
    })}
    <path className={s.track} d="M36 300H476" />
    <text className={s.label} x="36" y="336">
      Order to payment
    </text>
    <g className={`${s.k} ${s.shorten}`} style={at(0.45, 0.9)}>
      <path className={s.wait} d="M36 300H436" />
    </g>
  </>
);

/* Presence: the business sends its name out, and three channels bring enquiries back to it */
const centre = [260, 222];
const channels: [number, number, string][] = [[96, 84, "Search"], [430, 102, "Website"], [110, 372, "Enquiries"]];
const Presence = () => (
  <>
    {[90, 140, 190].map((r, i) => (
      <circle key={r} className={`${s.k} ${s.wave}`} style={at(0.04 + i * 0.1, 0.34 + i * 0.1)} cx={centre[0]} cy={centre[1]} r={r} />
    ))}
    {channels.map(([x, y, name], i) => (
      <g key={name}>
        <path className={`${s.k} ${s.edge}`} style={at(0.36 + i * 0.08, 0.58 + i * 0.08)} d={`M${x} ${y}L${centre[0]} ${centre[1]}`} pathLength={1} />
        {[0, 1].map((n) => (
          <g key={n} className={`${s.k} ${s.arrive}`} style={at(0.5 + i * 0.08 + n * 0.12, 0.72 + i * 0.08 + n * 0.12, { x: centre[0] - x, y: centre[1] - y })}>
            <circle className={s.order} cx={x} cy={y} r="5" />
          </g>
        ))}
        <rect className={s.channel} x={x - 52} y={y - 17} width="104" height="34" rx="4" />
        <text className={s.name} x={x} y={y + 5} textAnchor="middle">
          {name}
        </text>
      </g>
    ))}
    <rect className={s.role} x={centre[0] - 66} y={centre[1] - 20} width="132" height="40" rx="4" />
    <rect className={`${s.k} ${s.done}`} style={at(0.86, 0.97)} x={centre[0] - 66} y={centre[1] - 20} width="132" height="40" rx="4" />
    <text className={s.name} x={centre[0]} y={centre[1] + 5} textAnchor="middle">
      Your business
    </text>
    <text className={`${s.k} ${s.name} ${s.onDone}`} style={at(0.86, 0.97)} x={centre[0]} y={centre[1] + 5} textAnchor="middle">
      Your business
    </text>
  </>
);

const drawings: Record<AreaId, { draw: () => React.ReactNode; label: string }> = {
  vision: { draw: Vision, label: "Eight teams, from sales to service, point in different directions, then turn one by one towards a single goal." },
  structure: { draw: Structure, label: "Ten roles, from the owner to billing, are tangled across each other, then settle into one tree; a request from production is approved one step up, by operations." },
  operations: { draw: Operations, label: "Orders queue behind an approval, then the way opens and they run evenly from order to payment, while the time from order to payment shortens." },
  presence: { draw: Presence, label: "The business sends out rings, and search, the website and enquiries each send contacts back to it." },
};

export function Drawing({ area }: { area: AreaId }) {
  const { draw: Draw, label } = drawings[area];
  return (
    <svg className={s.drawing} viewBox="0 0 520 440" role="img" aria-label={label} data-draw>
      <Draw />
    </svg>
  );
}
