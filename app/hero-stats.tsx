"use client";

import NumberFlow, { continuous } from "@number-flow/react";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

const HERO_STATS = [
  {
    start: 1_500_000,
    text: "$15M+",
    end: 15_000_000,
    currency: true,
    suffix: "+",
    label: "in endorsement deals managed on endo",
  },
  {
    start: 5,
    text: "48",
    end: 48,
    currency: false,
    suffix: "",
    label: "leagues represented across our partner agencies",
  },
  {
    start: 1,
    text: "10",
    end: 10,
    currency: false,
    suffix: "",
    label: "average hours saved per week using endo",
  },
] as const;

const compactFormat = {
  notation: "compact",
  maximumFractionDigits: 1,
} as const;

// One long spin from the start value to the final figure, rather than many short steps.
const spinTiming = { duration: 2000, easing: "cubic-bezier(.22, 1, .36, 1)" } as const;
const fadeTiming = { duration: 450, easing: "ease-out" } as const;

const flowPlugins = [continuous];

export function HeroStats() {
  const listRef = useRef<HTMLDListElement>(null);
  // shown: the stats are on screen, so they show their final figures. animated is switched off while
  // they reset off screen, so the drop back to the start values never spins.
  const [shown, setShown] = useState(false);
  const [animated, setAnimated] = useState(true);
  // ready: the counter is mounted. Until then (and in the server HTML read by search engines and AI tools)
  // each stat is its final figure as plain text, so nothing reads the counter's start value as the real number.
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(timer);
        setReady(true);
        if (entry.intersectionRatio >= 0.35) {
          setAnimated(true);
          // A short beat after the stats arrive, so the spin is seen from the start.
          timer = window.setTimeout(() => setShown(true), 250);
        } else if (!entry.isIntersecting) {
          setAnimated(false);
          setShown(false);
        }
      },
      { threshold: [0, 0.35] },
    );
    observer.observe(list);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <dl
      ref={listRef}
      className={`${styles.heroStats} ${styles.scrollReveal}`}
      style={{ "--reveal-delay": "120ms" } as CSSProperties}
      data-scroll-reveal
      aria-label="endo platform impact"
    >
      {HERO_STATS.map((stat) => (
        <div className={styles.heroStat} key={stat.label}>
          <dt>{stat.label}</dt>
          <dd>
            {ready ? (
              <>
                <span className={styles.statText}>{stat.text}</span>
                <NumberFlow
                  aria-hidden="true"
                  className={styles.heroStatNumber}
                  value={shown ? stat.end : stat.start}
                  locales="en-US"
                  format={compactFormat}
                  prefix={stat.currency ? "$" : ""}
                  suffix={stat.suffix}
                  trend={1}
                  plugins={flowPlugins}
                  animated={animated}
                  isolate
                  willChange
                  transformTiming={spinTiming}
                  spinTiming={spinTiming}
                  opacityTiming={fadeTiming}
                />
              </>
            ) : (
              <span className={styles.heroStatNumber}>{stat.text}</span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
