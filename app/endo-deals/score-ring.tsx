"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./endo-deals.module.css";

// The endodeals score as a faint backdrop for the score section: one arc per signal, filling in while the
// number counts up, each time the section comes into view. Example values for Tyler Reid.
const SCORE = 72;
const ARCS = [
  { r: 186, value: 56, color: "#c9dbf3" }, // Audience
  { r: 160, value: 90, color: "#8fb6ea" }, // Exposure
  { r: 134, value: 68, color: "#4b7cd1" }, // Engagement
  { r: 108, value: 62, color: "#2d5bb5" }, // Sentiment
];
const DURATION = 2200;

export function ScoreRing() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Reduced motion: no count, just the finished ring.
    const instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    // Plays every time the section comes into view, and resets once it has scrolled away.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) {
        setProgress(0);
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        const t = instant ? 1 : Math.min(1, (now - start) / DURATION);
        setProgress(1 - Math.pow(1 - t, 3));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.25 });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={styles.ring} aria-hidden="true">
      <svg viewBox="0 0 400 400">
        {ARCS.map((arc) => {
          const length = 2 * Math.PI * arc.r;
          return (
            <g key={arc.r}>
              <circle cx="200" cy="200" r={arc.r} fill="none" stroke="rgb(255 255 255 / 10%)" strokeWidth="14" />
              <circle cx="200" cy="200" r={arc.r} fill="none" stroke={arc.color} strokeWidth="14" strokeLinecap="round"
                strokeDasharray={length} strokeDashoffset={length * (1 - (arc.value / 100) * progress)} transform="rotate(-90 200 200)" />
            </g>
          );
        })}
      </svg>
      <div className={styles.ringCenter}>
        <b>{Math.round(SCORE * progress)}</b>
        <span>endodeals score</span>
      </div>
    </div>
  );
}
