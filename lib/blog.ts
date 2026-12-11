import type { ComponentType } from "react";
import { byoa } from "../content/blog/bring-your-own-ai-agent";

export type Post = {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  modifiedAt?: string;
  minutes: number;
  cover: { url: string; width: number; height: number; alt: string; illustration: string };
  sections: readonly (readonly [string, string])[];
  Content: ComponentType;
};

export const posts: readonly Post[] = [byoa];

export function postPath(post: Pick<Post, "slug">) {
  return `/blog/${post.slug}/`;
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}
