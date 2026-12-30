import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AdTracking } from "./ad-tracking";
import { BookingWidget } from "./booking-widget";
import { CookieConsent } from "./cookie-consent";
import { LINKEDIN_ADS_ENABLED } from "@/lib/linkedin";
import { JsonLd, ORGANIZATION } from "./structured-data";
import { shareMetadata } from "@/lib/share-metadata";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "endo · The software behind the modern sports agency";
const description =
  "endo is the software behind modern sports agencies: endorsement deal valuations, plus one place to run the whole agency, from contracts and payments to deliverables and the roster.";

// Site-wide defaults; pages override title and description. metadataBase makes relative URLs absolute
// for search engines and link previews.
export const metadata: Metadata = {
  metadataBase: new URL("https://www.endodeals.com"),
  title,
  description,
  alternates: { canonical: "./" },
  ...shareMetadata(title, description),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <JsonLd data={ORGANIZATION} />
        {children}
        <BookingWidget />
        {LINKEDIN_ADS_ENABLED && <CookieConsent />}
        {/* Ad tracking; production only, so local dev visits stay out of the data. */}
        {LINKEDIN_ADS_ENABLED && process.env.NODE_ENV === "production" && <AdTracking />}
      </body>
    </html>
  );
}
