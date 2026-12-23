"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ReadingLinks({ children }: { children: ReactNode }) {
  const block = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = block.current!;
    const article = nav.closest("article")!;
    const site = window as Window & {
      egbeWebsiteTrackingAllowed?: () => boolean;
      umami?: { track?: (event: string) => void };
    };
    function count(event: string) {
      if (!site.egbeWebsiteTrackingAllowed?.() || !site.umami?.track) return false;
      site.umami.track(event);
      return true;
    }

    // One impression per article view. Never include a URL, query or label.
    let seen = false;
    function impression() {
      if (!seen && !document.hidden) seen = count("blog_read_next_view");
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.5) impression();
    }, { threshold: 0.5 });
    observer.observe(nav);

    function follow(event: MouseEvent) {
      const link = event.target instanceof Element && event.target.closest("a");
      if (!link) return;
      if (nav.contains(link)) {
        count("blog_read_next_open");
      } else if (link.pathname.startsWith("/blog/topics/") && link.origin === location.origin) {
        count("blog_article_topic");
      } else if (link.hostname === "docs.egbe.ai") {
        count("blog_article_docs");
      }
    }
    article.addEventListener("click", follow);
    return () => {
      observer.disconnect();
      article.removeEventListener("click", follow);
    };
  }, []);

  return <nav className="reading-links" aria-label="Read next" ref={block}>{children}</nav>;
}
