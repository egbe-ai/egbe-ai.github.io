import type { MetadataRoute } from "next";
import { posts, postPath } from "../lib/blog";
import { siteUrl } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/blog/", "/career/", "/pricing/", "/privacy/", "/terms/"];
  return [
    ...pages.map((path) => ({ url: siteUrl + path })),
    ...posts.map((post) => ({
      url: siteUrl + postPath(post),
      lastModified: post.modifiedAt ?? post.publishedAt,
    })),
  ];
}
