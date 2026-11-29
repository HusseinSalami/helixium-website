import Script from "next/script";
import { bookingUrl } from "../lib/site";
import {
  GA4_MEASUREMENT_ID,
  GOOGLE_ADS_ID,
  GOOGLE_LINKER_DOMAINS,
  trackingEnabled
} from "../lib/tracking";

export function TrackingScripts() {
  if (!trackingEnabled) return null;

  const primaryId = GA4_MEASUREMENT_ID || GOOGLE_ADS_ID;
  const bookingDomain = bookingUrl ? new URL(bookingUrl).hostname : "";
  const linkerDomains = JSON.stringify(
    Array.from(new Set([...GOOGLE_LINKER_DOMAINS, ...(bookingDomain ? [bookingDomain] : [])]))
  );
  const tagUrl = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryId)}`;
  const config = [
    GA4_MEASUREMENT_ID
      ? `gtag("config", ${JSON.stringify(GA4_MEASUREMENT_ID)}, { linker: { domains: ${linkerDomains} } });`
      : "",
    GOOGLE_ADS_ID
      ? `gtag("config", ${JSON.stringify(GOOGLE_ADS_ID)}, { linker: { domains: ${linkerDomains} } });`
      : ""
  ].filter(Boolean).join("\n");

  return <>
    {/* eslint-disable-next-line @next/next/no-before-interactive-script-outside-document */}
    <Script id="helixium-google-consent" strategy="beforeInteractive">{`
      window.dataLayer = window.dataLayer || [];
      function gtag(){window.dataLayer.push(arguments);}
      window.gtag = gtag;
      gtag("consent", "default", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "denied",
        wait_for_update: 500
      });
      try {
        var storedConsent = window.localStorage.getItem("helixium_cookie_consent");
        var consentGranted = storedConsent === "accepted";
        if (storedConsent === "accepted" || storedConsent === "rejected") {
          gtag("consent", "update", {
            ad_storage: consentGranted ? "granted" : "denied",
            ad_user_data: consentGranted ? "granted" : "denied",
            ad_personalization: consentGranted ? "granted" : "denied",
            analytics_storage: consentGranted ? "granted" : "denied"
          });
        }
      } catch {}
      gtag("js", new Date());
      ${config}
      var helixiumGoogleTag = document.createElement("script");
      helixiumGoogleTag.async = true;
      helixiumGoogleTag.src = ${JSON.stringify(tagUrl)};
      document.head.appendChild(helixiumGoogleTag);
    `}</Script>
  </>;
}
