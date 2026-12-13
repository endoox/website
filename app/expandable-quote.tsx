"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

// A testimonial quote clamped to a few lines, with "Read more" to open the full quote.
// The button only appears when the quote is actually cut off.
export function ExpandableQuote({ quote }: { quote: string }) {
  const ref = useRef<HTMLQuoteElement>(null);
  const [open, setOpen] = useState(false);
  const [clipped, setClipped] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || open) return;
    const observer = new ResizeObserver(() => setClipped(el.scrollHeight > el.clientHeight + 1));
    observer.observe(el);
    return () => observer.disconnect();
  }, [open]);

  return (
    <div className={styles.quoteWrap}>
      <blockquote ref={ref} className={open ? undefined : styles.quoteClamped}>{quote}</blockquote>
      {(clipped || open) && (
        <button className={styles.quoteMore} type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}
