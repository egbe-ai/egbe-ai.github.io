import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatDate, posts, postPath } from "../../../../lib/blog";
import { docsUrl, getMetadata, JsonLd, organization, siteUrl } from "../../../../lib/site";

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
              { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
          },
        ],
      }} />
      <article className="blog-article">
        <nav className="blog-breadcrumbs" aria-label="Breadcrumb">
          <ol><li><a href="/">Egbe</a></li><li><a href="/blog/">Blog</a></li><li aria-current="page">{post.category}</li></ol>
        </nav>
        <header className="blog-article-header">
          <p className="blog-kicker">{post.category}</p>
          <h1>{post.title}</h1>
          <p className="blog-description">{post.description}</p>
          <p className="blog-byline">
            <span>By Egbe</span><span aria-hidden="true">·</span>
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time><span aria-hidden="true">·</span>
            <span>{post.minutes} min read</span>
          </p>
        </header>
        <img className="blog-article-cover" src={post.cover.illustration} alt={post.cover.alt} width={post.cover.width} height={post.cover.height} />
        <div className="blog-article-grid">
          <nav className="blog-toc" aria-labelledby="on-this-page">
            <h2 id="on-this-page">On this page</h2>
            <ol>
              {post.sections.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
            </ol>
          </nav>
          <div className="blog-prose">
            <Content />
            <aside className="blog-article-cta" aria-label="Next step">
              <h2>Ready to connect your agent?</h2>
              <p>Open the Quickstart for the steps that match your agent and workspace.</p>
              <a className="blog-button" href={`${docsUrl}start/quickstart/`} data-umami-event="blog_byoa_quickstart">Read the Quickstart</a>
            </aside>
            <a className="blog-back" href="/blog/">← Back to the blog</a>
          </div>
        </div>
      </article>
    </>
  );
}
