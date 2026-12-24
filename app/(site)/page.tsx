import { readFileSync } from "node:fs";
import Script from "next/script";
import { LandingContent, ScanCard } from "../../components/landing";
import { getMetadata, JsonLd, organization, organizationId, siteUrl } from "../../lib/site";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import "./landing.css";

const title = "Egbe: give your AI agent the tools to find customers on autopilot";
const description = "Give your AI agent the tools to find customers on autopilot: tested playbooks, ready ad accounts and research tools in one toolkit. Free to start, pay as you go.";

export const metadata = getMetadata({
  path: "/",
  title,
  description,
  socialDescription: "Tested playbooks, ready ad accounts and tools your AI agent uses to find customers. Free to start, pay as you go.",
});

// First-screen test. A visitor sees version A (the agent list) or version B (a Dashboard sign-up
// button before it), chosen once at random and kept in this browser. The choice is made and stored
// only where trackers may run: the held tag below starts from /consent.js like the other trackers.
// The inline script only reads an earlier choice, before the first screen is drawn. With none, the
// buttons stay hidden until the held tag sets the version, or the timer gives up on it.
// Where trackers will certainly stay off the buttons do not wait at all: a saved decline, or no
// answer yet in the consent region. The script reads both the way /consent.js does, from its own
// list of time zones; anything less certain is left to /consent.js, which ends the wait too.
const consentSource = readFileSync("consent.js", "utf8");
const consentZones = /var ZONES = \[([\s\S]*?)\];/.exec(consentSource)![1].replace(/\/\/.*$/gm, "").replace(/\s+/g, "");
const consentKeepFor = /var KEEP_FOR = ([\d\s*]+);/.exec(consentSource)![1].replace(/\s+/g, "");
const readHeroVersion = `(function(){var d=document.documentElement,v=null;try{v=localStorage.getItem("egbe_hero_ab")}catch(e){}
if(v==="a"||v==="b"){d.dataset.hero=v;d.dataset.heroTest="on";return}
function saved(s){try{var x=JSON.parse(window[s].getItem("egbe_consent"));return x&&(x.choice==="granted"||x.choice==="denied")&&Number.isSafeInteger(x.at)&&x.at<=Date.now()&&Date.now()-x.at<${consentKeepFor}?x:null}catch(e){return null}}
var l=saved("localStorage"),s=saved("sessionStorage"),c=!s||(l&&(l.at>s.at||(l.at===s.at&&l.choice==="denied")))?l:s,off;
if(c)off=c.choice==="denied";else try{var z=Intl.DateTimeFormat().resolvedOptions().timeZone;off=!z||[${consentZones}].indexOf(z)!==-1}catch(e){off=true}
if(off){d.dataset.hero="a";return}
d.dataset.hero="pending";setTimeout(function(){if(d.dataset.hero==="pending")d.dataset.hero="a"},3000)})();`;
// A visitor who already saw the default first screen in this visit keeps it; the stored version
// starts with the next visit, and only then counts in the test.
// Each view that counts also keeps the shown version in a cookie shared with egbe.ai subdomains, so
// the Dashboard can record it with a new account (claw-swarm dashboard/lib/attribution.ts). Like the
// first-touch cookie it never outlives the consent choice that allowed it, and /consent.js removes it.
const chooseHeroVersion = String.raw`<script type="text/plain" data-consent>
(function(){try{var d=document.documentElement,k="egbe_hero_ab",v=localStorage.getItem(k);
if(v!=="a"&&v!=="b"){v=Math.random()<0.5?"a":"b";localStorage.setItem(k,v);if(d.dataset.hero!=="pending")return}
d.dataset.hero=v;d.dataset.heroTest="on";
try{var at=window.egbeAttributionConsentTime&&window.egbeAttributionConsentTime(),left=Math.floor((${consentKeepFor}-(at?Date.now()-at:0))/1000);
if(left>0&&location.protocol==="https:"&&/(^|\.)egbe\.ai$/.test(location.hostname))document.cookie=k+"="+v+"; Domain=.egbe.ai; Path=/; Max-Age="+left+"; SameSite=Lax; Secure"}catch(e){}
window.dispatchEvent(new Event("egbe:hero-test"))}catch(e){}})();
</script>`;

function HeroTest() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: readHeroVersion }} />
      <div hidden aria-hidden="true" dangerouslySetInnerHTML={{ __html: chooseHeroVersion }} />
    </>
  );
}

export default function Home() {
  return (
    <>
      <HeroTest />
      <JsonLd value={{
        "@graph": [
          organization,
          { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: "Egbe", publisher: { "@id": organizationId } },
        ],
      }} />
      <SiteHeader section="home" />
      <LandingContent />
      <ScanCard />
      <SiteFooter />
      <Script src="/landing.js?v=3" strategy="afterInteractive" />
    </>
  );
}
