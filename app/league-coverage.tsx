import Image from "next/image";
import pageStyles from "./page.module.css";
import styles from "./league-coverage.module.css";

// Leagues named in the supplied reference; no unverified coverage total. Also on the partner one-pager.
export const LEAGUES = [
  { name: "NFL", file: "nfl" },
  { name: "NBA", file: "nba" },
  { name: "MLB", file: "mlb" },
  { name: "NHL", file: "nhl" },
  { name: "WNBA", file: "wnba" },
  { name: "NCAA", file: "ncaa" },
  { name: "CHL", file: "chl" },
  { name: "PWHL", file: "pwhl" },
  { name: "AHL", file: "ahl" },
  { name: "Olympics", file: "olympics" },
  { name: "Paralympics", file: "paralympics" },
] as const;

export function LeagueCoverage() {
  return (
    <section className={styles.coverage} aria-labelledby="leagues-heading">
      <div className={`${pageStyles.sectionHeading} ${pageStyles.scrollReveal}`} data-scroll-reveal>
        <h2 id="leagues-heading">Talent managed from across the board</h2>
        <p>Different leagues. Different opportunities.<br />One place to manage the business behind the athlete.</p>
      </div>
      {/* One line that scrolls on a loop: the list is drawn twice and the track slides by half its width. */}
      <div className={styles.leagueMarquee}>
        <div className={styles.leagueTrack}>
          {[0, 1].map((copy) => (
            <ul className={styles.leagueRow} key={copy} aria-label={copy === 0 ? "Featured leagues" : undefined} aria-hidden={copy === 1 ? true : undefined}>
              {LEAGUES.map((league) => <li key={league.file}><Image src={`/leagues/${league.file}.png`} alt={copy === 1 ? "" : league.name} width={500} height={500} sizes="(max-width: 760px) 60px, 100px" /></li>)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
