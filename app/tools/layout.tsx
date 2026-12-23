import type { ReactNode } from "react";
import Script from "next/script";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import "./tools.css";

// Separate document from (site). Only the consented counter and first-touch
// handoff belong here. No session recording, auto-click or form tracking.
const counters = `
<script type="text/plain" data-consent>window.egbeRememberTouch?.();</script>
<script type="text/plain" data-consent async data-auto-track="false"
  data-website-id="c716a650-f912-43f1-8b60-1b9b2ca53e78"
  src="https://analytics.hz.egbe.dev/script.js"
  onload="if(window.egbeWebsiteTrackingAllowed?.())window.umami?.track()"></script>`;

export default function ToolLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <SiteHeader section="tools" />
      <main id="content" className="wrap">
        {children}
      </main>
      <SiteFooter />
      <div hidden dangerouslySetInnerHTML={{ __html: counters }} />
      <Script src="/site-integrations.js?v=11" strategy="afterInteractive" />
    </>
  );
}
