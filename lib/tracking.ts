export const GOOGLE_ADS_ID = "AW-18240355516";
export const GA4_MEASUREMENT_ID = "G-KY0KG4HYVR";
export const GOOGLE_SITE_VERIFICATION = "";

export const conversionSendTo = {
  erpTrial: "AW-18240355516/k_8aCJTcx8EdELz51vlD",
  demoBooking: "AW-18240355516/No7rCJfcx8EdELz51vlD",
  contactForm: "AW-18240355516/DyvGCJrcx8EdELz51vlD",
  matchPulseDemo: "AW-18240355516/No7rCJfcx8EdELz51vlD"
} as const;

export const GOOGLE_LINKER_DOMAINS = [
  "helixiumsolutions.com",
  "erp.helixiumsolutions.com"
] as const;

export const trackingEnabled = Boolean(GOOGLE_ADS_ID || GA4_MEASUREMENT_ID);

export const googleSiteVerification = GOOGLE_SITE_VERIFICATION
  ? { google: GOOGLE_SITE_VERIFICATION }
  : undefined;

export type ConversionName = keyof typeof conversionSendTo;
