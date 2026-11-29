"use client";

import { useEffect, useState } from "react";
import { bookingUrl, erpUrl } from "../lib/site";
import { conversionSendTo, GOOGLE_ADS_ID, trackingEnabled, type ConversionName } from "../lib/tracking";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const consentStorageKey = "helixium_cookie_consent";
const campaignStorageKey = "helixium_campaign_parameters";
const campaignParameters = ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
const advertisingParameters = new Set(["gclid", "gbraid", "wbraid"]);

function updateConsent(choice: "accepted" | "rejected") {
  try {
    window.localStorage.setItem(consentStorageKey, choice);
  } catch {
    // A blocked storage API should not prevent the visitor from continuing.
  }
  window.gtag?.("consent", "update", {
    ad_storage: choice === "accepted" ? "granted" : "denied",
    ad_user_data: choice === "accepted" ? "granted" : "denied",
    ad_personalization: choice === "accepted" ? "granted" : "denied",
    analytics_storage: choice === "accepted" ? "granted" : "denied"
  });
}

export function trackConversion(name: ConversionName, params: Record<string, string>) {
  if (!trackingEnabled || !window.gtag) return;

  const eventName = name === "erpTrial" ? "sign_up" : "generate_lead";
  window.gtag("event", eventName, params);

  const sendToLabel = conversionSendTo[name];
  if (GOOGLE_ADS_ID && sendToLabel) {
    window.gtag("event", "conversion", {
      send_to: `${GOOGLE_ADS_ID}/${sendToLabel}`,
      ...params
    });
  }
}

function isErpSignup(url: URL) {
  const configuredErp = new URL(erpUrl, window.location.href);
  return url.hostname === configuredErp.hostname && /^\/signup\/?$/.test(url.pathname);
}

function readCampaignParameters() {
  const values = new URLSearchParams(window.location.search);
  try {
    const stored = JSON.parse(window.sessionStorage.getItem(campaignStorageKey) || "{}") as Record<string, string>;
    for (const key of campaignParameters) {
      if (!values.has(key) && stored[key]) values.set(key, stored[key]);
    }
  } catch {
    // Session storage is optional; the current URL remains authoritative.
  }
  return values;
}

function addCampaignParameters(url: URL) {
  const current = readCampaignParameters();
  let accepted = false;
  try {
    accepted = window.localStorage.getItem(consentStorageKey) === "accepted";
  } catch {
    accepted = false;
  }
  for (const key of campaignParameters) {
    if (advertisingParameters.has(key) && !accepted) continue;
    const value = current.get(key);
    if (value && !url.searchParams.has(key)) url.searchParams.set(key, value);
  }
  return url;
}

export function TrackingInteractions() {
  useEffect(() => {
    try {
      const current = new URLSearchParams(window.location.search);
      const stored = JSON.parse(window.sessionStorage.getItem(campaignStorageKey) || "{}") as Record<string, string>;
      for (const key of campaignParameters) {
        const value = current.get(key);
        if (value) stored[key] = value;
      }
      window.sessionStorage.setItem(campaignStorageKey, JSON.stringify(stored));
    } catch {
      // Campaign retention is best effort and must not affect navigation.
    }

    const handleClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const anchor = target?.closest("a");
      if (!anchor?.href) return;

      const url = new URL(anchor.href, window.location.href);
      if (isErpSignup(url)) {
        trackConversion("erpTrial", { method: "erp_trial" });
        const decoratedUrl = addCampaignParameters(url);
        if (decoratedUrl.toString() !== anchor.href) {
          event.preventDefault();
          window.location.assign(decoratedUrl.toString());
        }
        return;
      }

      if (bookingUrl && url.href === new URL(bookingUrl, window.location.href).href) {
        trackConversion("demoBooking", { method: "demo_booking" });
        const decoratedUrl = addCampaignParameters(url);
        if (decoratedUrl.toString() !== anchor.href) {
          event.preventDefault();
          window.location.assign(decoratedUrl.toString());
        }
        return;
      }

      if (url.searchParams.get("interest") === "MatchPulse") {
        trackConversion("matchPulseDemo", { method: "matchpulse_demo", interest: "MatchPulse" });
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}

type CookieCopy = {
  title: string;
  body: string;
  accept: string;
  reject: string;
  settings: string;
  neutralNotice: string;
};

function copyForLocale(locale: string): CookieCopy {
  if (locale === "ar") {
    return {
      title: "إعدادات ملفات الارتباط",
      body: "نستخدم أدوات قياس وإعلانات اختيارية فقط بعد اختيارك.",
      accept: "السماح",
      reject: "الرفض",
      settings: "إعدادات ملفات الارتباط",
      neutralNotice: "يمكنك تغيير اختيارك في أي وقت من رابط التذييل."
    };
  }
  if (locale === "fr") {
    return {
      title: "Paramètres des cookies",
      body: "Nous utilisons des outils facultatifs de mesure et de publicité uniquement après votre choix.",
      accept: "Accepter",
      reject: "Refuser",
      settings: "Paramètres des cookies",
      neutralNotice: "Vous pouvez modifier votre choix à tout moment avec le lien du pied de page."
    };
  }
  return {
    title: "Cookie settings",
    body: "We use optional measurement and advertising tools only after you choose.",
    accept: "Accept",
    reject: "Reject",
    settings: "Cookie settings",
    neutralNotice: "You can change your choice at any time with the footer link."
  };
}

export function CookieConsent({ locale = "en" }: { locale?: string }) {
  const copy = copyForLocale(locale);
  const [choice, setChoice] = useState<"accepted" | "rejected" | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(consentStorageKey);
      if (stored === "accepted" || stored === "rejected") setChoice(stored);
    } catch {
      // The banner remains available when storage is blocked.
    }

    const reopen = () => setOpen(true);
    window.addEventListener("helixium:open-cookie-settings", reopen);
    return () => window.removeEventListener("helixium:open-cookie-settings", reopen);
  }, []);

  const choose = (nextChoice: "accepted" | "rejected") => {
    updateConsent(nextChoice);
    setChoice(nextChoice);
    setOpen(false);
  };

  if (choice && !open) return null;

  return <aside className="cookie-consent" role="dialog" aria-labelledby="cookie-consent-title" aria-describedby="cookie-consent-body">
    <div>
      <h2 id="cookie-consent-title">{copy.title}</h2>
      <p id="cookie-consent-body">{copy.body}</p>
      <p className="cookie-consent-note">{copy.neutralNotice}</p>
    </div>
    <div className="cookie-consent-actions">
      <button className="button button-secondary" type="button" onClick={() => choose("rejected")}>{copy.reject}</button>
      <button className="button button-primary" type="button" onClick={() => choose("accepted")}>{copy.accept}</button>
    </div>
  </aside>;
}

export function CookieSettingsButton({ locale = "en" }: { locale?: string }) {
  const copy = copyForLocale(locale);
  return <button
    className="footer-cookie-settings"
    type="button"
    onClick={() => window.dispatchEvent(new Event("helixium:open-cookie-settings"))}
  >
    {copy.settings}
  </button>;
}
