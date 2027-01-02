import { posts, postPath, formatDate, previewDrafts } from "./blog";
import type { SolutionId } from "./solutions";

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

const guideSteps = ["start", "apply", "measure"] as const;
type SolutionGuide = {
  step: typeof guideSteps[number];
  relevance: "direct" | "supporting";
  title?: string;
  previewOnly?: boolean;
};

type Entry = {
  topic: keyof typeof subjects;
  format?: "Egbe Guides" | "Comparisons" | "Egbe Labs";
  tags: string[];
  next: [string, string];
  solutions?: Partial<Record<SolutionId, SolutionGuide>>;
};

// Keep editorial links out of the browser search index.
const entries: Record<string, Entry> = {
  "apple-ads-category-vs-competitor-keywords": {
    topic: "growth-marketing", tags: ["Marketing", "Advertising", "App stores"],
    next: ["next-acquisition-channel", "check-competitor-reviews-by-version"],
  },
  "ga4-session-source-vs-purchase-credit": {
    topic: "growth-marketing", tags: ["Marketing", "Analytics", "Newsletters"],
    next: ["marketing-stack-for-ai-agents", "newsletter-sponsorship-calculator"],
  },
  "small-list-subject-line-test": {
    topic: "growth-marketing", tags: ["Marketing", "Experiments", "Newsletters"],
    next: ["claude-code-for-marketing", "next-acquisition-channel"],
  },
  "weekly-competitor-price-monitoring": {
    topic: "market-research", format: "Egbe Guides", tags: ["GTM", "Marketing", "Competitors", "Pricing"],
    solutions: {
      "competitor-monitoring": { step: "apply", relevance: "direct", previewOnly: true },
      "pricing-research": { step: "apply", relevance: "supporting", previewOnly: true },
    },
    next: ["check-competitor-reviews-by-version", "review-an-ai-marketing-experiment"],
  },
  "check-an-ai-market-research-claim": {
    topic: "market-research", tags: ["GTM", "Audience"],
    next: ["market-research-for-founders", "find-more-customers-like-your-first-buyers"],
  },
  "when-to-automate-a-weekly-marketing-report": {
    topic: "ai-agents-automation", tags: ["Marketing", "Analytics", "Newsletters"],
    solutions: {
      "competitor-monitoring": { step: "measure", relevance: "supporting", title: "Compare the time spent on repeated checks", previewOnly: true },
    },
    next: ["claude-code-for-marketing", "check-ai-marketing-report-date-ranges"],
  },
  "cost-of-one-ai-marketing-task": {
    topic: "ai-agents-automation", tags: ["Marketing", "Competitors"],
    next: ["claude-code-for-marketing", "ai-agent-google-ads"],
  },
  "when-to-count-a-stripe-checkout-payment": {
    topic: "growth-marketing", tags: ["Marketing", "Analytics", "Attribution"],
    next: ["marketing-stack-for-ai-agents", "claude-code-for-marketing"],
  },
  "compare-shopify-and-ga4-orders-when-totals-match": {
    topic: "growth-marketing", tags: ["Marketing", "Analytics", "Attribution"],
    solutions: {
      "campaign-landing-pages": { step: "measure", relevance: "supporting", title: "Match recorded purchases to paid orders" },
    },
    next: ["marketing-stack-for-ai-agents", "ai-agent-google-ads"],
  },
  "check-ai-marketing-report-date-ranges": {
    topic: "growth-marketing", tags: ["Marketing", "Analytics", "Advertising"],
    solutions: {
      "growth-review": { step: "apply", relevance: "supporting", title: "Check for incomplete days before comparing groups" },
      "ad-spend": { step: "start", relevance: "supporting", title: "Check which days both reports cover" },
    },
    next: ["marketing-stack-for-ai-agents", "ai-agent-google-ads"],
  },
  "google-ads-conversion-actions-for-purchase-bidding": {
    topic: "growth-marketing", tags: ["Marketing", "Google Ads", "Advertising", "Analytics"],
    solutions: {
      "google-search-ads": { step: "measure", relevance: "supporting", title: "Check which actions count for purchase bidding" },
    },
    next: ["ai-agent-google-ads", "marketing-stack-for-ai-agents"],
  },
  "compare-second-purchases-over-the-same-window": {
    topic: "growth-marketing", tags: ["Marketing", "Analytics", "Audience"],
    solutions: {
      "pricing-research": { step: "measure", relevance: "supporting", previewOnly: true },
      "growth-review": { step: "measure", relevance: "supporting", title: "Compare groups after the same number of days", previewOnly: true },
    },
    next: ["market-research-for-founders", "marketing-stack-for-ai-agents"],
  },
  "count-paid-subscription-renewals": {
    topic: "growth-marketing", tags: ["Analytics", "Marketing"],
    solutions: { "pricing-research": { step: "measure", relevance: "supporting", previewOnly: true } },
    next: ["check-subscription-payback-from-collected-payments", "marketing-stack-for-ai-agents"],
  },
  "flat-fee-or-commission-for-an-app-demo": {
    topic: "growth-marketing", tags: ["Marketing", "Creators", "Advertising"],
    next: ["choose-a-creator-for-an-app-demo", "claude-code-for-marketing"],
  },
  "app-store-featuring-nomination-for-an-update": {
    topic: "growth-marketing", tags: ["Marketing", "App stores"],
    solutions: {
      "youtube-videos": { step: "apply", relevance: "supporting", title: "Check what viewers can verify in an app demo", previewOnly: true },
    },
    next: ["market-research-for-founders", "next-acquisition-channel"],
  },
  "localize-app-store-screenshots-or-text-first": {
    topic: "growth-marketing", tags: ["Marketing", "App stores"],
    solutions: {
      "market-expansion": { step: "apply", relevance: "supporting", title: "Check a translated App Store claim against the screen" },
    },
    next: ["market-research-for-founders", "next-acquisition-channel"],
  },
  "do-lifetime-sales-prove-subscription-demand": {
    topic: "growth-marketing", tags: ["Marketing", "App stores", "Analytics"],
    solutions: { "pricing-research": { step: "start", relevance: "supporting", previewOnly: true } },
    next: ["next-acquisition-channel", "ai-agent-google-ads"],
  },
  "compare-acquisition-costs-including-founder-time": {
    topic: "growth-marketing", tags: ["GTM", "Marketing", "Acquisition"],
    solutions: {
      "channel-research": { step: "measure", relevance: "supporting", title: "Compare two channels after counting your hours", previewOnly: true },
      "ad-spend": { step: "measure", relevance: "supporting", title: "Compare time and cost per buyer for a forum and a newsletter ad" },
    },
    next: ["marketing-stack-for-ai-agents", "next-acquisition-channel"],
  },
  "check-subscription-payback-from-collected-payments": {
    topic: "growth-marketing", tags: ["Marketing", "Acquisition", "Analytics"],
    next: ["marketing-stack-for-ai-agents", "ai-agent-google-ads"],
  },
  "group-app-store-keywords-by-buyer-intent": {
    topic: "growth-marketing", tags: ["GTM", "Marketing", "App stores"],
    solutions: {
      "seo-content": { step: "start", relevance: "supporting", title: "Decide when two searches belong on one page" },
    },
    next: ["market-research-for-founders", "find-more-customers-like-your-first-buyers"],
  },
  "size-your-first-waitlist-invite-batch": {
    topic: "growth-marketing", tags: ["Marketing", "Audience"],
    next: ["next-acquisition-channel", "claude-code-for-marketing"],
  },
  "is-a-free-startup-directory-listing-worth-your-time": {
    topic: "growth-marketing", tags: ["GTM", "Marketing", "Acquisition"],
    solutions: {
      "channel-research": { step: "measure", relevance: "supporting", title: "Check which visits came from a directory in the first week" },
    },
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
    solutions: {
      "customer-reviews": { step: "apply", relevance: "direct", title: "Check whether an old review still describes the product" },
      "competitor-monitoring": { step: "apply", relevance: "supporting", title: "Check a product change against release notes" },
    },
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
    solutions: {
      "tiktok-reels": { step: "apply", relevance: "supporting", title: "Compare two 30-second scripts for the same app" },
      "youtube-videos": { step: "start", relevance: "supporting", title: "Decide what your demo needs to show" },
    },
    next: ["newsletter-sponsorship-calculator", "next-acquisition-channel"],
  },
  "recruit-customer-interview-participants": {
    topic: "market-research", tags: ["GTM", "Interviews", "Audience"],
    solutions: {
      "customer-reviews": { step: "apply", relevance: "supporting", title: "Recruit people to test what you learned from reviews", previewOnly: true },
    },
    next: ["find-more-customers-like-your-first-buyers", "market-research-for-founders"],
  },
  "review-an-ai-marketing-experiment": {
    topic: "ai-agents-automation", tags: ["Marketing", "Experiments", "App stores"],
    next: ["how-to-review-ai-plan-changes", "claude-code-for-marketing"],
  },
  "next-acquisition-channel": {
    topic: "growth-marketing", tags: ["GTM", "Marketing", "Acquisition", "Experiments"],
    solutions: {
      "reddit-marketing": { step: "apply", relevance: "supporting", title: "Test a new acquisition channel in 14 days", previewOnly: true },
      "channel-research": { step: "apply", relevance: "direct", title: "Compare two channels and plan a 14-day test", previewOnly: true },
    },
    next: ["choose-a-qr-poster-location-for-an-app", "referral-incentive-calculator"],
  },
  "claude-code-for-marketing": {
    topic: "ai-agents-automation", format: "Egbe Guides", tags: ["Marketing", "Claude Code", "Newsletters"],
    next: ["newsletter-sponsorship-calculator", "review-an-ai-marketing-experiment"],
  },
  "find-more-customers-like-your-first-buyers": {
    topic: "market-research", tags: ["GTM", "Marketing", "Audience", "Acquisition"],
    solutions: {
      "reddit-marketing": { step: "start", relevance: "supporting", title: "Find communities where your buyers ask for help", previewOnly: true },
      "x-threads": { step: "start", relevance: "supporting", title: "Turn a buyer interview into searches for conversations", previewOnly: true },
      "seo-content": { step: "start", relevance: "supporting", title: "Find the words customers use when looking for help", previewOnly: true },
      "reddit-ads": { step: "start", relevance: "supporting", title: "Check community demand before planning a paid test", previewOnly: true },
    },
    next: ["recruit-customer-interview-participants", "next-acquisition-channel"],
  },
  "ai-agent-google-ads": {
    topic: "growth-marketing", format: "Egbe Guides", tags: ["Marketing", "Google Ads", "Advertising"],
    solutions: {
      "google-search-ads": { step: "start", relevance: "direct", title: "Set a budget for your first Google Search campaign", previewOnly: true },
      "ad-spend": { step: "start", relevance: "supporting", title: "Decide what you can spend to win a customer", previewOnly: true },
      "keyword-research": { step: "start", relevance: "supporting", title: "Work out what a first payment leaves for advertising", previewOnly: true },
    },
    next: ["marketing-stack-for-ai-agents", "review-an-ai-marketing-experiment"],
  },
  "marketing-stack-for-ai-agents": {
    topic: "growth-marketing", format: "Comparisons", tags: ["Marketing", "Analytics", "Attribution"],
    solutions: {
      "reddit-marketing": { step: "measure", relevance: "supporting", title: "Trace your first sales back to their source", previewOnly: true },
      "google-search-ads": { step: "measure", relevance: "supporting", title: "Check which payments came from paid search", previewOnly: true },
      "ad-spend": { step: "measure", relevance: "supporting", title: "Check your purchase data before comparing campaigns", previewOnly: true },
      "campaign-landing-pages": { step: "measure", relevance: "supporting", title: "Check for duplicate events after checkout", previewOnly: true },
      "meta-ads": { step: "measure", relevance: "supporting", title: "Match purchases to campaigns before comparing ads", previewOnly: true },
      "growth-review": { step: "measure", relevance: "supporting", title: "Check the events behind a first payment", previewOnly: true },
    },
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
    solutions: {
      "channel-research": { step: "start", relevance: "supporting", title: "Find where your buyers already look for help", previewOnly: true },
      "competitor-ads": { step: "start", relevance: "supporting", title: "Compare competitor offers and the ads behind them", previewOnly: true },
      "market-expansion": { step: "start", relevance: "supporting", title: "Compare local alternatives and buyer access", previewOnly: true },
    },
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

// Keep editorial matches server-side. One useful article per step, in reader order.
export function solutionGuides(id: SolutionId) {
  const candidates = published.flatMap(post => {
    const guide = entries[post.slug]?.solutions?.[id];
    if (!guide || (guide.previewOnly && !previewDrafts)) return [];
    return [{ post, guide }];
  }).sort((a, b) =>
    Number(b.guide.relevance === "direct") - Number(a.guide.relevance === "direct") ||
    b.post.publishedAt!.localeCompare(a.post.publishedAt!) ||
    a.post.slug.localeCompare(b.post.slug)
  );
  return guideSteps.flatMap(step => {
    const pick = candidates.find(({ guide }) => guide.step === step);
    if (!pick) return [];
    const { post, guide } = pick;
    return [{
      step, path: postPath(post), title: guide.title ?? post.title,
      image: post.cover.illustration, minutes: post.minutes, topic: subjects[entries[post.slug].topic].name,
    }];
  });
}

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
  "apple-ads-category-vs-competitor-keywords": ["group-app-store-keywords-by-buyer-intent", "localize-app-store-screenshots-or-text-first"],
  "ga4-session-source-vs-purchase-credit": ["compare-shopify-and-ga4-orders-when-totals-match", "check-ai-marketing-report-date-ranges"],
  "small-list-subject-line-test": ["size-your-first-waitlist-invite-batch", "review-an-ai-marketing-experiment"],
  "weekly-competitor-price-monitoring": ["check-competitor-reviews-by-version", "review-an-ai-marketing-experiment"],
  "check-an-ai-market-research-claim": ["recruit-customer-interview-participants", "check-competitor-reviews-by-version"],
  "when-to-automate-a-weekly-marketing-report": ["check-ai-marketing-report-date-ranges", "review-an-ai-marketing-experiment"],
  "cost-of-one-ai-marketing-task": ["review-an-ai-marketing-experiment", "check-competitor-reviews-by-version"],
  "when-to-count-a-stripe-checkout-payment": ["count-paid-subscription-renewals", "check-subscription-payback-from-collected-payments"],
  "compare-shopify-and-ga4-orders-when-totals-match": ["google-ads-conversion-actions-for-purchase-bidding", "compare-second-purchases-over-the-same-window"],
  "check-ai-marketing-report-date-ranges": ["compare-acquisition-costs-including-founder-time", "compare-second-purchases-over-the-same-window"],
  "google-ads-conversion-actions-for-purchase-bidding": ["compare-acquisition-costs-including-founder-time", "review-an-ai-marketing-experiment"],
  "compare-second-purchases-over-the-same-window": ["recruit-customer-interview-participants", "check-subscription-payback-from-collected-payments"],
  "count-paid-subscription-renewals": ["do-lifetime-sales-prove-subscription-demand", "compare-second-purchases-over-the-same-window"],
  "flat-fee-or-commission-for-an-app-demo": ["compare-acquisition-costs-including-founder-time", "referral-incentive-calculator"],
  "app-store-featuring-nomination-for-an-update": ["check-competitor-reviews-by-version", "review-an-ai-marketing-experiment"],
  "localize-app-store-screenshots-or-text-first": ["group-app-store-keywords-by-buyer-intent", "review-an-ai-marketing-experiment"],
  "do-lifetime-sales-prove-subscription-demand": ["group-app-store-keywords-by-buyer-intent", "check-competitor-reviews-by-version"],
  "compare-acquisition-costs-including-founder-time": ["is-a-free-startup-directory-listing-worth-your-time", "choose-a-qr-poster-location-for-an-app"],
  "check-subscription-payback-from-collected-payments": ["referral-incentive-calculator", "review-an-ai-marketing-experiment"],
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
