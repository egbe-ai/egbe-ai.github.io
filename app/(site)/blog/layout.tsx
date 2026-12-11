import type { ReactNode } from "react";
import { dashboardUrl, docsUrl } from "../../../lib/site";
import "./blog.css";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="blog">
      <a className="blog-skip" href="#content">Skip to content</a>
      <header className="blog-header">
        <div className="blog-wrap blog-bar">
          <a className="blog-wordmark" href="/" aria-label="Egbe — home">Egbe<span>.</span></a>
          <nav aria-label="Primary">
            <a href="/blog/" aria-current="true">Blog</a>
            <a href={docsUrl}>Docs</a>
          </nav>
          <a className="blog-button blog-button--small" href={dashboardUrl} data-umami-event="blog_nav_sign_up">Sign up</a>
        </div>
      </header>
      <main id="content" className="blog-wrap">{children}</main>
      <footer className="blog-wrap blog-footer">
        <a className="blog-wordmark" href="/" aria-label="Egbe — home">Egbe<span>.</span></a>
        <nav aria-label="Footer">
          <a href={docsUrl}>Docs</a>
          <a href="/privacy/">Privacy</a>
          <a href="/terms/">Terms</a>
          <a href="#" data-consent-settings="" hidden>Cookie settings</a>
        </nav>
      </footer>
    </div>
  );
}
