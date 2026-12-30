"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { readConsent, readSettingsOpen, saveConsent, setSettingsOpen, subscribeConsent, type ConsentState } from "@/lib/consent";
import styles from "./cookie-consent.module.css";

export const useConsent = () => useSyncExternalStore<ConsentState>(subscribeConsent, readConsent, () => "pending");

// Asks before any advertising cookies are set. Shown until the visitor chooses, and again from
// "Cookie settings" in the footer. The partner hub (app/partners) runs no tracking, so it doesn't ask.
export function CookieConsent() {
  const pathname = usePathname();
  const consent = useConsent();
  const settingsOpen = useSyncExternalStore(subscribeConsent, readSettingsOpen, () => false);
  const ref = useRef<HTMLElement>(null);

  // Opened from the footer, so move focus here; on a first visit it stays where it is.
  useEffect(() => {
    if (settingsOpen) ref.current?.focus();
  }, [settingsOpen]);

  if (pathname.startsWith("/partners") || !(consent === "unset" || settingsOpen)) return null;

  return (
    <section ref={ref} className={styles.banner} aria-labelledby="cookie-consent-title" tabIndex={-1}>
      <h2 id="cookie-consent-title">Advertising cookies</h2>
      <p>
        We’d like to use LinkedIn cookies to measure our ads and show you endo ads on LinkedIn. They stay off unless you accept. <Link href="/privacy#advertising-cookies">Privacy policy</Link>
      </p>
      {settingsOpen && consent !== "unset" && <p>They’re currently {consent === "granted" ? "on" : "off"}.</p>}
      {/* Same weight on purpose: declining has to be as easy as accepting. */}
      <div className={styles.actions}>
        <button type="button" onClick={() => saveConsent("denied")}>Decline</button>
        <button type="button" onClick={() => saveConsent("granted")}>Accept</button>
      </div>
    </section>
  );
}

export function CookieSettingsButton() {
  return <button type="button" onClick={() => setSettingsOpen(true)}>Cookie settings</button>;
}
