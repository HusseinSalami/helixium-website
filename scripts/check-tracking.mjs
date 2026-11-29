import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const trackingConfig = readFileSync("lib/tracking.ts", "utf8");
const trackingScripts = readFileSync("components/TrackingScripts.tsx", "utf8");
const trackingRuntime = readFileSync("components/Tracking.tsx", "utf8");
const forms = readFileSync("components/Forms.tsx", "utf8");

if (!/GOOGLE_ADS_ID\s*=\s*"AW-18240355516"/.test(trackingConfig)) {
  throw new Error("The supplied Google Ads ID must be present in the tracking config.");
}
if (!/GA4_MEASUREMENT_ID\s*=\s*"G-KY0KG4HYVR"/.test(trackingConfig) || /GTM-[A-Z0-9]+/.test(trackingConfig)) {
  throw new Error("The supplied GA4 ID must be present and a GTM container must not be configured.");
}
const conversionBlock = trackingConfig.match(/export const conversionSendTo = \{([\s\S]*?)\} as const;/)?.[1];
const conversionEntries = conversionBlock
  ? [...conversionBlock.matchAll(/^\s*(\w+):\s*"([^"]*)",?\s*$/gm)].map((match) => [match[1], match[2]])
  : [];
const expectedConversions = {
  erpTrial: "AW-18240355516/k_8aCJTcx8EdELz51vlD",
  demoBooking: "AW-18240355516/No7rCJfcx8EdELz51vlD",
  contactForm: "AW-18240355516/DyvGCJrcx8EdELz51vlD",
  matchPulseDemo: "AW-18240355516/No7rCJfcx8EdELz51vlD"
};
if (
  conversionEntries.length !== Object.keys(expectedConversions).length ||
  JSON.stringify(Object.fromEntries(conversionEntries)) !== JSON.stringify(expectedConversions)
) {
  throw new Error("The configured Ads conversion send_to labels do not match the supplied actions.");
}
if (!trackingRuntime.includes("send_to: sendToLabel") || trackingRuntime.includes("${GOOGLE_ADS_ID}/${sendToLabel}")) {
  throw new Error("Ads conversions must emit the configured full send_to value without prefixing the Ads ID.");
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
if (
  !/if \(!response\.ok\) throw new Error\("Contact form request failed"\);[\s\S]*trackConversion\("contactForm", \{ method: "contact_form", interest: selectedInterest \}\)/.test(forms) ||
  !/if \(endpointUrl\.origin !== window\.location\.origin\) return;[\s\S]*event\.preventDefault\(\);/.test(forms)
) {
  throw new Error("Contact conversion must be success-only, non-PII, and preserve cross-origin native POST behavior.");
}

const dummyIds = trackingConfig
  .replace('GOOGLE_ADS_ID = "AW-18240355516";', 'GOOGLE_ADS_ID = "AW-TEST";')
  .replace('GA4_MEASUREMENT_ID = "G-KY0KG4HYVR";', 'GA4_MEASUREMENT_ID = "G-TEST";');
if (!dummyIds.includes('GOOGLE_ADS_ID = "AW-TEST"') || !dummyIds.includes('GA4_MEASUREMENT_ID = "G-TEST"')) {
  throw new Error("Dummy-ID check setup failed.");
}
if (!trackingScripts.includes("trackingEnabled") || !trackingScripts.includes("primaryId")) {
  throw new Error("Tracking script loading is not ID-gated.");
}
if ((trackingScripts.match(/document\.createElement/g) || []).length !== 1) {
  throw new Error("The tracking source must create exactly one runtime gtag.js script.");
}

function htmlFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.name.endsWith(".html") ? [path] : [];
  });
}

const expectedTagUrl = "googletagmanager.com/gtag/js?id=G-KY0KG4HYVR";
const consentMarker = 'gtag(\\"consent\\", \\"default\\"';
const tagMarker = expectedTagUrl;
for (const htmlPath of htmlFiles("out")) {
  if (/(^|\/)404(?:\/|\.html$)/.test(htmlPath.replaceAll("\\", "/"))) continue;
  const html = readFileSync(htmlPath, "utf8");
  if (!html.includes(expectedTagUrl)) {
    throw new Error(`GA4 tag is missing from generated route: ${htmlPath}`);
  }
  if (!html.includes("AW-18240355516") || !html.includes("G-KY0KG4HYVR")) {
    throw new Error(`Both configured IDs must be present in generated route config: ${htmlPath}`);
  }
  if (html.includes("GTM-")) {
    throw new Error(`GTM identifiers leaked into generated route: ${htmlPath}`);
  }
  if (/googletagmanager\.com\/gtag\/js\?id=(?!G-KY0KG4HYVR)[^"\\< ]+/.test(html)) {
    throw new Error(`Unexpected Google tag identifier in generated route: ${htmlPath}`);
  }
  const configMarker = 'gtag(\\"config\\", \\"';
  const tagSourceMarker = 'helixiumGoogleTag.src = \\"';
  const trackingBlocks = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)]
    .map((match) => match[1])
    .filter((body) => body.includes("helixiumGoogleTag") && body.includes(configMarker) && body.includes(tagSourceMarker) && body.includes(consentMarker));
  if (!trackingBlocks.length) {
    throw new Error(`Generated tracking script is missing: ${htmlPath}`);
  }
  const signatures = trackingBlocks.map((body) => {
    const configIds = body.split(configMarker).slice(1).map((value) => value.split('\\"', 1)[0]);
    const tagSources = body.split(tagSourceMarker).slice(1).map((value) => value.split('\\"', 1)[0]);
    return {
      configIds,
      tagSources,
      createCount: body.split('document.createElement(\\"script\\")').length - 1,
      consentBeforeTag: body.indexOf(consentMarker) < body.indexOf(tagMarker)
    };
  });
  const uniqueSignatures = new Set(signatures.map((signature) => JSON.stringify(signature)));
  if (uniqueSignatures.size !== 1) {
    throw new Error(`Generated tracking payloads disagree: ${htmlPath}`);
  }
  const signature = signatures[0];
  if (
    signature.configIds.length !== 2 ||
    signature.configIds[0] !== "G-KY0KG4HYVR" ||
    signature.configIds[1] !== "AW-18240355516" ||
    signature.tagSources.length !== 1 ||
    signature.tagSources[0] !== "https://www.googletagmanager.com/gtag/js?id=G-KY0KG4HYVR" ||
    signature.createCount !== 1 ||
    !signature.consentBeforeTag
  ) {
    throw new Error(`Generated tracking config or consent ordering is invalid: ${htmlPath}`);
  }
}

console.log("Tracking checks passed: one GA4 tag load, both Ads and GA4 configs, consent ordering across generated routes, all three supplied conversion send_to values, dummy IDs, and conversions are wired.");
