"use client";

import Image from "next/image";
import { useState } from "react";
import { Btn, brandLogo, Card, DEMO_LOGOS, Icon, Info, LogoImg, Meter, Pager, Seg, STORY_KIT, SubTabs, Table, Tile, type OpenView } from "./hero-app-ui";
import p from "./hero-profile.module.css";

// The three pages under "Talent" in the endo app's sidebar: Roster, Media Kits and Social Analytics.
// Faces, names and figures come from the endo demo roster, with made-up teams.

const TYLER = "Tyler Reid";
const photo = (name: string) => `/hero/demo/${name.toLowerCase().replace(" ", "-")}.jpg`;
const Face = ({ name }: { name: string }) => <Image className={p.face} data-size="sm" src={photo(name)} alt="" width={80} height={80} />;
const TONES = ["#1d2b55", "#2b3a1d", "#2f8f83", "#4a2fb0", "#7a3b1d"];
const Brand = ({ name }: { name: string }) => <Tile logo={brandLogo(name)} tone={TONES[(name.charCodeAt(0) + name.length) % TONES.length]}>{name[0]}</Tile>;

// A brand's Instagram badge: its logo when the demo has one, otherwise its first letter.
const HandleBadge = ({ handle }: { handle: string }) => {
  const logo = brandLogo(handle);
  return <i className={p.letter} data-logo={logo ? true : undefined}>{logo ? <LogoImg src={logo} /> : handle[1].toUpperCase()}</i>;
};

type Talent = { name: string; line: string; mark: string; deals: number; reach: string; value: string; brands: [string, string][] };
const ROSTER: Talent[] = [
  { name: TYLER, line: "Harbor City FC", mark: "HC", deals: 3, reach: "600K", value: "$125K", brands: [["Sennet & Oak", "$55K"], ["Copperden Brewing", "$40K"]] },
  { name: "Marcus Beaumont", line: "Bay City Basketball", mark: "BC", deals: 2, reach: "198.0K", value: "$395.4K", brands: [["Tidecrest Apparel", "$95K"], ["Copperden Brewing", "$45K"]] },
  { name: "Mateo Abernathy", line: "Creator · Football", mark: "", deals: 2, reach: "3.0M", value: "≈$278.8K", brands: [["Pinemark Outdoor", "$69.7K"], ["Hollisvane Foods", "$34.8K"]] },
  { name: "Lena Beaumont", line: "Golf · Pro Tour", mark: "PT", deals: 2, reach: "1.0M", value: "≈$530.2K", brands: [["Ashgrove Insurance", "$173.1K"], ["Marrowind Coffee", "$173.1K"]] },
  { name: "Owen Beaumont", line: "Broadcaster · Baseball", mark: "", deals: 2, reach: "421.2K", value: "$285K", brands: [["Lumbrae Bank", "$130K"], ["Brightquay Mobile", "$15K"]] },
  { name: "Darius Castellano", line: "Desert City Hockey", mark: "DC", deals: 2, reach: "486.0K", value: "$210K", brands: [["Copperden Brewing", "$70K"], ["Kelloway Sports Drink", "$20K"]] },
  { name: "Kenji Castellano", line: "Creator · Fitness", mark: "", deals: 3, reach: "306.0K", value: "≈$569.2K", brands: [["Brayfield Motors", "$136.1K"], ["Oxlight Energy", "$71.3K"]] },
  { name: "Rafael Castellano", line: "Broadcaster · Golf", mark: "", deals: 3, reach: "615.6K", value: "$270K", brands: [["Saltwell Snacks", "$140K"], ["Brightquay Mobile", "$90K"]] },
];

const Band = ({ talent, children }: { talent: Talent; children?: React.ReactNode }) => (
  <div className={p.band}>
    {talent.mark && (
      <i data-logo={DEMO_LOGOS[talent.mark] ? true : undefined}>
        {DEMO_LOGOS[talent.mark] ? <LogoImg src={DEMO_LOGOS[talent.mark]} /> : talent.mark}
      </i>
    )}
    {children}<Image src={photo(talent.name)} alt="" width={160} height={160} /></div>
);

/* ---------- Roster ---------- */
// Tyler's card opens his profile; clicking anyone else's points back to it.

export function Roster({ t, open }: { t: number; open: OpenView }) {
  const [nudge, setNudge] = useState(0);
  return (
    <div className={p.page}>
      <p className={p.bigSearch}><Icon name="search" />Search talent, teams, positions…</p>
      <div className={p.bar}>
        <Btn icon="filter">Filter</Btn><Btn icon="sort">Sort</Btn><Btn icon="layers">Group</Btn>
        <span className={p.barEnd}><Btn icon="dots" /><Btn icon="download">Export</Btn><Btn icon="person">Add talent</Btn></span>
      </div>
      <div className={p.cards}>
        {ROSTER.map((talent, i) => {
          const tyler = talent.name === TYLER;
          return (
            <div
              key={tyler ? `${talent.name}${nudge}` : talent.name}
              className={p.talentCard}
              data-on={t >= 100 + i * 90 || nudge > 0 || undefined}
              data-cue={tyler || undefined}
              data-nudge={(tyler && nudge > 0) || undefined}
              onClick={() => (tyler ? open("Home") : setNudge((n) => n + 1))}
            >
              <Band talent={talent} />
              <div className={p.cardName}>{tyler ? <button type="button">{talent.name}</button> : <b>{talent.name}</b>}<span>{talent.mark && <Tile round>{talent.mark}</Tile>}{talent.line}</span></div>
              <div className={p.cardStats}><p><span>Endorsements</span><b>{talent.deals}</b></p><p><span>Reach</span><b>{talent.reach}</b></p><p><span>Value{talent.value[0] === "≈" && <> <Info /></>}</span><b>{talent.value}</b></p></div>
              <div className={p.cardBrands}><small className={p.eyebrow}>Top brands</small>{talent.brands.map(([name, value]) => <p key={name}><Brand name={name} />{name}<span>{value}</span></p>)}</div>
              <p className={p.cardFoot}>No exclusivities</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Media Kits ---------- */

const KITS: [talent: string, title: string, state: string, viewers: number, visits: number, downloads: number, access: string, opened: string][] = [
  [TYLER, "Sponsor kit", "Draft", 0, 0, 0, "Anyone with the link", "Never"],
  ["Marcus Beaumont", "Marcus Beaumont kit 1", "Live", 12, 21, 4, "Password", "Dec 9, 2026"],
  ["Owen Beaumont", "Owen Beaumont kit 1", "Draft", 0, 0, 0, "Anyone with the link", "Never"],
  ["Lena Beaumont", "Partnership deck", "Live", 9, 13, 3, "Anyone with the link", "Dec 4, 2026"],
  ["Rafael Castellano", "Partnership deck", "Live", 9, 13, 2, "Password", "Nov 30, 2026"],
  ["Darius Castellano", "Brand pitch", "Live", 10, 16, 3, "Anyone with the link", "Dec 10, 2026"],
  ["Mateo Abernathy", "Creator kit", "Live", 31, 48, 9, "Anyone with the link", "Dec 11, 2026"],
  ["Kenji Castellano", "Partnership deck", "Expired", 3, 4, 0, "Anyone with the link", "Oct 2, 2026"],
];

export function MediaKits({ open }: { open: OpenView }) {
  const [part, setPart] = useState("Kits");
  return (
    <div className={p.page} data-scroll>
      <h3 className={p.title}>Media Kits</h3>
      <div className={p.subBar}><SubTabs options={[["Kits", 8], ["Packages", 2]]} value={part} onChange={setPart} /><span><Btn icon="download">Export</Btn><Btn icon="plus">Add kit</Btn><Info /></span></div>
      {part === "Kits" ? (
        <>
          <p className={p.bigSearch}><Icon name="search" />Search by kit title or talent name…</p>
          <div className={p.bar}><Btn icon="filter">Filter</Btn><Btn icon="sort">Sort <small>Recently updated</small></Btn><Btn icon="layers">Group</Btn><span className={p.barEnd}><span className={p.viewMode}><Icon name="grid" /><Icon name="list" /></span></span></div>
          <div className={p.cards}>
            {KITS.map(([name, title, state, viewers, visits, downloads, access, opened]) => {
              const talent = ROSTER.find((item) => item.name === name)!;
              const tyler = name === TYLER;
              return (
                <div key={name} className={p.talentCard} data-on data-kit data-cue={tyler || undefined} data-expired={state === "Expired" || undefined} onClick={tyler ? () => open(STORY_KIT) : undefined}>
                  <Band talent={talent}><em data-state={state}>{state}<i className={p.box} />{state === "Live" && <Icon name="link" />}</em></Band>
                  <div className={p.cardName}>{tyler ? <button type="button">{title}</button> : <b>{title}</b>}<span>{talent.mark && <Tile round>{talent.mark}</Tile>}{name} · {talent.line}</span></div>
                  <div className={p.cardStats}>{([["Viewers", viewers], ["Visits", visits], ["Downloads", downloads]] as const).map(([label, value]) => <p key={label}><span>{label}</span><b>{value}</b><span>{Math.ceil(value / 4)} in 30 days</span></p>)}</div>
                  <dl className={p.kitFacts}><dt>Access</dt><dd>{access === "Password" && <Icon name="lock" />}{access}</dd><dt>Expires</dt><dd>{state === "Expired" ? "Nov 1, 2026" : "Never"}</dd><dt>Last opened</dt><dd>{opened}</dd></dl>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div className={p.cards}>
          {([["Game day creators", ["Tyler Reid", "Mateo Abernathy", "Kenji Castellano"]], ["Golf partnerships", ["Lena Beaumont", "Rafael Castellano"]]] as const).map(([title, names]) => (
            <Card key={title} title={title}><p className={p.copy}>{names.length} talent · Anyone with the link</p><p className={p.faces}>{names.map((name) => <Face key={name} name={name} />)}</p></Card>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- Social Analytics ---------- */

type Row = [name: string, line: string, followers: string, rate: string, likes: string, comments: string, posts: string, sponsoredPerf: string, sponsored: string];
const SOCIALS: Record<string, { total: number; rows: Row[] }> = {
  Instagram: { total: 24, rows: [
    ["Lena Beaumont", "Golf · Pro Tour", "1.0M", "4.80%", "46.1K", "1.5K", "456", "90%", "6"],
    ["Rafael Castellano", "Broadcaster · Golf", "615.6K", "4.10%", "24.2K", "840", "391", "87%", "5"],
    ["Darius Castellano", "Desert City Hockey", "486.0K", "5.20%", "24.7K", "790", "412", "91%", "4"],
    ["Owen Beaumont", "Broadcaster · Baseball", "421.2K", "3.90%", "15.8K", "610", "508", "84%", "3"],
  ] },
  TikTok: { total: 14, rows: [
    ["Mateo Abernathy", "Creator · Football", "600.0K", "7.40%", "41.0K", "1.9K", "622", "94%", "4"],
    [TYLER, "Harbor City FC", "412.0K", "6.80%", "18.6K", "640", "318", "92%", "2"],
    ["Kenji Castellano", "Creator · Fitness", "306.0K", "8.10%", "23.5K", "980", "540", "96%", "5"],
  ] },
  YouTube: { total: 1, rows: [["Mateo Abernathy", "Creator · Football", "2.1M", "3.60%", "71.4K", "3.2K", "204", "89%", "3"]] },
};
const PLATFORM_OPTIONS = [["Instagram", "instagram"], ["TikTok", "tiktok"], ["YouTube", "youtube"]] as const;
const LEADS: [handle: string, talent: string, posts: string, reach: string, lift: string, last: string][] = [
  ["@stridemarkrunning", TYLER, "2", "188.0K", "12%", "Oct 25, 2026"],
  ["@pellharborwater", TYLER, "1", "188.0K", "8%", "Oct 8, 2026"],
  ["@wrenfieldgaming", "Mateo Abernathy", "1", "300.0K", "21%", "Oct 2, 2026"],
  ["@ardlowwatches", "Lena Beaumont", "1", "1.0M", "4%", "Sep 18, 2026"],
  ["@corvanefitness", "Kenji Castellano", "1", "306.0K", "33%", "Sep 6, 2026"],
];

export function SocialAnalytics({ open }: { open: OpenView }) {
  const [part, setPart] = useState("Talent");
  const [platform, setPlatform] = useState("Instagram");
  const { total, rows } = SOCIALS[platform];
  const withCounts = PLATFORM_OPTIONS.map(([name, icon]) => [name, icon, SOCIALS[name].total] as [string, typeof icon, number]);
  return (
    <div className={p.page} data-scroll>
      <SubTabs options={["Talent", ["Brands", 5], "Sponsored posts"]} value={part} onChange={setPart} />
      <div key={part} className={p.body}>
        {part === "Talent" && (
          <>
            <div className={p.reach}>
              <div>
                <span>Combined followers, all platforms <Info /></span>
                <p><b>13.7M</b> <em>↗ +1.9%</em> +255K in the latest month</p>
                <div className={p.reachBar}>{([["8.1M", "Instagram", 59, "#00156b"], ["3.5M", "TikTok", 26, "#0049f5"], ["2.1M", "YouTube", 15, "#a5c6f8"]] as const).map(([value, name, share, color]) => <span key={name} style={{ flex: share }}><i style={{ background: color }} /><b>{value}</b>{name} · {share}%</span>)}</div>
              </div>
              <div><span>Engagement <Info /></span><b>5.36%</b><span>Weighted by followers</span></div>
              <div><span>Sponsored posts <Info /></span><b>96</b><span>88% of organic engagement</span></div>
            </div>
            <div className={p.movers}>
              <b>Largest follower growth</b>
              {[[TYLER, "+2.8%", "+16.3K", "600K"], ["Kenji Castellano", "+2.5%", "+7.5K", "306.0K"], ["Lena Beaumont", "+2.1%", "+20.6K", "1.0M"]].map(([name, growth, gained, followers], i) => <p key={name}><span>{i + 1}</span><Face name={name} /><span><b>{name}</b><em>{growth} <small>{gained}</small></em><small>{followers} followers</small></span></p>)}
            </div>
            <Card flush>
              <div className={p.listHead}><b>Talent <small>{total}</small></b><Seg options={withCounts} value={platform} onChange={setPlatform} /><span className={p.barEnd}><i className={p.select} data-search><Icon name="search" />Search talent</i><Btn icon="filter">Filter</Btn><Btn icon="layers">Compare</Btn><Btn icon="panel">Columns</Btn><Btn icon="download" end="down">Export</Btn></span></div>
              <p className={p.sorted}>Sorted by <b>Followers, largest to smallest</b>. Click any column heading to sort by it, and click again to reverse the order.</p>
              <Table cols=".3fr 2.3fr 1fr 1.2fr .9fr 1.1fr .7fr 1.4fr 1.2fr" right={[2, 3, 4, 5, 6, 7, 8]} hide={[0, 4, 5, 6, 7]} head={[<i key="b" className={p.box} />, "Talent", "Followers ↓", "Engagement rate", "Avg likes", "Avg comments", "Posts", "Avg sponsored perf.", "Sponsored posts"]}
                rows={rows.map(([name, line, followers, ...rest]) => [
                  <i key="b" className={p.box} />,
                  <span key="n" className={p.handle}><Face name={name} /><span>{name === TYLER ? <button type="button" className={p.link} onClick={() => open("Socials")}>{name}</button> : <b>{name}</b>}{line}</span></span>,
                  <b key="f">{followers}</b>, ...rest,
                ])} />
              <Pager text={`1–${rows.length} of ${total}`} pages={total > rows.length ? ["1", "2", "3"] : ["1"]} />
            </Card>
          </>
        )}
        {part === "Brands" && (
          <>
            <div className={p.leads}>
              <div><small>Leads from your roster on Instagram</small><h4>5 brands sponsored your talent’s posts and aren’t in your CRM</h4><p>@stridemarkrunning has worked with Tyler Reid, at 112% of their usual engagement.</p><span><Btn>Review 5 leads</Btn><Btn>Add all to CRM</Btn><Btn icon="download" end="down">Export leads</Btn></span></div>
              <div>{[["Brands", "18", "13 clients, 4 in pipeline"], ["Sponsored posts", "96", "From 21 talent"], ["Avg vs organic", "88%", "Across all brands"], ["Best vs organic", "133%", "@corvanefitness"]].map(([label, value, note]) => <p key={label}><span>{label}</span><b>{value}</b><span>{note}</span></p>)}</div>
            </div>
            <Card flush>
              <div className={p.listHead}><b>Brands <small>18</small></b><Seg options={["Instagram", "TikTok", "YouTube"]} value="Instagram" /><span className={p.barEnd}><i className={p.select} data-search><Icon name="search" />Search brands</i><Seg options={["Not in CRM 5", "In CRM 13", "All 18"]} value="Not in CRM 5" /><i className={p.select}>All Time<Icon name="down" /></i><Btn icon="filter">Filter</Btn></span></div>
              <Table cols="2fr 2.5fr .7fr .9fr 1.4fr 1.2fr .3fr" right={[2, 3, 4, 5, 6]} hide={[3, 5, 6]} head={["Brand", "Your talent who posted", "Posts ↓", "Reach", "Sponsored vs organic", "Last post", ""]}
                rows={LEADS.map(([handle, talent, posts, reach, lift, last]) => [
                  <span key="b" className={p.brand}><HandleBadge handle={handle} /><span><b>{handle}</b><small>Not in CRM</small></span></span>,
                  <span key="t" className={p.brand}><Face name={talent} />{talent}<span className={p.link}>Pitch talent</span></span>, <b key="p">{posts}</b>, reach, `+${lift}`, last, <Icon key="d" name="dots" />,
                ])} />
            </Card>
          </>
        )}
        {part === "Sponsored posts" && (
          <>
            <div className={p.bar}><Seg options={[["Instagram", "instagram"], ["TikTok", "tiktok"], ["YouTube", "youtube"]]} value="Instagram" /><span className={p.barEnd}><i className={p.select} data-mid>All Talent<Icon name="down" /></i><i className={p.select} data-mid>All Time<Icon name="down" /></i><Btn icon="filter">Filter</Btn></span></div>
            <div className={p.reach} data-four>
              <div>
                <span>Engagement on sponsored posts <Info /></span>
                <p><b>1.6M</b> 16.7K per post</p>
                <div className={p.topShare}>{([["Lena Beaumont", "276.6K", 17], ["Darius Castellano", "98.8K", 6], ["Rafael Castellano", "121.0K", 8], ["Owen Beaumont", "47.4K", 3]] as const).map(([name, value, share]) => <div key={name}><p><b>{name}</b>{value} · {share}%</p><Meter value={share * 5} /></div>)}</div>
              </div>
              {[["Sponsored posts", "96", "On Instagram"], ["Talent posting", "21", "Of 24 with Instagram linked"], ["Brands tagged", "18", "Ranked in Sponsored brand partners"]].map(([label, value, note]) => <div key={label}><span>{label} <Info /></span><b>{value}</b><span>{note}</span></div>)}
            </div>
            <div className={p.pair}>
              <Card title="Sponsored posts by talent" note="21" flush>
                <Table cols="2.2fr .7fr 1.1fr .9fr 1.2fr" right={[1, 2, 3, 4]} hide={[4]} head={["Talent", "Posts", "Engagement", "Reach", "Last post"]}
                  rows={[["Lena Beaumont", "6", "276.6K", "1.0M", "Nov 29, 2026"], ["Rafael Castellano", "5", "121.0K", "615.6K", "Nov 22, 2026"], [TYLER, "4", "35.2K", "188.0K", "Oct 25, 2026"], ["Darius Castellano", "4", "98.8K", "486.0K", "Nov 14, 2026"], ["Owen Beaumont", "3", "47.4K", "421.2K", "Nov 3, 2026"]].map(([name, ...rest]) => [<span key="n" className={p.brand}><Face name={name} /><b>{name}</b></span>, ...rest])} />
                <Pager text="1–5 of 21" pages={["1", "2", "3"]} />
              </Card>
              <Card title="Sponsored brand partners" note="18" info flush>
                <Table cols=".3fr 2.4fr .7fr 1.2fr 1fr" right={[2, 3, 4]} head={["", "Brand", "Posts", "Avg. engagement", "Top likes"]}
                  rows={[["@copperdenbrewing", "14", "18.2K", "46.9K"], ["@marrowindcoffee", "11", "22.0K", "51.3K"], ["@brightquaymobile", "9", "14.1K", "24.8K"], ["@pinemarkoutdoor", "7", "31.6K", "71.4K"], ["@stridemarkrunning", "2", "9.1K", "9.8K"]].map(([name, posts, engagement, likes], i) => [i + 1, <span key="b" className={p.brand}><HandleBadge handle={name} /><b>{name}</b></span>, <b key="p">{posts}</b>, engagement, likes])} />
                <Pager text="1–5 of 18" pages={["1", "2", "3"]} />
              </Card>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
