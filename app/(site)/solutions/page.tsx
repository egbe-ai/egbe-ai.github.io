import { SiteFooter } from "../../../components/site-footer";
import { SiteHeader } from "../../../components/site-header";
import { getMetadata, JsonLd, organizationId, siteUrl } from "../../../lib/site";
import { solutionPath, solutions, solutionsPath } from "../../../lib/solutions";
import { InstallButton } from "../../../components/install-button";
import { Catalog } from "./catalog";
import { Illustration } from "./illustrations";
import "../landing.css";
import styles from "./solutions.module.css";

const title = "Customer acquisition solutions for AI agents | Egbe";
const description = "Use Egbe with your AI agent to find relevant Reddit discussions, test Google Search ads, review spending and compare customer acquisition channels.";
export const metadata = getMetadata({ path: solutionsPath, title, description });

export default function SolutionsPage() {
  const url = siteUrl + solutionsPath;
  return (
    <>
      <JsonLd value={{
        "@type": "CollectionPage", name: title, description, url,
        publisher: { "@id": organizationId },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: solutions.map((solution, i) => ({
            "@type": "ListItem", position: i + 1, name: solution.title, url: siteUrl + solutionPath(solution),
          })),
        },
      }} />
      <a className={styles.skip} href="#content">Skip to content</a>
      <SiteHeader section="solutions" />
      <main className={styles.page} id="content">
        <div className={styles.intro}>
          <div className={styles.eyebrow}>Egbe solutions</div>
          <h1>Find your next <span>customers.</span></h1>
          <p>Egbe gives your AI agent the research tools, ad accounts and playbooks to find buyers and test new channels.</p>
        </div>
        <Catalog>
          {solutions.map(({ id }) => <Illustration key={id} id={id} />)}
        </Catalog>
        <section className={styles.connect}>
          <div>
            <h2>Bring your own agent.</h2>
            <p>Send a setup message to Codex, Claude Code or your preferred agent. Sign in when prompted.</p>
          </div>
          <InstallButton className="btn btn-accent btn-lg" event="solutions_connect">
            Connect your agent
          </InstallButton>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
