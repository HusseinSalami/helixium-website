import { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { CookieConsent, TrackingInteractions } from "./Tracking";
import { TrackingScripts } from "./TrackingScripts";

export function SiteLayout({ children, locale = "en" }: { children: ReactNode; locale?: string }) {
  return <><TrackingScripts /><TrackingInteractions /><SiteHeader locale={locale} /><main>{children}</main><SiteFooter locale={locale} /><CookieConsent locale={locale} /></>;
}
