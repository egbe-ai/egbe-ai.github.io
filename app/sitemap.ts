import type { MetadataRoute } from "next";
import { posts, postPath } from "../lib/blog";
import { catalogPath, tools } from "../lib/tools";
import { pageCount, pagePath, topics } from "../lib/blog-catalog";
import { solutionPath, solutions, solutionsPath } from "../lib/solutions";
import { siteUrl } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", solutionsPath, "/blog/", "/career/", "/pricing/", "/privacy/", "/terms/"];
  return [
    ...pages.map((path) => ({ url: siteUrl + path })),
    ...solutions.map(item => ({ url: siteUrl + solutionPath(item) })),
    ...topics.map(topic => ({ url: siteUrl + topic.path })),
    ...Array.from({ length: pageCount - 1 }, (_, i) => ({ url: siteUrl + pagePath(i + 2) })),
    { url: siteUrl + catalogPath },
    ...tools.filter(tool => tool.href.startsWith(catalogPath)).map(tool => ({ url: siteUrl + tool.href })),
    ...posts.map((post) => ({
      url: siteUrl + postPath(post),
      lastModified: post.modifiedAt ?? post.publishedAt,
    })),
  ];
}
