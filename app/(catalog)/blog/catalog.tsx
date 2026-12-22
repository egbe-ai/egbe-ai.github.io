import { cards, formats, pageCount, pagePath, pageSize, tags, topics } from "../../../lib/blog-catalog";
import { posts, postPath } from "../../../lib/blog";
import { getMetadata, JsonLd, organization, siteUrl } from "../../../lib/site";
import { Browser } from "./browser";
import styles from "./catalog.module.css";

type Topic = typeof topics[number];
const description = "Practical guides to connecting your AI agent, researching a market, and testing ways to find customers with Egbe.";

export function catalogMetadata(page: number, topic?: Topic) {
  const title = topic ? topic.name + " | Egbe Blog"
    : page === 1 ? "Egbe Blog: Guides for working with AI agents" : "Egbe Blog: Page " + page;
  const lead = cards.find(card => card.topic === topic?.name) ?? cards[(page - 1) * pageSize];
  return getMetadata({
    path: topic?.path ?? pagePath(page), title, description: topic?.intro ?? description,
    image: posts.find(post => postPath(post) === lead?.path)?.cover,
  });
}

export function Catalog({ page, topic }: { page: number; topic?: Topic }) {
  const offset = (page - 1) * pageSize;
  const visible = topic ? cards.filter(card => card.topic === topic.name) : cards.slice(offset, offset + pageSize);
  const url = siteUrl + (topic?.path ?? pagePath(page));
  const title = topic?.name ?? (page === 1 ? "Egbe Blog" : "Egbe Blog · Page " + page);
  const trail = [
    { name: "Egbe", item: siteUrl + "/" },
    ...(topic || page > 1 ? [{ name: "Blog", item: siteUrl + "/blog/" }] : []),
    { name: title, item: url },
  ];
  return (
    <div className={styles.catalog}>
      <JsonLd value={{
        "@type": "Blog", "@id": url + "#blog", url, name: title,
        description: topic?.intro ?? description, publisher: organization,
        blogPost: (page === 1 && !topic ? cards : visible).map(card => ({
          "@type": "BlogPosting", headline: card.title, url: siteUrl + card.path,
        })),
      }} />
      <JsonLd value={{
        "@type": "BreadcrumbList",
        itemListElement: trail.map((item, index) => ({ "@type": "ListItem", position: index + 1, ...item })),
      }} />
      {trail.length > 2 && (
        <nav className={styles.trail} aria-label="Breadcrumb">
          <a href="/">Egbe</a> / <a href="/blog/">Blog</a> / <span aria-current="page">{topic?.name ?? "Page " + page}</span>
        </nav>
      )}
      <Browser
        title={title} initial={visible} total={cards.length}
        topic={topic?.name ?? ""} formats={formats} tags={tags}
        subjects={topics.map(({ name, path }) => ({ name, path }))}
        pages={topic ? [] : Array.from({ length: pageCount }, (_, i) => pagePath(i + 1))}
        page={page}
        archive={!topic && page === 1 ? cards.slice(pageSize).map(({ path, title }) => ({ path, title })) : []}
      >
        {topic && (
          <aside className={styles.guide}>
            <p>{topic.intro}</p>
            <p>{topic.step} <a href={topic.startCard.path}>{topic.startCard.title}</a></p>
          </aside>
        )}
      </Browser>
    </div>
  );
}
