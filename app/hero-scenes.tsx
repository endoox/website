"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, type ReactNode, type RefObject } from "react";
import { VALUATION_URL } from "@/lib/contact";
import { brandLogo, LogoImg, type OpenView } from "./hero-app-ui";
import { EarnedMediaPage } from "./hero-earned-media";
import { Profile } from "./hero-profile";
import s from "./hero-scenes.module.css";
import { MediaKits, Roster, SocialAnalytics } from "./hero-talent-pages";

// The scenes inside the hero's app window (app/hero-walkthrough.tsx). Each one is plain HTML laid out
// like the endo app and driven by `t`, the milliseconds since the scene started, so the same code
// draws every frame of the animation and the finished state (reduced motion passes a large t).
// The story and figures follow the walkthrough video: one deal for Tyler Reid with Northstar.

// `view` and `open` are for the first scene, which visitors explore: "roster", "kits", "social" or a profile tab.
type SceneProps = { t: number; view: string; open: OpenView };

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeOut = (x: number) => 1 - (1 - x) ** 3;
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
/** 0 → 1 between `start` and `start + dur` ms, eased. */
const prog = (t: number, start: number, dur: number) => easeOut(clamp01((t - start) / dur));
/** The part of `text` typed so far. */
const typed = (text: string, t: number, start: number, cps = 32) => text.slice(0, Math.max(0, Math.floor(((t - start) / 1000) * cps)));
/** For data-on: present once `t` passes `at`, which CSS uses to bring an element in. */
const on = (t: number, at: number) => (t >= at ? "" : undefined);
const fmt = (n: number, digits = 0) => n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });

/* ---------- Shared pieces ---------- */

// A cursor that glides between elements marked data-target inside `root`, clicking where asked.
type CursorKey = { at: number; target: string; click?: boolean };
function Cursor({ t, keys, root }: { t: number; keys: CursorKey[]; root: RefObject<HTMLDivElement | null> }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const box = root.current;
    if (!el || !box) return;
    const boxRect = box.getBoundingClientRect();
    const scale = boxRect.width / box.offsetWidth || 1; // the window is scaled with a transform
    const point = (target: string) => {
      const node = box.querySelector(`[data-target="${target}"]`);
      if (!node) return null;
      const r = node.getBoundingClientRect();
      return { x: (r.left - boxRect.left + r.width * 0.6) / scale, y: (r.top - boxRect.top + r.height * 0.62) / scale };
    };
    if (t < keys[0].at - 700) {
      el.style.opacity = "0";
      return;
    }
    let i = keys.findIndex((k) => k.at > t);
    if (i === -1) i = keys.length;
    const to = keys[Math.min(i, keys.length - 1)];
    const from = keys[Math.max(0, i - 1)];
    const a = point(i === 0 ? keys[0].target : from.target);
    const b = point(to.target);
    if (!a || !b) return;
    // Rest on the last target, then travel to the next one in the 650ms before it is due.
    const move = i === 0 || i >= keys.length ? 1 : easeInOut(clamp01(1 - (to.at - t) / 650));
    const x = i >= keys.length ? b.x : a.x + (b.x - a.x) * move;
    const y = i >= keys.length ? b.y : a.y + (b.y - a.y) * move;
    el.style.opacity = "1";
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    el.dataset.click = keys.some((k) => k.click && t >= k.at && t < k.at + 320) ? "true" : "false";
  });
  return (
    <div ref={ref} className={s.cursor} aria-hidden="true">
      <svg viewBox="0 0 20 22" width="1.5em" height="1.65em"><path d="M2 1.5 17.5 12l-7 1.2L7 20 2 1.5Z" fill="#0b1233" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" /></svg>
    </div>
  );
}

function Stat({ label, value, note, tone }: { label: string; value: ReactNode; note?: string; tone?: "up" }) {
  return (
    <div className={s.stat}>
      <span className={s.statLabel}>{label}</span>
      <strong className={s.statValue}>{value}</strong>
      {note && <span className={s.statNote} data-tone={tone}>{note}</span>}
    </div>
  );
}

function DealHeader({ tab }: { tab: string }) {
  return (
    <header className={s.pageHead}>
      <p className={s.crumbs}>← Contracts <span>/</span> Northstar × Tyler Reid</p>
      <div className={s.deal}>
        <span className={s.brandMark} data-logo><LogoImg src={brandLogo("Northstar") ?? ""} /></span>
        <div>
          <h3>Northstar × Tyler Reid</h3>
          <p>Brand endorsement · <b>Active</b></p>
        </div>
      </div>
      <nav className={s.tabs}>
        {["Overview", "Deliverables", "Bonuses", "Payments", "VIK"].map((name) => (
          <span key={name} data-active={name === tab || undefined}>{name}</span>
        ))}
      </nav>
    </header>
  );
}

/* ---------- 0. Talent, for visitors to explore ---------- */

function Explore({ t, view, open }: SceneProps) {
  if (view === "roster") return <Roster t={t} open={open} />;
  if (view === "kits") return <MediaKits open={open} />;
  if (view === "social") return <SocialAnalytics open={open} />;
  return <Profile tab={view} open={open} />;
}

/* ---------- 1. Earned media (app/hero-earned-media.tsx) ---------- */

const EarnedMedia = ({ t, open }: SceneProps) => <EarnedMediaPage t={t} open={open} />;

/* ---------- 2. endoAI ---------- */

const QUESTION = "Do we have a contact at Northstar?";
const ANSWER = "Yes. You closed Northstar × Maya Chen in 2025, a $60,000 brand endorsement that ran Apr 2025 to Mar 2026.";

function EndoAI({ t }: SceneProps) {
  const asked = t >= 2100;
  return (
    <div className={s.split}>
      <div className={s.behind}><EarnedMediaPage t={60_000} /></div>
      <aside className={s.ai} data-on={on(t, 150)}>
        <p className={s.aiHead}><span className={s.spark}>✦</span> endoAI</p>
        <div className={s.chat}>
          {asked && <p className={s.bubble}>{QUESTION}</p>}
          {asked && t < 3300 && <p className={s.thinking}>Reading your CRM<span>…</span></p>}
          {t >= 3300 && <p className={s.answer}>{typed(ANSWER, t, 3300, 70)}</p>}
          <div className={`${s.contact} ${s.fx}`} data-on={on(t, 5000)}>
            <span className={s.eyebrow}>Your contact at Northstar</span>
            <b>Dana Ruiz</b>
            <span>Head of Partnerships · last spoke Mar 18</span>
            <span className={s.btn} data-variant="dark">Draft an intro</span>
          </div>
        </div>
        <div className={s.prompt}>
          <span>{asked ? "Ask endoAI anything" : typed(QUESTION, t, 600, 30)}{!asked && t >= 600 && <i className={s.caret} />}</span>
          <span className={s.send} data-target="send">↑</span>
        </div>
      </aside>
    </div>
  );
}

/* ---------- 3. Media kits ---------- */
// The kit editor is full screen in the app (no top bar): sections on the left, the kit in the middle,
// kit settings on the right. The page scrolls through every section and back, then: share, copy the
// link, and the view counter shows the brand opened it.

const KIT_SECTIONS = ["Social stats", "Bio", "Audience", "Recent content", "Sponsored posts", "Brand partners", "Press"];
const Eye = () => (
  <svg className={s.eye} viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" /><circle cx="12" cy="12" r="2.8" /></svg>
);

const KIT_RECENT = [
  ["plates", "Back to work this morning.", "14.9K"],
  ["pitch", "Thank you for the support tonight!", "18.6K"],
  ["duffel", "On the road with the team.", "22.3K"],
  ["kitchen", "Recovery day essentials.", "26K"],
  ["gym", "New season, same hunger.", "11.2K"],
];
const KIT_SPONSORED = [
  ["trainers", "Stridemark Running", "25 Oct 2026"],
  ["fruit", "Pell Harbor Water", "8 Oct 2026"],
  ["bag", "Northpeak Outfitters", "21 Sept 2026"],
  ["walkway", "Marrowind Coffee", "4 Sept 2026"],
];
const KIT_PARTNERS = [["SO", "Sennet & Oak"], ["CB", "Copperden Brewing"], ["SR", "Stridemark Running"], ["MC", "Marrowind Coffee"]];
const KIT_GENDER = [["Male", 58, "#27529a"], ["Female", 40, "#8fb6ea"], ["Other", 2, "#56637d"]] as const;

function MediaKit({ t }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLElement>(null);
  const copied = t >= 8700;
  const shareOpen = t >= 7450 && t < 9500;
  const viewed = t >= 10000;
  const statsOpen = t >= 10550;
  // Down through the whole kit, then back to the top.
  const scroll = easeInOut(clamp01((t - 900) / 4600)) - easeInOut(clamp01((t - 5900) / 900));
  useLayoutEffect(() => {
    const el = canvas.current;
    if (!el) return;
    el.scrollTop = scroll * (el.scrollHeight - el.clientHeight);
    if (thumb.current) {
      const size = el.clientHeight / el.scrollHeight;
      thumb.current.style.height = `${(size * 100).toFixed(2)}%`;
      thumb.current.style.top = `${(scroll * (1 - size) * 100).toFixed(2)}%`;
    }
  });
  return (
    <div ref={root} className={s.kitEditor}>
      <div className={s.kitBar}>
        <span className={s.kitBack}>← Tyler Reid</span>
        <b>Tyler Reid media kit</b>
        <span className={s.saved}>✓ All changes saved</span>
        <div className={s.segmented} data-small><span data-active>Desktop</span><span>Mobile</span></div>
        <div className={s.row}>
          <span className={s.btn} data-target="views" data-pulse={viewed && !statsOpen ? "" : undefined}><Eye /> {viewed ? 1 : 0}</span>
          <span className={s.btn}>Live page</span>
          <span className={s.btn} data-variant="dark" data-target="share">Share</span>
        </div>
      </div>

      <div className={s.kitBody}>
        <aside className={s.kitSections}>
          <p className={s.eyebrow}>Sections ⓘ</p>
          <p className={s.kitSection} data-header>Header</p>
          {KIT_SECTIONS.map((name) => (
            <p key={name} className={s.kitSection}><i>⠿</i>{name}{name === "Press" && <em>Empty</em>}<Eye /></p>
          ))}
          <span className={s.kitSettingsBtn}>⚙ Kit settings</span>
        </aside>

        <div className={s.kitStage}>
          <div ref={canvas} className={s.kitCanvas}>
            <div className={s.kitPage}>
              <div className={s.kitHead}>
                <Image className={s.kitPhoto} src="/hero/demo/tyler-reid.jpg" alt="" width={160} height={160} />
                <div>
                  <p className={s.kitEyebrow}>Media kit</p>
                  <h3 className={s.kitName}>Tyler Reid</h3>
                  <p className={s.muted}>Forward · Harbor City FC</p>
                  <p className={s.row}><span className={s.chip}>Fan favourite</span><span className={s.chip}>Local hero</span></p>
                </div>
                <span className={s.kitAgency}>H</span>
              </div>
              <div className={s.kitPart}>
                <p className={s.row}><span className={s.pill} data-active>TikTok</span><span className={s.pill}>Instagram</span></p>
                <p className={s.kitFollowers}><strong>412K</strong> followers <span className={s.muted}>@tylerreid17</span></p>
                <div className={s.stats4}>
                  <Stat label="Engagement rate" value="6.8%" />
                  <Stat label="Posts" value="456" />
                  <Stat label="Avg likes" value="18.6K" />
                  <Stat label="Avg views" value="301K" />
                </div>
              </div>
              <div className={s.kitPart}>
                <p className={s.kitText}>Breakout season, a strong local following and a natural on camera.</p>
                <p className={s.eyebrow}>Audience interests</p>
                <p className={s.row}><span className={s.chip}>Gaming</span><span className={s.chip}>Music</span></p>
              </div>
              <div className={s.kitPart}>
                <p className={s.eyebrow}>Audience</p>
                <div className={s.kitAudience}>
                  <div>
                    <p className={s.rowBetween}><b>Gender split</b><span className={s.kitLink}>Show age</span></p>
                    <div className={s.kitDonut}>
                      <i aria-hidden="true" />
                      <div>
                        {KIT_GENDER.map(([name, pct, color]) => (
                          <p key={name}><i style={{ background: color }} />{name} <span>{pct}%</span></p>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div>
                    <b>Gender by age group</b>
                    <p className={s.kitAges}>
                      {["13-17", "18-24", "25-34", "35-44", "45-64"].map((age) => (
                        <span key={age} className={s.pill} data-active={age === "25-34" || undefined}>{age}</span>
                      ))}
                    </p>
                    <p className={s.kitBarRow}>Male <i><i style={{ width: "56.8%", background: "#27529a" }} /></i><span>56.8%</span></p>
                    <p className={s.kitBarRow}>Female <i><i style={{ width: "43.2%", background: "#8fb6ea" }} /></i><span>43.2%</span></p>
                  </div>
                </div>
              </div>
              <div className={s.kitPart}>
                <p className={s.eyebrow}>Recent content</p>
                <div className={s.kitRecent}>
                  {KIT_RECENT.map(([img, text, likes]) => (
                    <div key={img}>
                      <Image src={`/hero/demo/kit/${img}.jpg`} alt="" width={240} height={240} loading="eager" />
                      <p>{text}</p>
                      <b>{likes} likes</b>
                    </div>
                  ))}
                </div>
              </div>
              <div className={s.kitPart}>
                <p className={s.eyebrow}>Sponsored work</p>
                <div className={s.kitSponsored}>
                  {KIT_SPONSORED.map(([img, brand, date]) => (
                    <div key={img}>
                      <Image src={`/hero/demo/kit/${img}.jpg`} alt="" width={240} height={240} loading="eager" />
                      <p>Proud to partner with {brand} this season. #ad</p>
                      <span>{date} · 119.7K views · 12.9K likes</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className={s.kitPart}>
                <p className={s.eyebrow}>Brand partners</p>
                <div className={s.kitPartners}>
                  {KIT_PARTNERS.map(([mark, name]) => { const logo = brandLogo(name); return <p key={name}><span data-logo={logo ? true : undefined}>{logo ? <LogoImg src={logo} /> : mark}</span>{name}</p>; })}
                </div>
              </div>
              <div className={s.kitPart}><span className={s.chip}>Created with endo</span></div>
            </div>
          </div>
          <i ref={thumb} className={s.kitThumb} aria-hidden="true" />
        </div>

        <aside className={s.kitSettings}>
          <p className={s.eyebrow}>Whole kit</p>
          <b className={s.kitSettingsTitle}>Kit settings</b>
          <b>Colours</b>
          <span className={s.muted}>The kit uses endo’s colours until you change them, or set the talent’s own in Talent Info.</span>
          {[["Primary", "#27529A", "Accents, links"], ["Secondary", "#FFFFFF", "The page"], ["Third", "#8FB6EA", "Supporting"]].map(([name, hex, use]) => (
            <p key={name} className={s.swatchRow}><i style={{ background: hex }} /><b>{name}<em>{use}…</em></b><span>{hex}</span></p>
          ))}
          <b className={s.gapTop}>Sharing</b>
          <span className={s.muted}>Who can open the link, and until when.</span>
          <b className={s.gapTop}>Link access</b>
          <div className={s.access}><span data-active><b>Public</b>Anyone with the link</span><span><b>Private</b>The link and a password</span></div>
          <b className={s.gapTop}>Link expires</b>
          <span className={s.input}>mm/dd/yyyy</span>
          <span className={s.muted}>The link works until you take it down.</span>
          <span className={s.kitTip}>Click any section of the kit to edit it.</span>
        </aside>
      </div>

      <div className={`${s.popover} ${s.fx}`} data-on={shareOpen ? "" : undefined}>
        <b>The link is live</b>
        <span className={s.muted}>Anyone with the link can open it.</span>
        <span className={s.field}>https://app.endodeals.com/kit/harbor-sports/tyler-reid</span>
        <span className={s.btn} data-target="copy" data-done={copied || undefined}>{copied ? "✓ Link copied" : "Copy link"}</span>
        <span className={s.popoverLink}>Take the link down</span>
        <span className={s.btn}>Add to a package</span>
      </div>

      <div className={`${s.popover} ${s.fx}`} data-on={statsOpen ? "" : undefined}>
        <p className={s.kv}><span>Link</span><b data-tone="live">Live</b></p>
        <p className={s.kv}><span>Access</span><b>Anyone with the link</b></p>
        <p className={s.kv}><span>Expires</span><b>Never</b></p>
        <div className={s.viewTiles}>
          {["Viewers", "Visits", "Downloads"].map((label) => (
            <span key={label}>{label}<b>1</b><em>1 in 30 days</em></span>
          ))}
        </div>
        <p className={s.kv}><span>Last opened</span><b>Just now</b></p>
        <p className={s.kv}><span>Last downloaded</span><b>Just now</b></p>
        <span className={s.muted}>Dana Ruiz at Northstar opened the kit and downloaded the PDF.</span>
      </div>

      <Cursor
        t={t}
        root={root}
        keys={[{ at: 7300, target: "share", click: true }, { at: 8700, target: "copy", click: true }, { at: 10400, target: "views", click: true }]}
      />
    </div>
  );
}

/* ---------- 4. CRM ---------- */
// The Pipeline page as it is in the app: numbers, toolbar, stage bar, then the board.

type Lead = { name: string; value: number; who: string; note: string; owner?: string; color: string };
type Stage = { name: string; leads: Lead[] };
// Each stage holds five deals, of which the board has room for three.
const STAGES: Stage[] = [
  { name: "New Lead", leads: [
    { name: "Corvane Fitness", value: 70, who: "Ignacio Pemberly", note: "No contact yet", color: "#3f7d58" },
    { name: "Wrenfield Gaming", value: 40, who: "Bram Castellane", note: "Quiet since Nov 20", color: "#6b4fa8" },
    { name: "Ashgrove Insurance", value: 110, who: "Greta Lindqvale", note: "Quiet since Oct 29", owner: "Jordan Lee", color: "#27529a" },
    { name: "Tidecrest Apparel", value: 80, who: "Hana Morwick", note: "Quiet since Nov 20", owner: "Jordan Lee", color: "#2b8a9d" },
    { name: "Hollisvane Foods", value: 50, who: "Petra Holloway", note: "No contact yet", color: "#b7791f" },
  ] },
  { name: "Cold Contacted", leads: [
    { name: "Sennet & Oak", value: 55, who: "Declan Ashmore", note: "Quiet since Nov 10", owner: "Alex Rivera", color: "#2f8f83" },
    { name: "Velmora Skincare", value: 85, who: "Felix Dunmere", note: "Quiet since Nov 19", owner: "Alex Rivera", color: "#c9a227" },
    { name: "Pinemark Outdoor", value: 115, who: "Samir Achterberg", note: "Quiet since Nov 17", owner: "Alex Rivera", color: "#3b8f7a" },
    { name: "Northpeak Outfitters", value: 45, who: "Nadia Sorrento", note: "Quiet since Nov 19", owner: "Jordan Lee", color: "#27529a" },
    { name: "Brayfield Motors", value: 25, who: "Caleb Ondrick", note: "Quiet since Nov 19", owner: "Jordan Lee", color: "#8a6d1f" },
  ] },
  { name: "Follow Up Waiting", leads: [
    { name: "Northstar", value: 75, who: "Dana Ruiz", note: "Kit opened today", owner: "Alex Rivera", color: "#0b1233" },
    { name: "Quillon Audio", value: 30, who: "Ines Valcourt", note: "Quiet since Nov 18", owner: "Jordan Lee", color: "#1f3a6e" },
    { name: "Saltwell Snacks", value: 20, who: "Clara Voskuijl", note: "No contact yet", owner: "Jordan Lee", color: "#c9a227" },
    { name: "Brayfield Motors", value: 50, who: "Kofi Brightwater", note: "Quiet since Nov 18", owner: "Jordan Lee", color: "#8a6d1f" },
    { name: "Granton Tyres", value: 90, who: "Lucia Ferranti", note: "Quiet since Nov 18", owner: "Jordan Lee", color: "#444c5c" },
  ] },
  { name: "Negotiating", leads: [
    { name: "Ardlow Watches", value: 65, who: "Elliot Granfors", note: "Quiet since Nov 4", owner: "Jordan Lee", color: "#3f7d58" },
    { name: "Marrowind Coffee", value: 35, who: "Tobias Wrenley", note: "Quiet since Nov 17", color: "#b7791f" },
    { name: "Quillon Audio", value: 55, who: "Esme Rowantree", note: "Quiet since Oct 25", owner: "Jordan Lee", color: "#1f3a6e" },
    { name: "Brightquay Mobile", value: 95, who: "Owen Tallisker", note: "Quiet since Nov 17", owner: "Jordan Lee", color: "#2f5fd0" },
    { name: "Ravelle Eyewear", value: 25, who: "Dmitri Halloran", note: "Quiet since Nov 19", owner: "Alex Rivera", color: "#8f3f5f" },
  ] },
];
const NORTHSTAR = STAGES[2].leads[0];
const initials = (name: string) => name.split(" ").map((w) => w[0]).join("");

function LeadCard({ lead, dragging, style }: { lead: Lead; dragging?: boolean; style?: React.CSSProperties }) {
  return (
    <div
      className={s.lead}
      data-target={lead === NORTHSTAR ? "northstar" : undefined}
      data-quiet={lead.note.startsWith("Quiet") || undefined}
      data-dragging={dragging || undefined}
      style={style}
    >
      <p className={s.leadTop}>{brandLogo(lead.name) ? <i data-logo><LogoImg src={brandLogo(lead.name) ?? ""} /></i> : <i style={{ background: lead.color }}>{lead.name[0]}</i>}<b>{lead.name}</b><b>${lead.value}K</b></p>
      <p className={s.leadMid}><span>{lead.who}</span><span data-hot={lead === NORTHSTAR || undefined}>{lead.note}</span></p>
      <p className={s.leadOwner}>{lead.owner ? <>{lead.owner === "Alex Rivera" ? <i data-photo><LogoImg src="/hero/demo/alex-rivera.jpg" /></i> : <i>{initials(lead.owner)}</i>}{lead.owner}</> : "Unowned"}</p>
    </div>
  );
}

function Crm({ t }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);
  const drag = prog(t, 2500, 1100);
  const grabbed = t >= 2300;
  const dropped = t >= 3700;
  const stages = STAGES.map((stage, i) => {
    let leads = stage.leads;
    if (dropped && i === 2) leads = leads.slice(1);
    if (dropped && i === 3) leads = [NORTHSTAR, ...leads];
    return { ...stage, leads, total: leads.reduce((sum, l) => sum + l.value, 0) };
  });
  const open = stages.reduce((sum, stage) => sum + stage.total, 0);
  return (
    <div ref={root} className={`${s.page} ${s.crm}`}>
      <div className={s.crmTop}>
        <nav className={s.tabs} data-flat><span data-active>Pipeline</span><span>Contacts</span><span>Accounts</span><span>Reports</span></nav>
        <p><span>Stages</span><span>Reasons</span><span>Tips <em>15</em></span><span>Goals</span></p>
      </div>

      <div className={s.crmNumbers}>
        <div>
          <span>Pipeline value ⓘ</span>
          <strong>$1.2M</strong>
          <svg className={s.crmSpark} viewBox="0 0 60 18" aria-hidden="true"><path d="M1 16 12 5 22 2h37" /></svg>
          <span>20 active · ↗ 0% vs Nov 12</span>
          <p className={s.crmGoal}><i><i style={{ width: "30%" }} /></i><span>Weighted <b>$365K</b> · 30% of open value</span></p>
        </div>
        <div>
          <span>Follow-ups waiting</span>
          <strong>{dropped ? 16 : 17}</strong>
          <span>{dropped ? 16 : 17} overdue</span>
        </div>
        <div>
          <span>Closed won, last 90 days ⓘ</span>
          <strong>$210K</strong>
          <span>3 won · ↗ 133% vs prior 90</span>
          <p className={s.crmGoal}><i><i style={{ width: "50%" }} /></i><span>2026 goal: <b>$300K</b> of $600K</span></p>
        </div>
        <div>
          <span>Contacts, Q4 2026 ⓘ</span>
          <strong>52</strong>
          <p className={s.crmGoal}><i><i style={{ width: "58%" }} /></i><span>Agency: <b>52</b> of 90</span><em data-tone="behind">18 behind pace</em></p>
          <p className={s.crmGoal}><i><i style={{ width: "100%" }} /></i><span>You: <b>22</b> of 20</span><em>Goal met</em></p>
        </div>
      </div>

      <div className={s.crmSearch}>Search deals, talent, contacts</div>
      <div className={s.crmTools}>
        <span className={s.btn}>Filter</span>
        <span className={s.btn}>Sort</span>
        <span className={s.btn}>Group <em>Stage</em></span>
        <span className={s.btn}>Columns <em data-count>17</em></span>
        <span className={s.btn}>View <em>Default</em></span>
        <span className={s.btn} data-push>Import</span>
        <span className={s.btn}>Export ⌄</span>
        <span className={s.muted}>30 of 30</span>
        <span className={s.btn}>Select</span>
        <span className={s.crmViews}>
          <i data-active><svg viewBox="0 0 24 24"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" /></svg></i>
          <i><svg viewBox="0 0 24 24"><path d="M4 5h16v14H4zM4 10h16M4 14.5h16" /></svg></i>
          <i><svg viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4 6h.5M4 12h.5M4 18h.5" /></svg></i>
        </span>
      </div>

      <div className={s.crmStages}>
        {stages.map((stage) => (
          <div key={stage.name} data-open>
            <p><b>{stage.name}</b><span>{stage.leads.length}</span></p>
            <b>${stage.total}K</b>
            <i><i style={{ width: `${((stage.total / open) * 100).toFixed(1)}%` }} /></i>
          </div>
        ))}
        <div><p><b>Closed Won</b><span>5</span></p><b>$300K</b></div>
        <div><p><b>Closed Lost</b><span>5</span></p><b>$325K</b></div>
      </div>
      <div className={s.crmHint}>
        <span>Showing 4 of 6 stages. Select stages in the bar; drop a card on a stage to move it.</span>
        <p><span data-active>All open stages</span><span>Needs a follow-up</span><span>Closed</span></p>
      </div>

      <div className={s.board}>
        {stages.map((stage, i) => (
          <div key={stage.name} className={s.column} data-target={i === 3 ? "negotiating" : undefined} data-drop={(i === 3 && grabbed && !dropped) || undefined}>
            <p className={s.columnHead}><b>{stage.name}</b><span>{stage.leads.length} · ${stage.total}K</span></p>
            {stage.leads.slice(0, 3).map((lead) =>
              lead === NORTHSTAR && !dropped ? (
                <LeadCard
                  key={lead.name}
                  lead={lead}
                  dragging={grabbed}
                  style={{ transform: `translateX(calc((100% + 2.4em) * ${drag.toFixed(3)})) rotate(${(grabbed ? 2 * (1 - drag * 0.6) : 0).toFixed(2)}deg)` }}
                />
              ) : (
                <LeadCard key={lead.name} lead={lead} />
              ),
            )}
            <p className={s.columnAdd}>+ Add opportunity</p>
          </div>
        ))}
      </div>
      <Cursor t={t} root={root} keys={[{ at: 2300, target: "northstar", click: true }, { at: 3650, target: "northstar" }]} />
    </div>
  );
}

/* ---------- 5. endodeals ---------- */

function Field({ label, value, t, at, target }: { label: string; value: string; t: number; at: number; target?: string }) {
  const text = typed(value, t, at, 26);
  return (
    <label className={s.formField}>
      <span>{label}</span>
      <span className={s.input} data-focus={t >= at && text.length < value.length ? "" : undefined} data-target={target}>{text || " "}</span>
    </label>
  );
}

// The report is laid out like a real endodeals valuation, but every answer in it is greyed out: the
// headings, the deal and the line items stay readable, the prices and advice don't. A pop-up over it
// (the scene's `popup`, drawn by hero-walkthrough.tsx) then leads to the valuation form.
const Grey = ({ w, big }: { w: number; big?: boolean }) => <i className={s.grey} data-big={big || undefined} style={{ width: `${w}em` }} />;
const GreyLines = ({ widths }: { widths: number[] }) => (
  <span className={s.greyLines}>{widths.map((w, i) => <i key={i} className={s.grey} style={{ width: `${w}%` }} />)}</span>
);

const REPORT_AT = 3600;
const POPUP_AT = 7600;
const REPORT_FACTS = [["Talent", "Tyler Reid"], ["Team", "Harbor City FC"], ["Followers", "600K"], ["Brand", "Northstar"], ["Their offer", "$60,000"]];
const REPORT_VERSIONS = [["With exclusivity", "Named competitors, 12 months"], ["Without exclusivity", "Same package, open category"], ["Reduced scope", "One fewer video, no in-store use"]];
const REPORT_PACKAGE: { group: string; items: [string, string, string][] }[] = [
  { group: "Talent time and channels", items: [
    ["Campaign shoot day", "Stills and film for the year’s campaign", "1"],
    ["Brand appearance", "One event or retail appearance", "1"],
    ["Instagram reels", "Launch, mid-season and one product story", "3"],
    ["Instagram stories", "Around the shoot and the appearance", "6"],
  ] },
  { group: "The licence, 12 months", items: [
    ["Brand social and digital", "Campaign content on the brand’s own channels", ""],
    ["Paid digital", "Paid social from the brand’s accounts", ""],
    ["In store", "Retail displays, packaging and point of sale", ""],
  ] },
];

function Endodeals({ t }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  const report = t >= REPORT_AT;
  const scroll = easeInOut(clamp01((t - REPORT_AT - 1300) / 3600));
  useLayoutEffect(() => {
    const el = paper.current;
    if (el) el.scrollTop = scroll * (el.scrollHeight - el.clientHeight) * 0.62;
  });
  if (report) {
    return (
      <div ref={paper} className={s.reportView} data-locked={on(t, POPUP_AT - 200)}>
        <div className={s.report}>
          <header className={s.reportHead}>
            <div>
              <p className={s.reportLogo}><span className="endodeals">endo<span>deals</span></span></p>
              <p className={s.reportLabel}>Opening position · Offer review</p>
              <h3>Tyler Reid · Northstar</h3>
              <p>12-month apparel partnership: one shoot day, one appearance, content on Tyler’s channels and a licence to use his image · values in USD</p>
            </div>
            <div>
              <p>Prepared for Harbor Sports<br />Confidential</p>
              <div className={s.reportValue}>
                <span className={s.reportLabel} data-blue>Full value, 12 months</span>
                <Grey w={7} big />
                <Grey w={12} />
              </div>
            </div>
          </header>
          <div className={s.reportFacts}>
            {REPORT_FACTS.map(([label, value]) => <p key={label}><span className={s.reportLabel}>{label}</span><b>{value}</b></p>)}
          </div>

          <p className={s.reportLabel} data-blue>Valuation</p>
          <div className={s.reportBox}>
            <p>A 12-month partnership in one category is worth about <Grey w={5} />. Northstar’s offer is <Grey w={4} /> under that. Counter at <Grey w={5} /> and expect to close near <Grey w={4.5} />.</p>
            <GreyLines widths={[98, 94, 61]} />
            <GreyLines widths={[96, 72]} />
          </div>
          <div className={s.reportTiles}>
            {["Counter with", "Expected close", "Floor"].map((label, i) => (
              <div key={label} data-first={i === 0 || undefined}><span className={s.reportLabel}>{label}</span><Grey w={6} big /><GreyLines widths={[88, 54]} /></div>
            ))}
          </div>

          <p className={s.reportLabel} data-rule>Opening ask, expected close and floor</p>
          <div className={s.reportTable}>
            <p data-head><span>Version</span><span>Opening ask</span><span>Expected close</span><span>Floor</span></p>
            {REPORT_VERSIONS.map(([name, note], i) => (
              <p key={name} data-first={i === 0 || undefined}><span><b>{name}</b><em>{note}</em></span><span><Grey w={3.6} /></span><span><Grey w={3.6} /></span><span><Grey w={3.6} /></span></p>
            ))}
          </div>

          <p className={s.reportLabel} data-blue>The package</p>
          <div className={s.reportTable}>
            <p data-head><span>Item</span><span>Qty</span><span>Per unit</span><span>Value</span></p>
            {REPORT_PACKAGE.flatMap(({ group, items }) => [
              <p key={group} data-group><span>{group}</span><span /><span /><span><Grey w={3.6} /></span></p>,
              ...items.map(([name, note, qty]) => (
                <p key={name}><span><b>{name}</b><em>{note}</em></span><span>{qty}</span><span>{qty && <Grey w={3} />}</span><span><Grey w={3} /></span></p>
              )),
            ])}
            <p data-total><span><b>Full value, 12 months</b></span><span /><span /><span><Grey w={4} /></span></p>
          </div>

          <p className={s.reportLabel} data-blue>Negotiation</p>
          <p className={s.reportLabel}>Three things to say</p>
          <div className={s.reportSay}>
            {[[92, 40], [96, 64], [88, 52]].map((widths, i) => <p key={i}><b>{i + 1}</b><GreyLines widths={widths} /></p>)}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div ref={root} className={s.page} data-center>
      <div className={s.sheet}>
        <p className={s.logoLine}><span className="endodeals">endo<span>deals</span></span></p>
        <p className={s.eyebrow}>About the deal</p>
        <h3 className={s.sheetTitle}>What is this offer actually worth?</h3>
        <p className={s.muted}>Tell us what is on the table. You get back what the deal is worth, the number to counter with, and the floor underneath it.</p>
        <div className={s.formGrid}>
          <Field label="Talent" value="Tyler Reid" t={t} at={0} />
          <Field label="Brand" value="Northstar" t={t} at={350} />
          <Field label="Offer on the table" value="$60,000" t={t} at={800} />
          <Field label="Deliverables" value="3 reels, 6 stories, 1 shoot" t={t} at={1200} />
          <Field label="Usage rights" value="12 months, paid ads" t={t} at={1900} />
          <Field label="Exclusivity" value="Apparel, 1 year" t={t} at={2400} />
        </div>
        <div className={s.rowBetween}>
          <span className={s.muted}>Nothing is sent to the brand.</span>
          <span className={s.btn} data-variant="blue" data-target="request">Request valuation</span>
        </div>
      </div>
      <Cursor t={t} root={root} keys={[{ at: 3250, target: "request", click: true }]} />
    </div>
  );
}

/* ---------- 6. Contracts ---------- */

const EXTRACTED: [string, string][] = [
  ["Talent", "Tyler Reid"],
  ["Brand", "Northstar"],
  ["Deal type", "Brand endorsement"],
  ["Term", "Jan 1 to Dec 31, 2027"],
  ["Contract value", "$72,000"],
  ["Commission", "20%"],
  ["Payments", "3 instalments · Net 30"],
  ["Deliverables", "3 social posts · 1 appearance · 1 shoot"],
];

function Contracts({ t }: SceneProps) {
  const reading = prog(t, 1400, 1500);
  const dropped = t >= 1300;
  return (
    <div className={s.page}>
      <p className={s.crumbs}>← Contracts <span>/</span> New contract</p>
      <h4 className={s.h4}>Add a contract</h4>
      <div className={s.contractGrid}>
        <div className={s.drop} data-active={!dropped && t >= 600 ? "" : undefined}>
          {!dropped ? (
            <>
              <span className={s.dropIcon}>⇪</span>
              <b>Drop the signed contract</b>
              <span className={s.muted}>PDF or Word. endo reads it for you.</span>
            </>
          ) : (
            <div className={s.file}>
              <span className={s.pdf}>PDF</span>
              <div>
                <b>Northstar_TylerReid_signed.pdf</b>
                <span className={s.muted}>{reading < 1 ? `endo is reading it… ${Math.round(reading * 100)}%` : "Read 14 pages · 8 terms found"}</span>
                <span className={s.meter}><i style={{ width: `${reading * 100}%` }} /></span>
              </div>
            </div>
          )}
          {/* The file being dragged in from the desktop. */}
          {!dropped && (
            <span className={s.flying} style={{ opacity: t >= 200 ? 1 : 0, transform: `translate(${(1 - prog(t, 200, 1000)) * 18}em, ${(1 - prog(t, 200, 1000)) * -9}em) rotate(${(1 - prog(t, 200, 1000)) * 8}deg)` }}>
              <span className={s.pdf}>PDF</span> Northstar_TylerReid_signed.pdf
            </span>
          )}
        </div>
        <div className={s.card}>
          <p className={s.rowBetween}><b>Contract details</b><span className={s.muted}>Filled in from the PDF</span></p>
          <dl className={s.terms}>
            {EXTRACTED.map(([k, v], i) => (
              <div key={k} className={s.fx} data-on={on(t, 3000 + i * 260)}>
                <dt>{k}</dt>
                <dd>{v} <span className={s.spark}>✦</span></dd>
              </div>
            ))}
          </dl>
          <span className={`${s.btn} ${s.fx}`} data-variant="dark" data-on={on(t, 5300)}>Save contract</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- 7. Deliverables ---------- */
// The contract's Deliverables tab on Results: paste a post's URL, endo reads the post and prices it.

// Views and engagements in thousands, media equivalency in dollars.
const POSTS = [
  { title: "Launch post", kind: "Instagram reel", url: "instagram.com/tylerreid17/reel/launch", img: "trainers", views: 301, engagements: 19, rate: "6.3%", value: 9200, pasted: 1500 },
  { title: "Mid-season post", kind: "Instagram reel", url: "instagram.com/tylerreid17/reel/mid-season", img: "duffel", views: 248, engagements: 15.4, rate: "6.2%", value: 7600, pasted: 5000 },
];
const READ_MS = 1000;

function Deliverables({ t }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);
  // How far each post's numbers have counted up.
  const counted = POSTS.map((post) => prog(t, post.pasted + READ_MS, 1100));
  const sum = (key: "views" | "engagements" | "value") => POSTS.reduce((total, post, i) => total + post[key] * counted[i], 0);
  const added = POSTS.filter((post) => t >= post.pasted + READ_MS).length;
  const reading = POSTS.find((post) => t >= post.pasted && t < post.pasted + READ_MS);
  return (
    <div ref={root} className={s.page}>
      <DealHeader tab="Deliverables" />
      <div className={s.delTools}>
        <span className={s.delSearch}>Search deliverables</span>
        <div className={s.segmented}><span>Obligations</span><span data-active>Results</span></div>
        <span className={s.btn}>+ Add deliverable</span>
      </div>
      <div className={s.delStats}>
        <p><span>Deliverables received</span><b>{1 + added} <em>of 5</em></b><span>{4 - added} still owed</span></p>
        <p><span>Posts with a link</span><b>{added} <em>of 3</em></b><span>Social posts</span></p>
        <p><span>Views</span><b>{added ? `${fmt(sum("views"))}K` : "-"}</b><span>Recorded on delivered posts</span></p>
        <p><span>Engagements</span><b>{added ? `${fmt(sum("engagements"), 1)}K` : "-"}</b><span>Likes, comments and shares</span></p>
        <p data-value><span>Media equivalency</span><b>{added ? `$${fmt(sum("value"))}` : "-"}</b><span>Cost to buy as paid media</span></p>
      </div>
      <div className={s.delList}>
        <p className={s.delRow} data-open><i />{" "}<span><b>Social Post</b><em>{added} of 3 delivered</em></span></p>
        <div className={s.delPosts}>
          <div className={s.delPaste}>
            <span className={s.delUrl} data-target="url" data-focus={(t >= 1200 && t < 2500) || (t >= 4700 && t < 6000) || undefined} data-filled={reading ? "" : undefined}>
              {reading ? `https://www.${reading.url}` : "Paste the post URL"}
            </span>
            <span className={s.btn} data-variant="dark">{reading ? "Reading the post…" : "Add post"}</span>
          </div>
          {POSTS.map((post, i) => (
            <div key={post.title} className={`${s.delPost} ${s.fx}`} data-on={on(t, post.pasted + READ_MS)}>
              <Image src={`/hero/demo/kit/${post.img}.jpg`} alt="" width={240} height={240} />
              <p><b>{post.title}</b><span>{post.kind}</span><em>{post.url}</em></p>
              <p><span>Views</span><b>{fmt(post.views * counted[i])}K</b></p>
              <p><span>Engagements</span><b>{fmt(post.engagements * counted[i], 1)}K</b></p>
              <p><span>Engagement rate</span><b>{post.rate}</b></p>
              <p data-value><span>Media equivalency</span><b>${fmt(post.value * counted[i])}</b></p>
            </div>
          ))}
        </div>
        <p className={s.delRow}><i />{" "}<span><b>Content Shoot</b><em>1 of 1 delivered</em></span></p>
        <p className={s.delRow}><i />{" "}<span><b>Public Appearance</b><em>0 of 1 delivered</em></span></p>
      </div>
      <Cursor t={t} root={root} keys={[{ at: 1200, target: "url", click: true }, { at: 4700, target: "url", click: true }]} />
    </div>
  );
}

/* ---------- 8. Payments ---------- */

function Payments({ t }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);
  const paid = t >= 1800;
  const k = prog(t, 1900, 900);
  return (
    <div ref={root} className={s.page}>
      <DealHeader tab="Payments" />
      <div className={s.stats4}>
        <Stat label="Contract value" value="$72K" />
        <Stat label="Paid" value={`$${fmt(24 * k, 1)}K`} />
        <Stat label="Outstanding" value={`$${fmt(72 - 24 * k, 1)}K`} />
        <Stat label="Agency revenue" value={`$${fmt(4.8 * k, 1)}K`} tone="up" note={paid ? "Commission booked" : undefined} />
      </div>
      <p className={s.termsLine}><span>Commission <b>20%</b></span><span>Payment flow <b>Brand → Agency → Talent</b></span><span>Payout terms <b>Net 30</b></span></p>
      <div className={s.card} data-flush>
        <div className={s.payRow} data-head><span>From</span><span>To</span><span>Memo</span><span>Value</span><span>Due</span><span>Status</span><span>Action</span></div>
        <div className={s.payRow}>
          <span>Northstar</span><span>Harbor Sports</span><span>Instalment 1</span><span>24,000.00</span><span>Jan 15, 2027</span>
          <span className={s.status} data-tone={paid ? "paid" : "due"}>{paid ? "Paid" : "Due"}</span>
          <span className={s.link} data-target="markpaid">{paid ? "Paid Jan 15" : "Mark paid"}</span>
        </div>
        <div className={s.payRow} data-sub>
          <span>Harbor Sports</span><span>Tyler Reid</span><span>Payout: instalment 1</span><span>19,200.00 <em>20% kept</em></span><span>Jan 15, 2027</span>
          <span className={s.status} data-tone={paid ? "ready" : undefined}>{paid ? "Ready to pay" : "Pending brand"}</span>
          <span className={s.link} data-muted={!paid || undefined}>Mark paid</span>
        </div>
        <div className={s.payRow}>
          <span>Northstar</span><span>Harbor Sports</span><span>Instalment 2</span><span>24,000.00</span><span>May 15, 2027</span>
          <span className={s.status}>Pending</span><span className={s.link}>Mark paid</span>
        </div>
      </div>
      <div className={`${s.finale} ${s.fx}`} data-on={on(t, 4200)}>
        <p>From headline to paid.</p>
        <Image src="/brand/endo-logo-dark.png" alt="endo" width={872} height={374} />
      </div>
      <Cursor t={t} root={root} keys={[{ at: 1800, target: "markpaid", click: true }]} />
    </div>
  );
}

/* ---------- The chapters ---------- */

export type Scene = {
  label: string;
  /** Name in the sidebar, if different from the label. */
  navLabel?: string;
  /** Sits in the separate endodeals section at the foot of the sidebar, as in the app. */
  endodeals?: boolean;
  wordmark?: boolean;
  icon: string;
  eyebrow: string;
  caption: [string, string];
  duration: number;
  /** Full-screen page in the app (no blue top bar), like the media kit editor. */
  bare?: boolean;
  /** Waits for the visitor instead of playing on; they explore it and start the story themselves. */
  explore?: boolean;
  /** Has controls visitors can use, so it isn't hidden from screen readers. */
  interactive?: boolean;
  /** A real, clickable call to action that opens over the scene `at` ms in. */
  popup?: { at: number; title: string; text: string; button: string; href: string };
  Component: (props: SceneProps) => ReactNode;
};

export const SCENES: Scene[] = [
  { label: "Roster", icon: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9c.5-3.3 3-5 6-5s5.5 1.7 6 5M16 4.5a3.5 3.5 0 0 1 0 6.5M18 15c1.8.6 2.8 2.3 3 5", eyebrow: "Roster", caption: ["Your whole roster.", "Open Tyler Reid."], duration: 2000, explore: true, interactive: true, Component: Explore },
  { label: "Earned media", icon: "M4 6h13v12H6a2 2 0 0 1-2-2V6Zm13 3h3v7a2 2 0 0 1-2 2M7 9h7M7 12h7M7 15h4", eyebrow: "Earned media", caption: ["A story breaks about", "your client."], duration: 8200, interactive: true, Component: EarnedMedia },
  { label: "endoAI", icon: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Zm6 12 .8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8L18 15Z", eyebrow: "endoAI", caption: ["Ask who you know", "at the brand."], duration: 7200, Component: EndoAI },
  { label: "Media kits", icon: "M4 5h16v14H4zM8 10a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm-1 6c.6-1.8 2-2.6 3-2.6s2.4.8 3 2.6M15 9h3M15 12h3", eyebrow: "Media kits", caption: ["Send the media kit", "in one click."], duration: 13400, bare: true, Component: MediaKit },
  { label: "CRM", icon: "M4 5h16l-6 7v6l-4 2v-8L4 5Z", eyebrow: "CRM", caption: ["The deal moves", "to negotiating."], duration: 6600, Component: Crm },
  { label: "endodeals", navLabel: "Engine", endodeals: true, wordmark: true, icon: "M5 4h14v16H5zM8 8h8M8 12h3M13 12h3M8 16h3M13 16h3", eyebrow: "endodeals", caption: ["Price the offer", "before you counter."], duration: 15000, popup: { at: POPUP_AT, title: "Submit a Valuation report today", text: "Tell us about the deal. We’ll send back what it’s worth, what to counter with and your floor.", button: "Get a valuation", href: VALUATION_URL }, Component: Endodeals },
  { label: "Contracts", icon: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 15h5M10 18h3", eyebrow: "Contracts", caption: ["Drop in the signed contract.", "endo reads it."], duration: 6800, Component: Contracts },
  { label: "Deliverables", icon: "M5 5h14v14H5zM8.5 12l2.5 2.5L16 9.5", eyebrow: "Deliverables", caption: ["Paste the post URL.", "See what it’s worth."], duration: 9600, Component: Deliverables },
  { label: "Payments", icon: "M3 7h18v10H3zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5ZM6 10v4M18 10v4", eyebrow: "Payments", caption: ["Mark it paid.", "Commission is done."], duration: 7200, Component: Payments },
];
