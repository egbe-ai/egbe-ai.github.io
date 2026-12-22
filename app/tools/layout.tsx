import type { ReactNode } from "react";
import Script from "next/script";
import { catalogPath } from "../../lib/tools";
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
      <header>
        <div className="wrap">
          <a className="brand" href="/" aria-label="Egbe home">
            Egbe<span>.</span>
          </a>
          <nav aria-label="Primary">
            <a href={catalogPath}>Tools</a>
            <a href="/blog/">Blog</a>
            <a href="https://docs.egbe.ai/">Docs</a>
          </nav>
        </div>
      </header>
      <main id="content" className="wrap">
        {children}
      </main>
      <footer className="wrap">
        <a href="/">Egbe</a>
        <a href="/privacy/">Privacy</a>
        <a href="/terms/">Terms</a>
        <a href="#" data-consent-settings="" hidden>
          Cookie settings
        </a>
      </footer>
      <div hidden dangerouslySetInnerHTML={{ __html: counters }} />
      <Script src="/site-integrations.js?v=9" strategy="afterInteractive" />
    </>
  );
}
