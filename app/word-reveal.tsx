"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./word-reveal.module.css";

// A heading that comes in one word at a time (rising out of a blur) the first time it scrolls into
// view. Screen readers get the whole line at once through aria-label.
export function WordReveal({ id, text, className, wordMs = 110 }: { id?: string; text: string; className?: string; wordMs?: number }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [played, setPlayed] = useState(false);
  const words = text.split(" ");

  useEffect(() => {
    const heading = ref.current;
    if (!heading) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setPlayed(true);
    }, { threshold: 0.5 });
    observer.observe(heading);
    return () => observer.disconnect();
  }, []);

  return (
    <h2 id={id} ref={ref} className={`${styles.reveal} ${className ?? ""}`} data-played={played || undefined} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} aria-hidden="true" className={styles.word} style={{ "--delay": `${i * wordMs}ms` } as CSSProperties}>
          {word}
        </span>
      ))}
    </h2>
  );
}
