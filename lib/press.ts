// Newest first. Drop the image in public/press/ and add an entry, e.g.
// { title: "…", date: "2026-09-12", outlet: "Sportico", href: "https://…", image: "/press/sportico.jpg" }
// The /press page and its footer link only appear once this has entries.
// Leave out `image` to show the endo logo instead. `logo` is the outlet's wordmark for the "as seen in" row
// under the homepage logos (shown greyed out); outlets without one show their name as text.
// `featured` shows an outlet in full colour. `rank` sets its place in that row (1 = first);
// unranked outlets go last, newest first.
export const PRESS: { title: string; date: string; outlet: string; href: string; image?: string; logo?: { src: string; width: number; height: number; tall?: boolean }; featured?: boolean; rank?: number }[] = [
  {
    title: "INSIDE: endo, the Software Behind Modern Sports Agencies",
    date: "2026-12-17",
    outlet: "No Huddle",
    href: "https://nohuddle.io/volume/endo",
    image: "/press/no-huddle.png",
  },
  {
    title: "How Much Is an Athlete Endorsement Actually Worth? (The Colosseum Ep. 9 with Mike Boushy)",
    date: "2026-12-03",
    outlet: "The Colosseum",
    href: "https://www.youtube.com/watch?v=nmKIse30Fy0",
    image: "/press/colosseum.jpg",
  },
  {
    title: "The software empowering modern sports agents",
    date: "2026-11-30",
    outlet: "Morrissette Entrepreneurship",
    href: "https://entrepreneurship.uwo.ca/news/2026/11/the-software-empowering-modern-sports-agents/",
    image: "/press/western-morrissette-cover.png",
    // Crest plus three lines of type: shown taller so the words stay legible.
    logo: { src: "/press/western-morrissette.png", width: 760, height: 264, tall: true },
    rank: 5,
  },
  {
    title: "Toronto Startup endo is Transforming How Sports Agencies Manage Athlete Endorsements",
    date: "2026-10-18",
    outlet: "PressBeta",
    href: "https://pressbeta.com/toronto-startup-endo-sports-agencies/",
    image: "/press/pressbeta.jpg",
    logo: { src: "/press/pressbeta-wordmark.png", width: 626, height: 132 },
    rank: 3,
  },
  {
    title: "Former The Team consultant launches Endo to streamline sports agency operations",
    date: "2026-10-09",
    outlet: "Sports Business Journal",
    href: "https://www.sportsbusinessjournal.com/Articles/2026/10/09/former-the-team-consultant-launches-endo-to-streamline-sports-agency-operations/",
    image: "/press/sbj-logo.jpg",
    logo: { src: "/press/sbj-wordmark.png", width: 2000, height: 781 },
    featured: true,
    rank: 1,
  },
  {
    title: "Athlete-founded Endo lands $573,000 to drag sports agencies out of spreadsheets",
    date: "2026-10-07",
    outlet: "Dealroom",
    href: "https://dealroom.co/news/160721-athlete-founded-endo-lands-573-000-to-drag-sports-agencies-out-of-spread/",
    logo: { src: "/press/dealroom-wordmark.png", width: 1778, height: 428 },
    rank: 4,
  },
  {
    title: "Athlete-led Endo launches with $815,000 to modernize sports agencies",
    date: "2026-10-07",
    outlet: "BetaKit",
    href: "https://betakit.com/athlete-led-endo-launches-with-815000-to-modernize-sports-agencies/",
    image: "/press/betakit.webp",
    logo: { src: "/press/betakit-wordmark.png", width: 400, height: 120 },
    rank: 2,
  },
];
