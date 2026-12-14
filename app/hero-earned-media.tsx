import { Btn, Card, Icon, Info, LinkBtn, Meter, Seg, type IconName, type OpenView } from "./hero-app-ui";
import { TalentHeader } from "./hero-profile";
import p from "./hero-profile.module.css";

// The Earned Media tab of Tyler Reid's profile, where the demo's story starts: a copy of the endo app's
// screen, driven by `t` (ms). The figures count up, then the page scrolls to the spike in the chart.

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const prog = (t: number, start: number, dur: number) => 1 - (1 - clamp01((t - start) / dur)) ** 3;
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);

// Mentions a day, November 12 to December 11: 2.4K in all, usually about 33 a day.
const VOLUME = [20, 26, 20, 33, 26, 20, 40, 26, 33, 26, 20, 33, 40, 26, 33, 46, 33, 26, 40, 33, 46, 40, 53, 46, 60, 92, 145, 251, 403, 660];
const USUAL = 33;
const TOP = 700;
const day = (i: number) => (i < 19 ? `Nov ${i + 12}` : `Dec ${i - 18}`);
// The year behind the 30 days, for the strip above the figures.
const YEAR = Array.from({ length: 180 }, (_, i) => (i > 174 ? [20, 34, 52, 74, 100][i - 175] : 8 + ((i * 37) % 11) + (i % 29 === 0 ? 34 : 0)));

const MENTIONS: [icon: IconName, author: string, date: string, title: string, text: string, where: string][] = [
  ["news", "Harbor Daily", "Dec 11", "Tyler Reid’s game day fit is the talk of the city", "The tunnel walk before Saturday’s match has been shared more than the winning goal.", "News · harbordaily.example"],
  ["x", "Season Ticket Sam", "Dec 11", "That tunnel walk just broke the team account’s record.", "", "X · @seasonticketsam · 103.4K followers"],
  ["news", "Casey Morrow", "Dec 11", "Power rankings: where Tyler Reid lands among the league’s best", "Our panel ranked the top performers so far, and Reid made a strong case for a place near the top.", "News · sidelinedaily.example"],
  ["reddit", "Box Score Betty", "Dec 10", "Discussion: who styles Tyler Reid?", "Genuinely asking. Every fit this month has been better than the last.", "Reddit · @boxscorebetty · 20.5K followers"],
  ["youtube", "Matchday Mike", "Dec 10", "Tyler Reid | Best moments of the season so far", "Every big moment from Reid’s season, in one place.", "YouTube · @matchdaymike · 4.1K followers"],
];
const WIDEST = [["Harbor Daily", "Dec 11", "Tyler Reid’s game day fit is the talk of the city"], ["Casey Morrow", "Dec 11", "Power rankings: where Tyler Reid lands among the league’s best"], ["Sam Okafor", "Dec 9", "Why Tyler Reid is quietly having a career year"]];

export function EarnedMediaPage({ t, open }: { t: number; open?: OpenView }) {
  const stats = [
    ["Mentions", `${(2.4 * prog(t, 300, 1300)).toFixed(1)}K`, "+186% vs previous 30 days"],
    ["Reach", `${(61.2 * prog(t, 400, 1300)).toFixed(1)}M`, "+142% vs previous 30 days"],
    ["Net sentiment", `+${Math.round(58 * prog(t, 500, 1300))}`, "+12 vs previous 30 days"],
    ["Unique authors", `${(1.1 * prog(t, 600, 1300)).toFixed(1)}K`, "+164% vs previous 30 days"],
    ["Today so far", `${Math.round(660 * prog(t, 700, 1300))}`, "Updated 4m ago"],
  ];
  const scroll = open ? ease(clamp01((t - 2100) / 1100)) : 0;
  return (
    <div className={p.page}>
      <div style={{ transform: `translateY(calc(var(--u) * ${(-300 * scroll).toFixed(1)}))` }}>
        <TalentHeader tab="Earned Media" open={open} />
        <div className={p.emHead}>
          <div><small className={p.eyebrow}>Earned media</small><h4>Last 30 days</h4></div>
          <span><LinkBtn>Pitch Tyler to a brand</LinkBtn><Seg options={["7 days", "30 days", "90 days", "All"]} value="30 days" /><Btn icon="calendar" /></span>
        </div>
        <div className={p.brush}><p><span>Nov 12</span><span>Dec 11</span></p><div>{YEAR.map((value, i) => <i key={i} style={{ height: `${value}%` }} />)}<b /></div></div>
        <div className={p.em}>
          <div>
            <div className={p.emStats}>{stats.map(([label, value, note]) => <Card key={label}><span>{label} <Info /></span><b>{value}</b><small>{note}</small></Card>)}</div>
            <Card>
              <div className={p.bar}><Seg options={["Volume", "Sentiment", "Sources", "Topics", "Geography"]} value="Volume" /><span className={p.barEnd}><small className={p.legend}><i />Mentions</small></span></div>
              <small className={p.detected}>Mentions a day, spikes darker. Click a day to see its figures.</small>
              <div className={p.volume}>
                {[700, 525, 350, 175, 0].map((tick) => <span key={tick}>{tick}</span>)}
                <div>{VOLUME.map((value, i) => {
                  const spike = value / USUAL > 5;
                  const grown = prog(t, 900 + i * 45, 800);
                  return <span key={i}><i data-spike={spike || undefined} style={{ height: `${(value / TOP) * 100 * grown}%` }}>{spike && grown > 0.9 && <em>{(value / USUAL).toFixed(1)}×</em>}</i>{(i + 1) % 3 === 0 && <small>{day(i)}</small>}</span>;
                })}</div>
              </div>
            </Card>
            <div className={p.pair}>
              <Card title="Busiest days" aside={<small>vs previous 30 days</small>}>{[29, 28, 27, 26, 25].map((i) => <p key={i} className={p.busy}>{day(i)}<Meter value={(VOLUME[i] / 660) * 100} /><b>{VOLUME[i]}</b><span>{(VOLUME[i] / USUAL).toFixed(1)}× usual</span></p>)}</Card>
              <Card title="Widest reach">{WIDEST.map(([author, date, title]) => <div key={title} className={p.mention}><i><Icon name="news" /></i><div><p><b>{author}</b><span>{date}</span></p><strong>{title}</strong></div></div>)}</Card>
            </div>
          </div>
          <Card title="Mentions" aside={<><Btn icon="sort" end="down">Recent</Btn><Btn icon="sliders">Filters</Btn></>} className={p.mentions}>
            <p className={p.mentionSearch}><Icon name="search" />Search mentions</p>
            <small>Newest first · Last 30 days</small>
            {MENTIONS.map(([icon, author, date, title, text, where], i) => (
              <div key={title} className={p.mention} data-fade data-on={t >= 1300 + i * 450 || undefined}><i><Icon name={icon} /></i><div><p><b>{author}</b><span>{date}</span></p><strong>{title}</strong>{text && <span>{text}</span>}<small>{where}</small></div></div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
