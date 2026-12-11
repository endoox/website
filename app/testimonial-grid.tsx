"use client";

import { useRef, type ReactNode } from "react";
import styles from "./page.module.css";

// The testimonial cards: a grid on wider screens, a swipeable row on phones with a "next" button
// beside the heading. The button only shows on phones (page.module.css).
export function TestimonialGrid({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const rowRef = useRef<HTMLDivElement>(null);

  // One card along, or back to the first once the last is in view.
  const next = () => {
    const row = rowRef.current;
    const card = row?.firstElementChild as HTMLElement | null;
    if (!row || !card) return;
    const step = card.offsetWidth + parseFloat(getComputedStyle(row).columnGap || "0");
    const atEnd = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
    const smooth = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    row.scrollTo({ left: atEnd ? 0 : row.scrollLeft + step, behavior: smooth });
  };

  return (
    <>
      <div className={styles.testimonialsTop}>
        {heading}
        <button className={styles.testimonialNext} type="button" onClick={next} aria-label="Next testimonial">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5" /></svg>
        </button>
      </div>
      <div ref={rowRef} className={styles.testimonialGrid}>{children}</div>
    </>
  );
}
