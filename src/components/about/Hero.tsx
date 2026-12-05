import { Once } from "./Once";
import s from "./Hero.module.css";

/** Seven stages of growth, each drawn first as a plan (dashed) and then built to it (solid). Drawing is 560 × 420. */
const ground = 380;
const bars = [64, 92, 118, 152, 190, 236, 300].map((h, i) => ({ x: 34 + i * 72, top: ground - h, h }));
const last = bars[bars.length - 1];

export function Hero() {
  return (
    <section className={s.hero} aria-labelledby="about-title">
      <div className={`wrap ${s.grid}`}>
        <div>
          <h1 id="about-title">Growth, designed for your business and built into it.</h1>
          <p className={`lede ${s.lede}`}>
            StraViTech is a business growth firm. We study how your business runs, plan where it goes next and build the systems that take it there.
          </p>
        </div>
        <Once className={s.sheet} view={0.3} delay={250}>
          <svg viewBox="0 0 560 420" role="img" aria-label="Seven columns rising from left to right. Each is first drawn as a dashed outline, the plan, and then built up solid to exactly that height. The tallest, last column is marked as the next stage.">
            <g className={s.rules}>
              {[100, 180, 260, 340].map((y) => (
                <path key={y} d={`M20 ${y}H520`} />
              ))}
            </g>
            <path className={s.ground} d={`M20 ${ground}H540`} />
            {bars.map((b, i) => (
              <rect key={`p${i}`} className={s.plan} style={{ "--i": i } as React.CSSProperties} x={b.x} y={b.top} width="44" height={b.h} rx="2" />
            ))}
            {bars.map((b, i) => (
              <g key={`b${i}`} className={s.built} style={{ "--i": i } as React.CSSProperties}>
                <rect x={b.x} y={b.top} width="44" height={b.h} rx="2" />
                <path d={`M${b.x} ${b.top}H${b.x + 44}`} className={i === bars.length - 1 ? s.change : s.top} />
              </g>
            ))}
            <g className={s.dim}>
              <path d={`M536 ${ground}V${last.top}M530 ${ground}H542M530 ${last.top}H542`} />
            </g>
          </svg>
          <p className={s.key} aria-hidden="true">
            <span className={s.keyPlan}>Designed</span>
            <span className={s.keyBuilt}>Built</span>
          </p>
        </Once>
      </div>
    </section>
  );
}
