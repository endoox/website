"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { brandLogo, Btn, Card, DropZone, Field, Icon, Info, LinkBtn, Meter, Seg, STORY_KIT, STORY_TAB, SubTabs, Table, Tile, type IconName, type OpenView } from "./hero-app-ui";
import p from "./hero-profile.module.css";

// Tyler Reid's profile in the hero demo: a copy of the endo app's talent profile, tab by tab (layout,
// labels and columns), with made-up data. "Earned Media" isn't here: opening it starts the story
// (app/hero-earned-media.tsx). In the demo, today is Friday, December 11, 2026.

const TABS = ["Home", "Talent Info", "Playing Contract", "Financials", "Schedule", "Socials", STORY_TAB, "Outreach", "Harbor Sports Perks"];
const Face = ({ size }: { size?: "sm" | "md" }) => <Image className={p.face} data-size={size} src="/hero/demo/tyler-reid.jpg" alt="" width={192} height={192} />;
const Club = () => <Tile round>HC</Tile>;
const League = () => <Tile tone="#9b2c3a">CL</Tile>;
const SO = <Tile logo={brandLogo("Sennet & Oak")}>S</Tile>;
const CB = <Tile logo={brandLogo("Copperden Brewing")}>C</Tile>;
const KS = <Tile tone="#4a2fb0">K</Tile>;
const LB = <Tile logo={brandLogo("Lumbrae Bank")}>L</Tile>;

export function TalentHeader({ tab, open }: { tab: string; open?: OpenView }) {
  const nav = useRef<HTMLElement>(null);
  // On phones the tabs scroll sideways; keep the open one in view.
  useLayoutEffect(() => {
    const active = nav.current?.querySelector<HTMLElement>("[data-active]");
    if (nav.current && active) nav.current.scrollLeft = active.offsetLeft - nav.current.offsetLeft - nav.current.clientWidth / 3;
  }, [tab]);
  return (
    <header>
      <p className={p.crumbs}>
        {open ? <button type="button" onClick={() => open("roster")}>← Roster</button> : <b>← Roster</b>}<span>/</span>Tyler Reid
        {tab === "Home" && <Btn icon="sliders">Customize</Btn>}
      </p>
      <div className={p.who}>
        <Face />
        <div>
          <h3>Tyler Reid</h3>
          <p>Soccer <span>·</span> <Club /> <b>Harbor City FC</b></p>
          <small>Breakout season, a strong local following and a natural on camera.</small>
        </div>
        <span className={p.whoTools}><Btn icon="pin" /><Btn icon="dots" /></span>
      </div>
      <nav ref={nav} className={p.tabs} aria-label={open ? "Tyler Reid’s profile" : undefined}>
        {TABS.map((name) => {
          const active = name === tab || undefined;
          const inner = <>{name}{name === "Home" && <em>2</em>}</>;
          return open ? (
            <button key={name} type="button" data-active={active} data-cue={(name === STORY_TAB && !active) || undefined} aria-current={active && "page"} onClick={() => open(name)}>{inner}</button>
          ) : (
            <span key={name} data-active={active}>{inner}</span>
          );
        })}
      </nav>
    </header>
  );
}

/* ---------- Home ---------- */

const ATTENTION = [
  ["late", "Kelloway Sports Drink Appearance", "", "Deliverable · was due Dec 4", ""],
  ["late", "Sennet & Oak Recap post", "", "Deliverable · was due Dec 8", ""],
  ["today", "Payment from Copperden Brewing · Instalment 1", "Due today", " · Copperden Brewing · due Dec 11", "$40K"],
  ["", "Payout to Tyler Reid · Payout: instalment 1", "Pending brand", " · Blocked until Copperden Brewing pays", "$32K"],
];
const COMING = [
  ["Today", "pay", "Copperden Brewing payment", "Payment"],
  ["Sun, Dec 13", "home", "vs Port Royal", "Game · 4:00 PM · Harbor Stadium"],
  ["Wed, Dec 16", "deliverable", "Sennet & Oak Campaign shoot", "Deliverable"],
  ["Sat, Dec 19", "away", "@ Kingsway United", "Game · 3:00 PM · Kingsway Park"],
  ["Sat, Dec 26", "home", "vs Lakeside", "Game · 5:00 PM · Harbor Stadium"],
];
const Up = ({ children }: { children: string }) => <span className={p.up}><Icon name="trend" />{children}</span>;

const Home = ({ open }: { open: OpenView }) => (
  <>
    <Card title="Needs attention" note={<span className={p.pill}>2 overdue</span>} info flush>
      {ATTENTION.map(([tone, title, strong, note, amount]) => (
        <div key={title} className={p.alert} data-tone={tone}><p><b>{title}</b><span><strong>{strong}</strong>{note}</span></p><b>{amount}</b></div>
      ))}
    </Card>
    <div className={p.home}>
      <div>
      <Card title="Money" info aside={<LinkBtn onClick={() => open("Financials")}>Open Financials</LinkBtn>} flush>
        <div className={p.money}>
          {["Endorsement revenue", "Guaranteed endorsement revenue"].map((label) => <p key={label}><span>{label}</span><b>$125K</b><span>Fiscal year 2026 · Jan 1 – Dec 31, 2026</span></p>)}
        </div>
      </Card>
      <Card title="Active deals" aside={<><LinkBtn>Add deal</LinkBtn><LinkBtn onClick={() => open("Financials")}>All deals</LinkBtn></>} flush>
        {([[SO, "Sennet & Oak", "$55K USD", "Feb 28, 2027"], [CB, "Copperden Brewing", "$40K USD", "Nov 15, 2027"], [KS, "Kelloway Sports Drink", "$30K USD", "Apr 15, 2027"]] as const).map(([tile, brand, value, ends]) => (
          <div key={brand} className={p.deal}>{tile}<b>{brand}</b><b>{value}</b><span>Ends {ends}</span></div>
        ))}
      </Card>
      <Card title="Social" aside={<><small>Updated 2 days ago</small><LinkBtn onClick={() => open("social")}>Open Social Analytics</LinkBtn></>} flush>
        <Table cols="1.3fr 1fr 1fr 1.1fr 1.1fr" right={[1, 2, 3, 4]} head={["Platform", "Followers", <>30 days <Info /></>, <>Engagement <Info /></>, <>vs last month <Info /></>]}
          rows={[[<b key="t">TikTok</b>, "412K", <Up key="u">+3.1%</Up>, "6.80%", <small key="p">+0.4 pts</small>], [<b key="t">Instagram</b>, "188K", <Up key="u">+2.2%</Up>, "5.40%", <small key="p">+0.2 pts</small>]]} />
      </Card>
      </div>
      <div>
      <Card title="Coming up" aside={<LinkBtn onClick={() => open("Schedule")}>Open Schedule</LinkBtn>} flush>
        {COMING.map(([day, kind, title, note]) => <div key={title} className={p.coming} data-today={day === "Today" || undefined}><span>{day}</span><p data-kind={kind}><b>{title}</b><span>{note}</span></p></div>)}
      </Card>
      <Card title="Contact & team">
        <dl className={p.contact}>
          <dt>Phone</dt><dd>+1 555 010 0117</dd><dt>Email</dt><dd>tyler@example.com</dd><dt>Reps</dt><dd><b>Alex Rivera</b></dd>
        </dl>
        <p className={p.notes}><span>Recent notes</span>Prefers shoots on Mondays. Free from Dec 28 to Jan 4.<LinkBtn>Add note</LinkBtn></p>
      </Card>
      </div>
    </div>
  </>
);

/* ---------- Talent Info ---------- */

const Files = () => (
  <>
    <DropZone title="Drop files here, or click to choose" note="PDF, Word, images and video. Up to 50 MB each." />
    <p className={p.saveAs}>Save as <i data-active>File</i><i>Sales sheet</i><i>Media kit PDF</i></p>
  </>
);
const Trash = () => <Icon name="trash" />;
const Pick = ({ children, icon = "updown" }: { children: string; icon?: IconName }) => <span className={p.pick}>{children}<Icon name={icon} /></span>;
const Span = ({ from, to }: { from: string; to?: string }) => <span className={p.pick}>{from}<Icon name="updown" /> – {to ?? <small>To</small>}<Icon name="updown" /></span>;

function TalentInfo() {
  const [part, setPart] = useState("Career");
  return (
    <>
      <div className={p.bar}>
        <Seg options={["Career", "Personal"]} value={part} onChange={setPart} /><Btn icon="plus" />
        {part === "Career" && <span className={p.barEnd}>Type <i className={p.select}>Athlete<Icon name="down" /></i> Sport <i className={p.select}>Football (Soccer)<Icon name="down" /></i><small>Fields below follow the sport <Info /></small></span>}
      </div>
      {part === "Career" ? (
        <>
          <Card title="Team & position">
            <div className={p.fields} data-cols={4}>
              <Field label="League" value="Coastal League" lead={<League />} icon="updown" />
              <Field label="Club" value="Harbor City FC" lead={<Club />} icon="updown" note="No team: independent / free agent" />
              <Field label="Position" value="FW" icon="down" />
              <Field label="Preferred foot" value="Right" icon="down" />
              <Field label="Jersey number" value="17" />
              <Field label="Contract value" info value="$6.3M" />
              <Field label="Time left on contract" info value="1 year left" />
              <Field label="Olympic athlete" value="No" icon="down" />
              <Field label="Second league" hint="Same league" icon="updown" />
              <Field label="Secondary club" hint="If rostered to two" icon="updown" />
            </div>
          </Card>
          <Card title="Contract & rights">
            <div className={p.fields} data-cols={2}>
              <Field label="Club contract" value="Harbor City FC, through Nov 2028" note="Club and term" />
              <Field label="Transfer or loan status" hint="Choose transfer or loan status" icon="down" />
            </div>
          </Card>
          <Card title="Playing history" info flush>
            <Table cols="2fr 1.5fr 3.4fr .7fr .7fr .7fr .8fr .4fr" right={[3, 4, 5, 6, 7]} hide={[1, 4]} head={["Seasons", "League", "Team", "Apps", "Min", "Goals", "Assists", ""]}
              rows={[
                [<Span key="s" from="2021" to="2023" />, "Coastal League", <><Tile round tone="#3d6b8f">LS</Tile>Lakeside SC</>, "58", "3980", "14", "9", <Trash key="x" />],
                [<Span key="s" from="2023" />, "Coastal League", <><Club />Harbor City FC</>, "96", "7720", "41", "22", <Trash key="x" />],
              ]}
              add={[<Span key="s" from="From" />, "League", "+ Add a season: team", "", "", "", "", ""]} />
          </Card>
          <Card title="Accolades" flush>
            <Table cols="6fr 1.4fr .8fr .4fr" right={[2, 3]} head={["Title", "Category", "Year", ""]}
              rows={[["Coastal League Golden Boot", "Award", "2026", <Trash key="x" />], ["Coastal League Best XI", "Award", "2025", <Trash key="x" />]]}
              add={["+ Add an accolade: title", "Award", "Year", ""]} />
          </Card>
          <Card title="Other info" aside={<Btn bare icon="plus">Add field</Btn>}><p className={p.copy}>Add a field for anything about their career the profile doesn’t ask, such as a combine result or a sponsor’s renewal date.</p></Card>
          <Card title="Talent Camp" info flush>
            <Table cols="1.5fr 1.4fr 2fr 1.6fr 1.6fr .9fr" hide={[3, 4]} head={["Role", "Name", "Phone", "Email", "Company", "Emergency"]}
              rows={[["Trainer", "Sam Whitlock", "+1 555 010 0144", "sam@example.com", "Whitlock Performance", <i key="b" className={p.box} />]]}
              add={["Add a person: role", "Name", "+1  Phone", "Email", "Company", <i key="b" className={p.box} />]} />
            <div className={p.agents}>
              <small className={p.eyebrow}>Assigned agents</small>
              <p><span><b>Alex Rivera</b><small>alex@example.com</small></span><Trash /></p>
              <p><i className={p.select} data-wide>Select an agent<Icon name="down" /></i><Btn dark>Assign</Btn></p>
            </div>
          </Card>
        </>
      ) : (
        <>
          <Card title="Identity & contact">
            <div className={p.fields} data-cols={3}>
              <Field label="Legal name" value="Tyler Reid" />
              <Field label="Preferred name" value="Ty" />
              <Field label="Email" value="tyler@example.com" />
              <Field label="Date of birth" value="06/14/2001" icon="calendar" note="Age 25" />
              <Field label="Nationality" value={<span className={p.pill}>Canada ×</span>} />
              <Field label="Phone" value="+1 555 010 0117" />
              <Field label="Gender" value="Male" icon="down" />
              <Field label="Hometown" value="Harbor City" icon="map" />
              <Field label="Time zone" value={<i className={p.select} data-wide>Same as your agency<Icon name="updown" /></i>} />
            </div>
          </Card>
          <Card title="Physical & sizing" aside={<Seg options={["ft / in", "m / cm"]} value="ft / in" />}>
            <small className={p.eyebrow}>Physical</small>
            <div className={p.fields} data-cols={4}><Field label="Height (ft / in)" value="6' 1&quot;" /><Field label="Weight (lb)" value="178" /></div>
            <small className={p.eyebrow} data-line>Equipment sizing · Soccer</small>
            <div className={p.fields} data-cols={4}><Field label="Boot size" value="11" /><Field label="Shin guard size" value="L" /><Field label="Kit size" value="L" /></div>
            <small className={p.eyebrow} data-line>Apparel</small>
            <div className={p.fields} data-cols={4}><Field label="Shirt size" value="L" /><Field label="Pant size" value="32 × 32" /><Field label="Shoe size" value="11" /><Field label="Hat size" value="7 3/8" /><Field label="Wrist" hint="Add wrist" /></div>
          </Card>
          <Card title="Addresses" info>
            <p className={p.saveAs}>Add an address <i>Primary</i><i>In-season</i><i>Off-season</i></p>
            <div className={p.ghosts}>{["Label", "Street address", "City", "State / province", "Postal code", "Country"].map((name) => <span key={name}>{name}</span>)}</div>
          </Card>
          <Card title="Other info" aside={<Btn bare icon="plus">Add field</Btn>}><p className={p.copy}>Add a field for anything the profile doesn’t ask, such as a shoe sponsor’s size code or a favourite charity.</p></Card>
          <Card title="Files · 0"><Files /></Card>
        </>
      )}
    </>
  );
}

/* ---------- Playing Contract ---------- */

const Fold = ({ children }: { children: string }) => <p className={p.fold}><Icon name="down" />{children}</p>;
const Cal = ({ children }: { children: string }) => <Pick icon="calendar">{children}</Pick>;
const Usd = () => <Pick icon="down">USD</Pick>;

function PlayingContract() {
  const [part, setPart] = useState("Overview");
  return (
    <Card title="Playing contract" info aside={<Btn dark icon="plus">Add contract</Btn>}>
      <p className={p.contractLine}><Club /><b>Harbor City FC</b><i className={p.select}>Active<Icon name="down" /></i><span>3-year term · AAV $2.1M USD · 1 year left</span><span className={p.lineEnd}><Trash /><Icon name="down" /></span></p>
      <div className={p.contractBoxes}>
        <div>
          <small className={p.eyebrow}>Contract</small>
          <div className={p.fields} data-cols={3}>
            <Field label="League" value="Coastal League" lead={<League />} icon="updown" /><Field label="Team" value="Harbor City FC" lead={<Club />} icon="updown" /><Field label="Currency" value="USD" icon="down" />
            <Field label="Starts" value="12/01/2025" icon="calendar" /><Field label="Ends" value="11/30/2028" icon="calendar" />
          </div>
        </div>
        <div>
          <small className={p.eyebrow}>Agency</small>
          <div className={p.fields} data-cols={2}>
            <Field label="Agents" value="Alex Rivera" icon="updown" /><Field label="Commission rate" value="3" /><Field label="Max commission" info value="$189K USD" /><Field label="Guaranteed commission" info value="$189K USD" />
          </div>
        </div>
      </div>
      <SubTabs options={["Overview", "Salary", "Bonuses & Allowances", "Clauses"]} value={part} onChange={setPart} />
      {part === "Overview" && (
        <>
          <small className={p.eyebrow}>Next up</small>
          <p className={p.next}><span>Nov 30, 2028</span>Contract end</p>
          <small className={p.eyebrow}>This season</small>
          <Table boxed cols="1.2fr 1fr 1fr 1fr 1.2fr" right={[1, 2, 3, 4]} head={["Season", "Salary", "Escalators", "Bonuses", "Total"]} rows={[["2026-27", "$2.1M USD", "-", "-", <b key="t">$2.1M USD</b>]]} />
          <Fold>Documents</Fold>
          <p className={p.docs}><Icon name="upload" /><span><b>Drop the contract’s PDFs here, or click to choose them.</b> Several at once is fine. Each is read for the changes it makes to the contract, for you to review before they are saved.</span></p>
        </>
      )}
      {part === "Salary" && (
        <>
          <Fold>Salary</Fold>
          <Table boxed cols="1.5fr 1.4fr 1.4fr 1.5fr 1.5fr 1.4fr .4fr" hide={[1, 5]} head={["Label", "Currency", "Amount", "From", "To", "Option", ""]}
            rows={[["2025-26 Salary", "2,000,000", "2025", "2026"], ["2026-27 Salary", "2,100,000", "2026", "2027"], ["2027-28 Salary", "2,200,000", "2027", "2028"]].map(([label, amount, from, to]) => [label, <Usd key="u" />, amount, <Cal key="f">{`12/01/${from}`}</Cal>, <Cal key="t">{`11/30/${to}`}</Cal>, "-", <Trash key="x" />])}
            add={["Add label", <Usd key="u" />, "Amount", <Cal key="f">mm/dd/yyyy</Cal>, <Cal key="t">mm/dd/yyyy</Cal>, "", ""]} />
          <Fold>Options</Fold>
          <Table boxed cols="1fr 1fr 1fr 1fr" head={["Season", "Holder", "Status", "Deadline"]} rows={[]} add={[<Pick key="s" icon="down">Add season</Pick>, <Pick key="h" icon="down">Holder</Pick>, <Pick key="p" icon="down">Pending</Pick>, <Cal key="d">mm/dd/yyyy</Cal>]} />
          <Fold>Escalators</Fold>
          <Table boxed cols="1fr 1fr 1fr 1fr 1.2fr" hide={[1]} head={["Name", "Raise", "Status", "Date achieved", "Applies to"]} rows={[]} add={["Add name", "Raise", <Pick key="o" icon="down">Open</Pick>, <Cal key="d">mm/dd/yyyy</Cal>, ""]} />
        </>
      )}
      {part === "Bonuses & Allowances" && (
        <>
          <Fold>Signing bonus</Fold>
          <Table boxed cols="1.5fr 1.5fr 1.5fr 1.5fr .3fr" hide={[4]} head={["Label", "Paid on", "Amount", "Currency", ""]} rows={[["Signing bonus", <Cal key="c">12/10/2025</Cal>, "400,000", <Usd key="u" />, <Trash key="x" />]]} add={["Signing bonus", <Cal key="c">mm/dd/yyyy</Cal>, "Amount", <Usd key="u" />, ""]} total={["Total", "", "400,000", "USD", ""]} />
          <Fold>Performance bonuses</Fold>
          <Table boxed cols="1.3fr 1.4fr 1fr 1.1fr .8fr 1fr 1fr 1.4fr 1.1fr" hide={[0, 2, 3, 6, 7]} head={["Type", "Label", "Measured", "Condition", "Target", "Amount", "Currency", "Paid on", "Outcome"]}
            rows={[
              [<Pick key="t" icon="down">Milestone</Pick>, "2026-27 Goals", "Goals", <Pick key="a" icon="down">At least</Pick>, "15", "75,000", <Usd key="u" />, <Cal key="c">06/15/2027</Cal>, <Pick key="o" icon="down">Open</Pick>],
              [<Pick key="t" icon="down">Milestone</Pick>, "2026-27 Assists", "Assists", <Pick key="a" icon="down">At least</Pick>, "10", "50,000", <Usd key="u" />, <Cal key="c">06/15/2027</Cal>, <Pick key="o" icon="down">Open</Pick>],
            ]}
            add={[<Pick key="t" icon="down">Milestone</Pick>, "Label", "Measured", <Pick key="a" icon="down">At least</Pick>, "Target", "Amount", <Usd key="u" />, <Cal key="c">mm/dd/yyyy</Cal>, <Pick key="o" icon="down">Open</Pick>]}
            total={["Total", "", "", "", "", "125,000", "USD", "", ""]} />
          <Fold>Allowances</Fold>
          <Table boxed cols="1.4fr 1.4fr 1.4fr 1.2fr 1.2fr 1.5fr .3fr" hide={[2, 4, 5, 6]} head={["Label", "From", "To", "Value", "Currency", "Details", ""]}
            rows={[["Family flights", <Cal key="f">12/01/2025</Cal>, <Cal key="t">11/30/2028</Cal>, "15,000", <Usd key="u" />, "Four round trips a year", <Trash key="x" />], ["Housing allowance", <Cal key="f">12/01/2025</Cal>, <Cal key="t">11/30/2028</Cal>, "60,000", <Usd key="u" />, "", <Trash key="x" />]]}
            add={["Add label", <Cal key="f">mm/dd/yyyy</Cal>, <Cal key="t">mm/dd/yyyy</Cal>, "Value", <Usd key="u" />, "Details", ""]} />
        </>
      )}
      {part === "Clauses" && (
        <>
          <Fold>Clauses</Fold>
          <Table boxed cols="1fr 1fr 1fr 1fr" head={["Clause", "From", "To", "Details"]} rows={[]} add={[<Pick key="c" icon="down">Add clause</Pick>, <Cal key="f">mm/dd/yyyy</Cal>, <Cal key="t">mm/dd/yyyy</Cal>, "Details"]} />
        </>
      )}
    </Card>
  );
}

/* ---------- Financials ---------- */

// Tyler's net per month, in thousands: $100K after 20% commission on $125K.
const NET: Record<string, number> = { Mar: 20, May: 24, Sep: 24, Dec: 32 };
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function Financials() {
  const [range, setRange] = useState("Week");
  return (
    <>
      <div className={p.bar}><i className={p.select} data-mid>Fiscal year<Icon name="down" /></i><small>Jan 1 – Dec 31, 2026</small><span className={p.barEnd}><Btn icon="download" end="down">Export</Btn><Btn icon="plus">Add deal</Btn></span></div>
      <div className={p.kpis}>
        {([["Earned", "Endorsement revenue", "$125K", "In selected period"], ["Earned", "Agency commission", "$25K", "$8K pending", "warn"], ["Outstanding", "Owed to Tyler", "$32K", "$32K pending"], ["Outstanding", "Owed to Harbor Sports", "$0", "Nothing outstanding"]] as const).map(([kind, label, value, note, tone]) => (
          <p key={label}><small className={p.eyebrow}>{kind}</small><span>{label} <Info /></span><b>{value}</b><small data-tone={tone}>{note}</small></p>
        ))}
      </div>
      <div className={p.finance}>
        <Card title="Revenue" className={p.revenue}>
          <div className={p.bar}><Btn icon="filter">Filter</Btn><span className={p.barEnd}><Btn icon="bars">Bars <small>by month</small></Btn><Btn icon="download" end="down">Export</Btn></span></div>
          <div className={p.net}>
            <p><span>Endorsement value</span><b data-soft>$125K</b></p>
            <p><span>Talent Net</span><b>$100K</b><em><Up>+64%</Up> vs a year ago <Info /></em><small>Paid <strong>$68K</strong> &nbsp; To come <strong>$32K</strong></small></p>
          </div>
          <p className={p.legend}><i style={{ background: "#1c3a94" }} />Paid<i style={{ background: "#e0524d" }} />Overdue<i style={{ background: "#5c93f0" }} />To come</p>
          <div className={p.plot}>
            {["$45K", "$30K", "$15K", "$0"].map((tick) => <span key={tick} className={p.tick}>{tick}</span>)}
            <div>{MONTHS.map((month) => <span key={month}>{month === "Dec" && <em>Today</em>}<i data-due={month === "Dec" || undefined} style={{ height: `${((NET[month] ?? 0) / 45) * 100}%` }} /><small>{month}</small></span>)}</div>
          </div>
        </Card>
        <Card title="Payments" info aside={<Seg options={["Week", "Month"]} value={range} onChange={setRange} />}>
          <p className={p.weekNav}><Btn icon="left" />{range === "Week" ? "Dec 7 – 13, 2026" : "December 2026"}<Btn icon="right" /></p>
          <div className={p.flows}><p data-in><b>1</b>Coming in · payment<span>$32K</span></p><p><b>0</b>Going out · payments<span>$0</span></p></div>
          <p className={p.payment}>{CB}<span><b>Copperden Brewing</b><small>Fri, Dec 11 · Harbor Sports → Tyler Reid</small></span><b>$32K</b></p>
        </Card>
      </div>
      <Card title="Deals & commission" note="4 deals" info aside={<><Btn end="down">All statuses (4)</Btn><Btn end="down">All types (4)</Btn><Btn end="down">All brands (4)</Btn><Btn icon="download" end="down">Export</Btn></>}>
        <DropZone title="Drop a new signed contract here, or click to choose" note="It is read in through the contract workflow to create the deal. A deal’s own PDF goes on its row." />
        <Table boxed cols="1.75fr 1.15fr 1.6fr .7fr 1.1fr .9fr .9fr 1.35fr" right={[3, 4]} hide={[1, 2, 5, 7]} head={["Brand", "Type", "Term", "Value", <>Commission <Info /></>, <>Due <Info /></>, "Status", "Contract"]}
          rows={([
            [SO, "Sennet & Oak", "Mar 1, 2026 – Feb 28, 2027", "$55K", "$11,000.00", "Paid", "—", "Active"],
            [CB, "Copperden Brewing", "Nov 15, 2026 – Nov 15, 2027", "$40K", "$8,000.00", "Unpaid", "Dec 11, 2026", "Active"],
            [KS, "Kelloway Sports Drink", "Apr 15, 2026 – Apr 15, 2027", "$30K", "$6,000.00", "Paid", "—", "Active"],
            [LB, "Lumbrae Bank", "Nov 12, 2024 – Nov 12, 2025", "$25K", "$5,000.00", "Paid", "—", "Completed"],
          ] as const).map(([tile, brand, term, value, fee, paid, due, status]) => [
            <span key="b" className={p.brand}>{tile}<b>{brand}</b></span>, "Brand Endorsement", term, <b key="v">{value}</b>,
            <span key="c" className={p.fee}><b>{fee}</b><small>20.0% · <i data-tone={paid === "Unpaid" ? "warn" : undefined}>{paid}</i></small></span>, due,
            status === "Active" ? <b key="s">Active</b> : status, <span key="d" className={p.dropPdf}><Icon name="cloud" />Drop PDF, or click</span>,
          ])} />
        <p className={p.totals}>Commission total <b>$30K</b> Collected <b>$22K</b> Outstanding <b>$8K</b><Btn>Commission to collect</Btn></p>
        <small className={p.eyebrow}>Active exclusivities <Info /></small>
        <p className={p.copy}>No category is locked by a signed contract.</p>
      </Card>
    </>
  );
}

/* ---------- Schedule ---------- */

type Event = { day: number; kind: string; title: string; hour?: number; time?: string };
const EVENTS: Event[] = [
  { day: 5, kind: "away", title: "@ Northgate", hour: 15, time: "3 PM" },
  { day: 9, kind: "deliverable", title: "Sennet & Oak fitting", hour: 11, time: "11 AM" },
  { day: 11, kind: "pay", title: "Copperden Brewing payment" },
  { day: 13, kind: "home", title: "vs Port Royal", hour: 16, time: "4 PM" },
  { day: 16, kind: "deliverable", title: "Campaign shoot", hour: 10, time: "10 AM" },
  { day: 19, kind: "away", title: "@ Kingsway United", hour: 15, time: "3 PM" },
  { day: 22, kind: "other", title: "Youth clinic", hour: 13, time: "1 PM" },
  { day: 26, kind: "home", title: "vs Lakeside", hour: 17, time: "5 PM" },
];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const TODAY = 11;
const Chip = ({ event }: { event: Event }) => <em className={p.event} data-kind={event.kind}><small>{event.time}</small> {event.title}</em>;

function Schedule() {
  const [mode, setMode] = useState("Month");
  const days = mode === "Day" ? [TODAY] : [7, 8, 9, 10, 11, 12, 13];
  return (
    <>
      <div className={p.bar}>
        <Icon name="panel" />
        <span className={p.todayNav}><Icon name="left" /><i>Today</i><Icon name="right" /></span>
        <Seg options={["Day", "Week", "Month", "Agenda"]} value={mode} onChange={setMode} />
        <b className={p.barTitle}>{mode === "Month" ? "December 2026" : mode === "Day" ? "Fri, Dec 11, 2026" : "Dec 7 – 13, 2026"}</b>
        <Btn icon="calendar">New event</Btn>
        <span className={p.barEnd}><Btn icon="panel">Upcoming</Btn><Btn icon="upload">Import</Btn><Btn icon="download">Export</Btn><Btn icon="rss">Subscribe</Btn></span>
      </div>
      {mode === "Month" && (
        <div className={p.month}>
          {DAYS.map((day) => <span key={day}>{day}</span>)}
          {/* December 1, 2026 is a Tuesday: the grid starts on November 30 and runs to January 3. */}
          {Array.from({ length: 35 }, (_, i) => (
            <div key={i} data-out={i < 1 || i > 31 || undefined} data-today={i === TODAY || undefined}>
              <b>{i < 1 ? 30 : i > 31 ? i - 31 : i}</b>
              {EVENTS.filter((event) => event.day === i).map((event) => <Chip key={event.title} event={event} />)}
            </div>
          ))}
        </div>
      )}
      {mode === "Agenda" && (
        <div className={p.agenda}>
          {days.map((day, i) => {
            const events = EVENTS.filter((event) => event.day === day);
            return <div key={day} data-today={day === TODAY || undefined}><p>{DAYS[i]} <b>{day}</b></p>{events.length ? events.map((event) => <Chip key={event.title} event={event} />) : <span>Nothing scheduled</span>}</div>;
          })}
        </div>
      )}
      {(mode === "Week" || mode === "Day") && (
        <div className={p.week} style={{ gridTemplateColumns: `calc(var(--u) * 58) repeat(${days.length}, minmax(0, 1fr))` }}>
          <p />{days.map((day) => <p key={day} data-today={day === TODAY || undefined}>{DAYS[day - 7]} <b>{day}</b></p>)}
          <small>All day</small>{days.map((day) => <div key={day} data-allday>{EVENTS.filter((event) => event.day === day && !event.hour).map((event) => <Chip key={event.title} event={event} />)}</div>)}
          <div className={p.hours}>{Array.from({ length: 12 }, (_, i) => <small key={i}>{((i + 8) % 12) + 1} {i + 9 < 12 ? "AM" : "PM"}</small>)}</div>
          {days.map((day) => (
            <div key={day} className={p.dayCol} data-today={day === TODAY || undefined}>
              {EVENTS.filter((event) => event.day === day && event.hour).map((event) => <span key={event.title} style={{ top: `calc(var(--u) * ${(event.hour! - 8) * 50})` }}><Chip event={event} /></span>)}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

/* ---------- Socials ---------- */

const CONTENT: [img: string, date: string, text: string, likes: number, comments: number][] = [
  ["plates", "Nov 16, 2026, 01:00 PM", "Back to work this morning.", 0.8, 0.9],
  ["pitch", "Nov 12, 2026, 01:00 PM", "Thank you for the support tonight!", 1, 1.2],
  ["duffel", "Nov 08, 2026, 01:00 PM", "Behind the scenes at the shoot.", 1.2, 1.5],
  ["kitchen", "Nov 04, 2026, 01:00 PM", "Recovery day essentials.", 1.4, 0.6],
  ["gym", "Oct 31, 2026, 02:00 PM", "New season, same hunger.", 0.6, 0.9],
  ["walkway", "Oct 27, 2026, 02:00 PM", "Game day. Let’s go.", 0.8, 1.2],
];
const SPONSORED = [["trainers", "Oct 25, 2026", "Stridemark Running"], ["fruit", "Oct 08, 2026", "Pell Harbor Water"], ["bag", "Sep 21, 2026", "Northpeak Outfitters"], ["walkway", "Sep 04, 2026", "Marrowind Coffee"]];
type Platform = { icon: IconName; followers: string; rate: string; likes: number; comments: number; stats: string[]; change: [string, string]; likeTicks: string[] };
const PLATFORMS: Record<string, Platform> = {
  Instagram: { icon: "instagram", followers: "188K", rate: "5.40%", likes: 9.8, comments: 310, stats: ["188K", "5.40%", "9.8K", "310", "121K", "158K", "90%"], change: ["+2.2%", "+31.4%"], likeTicks: ["12.0K", "9.0K", "6.0K", "3.0K", "0"] },
  TikTok: { icon: "tiktok", followers: "412K", rate: "6.80%", likes: 18.6, comments: 640, stats: ["412K", "6.80%", "18.6K", "640", "301K", "355K", "92%"], change: ["+3.1%", "+44.8%"], likeTicks: ["20.0K", "15.0K", "10.0K", "5.0K", "0"] },
};
const FOLLOWER_BARS = [97, 94, 91, 88, 86, 83, 81, 78, 76, 74, 72];
const LIKE_BARS = [64, 67, 70, 72, 75, 78, 81, 84, 87, 90, 93];
const AGES: [string, number, string, number][] = [["13-17", 5, "#00156b", 60], ["18-24", 34, "#1c3a94", 59], ["25-34", 36, "#0049f5", 57], ["35-44", 17, "#5c93f0", 58], ["45-64", 8, "#a5c6f8", 61]];
const donut = (parts: [number, string][]) => {
  const stops = parts.map(([value, color], i) => {
    const from = parts.slice(0, i).reduce((sum, [v]) => sum + v, 0);
    return `${color} ${from}% ${from + value}%`;
  });
  return { background: `conic-gradient(${stops.join(", ")})` };
};

const GrowthChart = ({ title, note, change, ticks, bars }: { title: string; note: string; change: [string, string]; ticks: string[]; bars: number[] }) => (
  <div>
    <p className={p.growthHead}><b>{title}</b><em>↗ {change[0]} last month</em><em>↗ {change[1]} since Nov 2025</em></p>
    <small>{note}</small>
    <div className={p.growth}>
      <div>{ticks.map((tick) => <small key={tick}>{tick}</small>)}</div>
      <div>{bars.map((bar, i) => <span key={i}><i style={{ height: `${bar}%` }} />{i % 2 === 0 && <small>{["Dec 2025", "Feb 2026", "Apr 2026", "Jun 2026", "Aug 2026", "Oct 2026"][i / 2]}</small>}</span>)}</div>
    </div>
  </div>
);
const Share = ({ label, value, color, dot }: { label: string; value: number; color?: string; dot?: boolean }) => (
  <div className={p.share}><p>{dot && <i style={{ background: color }} />}{label}<b>{value.toFixed(1)}%</b></p><Meter value={value} color={color} /></div>
);

function PlatformPage({ name }: { name: string }) {
  const data = PLATFORMS[name];
  const [place, setPlace] = useState("Countries");
  const places: [string, number][] = place === "Countries" ? [["Canada", 46], ["United States", 27], ["United Kingdom", 9], ["Brazil", 6], ["Germany", 4]] : [["Harbor City", 21], ["Toronto", 12], ["Vancouver", 8], ["New York", 6], ["London", 4]];
  return (
    <>
      <Card>
        <div className={p.account}><Face size="md" /><div><b>Tyler Reid <Icon name="verified" /></b><span>@tylerreid17</span><span>Soccer · Harbor City FC · Partnerships via Harbor Sports</span></div><span className={p.barEnd}><small>Updated Dec 9</small><Btn icon="link">Manage links</Btn><Trash /></span></div>
        <p className={p.accountFacts}>Age <b>25-34</b> Language <b>en</b> Gender <b>Male</b> Account <b>Creator</b></p>
      </Card>
      <div className={p.strip}>{["Followers", "Engagement rate", "Avg likes", "Avg comments", "Avg views", "Avg reel views", "Sponsored perf."].map((label, i) => <p key={label}><span>{label}{i === 6 && <Info />}</span><b>{data.stats[i]}</b></p>)}</div>
      <Card title="Growth" big>
        <div className={p.growths}>
          <GrowthChart title="Followers Growth" note="Month-over-month change in followers" change={data.change} ticks={["+4.4%", "+3.3%", "+2.2%", "+1.1%", "0%"]} bars={name === "TikTok" ? FOLLOWER_BARS : FOLLOWER_BARS.map((bar) => bar * 0.7)} />
          <GrowthChart title="Likes Growth" note="Monthly trend of average likes per post" change={data.change} ticks={data.likeTicks} bars={LIKE_BARS.map((bar) => bar * (name === "TikTok" ? 1 : 0.88))} />
        </div>
      </Card>
      <Card title="Top Content" big aside={<><Icon name="left" /><Icon name="right" /></>}>
        <div className={p.content}>{CONTENT.map(([img, date, text, likes, comments]) => (
          <div key={img}><p>{date}<Icon name={data.icon} /></p><Image src={`/hero/demo/kit/${img}.jpg`} alt="" width={240} height={240} /><span>{text}</span><p><Icon name="heart" />{(data.likes * likes).toFixed(1)}K<Icon name="comment" />{Math.round(data.comments * comments)}</p></div>
        ))}</div>
      </Card>
      <Card title="Sponsored posts" big aside={<Btn icon="plus">Add sponsored post</Btn>}>
        {name === "Instagram" ? (
          <>
            <small className={p.detected}>4 detected <i>sorted newest first</i></small>
            <div className={p.sponsored}>{SPONSORED.map(([img, date, brand]) => (
              <div key={brand}><em>{date}, 01:00 PM</em><Image src={`/hero/demo/kit/${img}.jpg`} alt="" width={240} height={240} /><span>Proud to partner with {brand} this season. #ad</span><p><Icon name="heart" />8.8K<Icon name="comment" />290<Icon name="eye" />121K</p></div>
            ))}</div>
          </>
        ) : (
          <div className={p.blank}><Icon name="spark" /><b>No sponsored posts detected</b><span>No paid partnerships were found for this profile, and none of its top posts disclose one (#ad, #sponsored, paid partnership). Add one you know about.</span></div>
        )}
      </Card>
      <div className={p.pair}>
        <Card title="Gender Distribution" big>
          <div className={p.donutRow}><i className={p.donut} style={donut([[58, "#00156b"], [40, "#5c93f0"], [2, "#58637e"]])} /><div><Share dot label="male" value={58} color="#00156b" /><Share dot label="female" value={40} color="#5c93f0" /><Share dot label="Other / Undefined" value={2} color="#58637e" /></div></div>
        </Card>
        <Card title="Audience Location" big aside={<Seg options={["Countries", "Cities"]} value={place} onChange={setPlace} />}>{places.map(([label, value]) => <Share key={label} label={label} value={value} />)}</Card>
      </div>
      <Card title="Age Breakdown" big>
        <small className={p.eyebrow}>Age distribution</small>
        <div className={p.donutRow}><i className={p.donut} style={donut(AGES.map(([, value, color]) => [value, color]))} /><div>{AGES.map(([label, value, color]) => <Share key={label} dot label={label} value={value} color={color} />)}</div></div>
        <small className={p.eyebrow}>Gender split within age group</small>
        <div className={p.ages}>{AGES.map(([label, , , male]) => <div key={label}><small>{label}</small><Share dot label="Male" value={male} color="#00156b" /><Share dot label="Female" value={100 - male} color="#5c93f0" /></div>)}</div>
      </Card>
      <Card title="Audience Interests" big><small className={p.detected}>Topics the audience posts about</small>{([["Sports", 64], ["Fitness", 41], ["Music", 27], ["Travel", 19]] as const).map(([label, value]) => <Share key={label} label={label} value={value} />)}</Card>
      <Card title="Brand Affinity" big><small className={p.detected}>Brands this audience has the highest affinity toward, strongest first</small><p className={p.saveAs}><i>Sportswear</i><i>Energy drinks</i><i>Gaming</i></p></Card>
    </>
  );
}

function Socials() {
  const [platform, setPlatform] = useState("Overview");
  return (
    <>
      <div className={p.bar}><Seg options={[["Overview", "grid"], ["Instagram", "instagram"], ["TikTok", "tiktok"]]} value={platform} onChange={setPlatform} /></div>
      {platform !== "Overview" ? <PlatformPage key={platform} name={platform} /> : (
        <>
          <Card><div className={p.total}><p><span>Total reach <Info /></span><b>600K</b><span>2 profiles on 2 platforms</span></p><Btn icon="link">Manage links</Btn></div></Card>
          <div className={p.profiles}>{Object.entries(PLATFORMS).map(([name, data]) => (
            <button key={name} type="button" className={p.card} onClick={() => setPlatform(name)}>
              <span className={p.platform}><Icon name={data.icon} />{name}<Icon name="right" /></span>
              <span className={p.handle}><Face size="sm" /><span><b>Tyler Reid <Icon name="verified" /></b>@tylerreid17</span></span>
              <span className={p.duo}><span>Followers<b>{data.followers}</b></span><span>Engagement<b>{data.rate}</b></span></span>
              <span className={p.updated}>Updated Dec 9</span>
            </button>
          ))}</div>
        </>
      )}
    </>
  );
}

/* ---------- Outreach ---------- */
// Set before the story: the Northstar deal doesn't exist yet and the kit is still a draft.

const Outreach = ({ open }: { open: OpenView }) => (
  <div className={p.outreach}>
    <div>
      <div className={p.counts}>{([["Open opportunities", "2"], ["Follow-ups due", "1", true], ["Live kits", "0"], ["Kit shares", "0", true], ["Valuations", "0"]] as const).map(([label, value, info]) => <p key={label}><span>{label}{info && <> <Info /></>}</span><b>{value}</b></p>)}</div>
      <Card title="Media kits" note="1" info aside={<Btn icon="plus">Add kit</Btn>} flush>
        <p className={p.chips}><Btn icon="sort">Sort <small>Recently updated</small></Btn>{([["Live", 0], ["Draft", 1], ["Expired", 0], ["Link removed", 0]] as const).map(([name, count]) => <Btn key={name}>{name} <small>{count}</small></Btn>)}</p>
        <div className={p.kitRow}><b>Sponsor kit</b><Icon name="edit" /><small>Draft</small><span><Btn>Pitch</Btn><Btn onClick={() => open(STORY_KIT)}>Edit</Btn><Btn icon="copy" /><Btn icon="unlink" /><Btn icon="trash" /></span></div>
        <header className={p.cardHead} data-line><b>Valuations</b><small>0</small><span><Btn icon="plus">Request valuation</Btn></span></header>
        <div className={p.blank} data-boxed><Icon name="gauge" /><b>No valuations yet</b><span>An EndoEngine report prices the talent’s endorsement value, so a pitch opens with a number.</span></div>
        <header className={p.cardHead} data-line><b>Pipeline</b><small>2 open</small><span><Btn icon="plus">New opportunity</Btn></span></header>
        <small className={p.eyebrow}>Open · 2</small>
        <div className={p.lead}>{KS}<p><b>Kelloway Sports Drink</b><span>No contact logged yet</span></p><p><b>Renewal due</b><span>No value set</span></p></div>
        <div className={p.lead} data-late><Tile tone="#3f7a55">P</Tile><p><b>Pinemark Outdoor</b><span>Last contact Nov 18 · Follow-up overdue since Nov 29</span></p><p><b>New Lead</b><span>No value set</span></p></div>
        <small className={p.eyebrow}>Suggested · 1</small>
        <button type="button" className={p.lead} onClick={() => open(STORY_TAB)}><i className={p.newsTile}><Icon name="news" /></i><span><b>In the news: busier than usual</b><span>660 mentions in a day, against 33 usually · Reason for reachout: In the news</span></span></button>
      </Card>
    </div>
    <Card title="Branding" className={p.branding}>
      <p className={p.copy}>What the talent’s media kits start from. A new kit takes these images, and every kit uses these colours until it sets its own.</p>
      <small>Images</small>
      <div className={p.headshot}><div className={p.drop}><Face size="sm" /><p><b>Headshot</b><span>The kit’s portrait, and this profile’s photo.</span></p></div><small>Remove</small></div>
      <DropZone title="Add a player logo" note="A transparent PNG works best." />
      <DropZone title="Add a hero backdrop" note="A wide image behind the kit’s hero." />
      <small>JPEG, PNG or WebP, up to 5 MB.</small>
      <small>Media kit colours</small>
      {[["Primary", "Accents, links and charts", "#27529A"], ["Secondary", "The kit’s page background", "#FFFFFF"], ["Third", "Supporting accent", "#8FB8EA"]].map(([name, note, hex]) => <div key={name} className={p.colour}><i style={{ background: hex }} /><p><b>{name}</b><span>{note}</span></p><code>{hex}</code><Icon name="undo" /></div>)}
      <small data-line>Files · 0</small>
      <Files />
    </Card>
  </div>
);

/* ---------- Perks ---------- */

const PERKS = [
  ["N", "#1d2b55", "Northpeak Outfitters", "Apparel", " · Until Jan 4, 2027", "25% off outerwear and base layers", "Enter the code at checkout on the Northpeak site.", "NORTHPEAK25"],
  ["C", "#5b34c9", "Corvane Fitness", "Fitness", "", "Free Corvane gym membership", "Show your agency ID at the front desk of any Corvane club.", ""],
  ["Q", "#1f3350", "Quillon Audio", "Tech", "", "30% off headphones and speakers", "Use the code at checkout on the Quillon site.", "QUILLON30"],
];
function Perks() {
  const [kind, setKind] = useState("All");
  return (
    <>
      <div className={p.bar}><Seg options={["All", "Apparel", "Fitness", "Tech"]} value={kind} onChange={setKind} /></div>
      <div className={p.perks}>
        <div>{PERKS.filter((perk) => kind === "All" || perk[3] === kind).map(([mark, tone, brand, type, until, offer, claim, code]) => (
          <Card key={brand}>
            <p className={p.perkHead}><Tile tone={tone}>{mark}</Tile><span><b>{brand}</b>{type}{until}</span></p>
            <b>{offer}</b><p className={p.claim}><strong>How to claim:</strong> {claim}</p>
            <p className={p.code}>{code && <code>{code}<Icon name="copy" /></code>}<span>Not used</span></p>
          </Card>
        ))}</div>
        <div><Card title="Their perks"><div className={p.perkCounts}><p><b>0</b>Used</p><p><b>3</b>Available</p></div></Card><Card title="Requests"><p className={p.copy}>No requests from this talent.</p></Card></div>
      </div>
    </>
  );
}

export function Profile({ tab, open }: { tab: string; open: OpenView }) {
  const page = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (page.current) page.current.scrollTop = 0;
  }, [tab]);
  return (
    <div ref={page} className={p.page} data-scroll>
      <TalentHeader tab={tab} open={open} />
      <div key={tab} className={p.body}>
        {tab === "Home" && <Home open={open} />}
        {tab === "Talent Info" && <TalentInfo />}
        {tab === "Playing Contract" && <PlayingContract />}
        {tab === "Financials" && <Financials />}
        {tab === "Schedule" && <Schedule />}
        {tab === "Socials" && <Socials />}
        {tab === "Outreach" && <Outreach open={open} />}
        {tab === "Harbor Sports Perks" && <Perks />}
      </div>
    </div>
  );
}

