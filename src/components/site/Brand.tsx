import Image from "next/image";
import Link from "next/link";
import s from "./site.module.css";

/** The name, with "Vi" in cyan. `mark` adds the logo tile (header only). */
export function Brand({ mark = false }: { mark?: boolean }) {
  return (
    <Link className={s.brand} href="/" aria-label="StraViTech home">
      {mark && <Image className={s.brandTile} src="/img/logo-tile.png" alt="" width={34} height={34} priority />}
      <span className={s.brandName}>
        Stra<span>Vi</span>Tech
      </span>
    </Link>
  );
}
