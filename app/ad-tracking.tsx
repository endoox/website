"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { LINKEDIN_PARTNER_ID } from "@/lib/linkedin";
import { useConsent } from "./cookie-consent";

// The LinkedIn Insight Tag: ad attribution and the conversions fired by trackLinkedIn (lib/linkedin.ts).
// Loads only once the visitor accepts advertising cookies (app/cookie-consent.tsx).
// The partner hub (app/partners) runs no tracking, so it's left out there.
export function AdTracking() {
  const pathname = usePathname();
  const consent = useConsent();
  if (consent !== "granted" || pathname.startsWith("/partners")) return null;
  return (
    <Script id="linkedin-insight" strategy="afterInteractive">
      {`_linkedin_partner_id = "${LINKEDIN_PARTNER_ID}";
window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
window._linkedin_data_partner_ids.push(_linkedin_partner_id);
(function(l) {
if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
window.lintrk.q=[]}
var s = document.getElementsByTagName("script")[0];
var b = document.createElement("script");
b.type = "text/javascript";b.async = true;
b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
s.parentNode.insertBefore(b, s);})(window.lintrk);`}
    </Script>
  );
}
