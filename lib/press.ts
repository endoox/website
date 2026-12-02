// Newest first. Drop the image in public/press/ and add an entry, e.g.
// { title: "…", date: "2026-09-12", outlet: "Sportico", href: "https://…", image: "/press/sportico.jpg" }
// The /press page and its footer link only appear once this has entries.
// Leave out `image` to show the endo logo instead.
export const PRESS: { title: string; date: string; outlet: string; href: string; image?: string }[] = [
  {
    title: "The software empowering modern sports agents",
    date: "2026-11-30",
    outlet: "Morrissette Entrepreneurship",
    href: "https://entrepreneurship.uwo.ca/news/2026/11/the-software-empowering-modern-sports-agents/",
  },
  {
    title: "Toronto Startup endo is Transforming How Sports Agencies Manage Athlete Endorsements",
    date: "2026-10-18",
    outlet: "PressBeta",
    href: "https://pressbeta.com/toronto-startup-endo-sports-agencies/",
    image: "/press/pressbeta.jpg",
  },
  {
    title: "Former The Team consultant launches Endo to streamline sports agency operations",
    date: "2026-10-09",
    outlet: "Sports Business Journal",
    href: "https://www.sportsbusinessjournal.com/Articles/2026/10/09/former-the-team-consultant-launches-endo-to-streamline-sports-agency-operations/",
    image: "/press/sbj-logo.jpg",
  },
  {
    title: "Athlete-founded Endo lands $573,000 to drag sports agencies out of spreadsheets",
    date: "2026-10-07",
    outlet: "Dealroom",
    href: "https://dealroom.co/news/160721-athlete-founded-endo-lands-573-000-to-drag-sports-agencies-out-of-spread/",
  },
  {
    title: "Athlete-led Endo launches with $815,000 to modernize sports agencies",
    date: "2026-10-07",
    outlet: "BetaKit",
    href: "https://betakit.com/athlete-led-endo-launches-with-815000-to-modernize-sports-agencies/",
    image: "/press/betakit.webp",
  },
];
