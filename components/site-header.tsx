import { dashboardUrl, docsUrl } from "../lib/site";
import { goals, solutions, solutionPath } from "../lib/solutions";
import { InstallButton } from "./install-button";

const sections = [
  ["how", "How it works"],
  ["product", "Product"],
  ["why", "Why Egbe"],
  ["pricing", "Pricing"],
  ["mission", "Mission"],
  ["team", "Team"],
  ["faq", "FAQ"],
] as const;

const signupEvents = {
  home: "nav_start_building",
  blog: "blog_nav_sign_up",
  tools: undefined,
  solutions: "solutions_nav_sign_up",
  pricing: "pricing_page_nav_sign_up",
  terms: undefined,
  privacy: undefined,
  career: undefined,
  logos: undefined,
  error: undefined,
};

function Solutions({ current }: { current: boolean }) {
  return (
    <details className="egbe-solutions">
      <summary aria-current={current || undefined}>
        Solutions
        <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
          <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </summary>
      <div className="egbe-panel">
        <div className="egbe-groups">
          {Object.entries(goals).map(([goal, label]) => (
            <div className="egbe-group" key={goal}>
              <strong>{label}</strong>
              {solutions.filter(item => item.goal === goal).map(item => (
                <a key={item.id} href={solutionPath(item)}>
                  <img src={`/solutions/icons/${item.id}.svg`} fetchPriority="low" alt="" width="42" height="42" />
                  <span>{item.title}<small>{item.hint}</small></span>
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="egbe-actions">
          <InstallButton>
            <span className="egbe-faces" aria-hidden="true">
              <svg><use href="#i-claude" /></svg><svg><use href="#i-codex" /></svg><svg><use href="#i-gemini" /></svg>
            </span>
            Connect your agent
          </InstallButton>
        </div>
      </div>
    </details>
  );
}

// Both the Next routes and the standalone HTML export render this component.
export function SiteHeader({ section }: { section: keyof typeof signupEvents }) {
  const home = section === "home";
  return (
    <header id="nav" className="egbe-header" data-section={section}>
      <div className="egbe-bar">
        <a className="egbe-logo" aria-label="Egbe — home" href={home ? "#top" : "/"}>Egbe<span>.</span></a>
        <nav className="egbe-nav" aria-label="Primary">
          <details className="egbe-toggle">
            <summary aria-controls="egbe-links" aria-label="Menu">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M3 5.5h18M3 12h18M3 18.5h18" />
                <path d="m5 5 14 14M19 5 5 19" />
              </svg>
            </summary>
          </details>
          <div className="egbe-links" id="egbe-links">
            <Solutions current={section === "solutions"} />
            <div className="egbe-sections">
              {sections.map(([id, name]) => (
                <a key={id} href={home ? "#" + id : id === "pricing" ? "/pricing/" : "/#" + id}
                  aria-current={section === "pricing" && id === "pricing" ? "page" : undefined}>{name}</a>
              ))}
            </div>
            <div className="egbe-resources">
              <a href="/tools/" aria-current={section === "tools" || undefined}>Tools</a>
              <a href="/blog/" aria-current={section === "blog" || undefined}>Blog</a>
              <a href={docsUrl}>Docs</a>
            </div>
          </div>
        </nav>
        <a className="egbe-signup" href={dashboardUrl} data-umami-event={signupEvents[section]}>Sign up</a>
      </div>
    </header>
  );
}
