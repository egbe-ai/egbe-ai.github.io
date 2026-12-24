import type { Metadata } from "next";
import Script from "next/script";
import "../components/site-header.css";
import "../components/site-footer.css";
import "../components/agent-install.css";
import type { ReactNode } from "react";
import { AgentInstall } from "../components/agent-install";
import { siteUrl } from "../lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Egbe",
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap"
        />
      </head>
      <body id="top">
        {children}
        <AgentInstall />
        <Script src="/site-header.js" strategy="afterInteractive" />
        <Script src="/site-footer.js" strategy="afterInteractive" />
        <Script src="/agent-install.js?v=3" strategy="afterInteractive" />
      </body>
    </html>
  );
}
