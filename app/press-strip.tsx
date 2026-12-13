import Image from "next/image";
import Link from "next/link";
import { PRESS } from "@/lib/press";
import styles from "./page.module.css";

// "As seen in": the outlets that have covered endo, under the trusted-by logos at the top of the homepage.
// Each one links to its article; outlets without a logo file show their name.
export function PressStrip() {
  if (PRESS.length === 0) return null;
  // One entry per outlet: in `rank` order (lib/press.ts), unranked ones last.
  const outlets = PRESS.filter((item, index) => PRESS.findIndex((other) => other.outlet === item.outlet) === index)
    .sort((a, b) => (a.rank ?? Infinity) - (b.rank ?? Infinity));
  return (
    <div className={styles.pressStrip}>
      <Link href="/press">as seen in</Link>
      <ul aria-label="Press coverage">
        {outlets.map((item) => (
          <li key={item.outlet} data-featured={item.featured || undefined} data-tall={item.logo?.tall || undefined}>
            <a href={item.href} target="_blank" rel="noreferrer" aria-label={`${item.outlet}: ${item.title}`}>
              {item.logo
                ? <Image src={item.logo.src} alt={item.outlet} width={item.logo.width} height={item.logo.height} sizes="100px" />
                : item.outlet}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
