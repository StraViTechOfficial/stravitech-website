import Image from "next/image";
import Link from "next/link";
import { clients } from "@/lib/clients";
import s from "./Clients.module.css";

const work = [
  { id: "krisha", title: "Service requests, engineers and the website, in one place." },
  { id: "sara", title: "Sales, billing and accounts on one ledger." },
  { id: "dalal", title: "A property platform buyers can find and use." },
];

export const Clients = () => (
  <section className="sec" aria-labelledby="work-title">
    <div className="wrap">
      <h2 id="work-title" className={s.title}>
        The method, running in real businesses.
      </h2>
      <ul className={s.grid}>
        {work.map((w) => {
          const c = clients.find((x) => x.id === w.id)!;
          return (
            <li key={w.id}>
              <p className={s.logo}>
                <Image src={`/img/clients/colour/${c.id}.webp`} alt={"text" in c ? "" : c.name} width={c.w} height={c.ih} style={{ height: c.h, width: "auto" }} />
                {"text" in c && c.name}
              </p>
              <h3>{w.title}</h3>
            </li>
          );
        })}
      </ul>
      <p className={s.more}>
        <Link className="tlink" href="/case-studies/">
          See all case studies
        </Link>
      </p>
    </div>
  </section>
);
