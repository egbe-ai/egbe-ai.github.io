import type { ReactNode } from "react";
import { SiteFooter } from "../../../components/site-footer";
import { SiteHeader } from "../../../components/site-header";
import "./blog.css";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="blog">
      <a className="blog-skip" href="#content">Skip to content</a>
      <SiteHeader section="blog" />
      <main id="content" className="blog-wrap">{children}</main>
      <SiteFooter blog />
    </div>
  );
}
