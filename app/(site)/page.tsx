import Script from "next/script";
import { AgentMarks, LandingContent, LandingFooter, LandingHeader, ScanCard } from "../../components/landing";
import { getMetadata, JsonLd, organization, organizationId, siteUrl } from "../../lib/site";
import "./landing.css";

const title = "Egbe: give your AI agent the tools to find customers on autopilot";
const description = "Give your AI agent the tools to find customers on autopilot: tested playbooks, ready ad accounts and research tools in one toolkit. Free to start, pay as you go.";

export const metadata = getMetadata({
  path: "/",
  title,
  description,
  socialDescription: "Tested playbooks, ready ad accounts and tools your AI agent uses to find customers. Free to start, pay as you go.",
});

export default function Home() {
  return (
    <>
      <JsonLd value={{
        "@graph": [
          organization,
          { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: "Egbe", publisher: { "@id": organizationId } },
        ],
      }} />
      <AgentMarks />
      <LandingHeader />
      <LandingContent />
      <ScanCard />
      <LandingFooter />
      <Script src="/landing.js" strategy="afterInteractive" />
    </>
  );
}
