import type { ReactNode } from "react";
import p from "./hero-profile.module.css";

// Small copies of the endo app's own controls, used by the talent screens in the hero demo
// (app/hero-profile.tsx, app/hero-talent-pages.tsx, app/hero-earned-media.tsx).

/** Opens a view in the demo: "roster", "kits", "social", a profile tab by name, or a story (below). */
export type OpenView = (view: string) => void;
export const STORY_TAB = "Earned Media";
export const STORY_KIT = "kit-editor";

const PATHS = {
  home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
  people: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 20c.5-3.3 3-5 6-5s5.5 1.7 6 5M16 4.500a3.5 3.5 0 0 1 0 6.500M18 15c1.8.6 2.8 2.3 3 5",
  briefcase: "M4 8h16v11H4zM9 8V5h6v3M8 8v11M16 8v11",
  handshake: "M3 7l4-2 5 2 5-2 4 2v8l-3 1-5 4-5-4-5-1zM12 7l-4 4 2 2 4-3 5 5",
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 12h.01",
  file: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5",
  calculator: "M5 3h14v18H5zM8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01",
  megaphone: "M4 10v4l11 4V6zM15 9a3 3 0 0 1 0 6M7 15v4h3v-3",
  help: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9.500a2.5 2.5 0 1 1 3.5 2.300c-.7.4-1 .8-1 1.700M12 16.500v.01",
  bell: "M6 17V11a6 6 0 1 1 12 0v6l1.5 1h-15zM10 21h4",
  gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 3l2 3 3.5-.5.5 3.5 3 2-2 3 .5 3.5-3.5.5-2 3-3-2-3.5.5-.5-3.5-3-2 2-3-.5-3.5 3.5-.5z",
  up: "M6 15l6-6 6 6",
  plus: "M12 5v14M5 12h14",
  down: "M6 9l6 6 6-6",
  left: "M15 6l-6 6 6 6",
  right: "M9 6l6 6-6 6",
  updown: "M8 9l4-4 4 4M8 15l4 4 4-4",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5",
  cloud: "M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1 0 9M12 20v-8M9 14.500l3-3 3 3",
  upload: "M12 16V4M8 8l4-4 4 4M4 15v5h16v-5",
  download: "M12 4v12M8 12l4 4 4-4M4 16v4h16v-4",
  filter: "M4 6h16M7 12h10M10 18h4",
  sort: "M8 5v14M5 16l3 3 3-3M16 19V5M13 8l3-3 3 3",
  layers: "M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5",
  bars: "M5 20V10M12 20V4M19 20v-7",
  info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8v.01",
  pin: "M9 4h6l-1 6 3 3H7l3-3-1-6zM12 13v7",
  dots: "M5 12h.01M12 12h.01M19 12h.01",
  link: "M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1",
  heart: "M12 20S4 15 4 9a4 4 0 0 1 8-1.500A4 4 0 0 1 20 9c0 6-8 11-8 11z",
  comment: "M4 19l1.5-4A8 8 0 1 1 9 18.500L4 19z",
  eye: "M2 12s3.6-6.5 10-6.500S22 12 22 12s-3.6 6.5-10 6.500S2 12 2 12zM12 14.500a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  out: "M7 17L17 7M9 7h8v8",
  copy: "M9 9h11v11H9zM5 15H4V4h11v1",
  check: "M5 12.500l4.5 4.500L19 7.5",
  verified: "M20 12a8 8 0 1 1-4-6.900M9 11.500l3 3 8-9",
  sliders: "M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4",
  gauge: "M4 18a9 9 0 1 1 16 0M12 14l4-5",
  news: "M4 5h13v15H6a2 2 0 0 1-2-2zM17 9h3v9a2 2 0 0 1-2 2M8 9h5M8 13h5M8 16h3",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  list: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l4 4",
  panel: "M4 4h16v16H4zM9 4v16",
  rss: "M5 19h.01M5 12a7 7 0 0 1 7 7M5 5a14 14 0 0 1 14 14",
  edit: "M4 20l1-4L16 5l3 3L8 19l-4 1z",
  lock: "M6 11h12v9H6zM9 11V8a3 3 0 0 1 6 0v3",
  unlink: "M9 15l6-6M8 11l-3 3a3.5 3.5 0 0 0 5 5l3-3M16 13l3-3a3.5 3.5 0 0 0-5-5l-3 3M4 4l16 16",
  undo: "M5 5v5h5M5.5 10a7.5 7.5 0 1 1-1 5",
  map: "M12 21s-6-6-6-11a6 6 0 1 1 12 0c0 5-6 11-6 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
  spark: "M11 4l1.8 5.200L18 11l-5.2 1.800L11 18l-1.8-5.200L4 11l5.2-1.800zM19 3v4M17 5h4M19 17v3",
  trend: "M4 16l5-5 4 3 7-8M15 6h5v5",
  pulse: "M16 4v16M4 12h12M8 8l-4 4 4 4",
  person: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-7 7-7s7 3 7 7M19 8v6M16 11h6",
  instagram: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.500v.01",
  tiktok: "M14 3v12a4 4 0 1 1-4-4M14 3c.3 3 2.5 5 5.5 5",
  youtube: "M3 6h18v12H3zM10 9.500l5 2.5-5 2.500z",
  x: "M5 4l14 16M19 4L5 20",
  reddit: "M12 20c4.4 0 8-2.7 8-6s-3.6-6-8-6-8 2.7-8 6 3.6 6 8 6zM9 13v.01M15 13v.01M9 16.500c2 1 4 1 6 0M12 8l1-4 4 1",
} as const;
export type IconName = keyof typeof PATHS;

export const Icon = ({ name, className }: { name: IconName; className?: string }) => (
  <svg className={`${p.icon} ${className ?? ""}`} viewBox="0 0 24 24" data-dots={name === "dots" || undefined} aria-hidden="true"><path d={PATHS[name]} /></svg>
);
export const Info = () => <Icon name="info" className={p.info} />;

/** A button that looks like the app's. Without onClick it's only drawn, not focusable. */
export function Btn({ icon, end, dark, bare, onClick, children, label }: { icon?: IconName; end?: IconName; dark?: boolean; bare?: boolean; onClick?: () => void; children?: ReactNode; label?: string }) {
  const inner = <>{icon && <Icon name={icon} />}{children}{end && <Icon name={end} />}</>;
  const props = { className: p.btn, "data-dark": dark || undefined, "data-bare": bare || undefined, "data-square": !children || undefined };
  return onClick ? <button type="button" aria-label={label} onClick={onClick} {...props}>{inner}</button> : <span {...props}>{inner}</span>;
}
export const LinkBtn = ({ onClick, children }: { onClick?: () => void; children: ReactNode }) =>
  onClick ? <button type="button" className={p.link} onClick={onClick}>{children}</button> : <span className={p.link}>{children}</span>;

type Option = string | [value: string, icon: IconName, count?: number];
/** The app's joined toggle buttons. Switchable when given onChange. */
export function Seg({ options, value, onChange }: { options: readonly Option[]; value: string; onChange?: (value: string) => void }) {
  return (
    <div className={p.seg}>
      {options.map((option) => {
        const [name, icon, count] = typeof option === "string" ? [option] : option;
        const inner = <>{icon && <Icon name={icon} />}{name}{count !== undefined && <em>{count}</em>}</>;
        const active = name === value || undefined;
        return onChange
          ? <button key={name} type="button" data-active={active} aria-pressed={!!active} onClick={() => onChange(name)}>{inner}</button>
          : <span key={name} data-active={active}>{inner}</span>;
      })}
    </div>
  );
}

/** Underlined tabs inside a page. */
export function SubTabs({ options, value, onChange }: { options: readonly (string | [string, number])[]; value: string; onChange: (value: string) => void }) {
  return (
    <div className={p.subTabs}>
      {options.map((option) => {
        const [name, count] = typeof option === "string" ? [option] : option;
        return <button key={name} type="button" data-active={name === value || undefined} aria-pressed={name === value} onClick={() => onChange(name)}>{name}{count !== undefined && <em>{count}</em>}</button>;
      })}
    </div>
  );
}

export const Card = ({ title, big, note, info, aside, flush, children, className }: { title?: ReactNode; big?: boolean; note?: ReactNode; info?: boolean; aside?: ReactNode; flush?: boolean; children?: ReactNode; className?: string }) => (
  <section className={`${p.card} ${className ?? ""}`} data-flush={flush || undefined}>
    {title && (
      <header className={p.cardHead} data-big={big || undefined}>
        <b>{title}</b>{note && <small>{note}</small>}{info && <Info />}
        {aside && <span>{aside}</span>}
      </header>
    )}
    {children}
  </section>
);

/** A label over a value; without a value the placeholder shows greyed, as in the app's forms. */
export const Field = ({ label, value, hint, icon, lead, note, info }: { label: string; value?: ReactNode; hint?: string; icon?: IconName; lead?: ReactNode; note?: string; info?: boolean }) => (
  <div className={p.field}>
    <span>{label}{info && <Info />}</span>
    <p data-empty={value === undefined || undefined}>{lead}<b>{value ?? hint}</b>{icon && <Icon name={icon} />}</p>
    {note && <small>{note}</small>}
  </div>
);

/** A table in the app's style. `cols` is a CSS grid template; `right` lists right-aligned columns. */
export function Table({ cols, head, rows, add, total, right = [], boxed, hide }: { cols: string; head: ReactNode[]; rows: ReactNode[][]; add?: ReactNode[]; total?: ReactNode[]; right?: number[]; boxed?: boolean; hide?: number[] }) {
  const line = (cells: ReactNode[], key: string, kind?: string) => (
    <div key={key} role="row" className={p.tr} data-kind={kind} style={{ gridTemplateColumns: cols }}>
      {cells.map((cell, i) => <div key={i} role={kind === "head" ? "columnheader" : "cell"} data-right={right.includes(i) || undefined} data-wide={hide?.includes(i) || undefined}>{cell}</div>)}
    </div>
  );
  return (
    <div className={p.table} role="table" data-boxed={boxed || undefined}>
      {line(head, "head", "head")}
      {rows.map((row, i) => line(row, `r${i}`))}
      {add && line(add, "add", "add")}
      {total && line(total, "total", "total")}
    </div>
  );
}

/** The demo teams' logos (public/demo-logos), by the initials the mockups use for them. */
export const DEMO_LOGOS: Record<string, string> = {
  HC: "/demo-logos/harbor-city-fc.svg",
  BC: "/demo-logos/bay-city-basketball.svg",
  PT: "/demo-logos/pro-tour.svg",
  DC: "/demo-logos/desert-city-hockey.svg",
};

/** The demo brands' logos (public/demo-logos/brands), by brand name. */
const BRAND_LOGO_NAMES = ["Ashgrove Insurance", "Brayfield Motors", "Copperden Brewing", "Hollisvane Foods", "Lumbrae Bank", "Marrowind Coffee", "Northstar", "Pinemark Outdoor", "Saltwell Snacks", "Sennet & Oak", "Tidecrest Apparel"];
const brandSlug = (name: string) => name.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-");
const BRAND_LOGOS = new Map(BRAND_LOGO_NAMES.flatMap((name) => {
  const src = `/demo-logos/brands/${brandSlug(name)}.svg`;
  // Also by Instagram handle, as the social tables show brands: "@copperdenbrewing".
  return [[name, src], [`@${name.toLowerCase().replace(/[^a-z0-9]/g, "").replace("and", "")}`, src], [`@${name.toLowerCase().replace(/[^a-z0-9]/g, "")}`, src]] as [string, string][];
}));
/** A brand's logo by name or Instagram handle, if the demo has one. */
export const brandLogo = (nameOrHandle: string) => BRAND_LOGOS.get(nameOrHandle);

/** A small logo image that fills its tile or badge. */
// eslint-disable-next-line @next/next/no-img-element -- tiny static SVGs; next/image adds nothing here.
export const LogoImg = ({ src }: { src: string }) => <img src={src} alt="" />;

/** Brand or team tile: the logo when there is one, otherwise initials stand in for it. */
export const Tile = ({ children, tone, round, logo: given }: { children: ReactNode; tone?: string; round?: boolean; logo?: string }) => {
  const logo = given ?? (typeof children === "string" ? DEMO_LOGOS[children] : undefined);
  if (logo) {
    return <i className={p.tile} data-round={round || undefined} data-logo><LogoImg src={logo} /></i>;
  }
  return <i className={p.tile} data-round={round || undefined} style={tone ? { background: tone } : undefined}>{children}</i>;
};
export const Meter = ({ value, color }: { value: number; color?: string }) => <i className={p.meter}><i style={{ width: `${value}%`, background: color }} /></i>;

export const DropZone = ({ title, note }: { title: string; note: string }) => (
  <div className={p.drop}><Icon name="cloud" /><p><b>{title}</b><span>{note}</span></p></div>
);

export const Pager = ({ text, pages }: { text: string; pages: string[] }) => (
  <p className={p.pager}><span>{text}</span><i><Icon name="left" /></i>{pages.map((page, i) => <i key={page} data-active={i === 0 || undefined}>{page}</i>)}<i data-edge><Icon name="right" /></i></p>
);
