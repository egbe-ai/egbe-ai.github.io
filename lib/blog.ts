import type { ComponentType, ReactNode } from "react";
import { byoa } from "../content/blog/bring-your-own-ai-agent";
import { onePlan } from "../content/blog/one-plan-100-codex-runs";
import { marketResearch } from "../content/blog/market-research-for-founders";

export type Post = {
  slug: string;
  title: string;
  heading?: ReactNode;
  description: string;
  category: string;
  publishedAt?: string;
  modifiedAt?: string;
  minutes: number;
  cover: { url: string; width: number; height: number; alt: string; illustration: string; listingOnly?: boolean };
  sections: readonly (readonly [string, string])[];
  Content: ComponentType;
};

const previewDrafts = process.env.NODE_ENV === "development" || process.env.BLOG_PREVIEW_DRAFTS === "1";
export const posts: readonly Post[] = [marketResearch, onePlan, byoa].filter((post) => post.publishedAt || previewDrafts);

export function postPath(post: Pick<Post, "slug">) {
  return `/blog/${post.slug}/`;
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}
