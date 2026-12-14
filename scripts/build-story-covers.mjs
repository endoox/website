// Builds the customer story covers (public/customer-stories/<slug>-card.png, 1200×675): a navy card
// with a rising chart, the agency's logo in a circle and the endo icon as a badge.
//
//   npm run stories:covers
//
// Each story needs its logo at public/customer-stories/logos/<slug>.png (transparent background).
// Add a slug to LIGHT_LOGOS if its logo is dark and needs a white circle behind it.
import { readFileSync, existsSync } from "node:fs";
import sharp from "sharp";

const W = 1200;
const H = 675;
const LIGHT_LOGOS = new Set(["peak-athletes", "cook-stark-management"]);

const source = readFileSync("lib/customer-stories.ts", "utf8");
const slugs = [...source.matchAll(/slug: "([^"]+)"/g)].map((match) => match[1]);

// A small seeded random, so each story always gets the same chart.
function random(seed) {
  let h = 2166136261;
  for (const char of seed) h = Math.imul(h ^ char.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

// A line that climbs from the lower left to the upper right, with a few small dips.
function chartPoints(slug) {
  const next = random(slug);
  const steps = 8;
  const start = 520 + next() * 30;
  const end = 150 + next() * 90;
  const points = [];
  for (let i = 0; i <= steps; i += 1) {
    const x = (W / steps) * i;
    const base = start + (end - start) * (i / steps);
    const wobble = i === 0 || i === steps ? 0 : (next() - 0.5) * 46;
    points.push([Math.round(x), Math.round(base + wobble)]);
  }
  return points;
}

function background(slug) {
  const points = chartPoints(slug);
  const line = points.map(([x, y]) => `${x},${y}`).join(" ");
  const [endX, endY] = points.at(-1);
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#ffffff" fill-opacity=".05"/></pattern>
    <linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2445"/><stop offset="1" stop-color="#111729"/></linearGradient>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="18" stdDeviation="22" flood-color="#000" flood-opacity=".55"/></filter>
  </defs>
  <rect width="${W}" height="${H}" fill="#0a0c11"/>
  <rect width="${W}" height="${H}" fill="url(#dots)"/>
  <polygon points="0,${H} ${line} ${W},${H}" fill="url(#area)"/>
  <polyline points="${line}" fill="none" stroke="#4b6fd1" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="${endX - 8}" cy="${endY}" r="9" fill="#7f9ef0"/>
  <text x="52" y="66" fill="#8fa6e8" fill-opacity=".85" font-family="Menlo, 'SF Mono', monospace" font-size="19" font-weight="700" letter-spacing="3.5">CUSTOMER STORY</text>
  <circle cx="600" cy="330" r="128" fill="${LIGHT_LOGOS.has(slug) ? "#ffffff" : "#1c1e26"}" stroke="#ffffff" stroke-opacity=".06" stroke-width="2" filter="url(#shadow)"/>
  <rect x="644" y="372" width="104" height="104" rx="28" fill="#0a0c11"/>
  <rect x="652" y="380" width="88" height="88" rx="22" fill="#ffffff"/>
</svg>`);
}

async function build(slug) {
  const logoPath = `public/customer-stories/logos/${slug}.png`;
  if (!existsSync(logoPath)) {
    console.warn(`Skipped ${slug}: no logo at ${logoPath}`);
    return;
  }
  // The logo fits a 116×116 box in the middle of the circle; wide wordmarks get more width.
  const { width, height } = await sharp(logoPath).metadata();
  const box = width / height > 2 ? { width: 180, height: 72 } : { width: 116, height: 116 };
  const logo = await sharp(logoPath).resize({ ...box, fit: "inside" }).png().toBuffer();
  const logoSize = await sharp(logo).metadata();
  const icon = await sharp("public/brand/endo-app-icon.png").resize(58, 58).png().toBuffer();

  const out = `public/customer-stories/${slug}-card.png`;
  await sharp(background(slug))
    .composite([
      { input: logo, left: Math.round(596 - logoSize.width / 2), top: Math.round(324 - logoSize.height / 2) },
      { input: icon, left: 667, top: 395 },
    ])
    .png()
    .toFile(out);
  console.log(`Built ${out}`);
}

for (const slug of slugs) await build(slug);
