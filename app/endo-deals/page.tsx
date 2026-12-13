import type { Metadata } from "next";
import Image from "next/image";
import { DEMO_URL, VALUATION_URL } from "@/lib/contact";
import { DemoButton, SiteFooter, SiteHeader } from "../site-chrome";
import pageStyles from "../page.module.css";
import { Sizzle } from "../endodeals-intro";
import { TrustedBy } from "../trusted-by";
import { JsonLd, VALUATION_SERVICE } from "../structured-data";
import { ScoreRing } from "./score-ring";
import styles from "./endo-deals.module.css";
import { shareMetadata } from "@/lib/share-metadata";

const title = "endodeals · Endorsement valuations for sports agencies";
const description = "Score the talent, price the deal and show the brand why it fits. One endodeals report, back in 24 hours.";

export const metadata: Metadata = {
  title,
  description,
  ...shareMetadata(title, description),
};

// Why an agent can trust the score, in three lines. Sits straight under the hero, before any detail.
const PROOF = [
  ["Checked against real deals", "We have the deal data to test the algorithm and the method behind it, and we keep testing them."],
  ["The same rules for everyone", "Four signals, three years of history and fixed benchmarks for every athlete. No curve, no gut feel."],
  ["Rebuilt every week", "Scores refresh as new data comes in, so the number you quote reflects this week, not last season."],
] as const;

// One example deal, used all the way down the page (the same deal as the home page walkthrough).
// Illustrative values only: the package lines add up to the full value, and the price bar uses the same lines.
const PACKAGE: { group: string; items: [string, string, string, string][] }[] = [
  { group: "Content", items: [
    ["Instagram reels", "Launch, mid-season and one product story", "3", "$14,400"],
    ["Instagram stories", "Around the shoot and the appearance", "6", "$6,600"],
  ] },
  { group: "Talent time", items: [
    ["Campaign shoot day", "Stills and film for the year’s campaign", "1", "$9,000"],
    ["Brand appearance", "One event or retail appearance", "1", "$6,500"],
  ] },
  { group: "Rights, 12 months", items: [
    ["Brand social and digital", "Campaign content on Northstar’s own channels", "", "$12,000"],
    ["Paid digital", "Paid social from Northstar’s accounts", "", "$16,500"],
    ["Category exclusivity", "No other apparel brand for 12 months", "", "$13,000"],
  ] },
];

const PRICE_PARTS = [
  { name: "Content", note: "Reels and stories, priced on media equivalency value", value: 21_000 },
  { name: "Talent time", note: "The shoot day and the appearance", value: 15_500 },
  { name: "Usage rights", note: "The content on Northstar’s channels and in paid ads", value: 28_500 },
  { name: "Exclusivity", note: "Other apparel brands kept out for the term", value: 13_000 },
] as const;
const FULL_VALUE = PRICE_PARTS.reduce((sum, part) => sum + part.value, 0);
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

const SIGNALS = [
  ["Audience", "How many people they reach, and whether it is growing.", "412K", "followers, up 112% in 3 years"],
  ["Exposure", "How often they are in the news, on air and online, whether they post or not.", "11,000", "mentions this quarter"],
  ["Engagement", "How hard their audience responds, judged against each platform’s norm.", "5.5%", "on Instagram, twice the norm"],
  ["Sentiment", "How people feel when they talk about them. Bad press counts for more than good.", "62%", "of coverage positive"],
] as const;

const RULES = [
  ["A brand-safety cap", "If sentiment turns, the score is capped, however big the audience."],
  ["No social, no penalty", "Talent without their own accounts is scored on exposure and sentiment instead."],
  ["Tiers and comps", "Every score places the talent in a tier, next to comparable names."],
  ["The score never sets the price", "Price comes from the deliverables. The score is never a multiplier on a dollar figure."],
] as const;

const AUDIENCE = [
  { label: "Under 25", note: "3.1x", talent: 49, brand: 16 },
  { label: "Canada and US", note: "2.4x", talent: 91, brand: 38 },
  { label: "Ages 25 to 34", note: "Shared", talent: 31, brand: 37 },
] as const;

const WAYS_IN = [
  ["An offer is on the table", "Find out what it is really worth, what to counter with and where to walk away."],
  ["No offer yet", "Price the deal before you go in, so the first number on the table is yours."],
] as const;

export default function EndoDealsPage() {
  return (
    <div className={pageStyles.page}>
      <JsonLd data={VALUATION_SERVICE} />
      <SiteHeader current="/endo-deals" />

      <main id="top" className={styles.main}>
        <header className={styles.hero}>
          <Sizzle />
          <div className={styles.heroCopy}>
            <div className={styles.lockup}>
              <Image src="/brand/endo-app-icon.png" alt="" width={34} height={34} />
              <div>endo<span>deals</span></div>
            </div>
            <h1>Never quote a number you can’t <span>defend.</span></h1>
            <p>Score the talent, price the deal and show the brand why it fits. One report, back in 24 hours.</p>
            <div className={styles.heroActions}>
              <DemoButton className={styles.lightButton} href={VALUATION_URL} label="Get a valuation" />
              <a className={styles.ghost} href={DEMO_URL}>Talk to our team</a>
            </div>
          </div>
        </header>

        <div className={styles.trustedBy}>
          <p>Trusted by sports agencies worldwide</p>
          <TrustedBy />
        </div>

        {/* 1. Why the score holds up */}
        <section className={styles.section} aria-labelledby="proof-heading">
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>Why the score matters</p>
            <h2 id="proof-heading" className={styles.title}>A number you can defend, because we can check it.</h2>
            <p className={styles.sub}>Anyone can put a score on an athlete. Ours is backed by the data to prove it, and we check it against the market all the time.</p>
            <ol className={styles.columns}>
              {PROOF.map(([name, detail], i) => (
                <li key={name}><span className={styles.index}>{String(i + 1).padStart(2, "0")}</span><h3>{name}</h3><p>{detail}</p></li>
              ))}
            </ol>
            <div className={styles.partners}>
              <span>Data partners</span>
              <p><Image className={styles.zoomph} src="/partners/zoomph.png" alt="Zoomph" width={399} height={104} /> Broadcast and logo detection</p>
              <p><Image className={styles.brandwatch} src="/partners/brandwatch.png" alt="Brandwatch" width={432} height={112} /> News and media coverage</p>
            </div>
          </div>
        </section>

        {/* 2. The report */}
        <section className={`${styles.section} ${styles.tint}`} aria-labelledby="report-heading">
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>What you get back</p>
            <h2 id="report-heading" className={styles.title}>One report. Every number you need.</h2>
            <p className={styles.sub}>What the deal is worth, what to counter with, where to walk away, and every line of the package priced.</p>

            <div className={styles.reportLayout}>
              <article className={styles.report} aria-label="Example endodeals report">
                <header className={styles.reportHead}>
                  <div>
                    <p className={styles.reportBrand}><span className="endodeals">endo<span>deals</span></span> · Offer review</p>
                    <h3>Tyler Reid × Northstar</h3>
                    <p className={styles.muted}>12-month apparel partnership · values in USD</p>
                  </div>
                  <div className={styles.reportValue}>
                    <span>Full value, 12 months</span>
                    <b>{usd(FULL_VALUE)}</b>
                    <em>Their offer, $60,000, is {usd(FULL_VALUE - 60_000)} under.</em>
                  </div>
                </header>

                <div className={styles.reportTiles}>
                  <div data-key><span>Counter with</span><b>$84,000</b></div>
                  <div><span>Expected close</span><b>$76,000</b></div>
                  <div><span>Walk-away floor</span><b>$68,000</b></div>
                </div>

                <table className={styles.reportTable}>
                  <thead><tr><th>The package</th><th>Qty</th><th>Value</th></tr></thead>
                  {PACKAGE.map(({ group, items }) => (
                    <tbody key={group}>
                      <tr data-group><td colSpan={3}>{group}</td></tr>
                      {items.map(([name, note, qty, value]) => (
                        <tr key={name}><td><b>{name}</b><em>{note}</em></td><td>{qty}</td><td>{value}</td></tr>
                      ))}
                    </tbody>
                  ))}
                  <tfoot><tr><td>Full value</td><td /><td>{usd(FULL_VALUE)}</td></tr></tfoot>
                </table>

                <div className={styles.say}>
                  <span>What to say</span>
                  <p>“Tyler’s audience is 49% under 25. Northstar’s is 16%. That is the customer you have been trying to reach.”</p>
                </div>
              </article>

              <ol className={styles.callouts}>
                <li><h3>The full value</h3><p>A fair price for the whole deal, not just the posts, and how far the offer is from it.</p></li>
                <li><h3>Counter, close and floor</h3><p>The number to open with, where it should land, and the point to walk away.</p></li>
                <li><h3>Every line priced</h3><p>Content, time, rights and exclusivity each have a value, so you can trade parts of the deal instead of the total.</p></li>
                <li><h3>What to say</h3><p>The arguments to make in the room, built from the talent’s own data.</p></li>
              </ol>
            </div>
            <p className={styles.fine}>Illustrative example. Not a client or a live valuation.</p>
          </div>
        </section>

        {/* 3. The score */}
        <section className={styles.dark} id="score" aria-labelledby="score-heading">
          <ScoreRing />
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>The endodeals score</p>
            <h2 id="score-heading" className={styles.title}>Four signals. <span>One score.</span></h2>
            <p className={styles.sub}>How marketable a talent is, and why: who follows them, who talks about them and how they feel.</p>
            <ol className={styles.signals}>
              {SIGNALS.map(([name, detail, figure, figureNote], i) => (
                <li key={name}>
                  <span className={styles.index}>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{name}</h3>
                  <p>{detail}</p>
                  <div className={styles.figure}><b>{figure}</b><span>{figureNote}</span></div>
                </li>
              ))}
            </ol>
            <p className={styles.example}>Example figures for Tyler Reid.</p>
            <div className={styles.rules}>
              <h3>The rules it plays by</h3>
              <ul>
                {RULES.map(([name, detail]) => <li key={name}><b>{name}</b><p>{detail}</p></li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. How the price is built */}
        <section className={styles.section} aria-labelledby="price-heading">
          <div className={styles.wrap}>
            <p className={styles.eyebrow}>How the price is built</p>
            <h2 id="price-heading" className={styles.title}>From one post to the whole deal.</h2>
            <p className={styles.sub}>Content is only part of what a brand buys. We price every part, then add it up.</p>
            <div className={styles.bar} aria-hidden="true">
              {PRICE_PARTS.map((part) => <i key={part.name} style={{ flexGrow: part.value }} />)}
            </div>
            <ol className={styles.parts}>
              {PRICE_PARTS.map((part) => (
                <li key={part.name}><i aria-hidden="true" /><h3>{part.name}</h3><b>{usd(part.value)}</b><p>{part.note}</p></li>
              ))}
              <li className={styles.total}><h3>endodeals value</h3><b>{usd(FULL_VALUE)}</b><p>The whole deal, added up</p></li>
            </ol>
            <div className={styles.notes}>
              <p>Grounded in live market data and the endodeals score.</p>
              <p>Your deals stay yours. Nothing you enter is shown to anyone else.</p>
            </div>
          </div>
        </section>

        {/* 5. Brand fit */}
        <section className={`${styles.section} ${styles.tint}`} aria-labelledby="match-heading">
          <div className={`${styles.wrap} ${styles.matchGrid}`}>
            <div>
              <p className={styles.eyebrow}>Brand fit</p>
              <h2 id="match-heading" className={styles.title}>Show the brand why it fits.</h2>
              <p className={styles.sub}>We line up the talent’s audience against the brand’s own followers. The overlap proves fit. The gap is often the better pitch: an audience the brand can’t reach on its own.</p>
            </div>
            <div className={styles.match}>
              <div className={styles.matchHead}>
                <h3>Tyler Reid × Northstar</h3>
                <p><span><i data-talent="" />Tyler</span><span><i />Northstar</span></p>
              </div>
              {AUDIENCE.map((row) => (
                <div className={styles.matchRow} key={row.label}>
                  <p><b>{row.label}</b><span>{row.note}</span></p>
                  <div><i data-talent="" style={{ width: `${row.talent}%` }} /><em>{row.talent}%</em></div>
                  <div><i style={{ width: `${row.brand}%` }} /><em>{row.brand}%</em></div>
                </div>
              ))}
              <p className={styles.matchNote}>Written up as a partnership case the brand can forward, with no commercial terms in it.</p>
            </div>
          </div>
        </section>

        {/* 6. Ways in */}
        <section className={styles.section} id="get" aria-labelledby="start-heading">
          <div className={styles.wrap}>
            <h2 id="start-heading" className={styles.title}>Two ways in. One report back.</h2>
            <div className={styles.ways}>
              {WAYS_IN.map(([name, detail], i) => <div key={name}><span className={styles.index}>{String(i + 1).padStart(2, "0")}</span><h3>{name}</h3><p>{detail}</p></div>)}
            </div>
            <div className={styles.waysAction}>
              <DemoButton href={VALUATION_URL} label="Get a valuation" />
              <span>Back in 24 hours</span>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter title="Price your next deal before the brand does." action={<DemoButton href={VALUATION_URL} label="Get a valuation" />} />
    </div>
  );
}
