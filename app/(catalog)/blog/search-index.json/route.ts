import { cards } from "../../../../lib/blog-catalog";
import { posts, postPath } from "../../../../lib/blog";

export const dynamic = "force-static";

// The static export enriches section labels with the rendered article headings.
export function GET() {
  const sections = new Map(posts.map(post => [postPath(post), post.sections]));
  return Response.json(cards.map(card => ({
    ...card, headings: sections.get(card.path)?.map(([, label]) => label) ?? [],
  })));
}
