import type { ReactNode } from "react";
import { SiteFooter } from "../../../components/site-footer";
import { SiteHeader } from "../../../components/site-header";
import { dashboardUrl, JsonLd, organizationId, siteUrl } from "../../../lib/site";
import { solutionPath, solutionsPath, type Solution } from "../../../lib/solutions";
import { SolutionGuides } from "./guides";
import "../../(site)/landing.css";
import styles from "./solution.module.css";

const agents = [
  ["claudecode", "Claude Code"], ["codex", "Codex"], ["gemini", "Gemini CLI"],
  ["opencode", "OpenCode"], ["openclaw", "OpenClaw"],
] as const;

type Props = {
  solution: Solution;
  title: string;
  description: string;
  headline: ReactNode;
  pitch: ReactNode;
  heading: string;
  children?: ReactNode;
  capabilities: ReactNode;
  workflow: string;
  questions: readonly (readonly [string, ReactNode])[];
  closing: string;
};

export function SolutionPage({
  solution, title, description, headline, pitch, heading, children,
  capabilities, workflow, questions, closing,
}: Props) {
  const url = siteUrl + solutionPath(solution);
  const isReddit = solution.id === "reddit-marketing";
  const name = isReddit ? "Reddit Organic" : solution.title;
  const icon = "/solutions/icons/" + solution.id + ".svg";
  const event = isReddit ? "reddit" : solution.id;

  function Signup({ placement }: { placement: "hero" | "capabilities" | "closing" }) {
    return (
      <a className={styles.signup} href={dashboardUrl} data-umami-event={"solutions_" + event + "_" + placement + "_sign_up"}>
        Sign up free <span aria-hidden="true">→</span>
      </a>
    );
  }

  return (
    <>
      <JsonLd value={{
        "@type": "WebPage", name: title, description, url,
        publisher: { "@id": organizationId },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Egbe", item: siteUrl + "/" },
            { "@type": "ListItem", position: 2, name: "Solutions", item: siteUrl + solutionsPath },
            { "@type": "ListItem", position: 3, name: solution.title, item: url },
          ],
        },
      }} />
      <a className={styles.skip} href="#content">Skip to content</a>
      <SiteHeader section="solutions" />
      <main id="content" className={styles.page}>
        <section className={styles.hero} aria-labelledby="headline" id="start">
          <div className={styles.pitch}>
            <div className={styles.label}>
              <img width="27" height="27" src={icon} alt="" />
              {name}
            </div>
            <h1 id="headline">{headline}</h1>
            <p>{pitch}</p>
            <div className={styles.actions}>
              <Signup placement="hero" />
              <a className={styles.secondary} href="#capabilities">See how it works <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className={styles.landscape} aria-hidden="true">
            <div className="sun" />
            <svg viewBox="0 0 1440 200" preserveAspectRatio="none">
              <path fill="#dce0f1" d="M0 48 115 102 241 33 410 120 522 99 656 140 816 113 937 142 1107 56 1190 93 1310 26 1440 91V200H0Z" />
              <path fill="#cbd1eb" d="M0 113 116 138 322 88 467 142 580 128 730 164 901 128 995 151 1156 101 1252 127 1440 78V200H0Z" />
              <path fill="#bac1e2" d="M0 145 160 173 340 135 561 180 781 150 964 175 1100 145 1229 154 1440 119V200H0Z" />
            </svg>
          </div>
        </section>

        <div className={styles.agents}>
          <div>Works with</div>
          {agents.map(([id, name]) => (
            <span key={id}><svg width="26" height="26" aria-hidden="true"><use href={"#i-" + id} /></svg>{name}</span>
          ))}
        </div>

        <section className={styles.block} aria-labelledby="capabilities-title" id="capabilities">
          <div className={styles.kicker} id="demo">Capabilities</div>
          <div className={styles.capabilitiesHeading}>
            <div>
              <h2 id="capabilities-title">{heading}</h2>
              <p>{workflow}</p>
            </div>
            <Signup placement="capabilities" />
          </div>
          {capabilities}
          {children}
        </section>

        <section className={styles.questions} aria-labelledby="questions">
          <div>
            <div className={styles.kicker}>FAQ</div>
            <h2 id="questions">Before you start</h2>
          </div>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <SolutionGuides solution={solution.id} />

        <section className={styles.closing}>
          <img width="46" height="46" src={icon} alt="" />
          <h2>{closing}</h2>
          <div className={styles.actions}>
            <Signup placement="closing" />
            <a className={styles.secondary} href={isReddit ? "#reddit-url" : "#capabilities"}>{isReddit ? "Start with your site" : solution.id === "pricing-research" ? "Review the task" : "Choose a task"} <span aria-hidden="true">↑</span></a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
