import Image from "next/image";
import type { CSSProperties } from "react";
import { LogoTrack } from "./logo-track";
import styles from "./page.module.css";

// box = display size in px (scaled down on mobile). flat preserves tones in detailed marks.
const TRUSTED_BY_LOGOS = [
  { name: "ORR Hockey Group", src: "/trusted-by/orr-hockey-group.png", width: 200, height: 200, box: [92, 92], flat: true },
  { name: "RHSEVEN", src: "/trusted-by/rhseven-white.png", width: 280, height: 77, box: [150, 44] },
  { name: "Envision Sports & Entertainment", src: "/trusted-by/envision-sports-entertainment.png", width: 300, height: 136, box: [140, 64], flat: true },
  { name: "Quartexx Management", src: "/trusted-by/quartexx.png", width: 343, height: 115, box: [175, 62] },
  { name: "Peak Athletes", src: "/trusted-by/peak-athletes.png", width: 1200, height: 1200, box: [82, 82] },
  { name: "KHG Sports Management", src: "/trusted-by/khg-sports-management.png", width: 447, height: 447, box: [76, 76], flat: true },
  { name: "Cook Stark Management", src: "/trusted-by/cook-stark.png", width: 200, height: 200, box: [100, 80], flat: true },
  { name: "Oasis Sports Group", src: "/trusted-by/oasis-agency.png", width: 522, height: 464, box: [84, 74], flat: true },
  { name: "US Sports Agency", src: "/trusted-by/us-sports-agency.png", width: 300, height: 300, box: [72, 72] },
  { name: "Tonbara", src: "/trusted-by/tonbara-wordmark.png", width: 794, height: 183, box: [175, 46] },
  { name: "RSG Hockey", src: "/trusted-by/rsg-hockey.png", width: 458, height: 93, box: [178, 62] },
] as const;

// The agency logo strip, shared by the home page and the endodeals page: same logos, same order, same scroll.
export function TrustedBy({ className }: { className?: string }) {
  return (
    <div className={`${styles.trusted} ${className ?? ""}`} aria-label="Trusted by leading sports agencies">
      <LogoTrack className={styles.logoTrack}>
        {[0, 1].map((copy) => (
          <div className={styles.logoRow} key={copy} aria-hidden={copy === 1 ? true : undefined}>
            {TRUSTED_BY_LOGOS.map((logo) => (
              <div
                className={`${styles.logoItem} ${"flat" in logo ? styles.logoFlat : ""}`}
                style={{ "--logo-w": `${logo.box[0]}px`, "--logo-h": `${logo.box[1]}px` } as CSSProperties}
                key={logo.name}
              >
                <Image className={logo.name === "ORR Hockey Group" ? styles.logoOrr : logo.name === "Cook Stark Management" ? styles.logoCookStark : undefined} src={logo.src} alt={copy === 1 ? "" : logo.name} width={logo.width} height={logo.height} sizes="(max-width: 720px) 120px, 180px" loading="eager" />
              </div>
            ))}
          </div>
        ))}
      </LogoTrack>
    </div>
  );
}
