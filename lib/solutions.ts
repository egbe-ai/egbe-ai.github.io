export const solutionsPath = "/solutions/";
export const redditPath = solutionsPath + "reddit-marketing/";

export const goals = {
  organic: "Grow organically",
  paid: "Test & scale paid channels",
  research: "Choose your next channel",
};

// The footer, directory and sitemap list every entry. The header shows menuGroups only.
export const solutions = [
  { id: "reddit-marketing", goal: "organic", title: "Reddit Marketing", hint: "Find the right conversations" },
  { id: "free-tools", goal: "organic", title: "Free Tools & Quizzes", hint: "Turn a question into a tool" },
  { id: "tiktok-reels", goal: "organic", title: "TikTok & Reels Ideas", hint: "Pick your next video idea" },
  { id: "youtube-videos", goal: "organic", title: "YouTube Product Videos", hint: "Show a product in action" },
  { id: "x-threads", goal: "organic", title: "X & Threads Marketing", hint: "Write posts from real questions" },
  { id: "seo-content", goal: "organic", title: "SEO Content Planning", hint: "Decide what to write or update" },
  { id: "google-search-ads", goal: "paid", title: "Google Search Ads", hint: "Use your account or Egbe’s" },
  { id: "meta-ads", goal: "paid", title: "Facebook & Instagram Ads", hint: "Test two ads with one audience" },
  { id: "reddit-ads", goal: "paid", title: "Reddit Ads", hint: "Reach relevant communities" },
  { id: "openai-ads", goal: "paid", title: "OpenAI Ads", hint: "Promote your egbe.app page" },
  { id: "linkedin-ads", goal: "paid", title: "LinkedIn Ads", hint: "Reach buyers by job title" },
  { id: "ad-spend", goal: "paid", title: "Ad Spend Review", hint: "Compare cost per new buyer" },
  { id: "campaign-landing-pages", goal: "paid", title: "Campaign Landing Pages", hint: "Match the page to the ad" },
  { id: "channel-research", goal: "research", title: "Channel Research", hint: "Compare your next two options" },
  { id: "competitor-ads", goal: "research", title: "Competitor Ads & Funnels", hint: "Follow an ad to the offer" },
  { id: "customer-reviews", goal: "research", title: "Customer Review Research", hint: "Learn why customers switch" },
  { id: "keyword-research", goal: "research", title: "Keyword Research & Costs", hint: "Weigh search demand and cost" },
  { id: "market-expansion", goal: "research", title: "Market Expansion", hint: "Choose a country to test" },
  { id: "competitor-monitoring", goal: "research", title: "Competitor Monitoring", hint: "Catch changes worth acting on" },
  { id: "growth-review", goal: "research", title: "Growth Review", hint: "Find where signups get stuck" },
  { id: "pricing-research", goal: "research", title: "Pricing Research", hint: "Compare pay per use with a subscription" },
] as const satisfies readonly { id: string; goal: keyof typeof goals; title: string; hint: string }[];

export type Solution = typeof solutions[number];
export type SolutionId = Solution["id"];

// The short header menu. "All solutions" in the menu leads to the rest.
export const menuGroups: { title: string; ids: SolutionId[] }[] = [
  { title: "Grow organically", ids: ["reddit-marketing", "seo-content", "tiktok-reels", "x-threads"] },
  { title: "Run paid ads", ids: ["google-search-ads", "meta-ads", "reddit-ads", "linkedin-ads"] },
  { title: "Research your market", ids: ["channel-research", "competitor-ads", "keyword-research", "customer-reviews"] },
];

export function solutionPath(solution: Solution) {
  return solutionsPath + solution.id + "/";
}
