"use client";

import Image from "next/image";
import { Inter } from "next/font/google";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Icon, STORY_KIT, STORY_TAB, type IconName } from "./hero-app-ui";
import { SCENES } from "./hero-scenes";
import { DemoButton } from "./site-chrome";
import styles from "./hero-walkthrough.module.css";

// Interactive hero: an endo app window built in HTML (no video). It opens on the roster and waits:
// visitors click through the Talent section (app/hero-talent-pages.tsx) and Tyler Reid's profile
// (app/hero-profile.tsx) for as long as they like, and opening Earned Media starts the story of one
// deal: short scripted scenes (app/hero-scenes.tsx) that play one after another and end back on the
// roster. The sidebar is the app's own, and its working items jump to a page or a scene. On phones it
// becomes story-style segments.
//
// The window also grows toward full screen as you scroll: it starts as a card under the headline and
// scales up (transform only, so layout never moves) while the stage is pinned, then the next panel
// slides up over it.

// The app is set in Inter. The window is below the fold, so it isn't preloaded.
const inter = Inter({ subsets: ["latin"], preload: false });

// Fraction of the pinned scroll spent growing; the rest holds at full size.
const GROW_END = 0.55;
// Scene clock updates at most this often (ms); plenty for these animations.
const FRAME_MS = 33;

// The exploring scene's captions, by what's open. The roster uses the scene's own.
const EXPLORE_CAPTIONS: Record<"kits" | "social" | "profile", [string, string]> = {
  kits: ["Every media kit,", "and who opened it."],
  social: ["Every follower and post,", "in one place."],
  profile: ["Click any tab.", "Earned Media starts the story."],
};

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

// The app's sidebar. `scene` plays a scene by its label, `view` opens a page to explore; items with
// neither are only drawn. `lit` lists the other scenes that belong under an item.
type NavItem = { name: string; icon?: IconName; arrow?: boolean; scene?: string; view?: string; lit?: string[]; sub?: NavItem[] };
const NAV: NavItem[] = [
  { name: "Home", icon: "home" },
  { name: "Talent", icon: "people", arrow: true, sub: [{ name: "Roster", view: "roster", lit: ["Earned media"] }, { name: "Media Kits", view: "kits", lit: ["Media kits"] }, { name: "Social Analytics", view: "social" }] },
  { name: "Harbor Sports", icon: "briefcase", arrow: true },
  { name: "Financials", icon: "trend", arrow: true },
  { name: "Calendar", icon: "calendar" },
  { name: "CRM", icon: "handshake", arrow: true, scene: "CRM" },
  { name: "Recruiting", icon: "target", arrow: true },
  { name: "Contracts", icon: "file", arrow: true, scene: "Contracts", lit: ["Deliverables", "Payments"] },
  { name: "endoAI", icon: "spark", scene: "endoAI" },
];
const ENDODEALS_NAV: NavItem[] = [{ name: "Engine", icon: "calculator", scene: "endodeals" }, { name: "Socials", icon: "megaphone" }];
const sceneIndex = (label: string) => SCENES.findIndex((scene) => scene.label === label);

/** One level of the sidebar; `open` shows a page to explore and `play` starts a scene. */
function NavList({ items, active, view, open, play }: { items: NavItem[]; active: number; view: string; open: (view: string) => void; play: (scene: number) => void }) {
  const page = ["kits", "social"].includes(view) ? view : "roster"; // a profile belongs to the roster
  const label = SCENES[active].label;
  return (
    <ol>
      {items.map((item) => {
        const inner = <>{item.icon && <Icon name={item.icon} />}<span>{item.name}</span>{item.arrow && <Icon name={item.sub ? "up" : "down"} className={styles.navArrow} />}</>;
        const current = item.view && active === 0 ? item.view === page : label === item.scene || !!item.lit?.includes(label);
        const go = item.view ? () => open(item.view!) : item.scene ? () => play(sceneIndex(item.scene!)) : undefined;
        return (
          <li key={item.name}>
            {go ? <button type="button" className={styles.navItem} data-active={current || undefined} aria-current={current ? "page" : undefined} onClick={go}>{inner}</button> : <span className={styles.navItem} data-open={!!item.sub || undefined}>{inner}</span>}
            {item.sub && <NavList items={item.sub} active={active} view={view} open={open} play={play} />}
          </li>
        );
      })}
    </ol>
  );
}

export function HeroWalkthrough({ label }: { label: string }) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [view, setView] = useState("roster");
  const [t, setT] = useState(0);
  const [still, setStill] = useState(false);
  const clock = useRef({ active: 0, start: 0, inView: false, hold: false });

  // Grow toward full screen on scroll.
  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section.dataset.static = "true";
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const rect = section.getBoundingClientRect();
      const pinned = Math.max(1, rect.height - vh);
      const progress = clamp01(-rect.top / pinned);
      const open = ease(clamp01(progress / GROW_END));

      // Height / width of the window, set in CSS per breakpoint.
      const ratio = parseFloat(getComputedStyle(section).getPropertyValue("--frame-ratio")) || 0.625;
      const gutter = vw < 760 ? 24 : 42;
      let cardW = Math.min(1200, vw - gutter);
      let cardH = cardW * ratio;
      if (cardH > vh * 0.78) {
        cardH = vh * 0.78;
        cardW = cardH / ratio;
      }
      // Fully open = as big as fits under the site header, without cropping the window.
      const headerRoom = vw < 760 ? 76 : 92;
      // Leaves the same side inset as the panels below (4px, 3px on phones), so the window stays a rounded card.
      const inset = vw < 760 ? 6 : 8;
      const fullScale = Math.max(1, Math.min((vw - inset) / cardW, (vh - headerRoom - 8) / cardH));
      const scale = 1 + (fullScale - 1) * open;
      // Corners ease from the closed card's radius to the panels' radius (30px, 24px on phones), never square.
      const radius = ((vw < 760 ? 14 + 10 * open : 22 + 8 * open)) / scale;

      frame.style.width = `${cardW.toFixed(1)}px`;
      frame.style.height = `${cardH.toFixed(1)}px`;
      frame.style.transform = `translateY(${((headerRoom / 2) * open).toFixed(1)}px) scale(${scale.toFixed(4)})`;
      frame.style.borderRadius = `${radius.toFixed(2)}px`;
      section.style.setProperty("--open", open.toFixed(3));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // The scene clock: runs only while the window is on screen; moves to the next scene when one ends.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const c = clock.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Show each scene's finished state; visitors move between them with the sidebar.
      const raf = requestAnimationFrame(() => setStill(true));
      return () => cancelAnimationFrame(raf);
    }

    let raf = 0;
    let last = 0;
    let paused = 0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (!c.inView || c.hold || document.hidden) {
        if (!paused) paused = now;
        return;
      }
      if (paused) {
        c.start += now - paused; // pick up where it left off
        paused = 0;
      }
      if (!c.start) c.start = now;
      if (now - last < FRAME_MS) return;
      last = now;
      const elapsed = now - c.start;
      if (SCENES[c.active].explore) {
        // Let it settle in, then wait for the visitor.
        setT(Math.min(elapsed, SCENES[c.active].duration));
      } else if (elapsed >= SCENES[c.active].duration) {
        c.active = (c.active + 1) % SCENES.length;
        c.start = now;
        setActive(c.active);
        setView("roster");
        setT(0);
      } else {
        setT(elapsed);
      }
    };
    raf = requestAnimationFrame(tick);

    const observer = new IntersectionObserver(([entry]) => {
      c.inView = entry.isIntersecting;
    }, { threshold: 0.25 });
    observer.observe(frame);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  const jumpTo = (index: number) => {
    clock.current.active = index;
    clock.current.hold = false;
    clock.current.start = 0; // the clock restarts the scene on its next frame
    setActive(index);
    setView("roster");
    setT(0);
  };
  const open = (next: string) => {
    if (next === STORY_TAB) return jumpTo(sceneIndex("Earned media"));
    if (next === STORY_KIT) return jumpTo(sceneIndex("Media kits"));
    if (active !== 0) jumpTo(0);
    setView(next);
  };

  // Pointing at or tabbing into a pop-up holds the story, so it can't move on mid-click.
  const holdStory = () => {
    clock.current.hold = true;
  };
  const releaseStory = () => {
    clock.current.hold = false;
  };

  const scene = SCENES[active];
  const Scene = scene.Component;
  const time = still ? 60_000 : t;
  const popup = scene.popup && time >= scene.popup.at ? scene.popup : null;
  const exploring = scene.explore && view !== "roster";
  const exploreKey = view === "social" || view === "kits" ? view : "profile";
  const caption = exploring ? EXPLORE_CAPTIONS[exploreKey] : scene.caption;
  const captionKey = exploring ? exploreKey : active;
  const eyebrow = exploring ? { kits: "Media Kits", social: "Social Analytics", profile: "Talent profile" }[exploreKey] : scene.eyebrow;
  const progress = still ? 1 : clamp01(t / scene.duration);

  return (
    <section ref={sectionRef} className={styles.walkthrough} aria-label={label}>
      <div className={styles.stage}>
        <div ref={frameRef} className={styles.frame} style={{ "--chapter-progress": progress } as CSSProperties}>
          <div className={`${styles.app} ${inter.className}`}>
            <div className={styles.chrome} aria-hidden="true">
              <span className={styles.dots}><i /><i /><i /></span>
              <span className={styles.url}>endodeals.com</span>
            </div>

            <div className={styles.body}>
              <nav className={styles.sidebar} aria-label="endo demo">
                <p className={styles.logoRow}><Image className={styles.logo} src="/brand/endo-logo-white.png" alt="endo" width={872} height={374} /><Icon name="panel" /></p>
                <p className={styles.org}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- a tiny static SVG */}
                  <img className={styles.orgIcon} src="/demo-logos/harbor-sports.svg" alt="" />
                  <b>Harbor Sports<em>Admin</em></b><Icon name="updown" /></p>
                <NavList items={NAV} active={active} view={view} open={open} play={jumpTo} />
                {/* endodeals is its own section at the foot of the app's sidebar. */}
                <div className={styles.foot}>
                  <p className={styles.endodealsHead}>
                    <Image src="/brand/endo-mark-96.png" alt="" width={48} height={48} />
                    <span className="endodeals">endo<span>deals</span></span>
                  </p>
                  <NavList items={ENDODEALS_NAV} active={active} view={view} open={open} play={jumpTo} />
                  <p className={styles.org} data-user>
                    {/* eslint-disable-next-line @next/next/no-img-element -- a small static photo */}
                    <img className={styles.userPhoto} src="/hero/demo/alex-rivera.jpg" alt="" />
                    <b>Alex Rivera<em>Admin in HS</em></b><Icon name="updown" /></p>
                </div>
              </nav>

              <div className={styles.main} data-bare={scene.bare || undefined}>
                <div className={styles.topbar} aria-hidden="true">
                  <span className={styles.searchBox}><Icon name="search" />Search talent, companies, contracts…<Icon name="plus" /></span>
                  <span className={styles.topIcons}><i><Icon name="spark" /></i><i><Icon name="help" /></i><i data-badge><Icon name="bell" /></i><i><Icon name="gear" /></i></span>
                </div>
                <div className={styles.segments} aria-hidden="true">
                  {SCENES.map((item, i) => (
                    <button key={item.label} type="button" tabIndex={-1} data-state={i === active ? "active" : i < active ? "done" : undefined} onClick={() => jumpTo(i)}>
                      <i />
                    </button>
                  ))}
                </div>
                <div className={styles.screen} key={active} aria-hidden={!scene.interactive}>
                  <Scene t={time} view={view} open={open} />
                </div>
                {popup && (
                  <div className={styles.popupWash}>
                    <div className={styles.popup} onMouseEnter={holdStory} onMouseLeave={releaseStory} onFocus={holdStory} onBlur={releaseStory}>
                      <p className={styles.popupLogo}><span className="endodeals">endo<span>deals</span></span></p>
                      <p className={styles.popupTitle}>{popup.title}</p>
                      <p className={styles.popupText}>{popup.text}</p>
                      <DemoButton className={styles.popupButton} href={popup.href} label={popup.button} />
                    </div>
                  </div>
                )}
                <div className={styles.caption}>
                  <span className={styles.captionIcon} key={`i${active}`} aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d={scene.icon} /></svg>
                  </span>
                  <div className={styles.captionText} key={`t${captionKey}`}>
                    <span className={styles.captionStep}>
                      {String(active + 1).padStart(2, "0")} / {String(SCENES.length).padStart(2, "0")} · {scene.wordmark ? <span className="endodeals">endo<span>deals</span></span> : eyebrow}
                    </span>
                    <p>
                      {`${caption[0]} ${caption[1]}`.split(" ").map((word, i, all) => (
                        <span
                          key={i}
                          className={styles.captionWord}
                          data-accent={i >= all.length - caption[1].split(" ").length || undefined}
                          style={{ animationDelay: `${120 + i * 55}ms` }}
                        >
                          {word}
                        </span>
                      ))}
                    </p>
                  </div>
                  <div className={styles.captionNav}>
                    <button type="button" aria-label="Previous step" onClick={() => jumpTo(exploring ? 0 : (active - 1 + SCENES.length) % SCENES.length)}>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
                    </button>
                    <button type="button" aria-label="Next step" onClick={() => jumpTo((active + 1) % SCENES.length)}>
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
