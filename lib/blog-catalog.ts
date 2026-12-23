import { posts, postPath, formatDate } from "./blog";

export const pageSize = 12;
export const pagePath = (page: number) => page === 1 ? "/blog/" : `/blog/page/${page}/`;
export const topicPath = (topic: string) => `/blog/topics/${topic}/`;

const subjects = {
  "growth-marketing": {
    name: "Growth & Marketing",
    intro: "Decide where to find customers and what a new customer is worth. Compare the cost of referrals, partnerships and paid placements before you commit a budget.",
    start: "next-acquisition-channel",
    step: "Start with one channel you can test this week. Then check the price of reaching a likely buyer.",
  },
  "market-research": {
    name: "Market Research",
    intro: "Find out which customers share a problem worth solving. Use reviews to form a question, then recruit people who can challenge your assumptions.",
    start: "market-research-for-founders",
    step: "Start by comparing two audiences with Codex. Take the strongest claim into a customer interview.",
  },
  "ai-agents-automation": {
    name: "AI Agents & Automation",
    intro: "Give your agent a job with clear limits. Connect a tool you already use, review a proposed change or move an existing workflow without losing track of decisions.",
    start: "bring-your-own-ai-agent",
    step: "Start by connecting your agent and verifying one small task. Review its plan before it acts.",
  },
};

type Entry = {
  topic: keyof typeof subjects;
  format?: "Egbe Guides" | "Comparisons" | "Egbe Labs";
  tags: string[];
  next: [string, string];
};

// Keep editorial links out of the browser search index.
const entries: Record<string, Entry> = {
  "group-app-store-keywords-by-buyer-intent": {
    topic: "growth-marketing", tags: ["GTM", "Marketing", "App stores"],
    next: ["market-research-for-founders", "find-more-customers-like-your-first-buyers"],
  },
  "size-your-first-waitlist-invite-batch": {
    topic: "growth-marketing", tags: ["Marketing", "Audience"],
    next: ["next-acquisition-channel", "claude-code-for-marketing"],
  },
  "is-a-free-startup-directory-listing-worth-your-time": {
    topic: "growth-marketing", tags: ["GTM", "Marketing", "Acquisition"],
    next: ["next-acquisition-channel", "marketing-stack-for-ai-agents"],
  },
  "how-to-review-ai-plan-changes": {
    topic: "ai-agents-automation", format: "Egbe Labs", tags: ["Codex", "Product plans"],
    next: ["one-plan-100-codex-runs", "review-an-ai-marketing-experiment"],
  },
  "compare-cross-promotion-partners": {
    topic: "growth-marketing", tags: ["GTM", "Marketing", "Newsletters", "Partnerships"],
    next: ["newsletter-sponsorship-calculator", "choose-a-creator-for-an-app-demo"],
  },
  "check-competitor-reviews-by-version": {
    topic: "market-research", tags: ["GTM", "Competitors", "App stores"],
    next: ["market-research-for-founders", "recruit-customer-interview-participants"],
  },
  "choose-a-qr-poster-location-for-an-app": {
    topic: "growth-marketing", tags: ["Marketing", "Offline", "Partnerships"],
    next: ["compare-cross-promotion-partners", "next-acquisition-channel"],
  },
  "referral-incentive-calculator": {
    topic: "growth-marketing", tags: ["Marketing", "Referrals", "Acquisition"],
    next: ["next-acquisition-channel", "find-more-customers-like-your-first-buyers"],
  },
  "newsletter-sponsorship-calculator": {
    topic: "growth-marketing", tags: ["Marketing", "Newsletters", "Advertising"],
    next: ["compare-cross-promotion-partners", "claude-code-for-marketing"],
  },
  "choose-a-creator-for-an-app-demo": {
    topic: "growth-marketing", tags: ["Marketing", "Creators", "Advertising"],
    next: ["newsletter-sponsorship-calculator", "next-acquisition-channel"],
  },
  "recruit-customer-interview-participants": {
    topic: "market-research", tags: ["GTM", "Interviews", "Audience"],
    next: ["find-more-customers-like-your-first-buyers", "market-research-for-founders"],
  },
  "review-an-ai-marketing-experiment": {
    topic: "ai-agents-automation", tags: ["Marketing", "Experiments", "App stores"],
    next: ["how-to-review-ai-plan-changes", "claude-code-for-marketing"],
  },
  "next-acquisition-channel": {
    topic: "growth-marketing", tags: ["GTM", "Marketing", "Acquisition", "Experiments"],
    next: ["choose-a-qr-poster-location-for-an-app", "referral-incentive-calculator"],
  },
  "claude-code-for-marketing": {
    topic: "ai-agents-automation", format: "Egbe Guides", tags: ["Marketing", "Claude Code", "Newsletters"],
    next: ["newsletter-sponsorship-calculator", "review-an-ai-marketing-experiment"],
  },
  "find-more-customers-like-your-first-buyers": {
    topic: "market-research", tags: ["GTM", "Marketing", "Audience", "Acquisition"],
    next: ["recruit-customer-interview-participants", "next-acquisition-channel"],
  },
  "ai-agent-google-ads": {
    topic: "growth-marketing", format: "Egbe Guides", tags: ["Marketing", "Google Ads", "Advertising"],
    next: ["marketing-stack-for-ai-agents", "review-an-ai-marketing-experiment"],
  },
  "marketing-stack-for-ai-agents": {
    topic: "growth-marketing", format: "Comparisons", tags: ["Marketing", "Analytics", "Attribution"],
    next: ["ai-agent-google-ads", "next-acquisition-channel"],
  },
  "polsia-alternatives": {
    topic: "ai-agents-automation", format: "Comparisons", tags: ["Polsia", "Migration"],
    next: ["migrate-from-polsia", "bring-your-own-ai-agent"],
  },
  "migrate-from-polsia": {
    topic: "ai-agents-automation", format: "Egbe Guides", tags: ["Polsia", "Migration"],
    next: ["polsia-alternatives", "bring-your-own-ai-agent"],
  },
  "market-research-for-founders": {
    topic: "market-research", format: "Egbe Guides", tags: ["GTM", "Codex", "Audience"],
    next: ["recruit-customer-interview-participants", "check-competitor-reviews-by-version"],
  },
  "one-plan-100-codex-runs": {
    topic: "ai-agents-automation", format: "Egbe Labs", tags: ["Codex", "Product plans"],
    next: ["how-to-review-ai-plan-changes", "review-an-ai-marketing-experiment"],
  },
  "bring-your-own-ai-agent": {
    topic: "ai-agents-automation", format: "Egbe Guides", tags: ["Claude Code", "Codex"],
    next: ["claude-code-for-marketing", "market-research-for-founders"],
  },
};

const published = posts.filter(post => post.publishedAt);
const slugs = new Set(published.map(post => post.slug));
export const cards = published.map(post => {
  const entry = entries[post.slug];
  if (!entry || new Set(entry.next).size !== 2 ||
      entry.next.some(slug => !slugs.has(slug) || slug === post.slug)) {
    throw new Error(`Check topic and reading recommendations for ${post.slug}`);
  }
  return {
    path: postPath(post), title: post.title, description: post.description,
    date: post.publishedAt!, label: formatDate(post.publishedAt!), minutes: post.minutes,
    image: post.cover.illustration, topic: subjects[entry.topic].name,
    format: entry.format ?? "", tags: entry.tags,
  };
});

export type Card = typeof cards[number];
export type SearchCard = Card & { headings: string[] };
export const topics = Object.entries(subjects).map(([key, subject]) => ({
  ...subject, path: topicPath(key), key,
  startCard: cards.find(card => card.path === postPath({ slug: subject.start }))!,
})).filter(topic => cards.filter(card => card.topic === topic.name).length >= 4);
export const pageCount = Math.ceil(cards.length / pageSize);
export const tags = [...new Set(cards.flatMap(card => card.tags))].sort();
export const formats = [...new Set(cards.map(card => card.format).filter(Boolean))].sort();

// Only reviewed articles may introduce or receive new links. Use the approved
// alternatives when a preferred destination is outside the current rollout.
const alternatives: Record<string, [string, string]> = {
  "referral-incentive-calculator": ["choose-a-creator-for-an-app-demo", "size-your-first-waitlist-invite-batch"],
  "choose-a-creator-for-an-app-demo": ["referral-incentive-calculator", "review-an-ai-marketing-experiment"],
  "recruit-customer-interview-participants": ["check-competitor-reviews-by-version", "size-your-first-waitlist-invite-batch"],
  "review-an-ai-marketing-experiment": ["group-app-store-keywords-by-buyer-intent", "check-competitor-reviews-by-version"],
  "check-competitor-reviews-by-version": ["recruit-customer-interview-participants", "group-app-store-keywords-by-buyer-intent"],
  "choose-a-qr-poster-location-for-an-app": ["is-a-free-startup-directory-listing-worth-your-time", "choose-a-creator-for-an-app-demo"],
  "group-app-store-keywords-by-buyer-intent": ["review-an-ai-marketing-experiment", "check-competitor-reviews-by-version"],
  "size-your-first-waitlist-invite-batch": ["recruit-customer-interview-participants", "referral-incentive-calculator"],
  "is-a-free-startup-directory-listing-worth-your-time": ["choose-a-qr-poster-location-for-an-app", "choose-a-creator-for-an-app-demo"],
};

export function readingGuide(slug: string) {
  const fallback = alternatives[slug];
  if (!fallback) return;
  const entry = entries[slug];
  const topic = topics.find(item => item.key === entry.topic);
  if (!topic) throw new Error(`Missing topic for ${slug}`);
  const candidates = [...new Set([...entry.next, ...fallback])];
  const next = candidates.filter(key => key !== slug && Object.hasOwn(alternatives, key))
    .slice(0, 2).map(key => {
      const card = cards.find(card => card.path === postPath({ slug: key }));
      if (!card) throw new Error(`Unpublished reading recommendation: ${key}`);
      return card;
    });
  if (next.length !== 2) throw new Error(`Review reading recommendations for ${slug}`);
  return { topic, tags: entry.tags, next };
}
