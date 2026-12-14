// Everything on the endo partners hub (app/partners) that you'd want to edit: partner codes, links,
// copy, the intro template and the contact cards. Layout lives in app/partners; see content/README.md.
// Only use wording and facts that are already public on endodeals.com, and never add pricing.

// ---------- Access ----------
// Anyone with a code can open the hub. The gate is cosmetic: codes ship in the page's code, so nothing
// private belongs behind it. Leave partnerName blank for a shared code; the greeting then says
// "Welcome to endo partners" instead of "Welcome, Thomas".
export const PARTNER_CODES: { code: string; partnerName: string }[] = [
  { code: "endopartner", partnerName: "" },
];

// ---------- Links ----------
// The demo video, as a Loom share link (loom.com/share/…) or any YouTube link. Leave blank to show a
// "coming soon" frame in its place.
export const DEMO_VIDEO_URL = "https://www.loom.com/share/55667ee808df4d9a9bb2d7c6b0f2efa5";
// The video's shape, width ÷ height, so the frame fits it with no black bars. Loom's embed code gives
// it as padding-bottom: 50.729% (1 ÷ 0.50729 ≈ 1.97). A standard 16:9 video is 16 / 9.
export const DEMO_VIDEO_RATIO = 1 / 0.5072916666666667;
// Crops the video to the endo app, hiding the meeting window around it: how much to cut from each
// side, as a percent of the video's width (left, right) or height (top, bottom). Set all to 0 for none.
// Keep bottom at 10.5 or less, or Loom's playback bar (play, skip, speed, fullscreen) gets cut off.
export const DEMO_VIDEO_CROP = { top: 0, right: 0, bottom: 0, left: 0 };
// A Google Drive folder with the full partner material. Leave blank to hide the Drive buttons.
export const DRIVE_URL = "";
// endo's company page, linked under the contact cards.
export const COMPANY_LINKEDIN = "https://www.linkedin.com/company/endodeals";

// ---------- Entry ----------
export const ENTRY = {
  title: "Welcome to endo partners",
  line: "We've been lucky: so many of you have been helping us grow without being paid for it. We think that should change.",
  // Called out on its own under the line.
  offer: "Earn up to 25% of the first year's revenue from every agency you bring to endo, and they get their first month free.",
};

// ---------- Hub ----------
export const HUB = {
  intro: "Everything you need to talk about endo and introduce an agency: the demo, the story and how to make the intro.",
};

// The key point cards, in plain agent language. The supporting lines come from the site.
export const KEY_POINTS = [
  { title: "Value every endorsement deal so you can get fair market value for your clients quickly.", body: "Score the talent, price the deal and show the brand why it fits." },
  { title: "Every payment, deliverable, and bonus in one place, flagged before anything expires.", body: "endo turns contracts into payment schedules and deliverables in seconds." },
  { title: "Know exactly what is paid, pending, and overdue.", body: "endo flags every payment that is due, right on the roster." },
  { title: "Every talent gets a profile, so they always have transparency.", body: "Talent can log into their own profile to see their deals, pipeline and payments." },
] as const;

// Press cards in the Proof section, in this order, by outlet name as written in lib/press.ts.
// Outlets not listed here follow, newest first.
export const PRESS_ORDER = ["Sports Business Journal", "BetaKit", "PressBeta", "Dealroom", "Morrissette Entrepreneurship"] as const;

// The one-pager as a PDF in public/resources. Rebuild it after changing ONE_PAGER: run `npm run dev`,
// then `npm run partners:pdf` (see content/README.md).
export const ONE_PAGER_PDF = "endo-one-pager.pdf";

// The one-pager: a printable summary built from the website copy.
export const ONE_PAGER = {
  headline: "The software behind modern sports agencies.",
  subhead: "Never miss a payment or deliverable, price every deal right, and get more time to do what you do best.",
  about: "endo is the software behind modern sports agencies. We give agents the tools to run their whole business, and the numbers to show what their talent is really worth.",
  // The headline numbers.
  stats: [
    { value: "$15.5M+", label: "in endorsement deals managed on endo" },
    { value: "48", label: "leagues represented across our partner agencies" },
    { value: "10–15", label: "hours saved per week using endo" },
  ],
  quote: {
    text: "Instead of going into brand conversations with assumptions, we now have credible data to support our pricing. It gives us real leverage.",
    name: "Tyler Wagner",
    role: "Director of Marketing · Roy Sports Group",
  },
  // The press article to feature, by outlet name as written in lib/press.ts.
  featuredIn: "Sports Business Journal",
  contact: "Michael Boushy, Co-founder & CEO · mike@endodeals.com",
} as const;

// ---------- How to make an intro ----------
export const INTRO_STEPS = [
  { title: "Send the agency a short intro", body: "Copy Mike on a short email, or start a group text with him and the agent. Use a template below, or put it in your own words." },
  { title: "Mike takes it from there", body: "Mike follows up with the agency and takes the first meeting." },
  { title: "Join the calls if you like", body: "You're welcome on the first call, or any call after it. Having you there can help get the agency over the finish line." },
] as const;

// The intro email. The bracketed parts are for the partner to fill in.
export const INTRO_TEMPLATE = `Hi [Name],

I want to introduce you to Michael Boushy, co-founder of endo (endodeals.com). endo helps agents manage and value endorsement deals for their athletes, and they've already helped a lot of agencies do it.

I know you mentioned [the problem they're dealing with, e.g. tracking deals and payments across spreadsheets]. That's exactly what endo solves, so I think the two of you should talk. And since I'm sending you their way, you'll get your first month free.

I've copied Mike here, or you can reach him directly at mike@endodeals.com or (647) 531-1492.

Best,
[Your name]`;

// The intro as a text, for a group text with the agent and Mike. The bracketed parts are for the
// partner to fill in.
export const INTRO_TEXT = `Hey [Name], meet Mike Boushy, co-founder of endo (endodeals.com). endo helps agents manage and value endorsement deals for their athletes, and they've already helped a lot of agencies do it. You mentioned [the problem they're dealing with], so I think you two should talk. Mike, over to you!`;

// "Open in email" starts a new email with this subject and the template, copying Mike (the first contact).
export const INTRO_SUBJECT = "Introducing endo";

// ---------- FAQ ----------
export const FAQ = [
  {
    question: "What does endo do?",
    answer: "endo is the software behind modern sports agencies. Agencies use it to run their whole business in one place (rosters, contracts, deliverables, payments and pipeline) and to value their athletes' endorsement deals with endodeals.",
  },
  {
    question: "Is agency data secure?",
    // Matches sections 4.3, 5.2, 5.3 and 12 of the terms (app/terms/page.tsx); keep the two in step.
    answer: "Yes. An agency's deals are confidential. Any data endo uses beyond running the service is aggregated and anonymized, so it can never identify an agency, an athlete or a brand. Everything is stored on secure cloud infrastructure.",
  },
  {
    question: "What does endo cost?",
    answer: "Pricing depends on the agency's size and needs. Mike will walk them through it on the first call. Agencies you introduce get their first month free.",
  },
  {
    question: "What happens after I make an intro?",
    answer: "Mike reaches out to the agency and takes the first meeting. Because he's copied on your intro, we log it to you on our end.",
  },
  {
    question: "How and when do partners get paid?",
    answer: "Partners earn up to 25% of the revenue endo collects from each agency they introduce during that agency's first year, paid quarterly. Payout dates are March 31, June 30, September 30 and December 31.",
  },
] as const;

// ---------- Contact ----------
export const CONTACTS = [
  {
    name: "Michael Boushy",
    role: "Co-founder & CEO",
    email: "mike@endodeals.com",
    linkedin: "https://www.linkedin.com/in/michaelboushy/",
    image: "/team/michael-boushy-headshot.png",
  },
  {
    name: "Jack Lavorato",
    role: "Co-founder & COO",
    email: "jack@endodeals.com",
    linkedin: "https://www.linkedin.com/in/jackalavorto/",
    image: "/team/jack-lavorato-avatar.png",
  },
] as const;
