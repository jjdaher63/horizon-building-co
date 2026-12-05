"use client";

import Script from "next/script";
import { useEffect } from "react";

/**
 * Google tag container for the GA4 property "horizonbldgco.com"
 * (account "Horizon Building Company"). The GA4 config lives inside this
 * container in Google's UI, so the page only loads the tag — exactly the
 * snippet Google Analytics gave on 2026-12-05.
 */
export const GOOGLE_TAG_ID = "GTM-5ZGM654Q";

type Gtag = (...args: unknown[]) => void;

/** Send a GA4 event. Safe to call before the tag has loaded (no-op). */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (gtag) gtag("event", name, params);
}

/**
 * Loads the Google tag and tracks lead actions site-wide:
 * - phone_click  (any tel: link)
 * - email_click  (any mailto: link)
 * The contact form fires generate_lead itself (see ContactForm.tsx).
 */
export default function GoogleAnalytics() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const link = (e.target as HTMLElement | null)?.closest("a");
      const href = link?.getAttribute("href") ?? "";
      if (href.startsWith("tel:")) {
        trackEvent("phone_click", { link_url: href, page_path: location.pathname });
      } else if (href.startsWith("mailto:")) {
        trackEvent("email_click", { link_url: href, page_path: location.pathname });
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-tag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
window.gtag = function gtag(){dataLayer.push(arguments);};
gtag('js', new Date());`}
      </Script>
    </>
  );
}
