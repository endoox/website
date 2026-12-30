// The visitor's choice on advertising cookies (the LinkedIn Insight Tag, app/ad-tracking.tsx).
// Nothing loads until they accept. Remembered in this browser only.
export type Consent = "granted" | "denied";
// "pending" on the server and until hydration; "unset" when they haven't chosen yet.
export type ConsentState = Consent | "unset" | "pending";

const KEY = "endo-ad-cookies";
const listeners = new Set<() => void>();
// Holds the choice for this page load when storage is unavailable (private mode, blocked site data).
let fallback: Consent | undefined;
let settingsOpen = false;

const notify = () => listeners.forEach((listener) => listener());

export function subscribeConsent(listener: () => void) {
  listeners.add(listener);
  // Keeps other open tabs in step.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function readConsent(): ConsentState {
  try {
    const stored = localStorage.getItem(KEY);
    if (stored === "granted" || stored === "denied") return stored;
  } catch {
    // Fall through to the in-memory choice.
  }
  return fallback ?? "unset";
}

export const readSettingsOpen = () => settingsOpen;

export function setSettingsOpen(open: boolean) {
  settingsOpen = open;
  notify();
}

export function saveConsent(choice: Consent) {
  const withdrawn = readConsent() === "granted" && choice === "denied";
  fallback = choice;
  settingsOpen = false;
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // The in-memory choice still applies to this page load.
  }
  if (withdrawn) {
    clearLinkedInCookies();
    // The tag can't be unloaded once it's running, so start the page again without it.
    window.location.reload();
    return;
  }
  notify();
}

// The cookies the tag sets on our own domain. Those on linkedin.com are out of our reach.
function clearLinkedInCookies() {
  const { hostname } = window.location;
  const domains = ["", hostname, hostname.replace(/^www\./, "")];
  for (const name of ["li_fat_id", "li_giant", "ln_or"]) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain && `; domain=${domain}`}`;
    }
  }
}
