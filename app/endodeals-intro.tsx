"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { VALUATION_URL } from "@/lib/contact";
import { DemoButton } from "./site-chrome";
import styles from "./endodeals-intro.module.css";

// Black-and-white sizzle behind the section: one silent loop, already cut together and graded. It only
// downloads and plays once the section is close, and reduced motion gets the still.
const SIZZLE = { src: "/sizzle/endorsements.mp4", poster: "/sizzle/endorsements.jpg" };

export function Sizzle() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void video.play().catch(() => undefined);
      else video.pause();
    }, { rootMargin: "200px" });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.sizzle} aria-hidden="true">
      <video ref={videoRef} src={SIZZLE.src} poster={SIZZLE.poster} muted playsInline loop preload="none" tabIndex={-1} />
    </div>
  );
}

const QUESTION = "Remember when endorsement deals were arbitrary?".split(" ");
const WORD_MS = 110;

// endodeals, on its own, straight after the hero. A big question that comes in word by word, then the
// answer. Plays once when the question comes into view; nothing is tied to scroll.
export function EndodealsIntro() {
  const questionRef = useRef<HTMLHeadingElement>(null);
  const [played, setPlayed] = useState(false);

  useEffect(() => {
    const question = questionRef.current;
    if (!question) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setPlayed(true);
    }, { threshold: 0.5 });
    observer.observe(question);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="valuation"
      className={styles.intro}
      data-played={played || undefined}
      style={{ "--answer-delay": `${QUESTION.length * WORD_MS + 400}ms` } as CSSProperties}
      aria-labelledby="valuation-heading"
    >
      <Sizzle />
      <h2 id="valuation-heading" ref={questionRef} className={styles.question} aria-label={QUESTION.join(" ")}>
        {QUESTION.map((word, i) => (
          <span key={i} aria-hidden="true" className={styles.word} style={{ "--delay": `${i * WORD_MS}ms` } as CSSProperties}>
            {word}
          </span>
        ))}
      </h2>

      <div className={styles.answer}>
        <p className={styles.claim}>
          <span className="endodeals">endo<span>deals</span></span> gives every deal a market price.
        </p>
        <p className={styles.lede}>
          The full value of the deal, what to ask for, what to expect and when to walk away. One report, back in 24 hours.
        </p>
        <div className={styles.actions}>
          <DemoButton className={styles.button} href={VALUATION_URL} label="Get a valuation" />
          <Link className={styles.link} href="/endo-deals">How it works <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </section>
  );
}
