"use client";

import Script from "next/script";

/**
 * Loads Google Tag (GT-MRMRHF57 / GA4) after window load so it never delays LCP or inflates TBT.
 * Any track() events fired before gtag.js finishes downloading queue into window.dataLayer via window.gtag.
 */
export function GoogleAnalytics({ id }: { id: string }) {
  return (
    <>
      <Script id="gtag-init" strategy="lazyOnload">
        {`window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};window.gtag("set","linker",{"domains":["magicmotionstudio.com"]});window.gtag("js",new Date());window.gtag("config",${JSON.stringify(id)});`}
      </Script>
      <Script
        id="gtag-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`}
        strategy="lazyOnload"
      />
    </>
  );
}
