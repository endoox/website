"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./page.module.css";

// The features as one story down a line: the line fills in as you scroll, and each step's dot lights
// up once the fill reaches it. The steps themselves are ordinary page content; nothing is pinned.
// Steps mark their dot with [data-timeline-node]. The line's fill reads --line-progress (0 to 1).
const READ_LINE = 0.55; // how far down the screen the line's "pen" sits

export function FeatureTimeline({ children }: { children: ReactNode }) {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;
    const nodes = Array.from(timeline.querySelectorAll<HTMLElement>("[data-timeline-node]"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timeline.style.setProperty("--line-progress", "1");
      nodes.forEach((node) => { node.dataset.reached = "true"; });
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      const pen = window.innerHeight * READ_LINE;
      const rect = timeline.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (pen - rect.top) / rect.height));
      timeline.style.setProperty("--line-progress", progress.toFixed(4));
      nodes.forEach((node) => {
        const box = node.getBoundingClientRect();
        if (box.top + box.height / 2 <= pen) node.dataset.reached = "true";
        else delete node.dataset.reached;
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div ref={timelineRef} className={styles.timeline}>
      <div className={styles.timelineTrack} aria-hidden="true" />
      <ol className={styles.timelineSteps}>{children}</ol>
    </div>
  );
}
