# endo partners

The partner hub at **endodeals.com/partners**: a code-gated page with everything a partner needs to talk about endo and introduce an agency. It's part of the main site's Next.js app, so it deploys with the site, uses the same domain and fonts, and needs no second project. It isn't linked from the main site, isn't in the sitemap, and tells search engines not to index it.

| What | Where |
| --- | --- |
| Copy, links, codes, intro template, FAQ, contacts | `content/partners.ts` |
| Logo, icon and one-pager PDF | `public/resources/` |
| Customer logos and testimonials (shared with the home page) | `lib/proof.ts` |
| Press links (shared with the press page) | `lib/press.ts` |
| Layout and styles | `app/partners/` |
| One-pager PDF builder | `scripts/build-one-pager-pdf.mjs` |

## The gate is cosmetic

Partner codes ship in the page's code, so anyone who looks can find them. The gate makes the hub feel private, but it doesn't protect anything. Never put anything sensitive in the hub: no pricing, and nothing about a specific partner (their earnings, payouts or deals). The program's general terms, like "up to 25% of the first year" and "first month free", are fine.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000/partners.

## Add or remove partner codes

Edit `PARTNER_CODES` in `content/partners.ts`:

```ts
export const PARTNER_CODES = [
  { code: "endopartner", partnerName: "" },
  { code: "thomas-2026", partnerName: "Thomas" },
];
```

- Codes aren't case-sensitive.
- With a `partnerName`, the hub greets "Welcome, Thomas". Leave it blank for a shared code, and the greeting is "Welcome to endo partners".
- A partner's code is remembered in their browser, so they skip the gate next time. Removing a code signs them out on their next visit. There's also a "Sign out of the partner hub" link at the bottom of the page.

## Edit the copy

Everything on the page is in `content/partners.ts`, in the order it appears:

- **`DEMO_VIDEO_URL`** and **`DEMO_VIDEO_RATIO`**: the demo video, as a Loom share link (`loom.com/share/…`) or any YouTube link, its shape (width ÷ height), and **`DEMO_VIDEO_CROP`**, which trims the meeting window around the endo app (set it to all zeros for a video that needs no crop). Until a link is set, the hub shows a "Demo video coming soon" frame. The player only loads when someone presses play.
- **`DRIVE_URL`**: your Google Drive folder. The "Open the Google Drive" buttons appear once it's set.
- **`ENTRY`** and **`HUB`**: the gate's headline and line, and the hub's intro.
- **`KEY_POINTS`**: the key point cards (also the one-pager's "What endo does" list).
- **`ONE_PAGER`**: the one-page summary. Its feature list reuses the key point titles, and `featuredIn` picks the press article it shows (Sports Business Journal). After changing it, rebuild the PDF (below).
- **`INTRO_STEPS`**, **`INTRO_TEMPLATE`**, **`INTRO_TEXT`**, **`INTRO_SUBJECT`**: how to make an intro. "Open in email" starts an email with that subject and template, copying Mike.
- **`PRESS_ORDER`**: the order of the press cards, by outlet name.
- **`FAQ`** and **`CONTACTS`**.

Customer logos and testimonials come from `lib/proof.ts`, and press from `lib/press.ts`, the same lists the main site uses. A change there shows up on both.

Rules for the hub: write endo in lowercase, only use wording and facts that are public on endodeals.com, and never add pricing. If pricing comes up, the answer is "Pricing depends on the agency's size and needs. Mike will walk them through it on the first call."

## Rebuild the one-pager PDF

The TL;DR's "Download one-pager" and the One-pager section's "Download PDF" both serve `public/resources/endo-one-pager.pdf`. It's printed from http://localhost:3000/partners/one-pager by your local Chrome, so it doesn't update on its own. After changing the one-pager's copy, logos or press:

```bash
npm run dev
```

Then, in a second terminal:

```bash
npm run partners:pdf
```

Check the PDF is still one page, then commit it.

## Swap files

The hub's logo (`endo-logo-full-colour.png`) and the icon on the endo contact card (`endo-icon.png`) live in `public/resources/`. Replace a file with a new one under the same name and the same proportions, then rebuild the one-pager PDF if the logo changed.

## Deploy

The hub deploys with the main site: merge to `main` and it goes out with the next deploy.

The hub loads no tracking: the booking button on the rest of the site is switched off on `/partners`, and so is the LinkedIn Insight Tag whenever it is enabled (`lib/linkedin.ts`).
