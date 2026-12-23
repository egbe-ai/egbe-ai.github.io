import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatDate, posts, postPath } from "../../../../lib/blog";
import { getMetadata, JsonLd, organization, siteUrl } from "../../../../lib/site";
import { readingGuide } from "../../../../lib/blog-catalog";
import { ReadingLinks } from "./reading-links";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

async function resolvePost(params: Props["params"]) {
  const { slug } = await params;
  return posts.find((post) => post.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await resolvePost(params);
  return getMetadata({
    path: postPath(post),
    title: `${post.title} | Egbe Blog`,
    description: post.description,
    image: post.cover,
    article: { publishedTime: post.publishedAt, modifiedTime: post.modifiedAt },
  });
}

export default async function PostPage({ params }: Props) {
  const post = await resolvePost(params);
  const url = siteUrl + postPath(post);
  const { Content } = post;
  const guide = readingGuide(post.slug);
  const collapsible = post.cover.listingOnly || !!guide;
  const contents = (
    <ol>{post.sections.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ol>
  );
  return (
    <>
      <JsonLd value={{
        "@graph": [
          {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            url,
            mainEntityOfPage: url,
            headline: post.title,
            description: post.description,
            articleSection: post.category,
            datePublished: post.publishedAt,
            dateModified: post.modifiedAt,
            inLanguage: "en",
            author: organization,
            publisher: { "@id": organization["@id"] },
            image: siteUrl + post.cover.url,
            isPartOf: { "@id": `${siteUrl}/blog/#blog` },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Egbe", item: siteUrl + "/" },
              { "@type": "ListItem", position: 2, name: "Blog", item: siteUrl + "/blog/" },
              ...(guide ? [{
                "@type": "ListItem", position: 3, name: guide.topic.name, item: siteUrl + guide.topic.path,
              }] : []),
              { "@type": "ListItem", position: guide ? 4 : 3, name: post.title, item: url },
            ],
          },
        ],
      }} />
      <article className="blog-article">
        <nav className="blog-breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href="/">Egbe</a></li>
            <li><a href="/blog/">Blog</a></li>
            {guide && <li><a href={guide.topic.path}>{guide.topic.name}</a></li>}
            <li aria-current="page">{guide ? post.title : post.category}</li>
          </ol>
        </nav>
        <header className="blog-article-header">
          {guide ? (
            <ul className="article-tags" aria-label="Tags">
              {guide.tags.map(tag => <li key={tag}>{tag}</li>)}
            </ul>
          ) : <p className="blog-kicker">{post.category}</p>}
          <h1>{post.heading ?? post.title}</h1>
          <p className="blog-description">{post.description}</p>
          <p className="blog-byline">
            <span>By Egbe</span><span aria-hidden="true">·</span>
            {post.publishedAt ? <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> : <span>Draft</span>}<span aria-hidden="true">·</span>
            <span>{post.minutes} min read</span>
          </p>
        </header>
        {!post.cover.listingOnly && <img className="blog-article-cover" src={post.cover.illustration} alt={post.cover.alt} width={post.cover.width} height={post.cover.height} />}
        <div className="blog-article-grid">
          <nav className="blog-toc" aria-label="On this page">
            <div className={collapsible ? "blog-toc-desktop" : undefined}>
              <h2>On this page</h2>
              {contents}
            </div>
            {collapsible && <details className="blog-toc-mobile">
              <summary>On this page</summary>
              {contents}
            </details>}
          </nav>
          <div className="blog-prose">
            <Content />
            {guide && post.slug === "review-an-ai-marketing-experiment" && (
              <aside className="practice-step">
                <strong>Put it into practice</strong>
                <p>Before you hand over the screenshot test, <a href="https://docs.egbe.ai/concepts/working-with-your-agent/#decide-what-to-delegate" target="_blank" rel="noopener">decide which actions your agent can take</a> and which need your approval.</p>
              </aside>
            )}
            <a className="blog-back" href="/blog/">← Back to the blog</a>
          </div>
        </div>
        {guide && (
          <ReadingLinks>
            <p>Read next</p>
            <ul>
              {guide.next.map(card => (
                <li key={card.path}>
                  <a href={card.path}>
                    <span>{card.topic} · {card.minutes} min read</span>
                    <strong>{card.title}</strong>
                    <span aria-hidden="true">→</span>
                  </a>
                </li>
              ))}
            </ul>
          </ReadingLinks>
        )}
      </article>
    </>
  );
}
