import { ArrowLeft, ArrowRight, Lock, RotateCw, Search } from "lucide-react";
import b from "./browser.module.css";
import { MacWindow } from "./Mac";

/** A web browser in a Mac window. */
export const Browser = ({ url, children }: { url: string; children: React.ReactNode }) => (
  <MacWindow accent="--biz">
    <div className={b.browser}>
      <header>
        <ArrowLeft size={17} />
        <ArrowRight size={17} />
        <RotateCw size={15} />
        <span>
          <Lock size={12} />
          {url}
        </span>
      </header>
      <main>{children}</main>
    </div>
  </MacWindow>
);

export const GoogleLogo = ({ width }: { width: number }) => (
  <svg className={b.google} width={width} viewBox="0 0 272 92" aria-hidden="true">
    <path d="M35.29 41.41V32H67c.31 1.64.47 3.58.47 5.68 0 7.06-1.93 15.79-8.15 22.01-6.05 6.3-13.78 9.66-24.02 9.66C16.32 69.35.36 53.89.36 34.91.36 15.93 16.32.47 35.3.47c10.5 0 17.98 4.12 23.6 9.49l-6.64 6.64c-4.03-3.78-9.49-6.72-16.97-6.72-13.86 0-24.7 11.17-24.7 25.03 0 13.86 10.84 25.03 24.7 25.03 8.99 0 14.11-3.61 17.39-6.89 2.66-2.66 4.41-6.46 5.1-11.65l-22.49.01z" />
    <path d="M115.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18C71.25 34.32 81.24 25 93.5 25s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44S80.99 39.2 80.99 47.18c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z" />
    <path d="M163.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.85 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z" />
    <path d="M209.75 26.34v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.25zm-8.56 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z" />
    <path d="M225 3v65h-9.5V3h9.5z" />
    <path d="M262.02 54.48l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.19 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-23.27-7.98l19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-11.84 4.37-11.59 12.93z" />
  </svg>
);

export const SearchBox = ({ children, small }: { children: React.ReactNode; small?: boolean }) => (
  <div className={b.search} data-small={small ? "" : undefined}>
    <Search size={18} />
    <span>{children}</span>
  </div>
);

/** Streets around one pin. */
export const StreetMap = () => (
  <svg className={b.map} viewBox="0 0 220 112" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path data-c="park" d="M0 70l58-12 14 54H0zM168 0h52v34l-44 8z" />
    <path data-c="water" d="M150 112c8-26 32-34 70-34v34z" />
    <path data-c="road" d="M-5 64L225 30M62-5l22 122M150-5l-16 122M-5 20l230 64" />
    <path data-c="pin" d="M110 68s-17-18-17-31a17 17 0 1 1 34 0c0 13-17 31-17 31z" />
    <circle cx="110" cy="37" r="6" />
  </svg>
);

/** The product on the sample company's website: an electrical control panel with its door, screen, meters and buttons. */
export const ControlPanel = () => (
  <svg className={b.panel} viewBox="0 0 230 300" aria-hidden="true">
    <path data-c="side" d="M196 22l22 12v244l-22 8z" />
    <path data-c="foot" d="M28 284h34v10H28zM154 284h34v10h-34z" />
    <rect data-c="body" x="16" y="14" width="182" height="272" rx="5" />
    <rect data-c="door" x="27" y="25" width="160" height="250" rx="3" />
    <rect data-c="screen" x="43" y="42" width="84" height="56" rx="4" />
    <path data-c="trace" d="M51 84l13-11 12 6 15-21 12 10 15-15" />
    {[0, 1].map((i) => (
      <g key={i}>
        <circle data-c="dial" cx="158" cy={55 + i * 36} r="14" />
        <path data-c="hand" d={`M158 ${55 + i * 36}l${i ? -6 : 7}-8`} />
      </g>
    ))}
    {["green", "amber", "red", "blue"].map((c, i) => (
      <circle key={c} data-c={c} cx={54 + i * 34} cy="130" r="9" />
    ))}
    <path data-c="vent" d="M54 208h106M54 219h106M54 230h106M54 241h106M54 252h106" />
    <rect data-c="plate" x="43" y="158" width="76" height="24" rx="2" />
    <rect data-c="handle" x="166" y="152" width="9" height="38" rx="4" />
  </svg>
);
