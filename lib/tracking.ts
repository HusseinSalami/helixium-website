export const GOOGLE_ADS_ID = "AW-18240355516";
export const GA4_MEASUREMENT_ID = "G-KY0KG4HYVR";
export const GOOGLE_SITE_VERIFICATION = "";

export const conversionSendTo = {
  erpTrial: "",
  demoBooking: "",
  contactForm: "",
  matchPulseDemo: ""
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
