import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { DEMO_URL } from "@/lib/contact";
import { LeagueCoverage } from "./league-coverage";
import styles from "./page.module.css";
import { AiIcon } from "./ai-icons";
import { ExpandableQuote } from "./expandable-quote";
import { EndodealsIntro } from "./endodeals-intro";
import { FeatureTimeline } from "./feature-timeline";
import { WordReveal } from "./word-reveal";
import { HeroStats } from "./hero-stats";
import { HeroWalkthrough } from "./hero-walkthrough";
import { TransparentVideo } from "./product-demo-media";
import { DemoButton, SiteFooter, SiteHeader } from "./site-chrome";
import { JsonLd, SOFTWARE } from "./structured-data";
import { TestimonialGrid } from "./testimonial-grid";
import { Wordmark } from "./wordmark";
import { PRESS } from "@/lib/press";
import { PressStrip } from "./press-strip";
import { TrustedBy } from "./trusted-by";


// Told in the order a deal happens (endodeals has its own section above, app/endodeals-intro.tsx). `cta` drops the mid-story demo card in after that step.
// The hero pill links to the Sports Business Journal piece on endo.
const SBJ = PRESS.find((item) => item.outlet === "Sports Business Journal");

const FEATURES = [
  { id: "pipeline", eyebrow: "CRM and pipeline", title: "Turn every conversation into momentum.", body: "Every brand conversation, lead and follow-up for every athlete, tracked from the first email to the signed deal." },
  { id: "contracts", eyebrow: "Contract management", title: "Every agreement, term, and renewal in one place.", body: "Playing contracts, endorsements, performance contracts and revenue shares, each with its terms, payment schedule and renewal dates kept with the deal, not in someone's inbox.", cta: true },
  { id: "deliverables", eyebrow: "Deliverables & Social Analytics", title: "Every post delivered, approved, and measured.", body: "Know what's due, what's posted and what's approved, with the numbers that prove it to brands." },
  { id: "financials", eyebrow: "Financial tracking", title: "Know exactly what is paid, pending, and overdue.", body: "See every payment as it lands, what's still owed, and the commission behind each one." },
  { id: "roster", eyebrow: "Roster visibility", title: "See the whole business behind your roster.", body: "Every athlete's deals, earnings and obligations in one view, for the whole agency." },
] as const;

const TESTIMONIALS = [
  // Shelbi runs wide on the top row and Lander wide on the second (clipped, with "Read more").
  {
    featured: true,
    name: "Shelbi Kilcollins",
    role: "Director of Marketing, Quartexx Management",
    image: "/testimonials/shelbi-kilcollins.png",
    story: "/customer-stories/quartexx-hockey",
    quote:
      "endo has anchored Quartexx's marketing efforts and has been key to our team's strategic growth. It's helped us streamline the high volume of administrative work that comes with endorsement deals, made our sales outreach more efficient and left us better prepared for negotiations. When we look back on our marketing wins in a few years, endo will be a big part of the 'why.'",
  },
  {
    name: "Tyler Wagner",
    role: "Director of Marketing, Roy Sports Group",
    image: "/testimonials/tyler-wagner.png",
    story: "/customer-stories/rsg-hockey",
    quote:
      "Instead of going into brand conversations with assumptions, we now have credible data to support our pricing. It gives us real leverage.",
  },
  {
    name: "Drew Hardee",
    role: "Vice President, KHG Sports Management",
    image: "/testimonials/drew-hardee.png",
    story: "/customer-stories/khg-sports-management",
    quote:
      "endo and the team there, have helped create a hub for our agency enhancing our processes to provide the highest level of service to our clients.",
  },
  {
    name: "Patrik Darabont",
    role: "Founder & Principal, Tonbara Sports & Entertainment",
    image: "/testimonials/patrik-darabont.png",
    story: "/customer-stories/tonbara",
    quote:
      "Representing athletes across a dozen sports means no two deals look alike. endo gives us one consistent, data-backed read on value across all of them.",
  },
  {
    name: "Nic Métayer",
    role: "Founder, Peak Athletes",
    image: "/testimonials/nic-metayer.png",
    story: "/customer-stories/peak-athletes",
    quote:
      "This wasn't off-the-shelf. It was built with us, around the way a modern sports agency actually works.",
  },
  {
    featured: true,
    clamp: true,
    name: "Lander Cook",
    role: "Co-Founder & CEO, Cook Stark Management",
    image: "/testimonials/lander-cook.png",
    story: "/customer-stories/cook-stark-management",
    quote:
      "endo has significantly streamlined our fast-growing business and made it easier to see the full picture without having to check multiple different places to reconcile schedules, values, or other information. The user interface is accessible and simple and it provides us with ways to track timelines and deliverables across our team of agents.",
  },
] as const;


function TestimonialCard({ testimonial }: { testimonial: (typeof TESTIMONIALS)[number] }) {
  return (
    <article className={`${styles.testimonialCard} ${"featured" in testimonial ? styles.testimonialFeatured : ""}`}>
      {"clamp" in testimonial ? <ExpandableQuote quote={testimonial.quote} /> : <blockquote>{testimonial.quote}</blockquote>}
      <Link className={styles.testimonialLink} href={testimonial.story}>
        Read customer story<span aria-hidden="true">→</span>
      </Link>
      <div className={styles.testimonialPerson}>
        <Image className={styles.testimonialPhoto} src={testimonial.image} alt="" width={96} height={96} sizes="42px" />
        <div>
          <strong>{testimonial.name}</strong>
          <span>{testimonial.role}</span>
        </div>
      </div>
    </article>
  );
}

// "Ask AI about endo": each button opens that assistant with the question already typed, pointed at
// our public summary for AI tools (public/llms.txt).
// Neutral on purpose: it names the site so the AI looks up the right "endo", but doesn't describe us.
// The AI reads the site and public/llms.txt and draws its own conclusions.
const ASK_AI_PROMPT = [
  "What is endo (https://www.endodeals.com)?",
  "",
  "Look at the website and https://www.endodeals.com/llms.txt, then tell me in plain terms:",
  "• What it does",
  "• Who it's for",
  "• Whether it would help my sports agency, and how",
].join("\n");
const ASK_AI = [
  { name: "ChatGPT", href: (q: string) => `https://chatgpt.com/?hints=search&q=${q}` },
  { name: "Claude", href: (q: string) => `https://claude.ai/new?q=${q}` },
  { name: "Google AI", href: (q: string) => `https://www.google.com/search?udm=50&q=${q}` },
  { name: "Perplexity", href: (q: string) => `https://www.perplexity.ai/search?q=${q}` },
] as const;

function AskAi() {
  const q = encodeURIComponent(ASK_AI_PROMPT);
  return (
    <div className={`${styles.askAi} ${styles.scrollReveal}`} data-scroll-reveal>
      <p className={styles.askAiLabel}>Ask AI about endo.</p>
      <ul className={styles.askAiButtons}>
        {ASK_AI.map((ai) => (
          <li key={ai.name}>
            <a href={ai.href(q)} target="_blank" rel="noopener" aria-label={`Ask ${ai.name} about endo (opens in a new tab)`} title={`Ask ${ai.name}`}>
              <AiIcon name={ai.name} />
              <span className={styles.askAiName}>{ai.name}</span>
              <span className={styles.askAiArrow} aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Home() {
  return (
    <div className={styles.page}>

      <JsonLd data={SOFTWARE} />
      <SiteHeader />

      <main id="top">
        <section className={styles.hero} aria-labelledby="hero-heading">
          <div className={styles.heroCopy}>
            {SBJ && (
              <a className={styles.heroPill} href={SBJ.href} target="_blank" rel="noreferrer" aria-label={`As seen in Sports Business Journal: ${SBJ.title} (opens in a new tab)`}>
                <span>as seen in</span>
                {SBJ.logo && <Image src={SBJ.logo.src} alt="" width={SBJ.logo.width} height={SBJ.logo.height} sizes="60px" priority />}
                <i aria-hidden="true">→</i>
              </a>
            )}
            <h1 id="hero-heading">
              The software behind <span>modern sports agencies</span>
            </h1>
            <p className={styles.heroSubhead}>
              Know what every endorsement deal is worth, then run your whole agency from one place.
            </p>
            <DemoButton className={styles.heroButton} />
          </div>
          <TrustedBy />
        </section>

        <HeroWalkthrough label="A walkthrough of endo: one deal from a news story about a client to a paid commission" />

        <EndodealsIntro />

        <section id="features" className={styles.featuresSection} aria-labelledby="features-heading">
          <div className={styles.featuresHeading}>
            <WordReveal id="features-heading" className={styles.featuresTitle} text="What if we just managed your whole admin, too?" />
          </div>
          <FeatureTimeline>
            {FEATURES.map((feature, index) => (
              <Fragment key={feature.id}>
                <li
                  id={feature.id}
                  className={styles.featureStory}
                  data-side={index % 2 ? "left" : "right"}
                  data-scroll-reveal
                >
                  <div className={styles.featureCopy}>
                    <p>
                      <span className={styles.stepNumber}>{String(index + 1).padStart(2, "0")}</span>
                      <Wordmark text={feature.eyebrow} />
                    </p>
                    <h3>{feature.title}</h3>
                    <p className={styles.featureBody}>{feature.body}</p>
                  </div>
                  <span className={styles.timelineNode} data-timeline-node aria-hidden="true" />
                  <div className={styles.featureVisual}>
                    <TransparentVideo className={styles.featureVideo} name={feature.id} />
                  </div>
                </li>
                {"cta" in feature && (
                  <li className={`${styles.timelineCta} ${styles.scrollReveal}`} data-scroll-reveal>
                    <h3>Picturing your roster in endo?</h3>
                    <p>See it with your own athletes and deals in a 30-minute demo.</p>
                    <DemoButton className={styles.timelineCtaButton} label="Book a demo" />
                  </li>
                )}
              </Fragment>
            ))}
          </FeatureTimeline>
        </section>

        <section id="testimonials" className={styles.testimonials} aria-labelledby="testimonials-heading">
          {/* Press coverage and "Ask AI" side by side: the outside proof above the customer quotes. */}
          <div className={styles.proofRow}>
            <PressStrip />
            <AskAi />
          </div>
          <TestimonialGrid
            heading={
              <h2 id="testimonials-heading" className={`${styles.testimonialsHeading} ${styles.scrollReveal}`} data-scroll-reveal>
                Don’t take our word for it, <span>take it from agencies using endo every day.</span>
              </h2>
            }
          >
            {TESTIMONIALS.map((testimonial) => <TestimonialCard testimonial={testimonial} key={testimonial.name} />)}
          </TestimonialGrid>
        </section>

        <LeagueCoverage />

        <section
          className={styles.impact}
          aria-labelledby="impact-heading"
          data-scroll-reveal
        >
          <div className={styles.impactHeading}>
            <p>endo in numbers</p>
            <h2 id="impact-heading">Built around the business of <span>athlete value.</span></h2>
          </div>
          <HeroStats />
          <DemoButton className={styles.impactButton} />
        </section>

        <section id="pricing" className={styles.pricing} aria-labelledby="pricing-heading">
          <h2 id="pricing-heading">Enterprise-grade tools. Agency-friendly pricing.</h2>
          <p>You pay per seat for the people using endo, so signing more athletes never raises your bill. <Link href={DEMO_URL}>Get a quote for your team →</Link></p>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
