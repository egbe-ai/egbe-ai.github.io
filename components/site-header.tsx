import { dashboardUrl, docsUrl } from "../lib/site";
import { menuGroups, solutions, solutionPath, solutionsPath } from "../lib/solutions";
import { catalogPath } from "../lib/tools";

const sections = [
  ["how", "How it works"],
  ["pricing", "Pricing"],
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
          {menuGroups.map(({ title, ids }) => (
            <div className="egbe-group" key={title}>
              <strong>{title}</strong>
              {ids.map(id => solutions.find(item => item.id === id)!).map(item => (
                <a key={item.id} href={solutionPath(item)}>
                  <img src={`/solutions/icons/${item.id}.svg`} fetchPriority="low" alt="" width="24" height="24" />
                  <span>{item.title}</span>
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="egbe-more">
          <a href={solutionsPath}>{`All ${solutions.length} solutions `}<span aria-hidden="true">→</span></a>
          <a href={catalogPath}>Free tools</a>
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
