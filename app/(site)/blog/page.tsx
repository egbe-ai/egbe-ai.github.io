import { formatDate, posts, postPath } from "../../../lib/blog";
import { getMetadata, JsonLd, organization, siteUrl } from "../../../lib/site";

const title = "Egbe Blog: Guides for working with AI agents";
const description = "Practical guides to connecting your AI agent, researching a market, and testing ways to find customers with Egbe.";

export const metadata = getMetadata({ path: "/blog/", title, description, image: posts[0].cover });

export default function BlogPage() {
  return (
    <>
      <JsonLd value={{
        "@type": "Blog",
        "@id": `${siteUrl}/blog/#blog`,
        url: `${siteUrl}/blog/`,
        name: "Egbe Blog",
        description,
        publisher: organization,
        blogPost: posts.map((post) => ({ "@type": "BlogPosting", headline: post.title, url: siteUrl + postPath(post) })),
      }} />
      <header className="blog-intro">
        <p className="blog-kicker"><span aria-hidden="true" /> Field notes &amp; guides</p>
        <h1>Egbe Blog<span>.</span></h1>
        <p>{description}</p>
      </header>
      <section className="blog-hub" aria-labelledby="latest-articles">
        <h2 className="blog-section-title" id="latest-articles">Latest articles</h2>
        <div className="blog-post-list">
          {posts.map((post) => (
            <article key={post.slug}>
              <a className="blog-card" href={postPath(post)}>
                <img src={post.cover.illustration} alt="" width={post.cover.width} height={post.cover.height} />
                <div className="blog-card-body">
                  <p className="blog-kicker">{post.category}</p>
                  <h3>{post.heading ?? post.title}</h3>
                  <p>{post.description}</p>
                  <div className="blog-card-date">
                    {post.publishedAt ? <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> : <span>Draft</span>}
                    <span aria-hidden="true">·</span>
                    <span>{post.minutes} min read</span>
                  </div>
                  <span className="blog-read-more">Read the article <span aria-hidden="true">↗</span></span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
