"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import type { Card, SearchCard } from "../../../lib/blog-catalog";
import styles from "./catalog.module.css";

type Props = {
  title: string; topic: string; page: number; pages: string[]; total: number;
  formats: string[]; tags: string[]; initial: Card[]; children: ReactNode;
  subjects: { name: string; path: string }[];
  archive: { title: string; path: string }[];
};

const empty = { query: "", format: "", tag: "" };
const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()
  .replace(/\bgo to market\b/g, "gtm");

function search(cards: SearchCard[], topic: string, filters: typeof empty) {
  const q = normalize(filters.query);
  return cards.flatMap(card => {
    if ((topic && topic !== card.topic) || (filters.tag && !card.tags.includes(filters.tag)) ||
        (filters.format && filters.format !== card.format)) return [];
    const title = normalize(card.title);
    const tags = card.tags.map(normalize);
    const rest = normalize([card.topic, card.format, card.description, ...card.headings].join(" "));
    const all = [title, ...tags, rest].join(" ");
    if (q && !q.split(" ").every(word => all.includes(word))) return [];
    const score = !q ? 0 : title === q ? 5 : title.includes(q) ? 4 : tags.includes(q) ? 3 :
      q.split(" ").every(word => title.includes(word)) ? 2 : rest.includes(q) ? 1 : 0;
    return [{ card, score }];
  }).sort((a, b) => b.score - a.score || b.card.date.localeCompare(a.card.date))
    .map(hit => hit.card);
}

// Fixed event names only. Do not send search text, clicked labels or result URLs.
function count(name: string) {
  const site = window as Window & {
    egbeWebsiteTrackingAllowed?: () => boolean;
    umami?: { track?: (event: string) => void };
  };
  if (site.egbeWebsiteTrackingAllowed?.()) site.umami?.track?.(name);
}

export function Browser({ title, initial, total, subjects, topic, tags, formats, page, pages, archive, children }: Props) {
  const [ready, setReady] = useState(false);
  const [filters, setFilters] = useState(empty);
  const [index, setIndex] = useState<SearchCard[]>();
  const [failed, setFailed] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const returning = useRef<{ path: string; y: number } | null>(null);
  const counted = useRef(false);
  const opened = useRef(false);
  const { query, tag, format } = filters;
  const active = Boolean(query.trim() || tag || format);
  const loading = active && !index && !failed;
  const results = active && index ? search(index, topic, filters) : initial;

  useEffect(() => {
    setReady(true);
    const saved = history.state?.blogReturn;
    if (saved?.from === location.pathname) {
      returning.current = saved;
      setFilters(saved.filters);
      counted.current = true;
      opened.current = true;
    }
    function destination(event: globalThis.MouseEvent) {
      const link = (event.target as Element).closest("a");
      if (link?.hostname === "docs.egbe.ai") count("blog_catalog_docs");
      if (link?.hostname === "dashboard.egbe.ai") count("blog_catalog_dashboard");
    }
    document.addEventListener("click", destination);
    return () => document.removeEventListener("click", destination);
  }, []);

  useEffect(() => {
    if (!loading) return;
    const controller = new AbortController();
    fetch("/blog/search-index.json", { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then(data => {
        if (!Array.isArray(data)) throw new Error();
        setIndex(data);
      })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, [loading]);

  useEffect(() => {
    const saved = returning.current;
    if (!ready || !saved || loading) return;
    returning.current = null;
    const link = Array.from(document.querySelectorAll<HTMLAnchorElement>("main article a, main li a"))
      .find(a => a.pathname === saved.path);
    link?.focus({ preventScroll: true });
    window.scrollTo(0, saved.y);
    // At the end of the list the footer can grow when consent settings load.
    // Retry a clipped position only until the reader starts navigating.
    if (window.scrollY >= saved.y) return;
    const observer = new ResizeObserver(() => {
      window.scrollTo(0, saved.y);
      if (window.scrollY >= saved.y) stop();
    });
    const events = ["wheel", "keydown", "pointerdown", "touchstart"];
    const timeout = setTimeout(stop, 2000);
    function stop() {
      observer.disconnect();
      clearTimeout(timeout);
      events.forEach(event => window.removeEventListener(event, stop));
    }
    observer.observe(document.body);
    events.forEach(event => window.addEventListener(event, stop));
    return stop;
  }, [ready, loading]);

  function recordSearch() {
    if (counted.current || !query.trim() || !index) return;
    counted.current = true;
    count("blog_search");
    if (!results.length) count("blog_search_empty");
  }

  useEffect(() => {
    if (!active || !index) return;
    const timer = setTimeout(recordSearch, 600);
    return () => clearTimeout(timer);
  }, [filters, index]);

  function change(patch: Partial<typeof empty>) {
    counted.current = false;
    opened.current = false;
    if (patch.format) count("blog_format_filter");
    if (patch.tag) count("blog_tag_filter");
    setFilters({ ...filters, ...patch });
  }

  function reset() {
    change(empty);
    setFailed(false);
    field.current?.focus();
  }

  function follow(event: MouseEvent<HTMLAnchorElement>) {
    const link = event.currentTarget;
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      // Only the current tab's history entry, never the address or a tracking payload.
      const blogReturn = { from: location.pathname, filters, path: link.pathname, y: window.scrollY };
      history.replaceState({ ...history.state, blogReturn }, "");
    }
    if (query.trim() && index && !failed) {
      recordSearch();
      if (!opened.current) count("blog_search_open");
      opened.current = true;
    } else count("blog_catalog_open");
  }

  const status = loading ? "Searching…" : failed && active ? "Search unavailable. Showing the original list."
    : active || topic ? results.length + (results.length === 1 ? " article" : " articles")
    : total + " articles · Page " + page + " of " + pages.length;

  return (
    <>
      <div className={styles.head}>
        <h1>{title}<span>.</span></h1>
        {ready && (
          <label className={styles.search}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" />
            </svg>
            <input ref={field} type="search" aria-label="Search articles" placeholder={topic ? "Search this topic" : "Search all articles"}
              value={query} autoComplete="off" maxLength={120} onChange={e => change({ query: e.target.value })} />
          </label>
        )}
      </div>
      <nav className={styles.topics} aria-label="Topics">
        <a href="/blog/" aria-current={!topic && page === 1 ? "page" : undefined}>All topics</a>
        {subjects.map(subject => (
          <a key={subject.path} href={subject.path} aria-current={topic === subject.name ? "page" : undefined}
            onClick={() => count("blog_topic_open")}>{subject.name}</a>
        ))}
      </nav>
      {children}
      {ready && (
        <div className={styles.filters}>
          <select aria-label="Format" value={format} onChange={e => change({ format: e.target.value })}>
            <option value="">All formats</option>
            {formats.map(value => <option key={value}>{value}</option>)}
          </select>
          <select aria-label="Tag" value={tag} onChange={e => change({ tag: e.target.value })}>
            <option value="">All tags</option>
            {tags.map(value => <option key={value}>{value}</option>)}
          </select>
          {["GTM", "Marketing"].map(value => (
            <button type="button" aria-pressed={tag === value} key={value}
              onClick={() => change({ tag: tag === value ? "" : value })}>{value}</button>
          ))}
          {active && <button className={styles.clear} type="button" onClick={reset}>Reset filters</button>}
        </div>
      )}
      <p className={styles.status} role="status" aria-atomic="true">{status}</p>
      {!loading && !results.length && (
        <div className={styles.empty}>
          <h2>No matching articles</h2>
          <p>Try fewer words, choose another topic above or clear the filters.</p>
          <button type="button" onClick={reset}>Clear search and filters</button>
        </div>
      )}
      {!loading && (
        <section className={styles.grid} aria-label="Articles">
          {results.map((card, i) => (
            <article key={card.path}>
              <a className={"blog-card " + styles.card} href={card.path} aria-label={card.title} onClick={follow}>
                <img src={card.image} width={1200} height={630} alt="" loading={i < 3 ? "eager" : "lazy"} />
                <div>
                  <p className={styles.category}>{card.topic}{card.format && " · " + card.format}</p>
                  <h2>{card.title}</h2>
                  <p className={styles.summary}>{card.description}</p>
                  <p className={styles.date}><time dateTime={card.date}>{card.label}</time> · {card.minutes} min read</p>
                </div>
              </a>
            </article>
          ))}
        </section>
      )}
      {(!active || failed) && pages.length > 1 && (
        <nav className={styles.pages} aria-label="Article pages">
          {page > 1 && <a rel="prev" href={pages[page - 2]}>← Previous</a>}
          {pages.map((path, i) => <a key={path} aria-current={page === i + 1 ? "page" : undefined}
            aria-label={"Page " + (i + 1)} href={path}>{i + 1}</a>)}
          {page < pages.length && <a rel="next" href={pages[page]}>Next →</a>}
        </nav>
      )}
      {(!active || failed) && archive.length > 0 && (
        <section className={styles.archive}>
          <h2>More from the archive</h2>
          <ul>{archive.map(item => <li key={item.path}><a href={item.path} onClick={follow}>{item.title}</a></li>)}</ul>
        </section>
      )}
    </>
  );
}
