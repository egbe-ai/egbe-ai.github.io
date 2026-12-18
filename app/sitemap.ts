import type { MetadataRoute } from "next";
import { posts, postPath } from "../lib/blog";
import { catalogPath, tools } from "../lib/tools";
import { siteUrl } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/blog/", "/career/", "/pricing/", "/privacy/", "/terms/"];
  return [
    ...pages.map((path) => ({ url: siteUrl + path })),
    { url: siteUrl + catalogPath },
    ...tools.filter(tool => tool.href.startsWith(catalogPath)).map(tool => ({ url: siteUrl + tool.href })),
    ...posts.map((post) => ({
      url: siteUrl + postPath(post),
      lastModified: post.modifiedAt ?? post.publishedAt,
    })),
  ];
}
