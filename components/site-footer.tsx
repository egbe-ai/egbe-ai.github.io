import type { ReactNode } from "react";
import { docsUrl, organization, socialProfiles } from "../lib/site";
import { goals, solutions, solutionPath, solutionsPath } from "../lib/solutions";
import { budgetTool, catalogPath } from "../lib/tools";

function Column({ id, heading, children }: { id: string; heading: string; children: ReactNode }) {
  const title = "footer-" + id;
  const list = title + "-links";
  return (
    <div className="egbe-foot-column">
      <h2 id={title}>{heading}</h2>
      <button type="button" aria-labelledby={title} aria-controls={list} hidden />
      <ul id={list}>{children}</ul>
    </div>
  );
}

function SocialLink({ name, children }: { name: keyof typeof socialProfiles; children: ReactNode }) {
  return (
    <a href={socialProfiles[name]} aria-label={name} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

function SocialLinks() {
  return (
    <div className="egbe-foot-contact">
      <a href={"mailto:" + organization.email}>{organization.email}</a>
      <SocialLink name="LinkedIn">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M4 1.5h16A2.5 2.5 0 0 1 22.5 4v16a2.5 2.5 0 0 1-2.5 2.5H4A2.5 2.5 0 0 1 1.5 20V4A2.5 2.5 0 0 1 4 1.5ZM5 9h3v10H5zm1.5-4.9a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6ZM10 9v10h3.1v-5c0-1.6.6-2.5 1.9-2.5 1.2 0 1.5.9 1.5 2.5v5h3.1v-5.8c0-2.7-1-4.5-3.6-4.5a3.5 3.5 0 0 0-3.1 1.7V9Z" />
        </svg>
      </SocialLink>
      <SocialLink name="X">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.8 2h3.4l-7.5 8.6L23.5 22h-6.9l-5.4-7.1L5 22H1.5l8.1-9.2L1.1 2h7.1l4.9 6.5L18.8 2Zm-1.2 18h1.9L7.2 3.9H5.1L17.6 20Z" />
        </svg>
      </SocialLink>
      <SocialLink name="YouTube">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M12 4c2.4 0 7.4.1 8.9.5a3 3 0 0 1 2.1 2.1c.4 1.4.5 3.8.5 5.4s-.1 4-.5 5.4a3 3 0 0 1-2.1 2.1c-1.5.4-6.5.5-8.9.5s-7.4-.1-8.9-.5A3 3 0 0 1 1 17.4C.6 16 .5 13.6.5 12s.1-4 .5-5.4a3 3 0 0 1 2.1-2.1C4.6 4.1 9.6 4 12 4Zm-2.3 4.4v7.2L16 12Z" />
        </svg>
      </SocialLink>
      <SocialLink name="Reddit">
        <svg width="23" height="23" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
          <path d="M24 3a21 21 0 1 1 0 42H5.6a2 2 0 0 1-1.7-3l3.6-5.1A21 21 0 0 1 24 3Z" />
          <g fill="white">
            <path d="M23.6 20q0-9.4 8.3-7.5" fill="none" stroke="white" strokeWidth="2.4" />
            <circle cx="33.2" cy="12.4" r="3.1" />
            <circle cx="11.9" cy="23.6" r="4.3" />
            <circle cx="36.1" cy="23.6" r="4.3" />
            <ellipse cx="24" cy="27.8" rx="14" ry="10.7" />
          </g>
          <ellipse cx="18.2" cy="26.4" rx="2.25" ry="2.8" transform="rotate(23 18.2 26.4)" />
          <ellipse cx="29.8" cy="26.4" rx="2.25" ry="2.8" transform="rotate(-23 29.8 26.4)" />
          <path d="M18.5 31.5q5.5 1.4 11 0-5.5 7.7-11 0Z" />
        </svg>
      </SocialLink>
    </div>
  );
}

export function SiteFooter({ blog = false }: { blog?: boolean }) {
  // Retain the blog's existing scan attribution without a second set of links.
  const placement = blog ? "blog_footer" : "footer";
  const { streetAddress, addressLocality, addressRegion, postalCode } = organization.address;
  return (
    <footer className="egbe-footer">
      <div className="egbe-foot-inner">
        <div className="egbe-foot-head">
          <div className="egbe-foot-brand">
            <a href="/" aria-label="Egbe — home">Egbe<span>.</span></a>
            <p>Give your AI agent the tools to find customers.</p>
          </div>
          <SocialLinks />
        </div>
        <nav aria-label="Footer">
          {Object.entries(goals).map(([goal, label]) => (
            <Column key={goal} id={goal} heading={label}>
              {solutions.filter(item => item.goal === goal).map(item => (
                <li key={item.id}><a href={solutionPath(item)}>{item.title}</a></li>
              ))}
            </Column>
          ))}
          <Column id="product" heading="Product">
            <li><a href="/#product">Overview</a></li>
            <li><a href="/#how">How it works</a></li>
            <li><a href={solutionsPath}>Solutions</a></li>
            <li><a href="/#why">Why Egbe</a></li>
            <li><a href="/pricing/">Pricing</a></li>
            <li><a href="/#faq">FAQ</a></li>
          </Column>
          <Column id="resources" heading="Resources">
            <li><a href="/blog/">Blog</a></li>
            <li><a href={docsUrl}>Docs</a></li>
            <li><a href="https://github.com/egbe-ai/egbe-labs">Egbe Labs</a></li>
            <li><a href={catalogPath}>Free tools</a></li>
            <li><a href={budgetTool.href}>Google Ads calculator</a></li>
            <li><a href={"https://scan.egbe.ai/?utm_source=egbe.ai&utm_medium=referral&utm_campaign=" + placement}
              target="_blank" rel="noopener" data-scan-link="" data-umami-event={placement + "_scan_open"}>Free growth scan</a></li>
          </Column>
          <Column id="company" heading="Company">
            <li><a href="/#mission">Mission</a></li>
            <li><a href="/#team">Team</a></li>
            <li><a href="/career/">Careers</a></li>
            <li><a href="/logos/">Brand assets</a></li>
            <li><a href="mailto:support@egbe.ai">Support</a></li>
          </Column>
        </nav>
        <div className="egbe-foot-base">
          <svg className="egbe-foot-horizon" viewBox="0 0 220 36" width="220" height="36" aria-hidden="true" focusable="false">
            <circle cx="123" cy="21" r="15" fill="#ffefc8"/>
            <circle cx="123" cy="21" r="12" fill="#ffd26c"/>
            <path d="M1 36 42 21 55 25 86 8 122 24 159 14 219 36Z" fill="#e1e5f6"/>
            <path d="M18 36 52 28 75 31 107 20 139 28 169 19 203 36Z" fill="#cdd4f0"/>
            <path d="M52 36 97 30 117 33 151 25 196 36Z" fill="#b5bfeb"/>
          </svg>
          <div>
            <span>© 2026 Egbe, Inc.</span>
            <address>{`${streetAddress}, ${addressLocality}, ${addressRegion} ${postalCode}, USA`}</address>
          </div>
          <div>
            <a href="/privacy/">Privacy</a>
            <a href="/terms/">Terms</a>
            <a href="#" data-consent-settings="" hidden>Cookie settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
