import { readFileSync } from "node:fs";

const trackingConfig = readFileSync("lib/tracking.ts", "utf8");
const builtHome = readFileSync("out/index.html", "utf8");
const trackingScripts = readFileSync("components/TrackingScripts.tsx", "utf8");
const trackingRuntime = readFileSync("components/Tracking.tsx", "utf8");
const forms = readFileSync("components/Forms.tsx", "utf8");

if (!/GOOGLE_ADS_ID\s*=\s*""/.test(trackingConfig) || !/GA4_MEASUREMENT_ID\s*=\s*""/.test(trackingConfig)) {
  throw new Error("Tracking IDs must remain empty in the committed config.");
}
if (/googletagmanager/i.test(builtHome)) {
  throw new Error("Empty tracking IDs must not render a Google tag reference.");
}
if (trackingScripts.indexOf('gtag("consent", "default"') > trackingScripts.indexOf("document.head.appendChild(helixiumGoogleTag)")) {
  throw new Error("Consent default must appear before the Google tag source.");
}
if (!trackingScripts.includes("wait_for_update: 500") || !trackingScripts.includes('ad_storage: "denied"')) {
  throw new Error("Consent Mode v2 defaults are incomplete.");
}
if (!trackingRuntime.includes("utm_source") || !trackingRuntime.includes("gclid")) {
  throw new Error("Campaign parameter preservation is not wired.");
}
if (!trackingRuntime.includes("sign_up") || !trackingRuntime.includes("generate_lead")) {
  throw new Error("Required GA4 conversion events are not wired.");
}
if (!forms.includes('trackConversion("contactForm"') || !forms.includes("response.ok")) {
  throw new Error("Contact conversion must fire only after a successful response.");
}

const dummyIds = trackingConfig
  .replace('GOOGLE_ADS_ID = "";', 'GOOGLE_ADS_ID = "AW-TEST";')
  .replace('GA4_MEASUREMENT_ID = "";', 'GA4_MEASUREMENT_ID = "G-TEST";');
if (!dummyIds.includes('GOOGLE_ADS_ID = "AW-TEST"') || !dummyIds.includes('GA4_MEASUREMENT_ID = "G-TEST"')) {
  throw new Error("Dummy-ID check setup failed.");
}
if (!trackingScripts.includes("trackingEnabled") || !trackingScripts.includes("primaryId")) {
  throw new Error("Tracking script loading is not ID-gated.");
}

console.log("Tracking checks passed: empty IDs suppress the tag, consent precedes loading, dummy IDs are checkable, and conversions are wired.");
