import type { Illustration } from "../action-icon";

const skill = (id: string, label: string) => ({
  label, url: `https://egbe.dev/skills/egbe-os-${id}/resources/SKILL.md`, instruction: "egbe-os-" + id,
});

function marketWorkflow(path: string, label: string) {
  return {
    label,
    url: "https://egbe.dev/skills/egbe-os-product-market-research/resources/references/workflows/" + path + ".md",
    instruction: "egbe-os-product-market-research (references/workflows/" + path + ".md)",
  };
}

function playbook(path: string, label: string) {
  const url = "https://egbe.dev/playbooks/resources/" + path + ".md";
  return { label, url, instruction: label + " (" + url + ")" };
}

const channel = (path: string, name: string) => playbook("market-and-acquisition/channels/" + path, name + " playbook");

export const methods = {
  quiz: skill("quiz-funnel", "Quiz funnels"),
  build: skill("product-build", "Product development"),
  trends: skill("organic-trend-watch", "Short-video research"),
  video: skill("product-demo-video", "Product demo guide"),
  search: skill("search", "Web search"),
  read: skill("scrape", "Web data extraction"),
  images: skill("images", "Image library"),
  analytics: skill("analytics", "Product analytics"),
  market: skill("product-market-research", "Market research"),
  archives: marketWorkflow("competitor-ads", "Ad archive search"),
  buyerPath: marketWorkflow("funnel-teardown", "Competitor funnels"),
  reviews: marketWorkflow("review-mining", "G2 & Trustpilot reviews"),
  keywords: marketWorkflow("keyword-economics", "Keyword volume & costs"),
  communities: marketWorkflow("community-demand", "Community research"),
  markets: marketWorkflow("geography-comparison", "Country comparison"),
  pricing: marketWorkflow("pricing-and-monetization", "Pricing research"),
  audience: marketWorkflow("target-audience", "Buyer research"),
  channels: marketWorkflow("acquisition-channels", "Channel research"),
  formats: marketWorkflow("tiktok-reels-market-trends", "Video format research"),
  google: skill("google-ads", "Google Ads skill"),
  meta: skill("meta-ads", "Meta Ads skill"),
  redditOrganic: skill("reddit-organic", "Reddit research"),
  reddit: skill("reddit-ads", "Reddit Ads skill"),
  openai: skill("openai-ads", "OpenAI Ads skill"),
  linkedin: skill("linkedin-ads", "LinkedIn Ads skill"),
  costs: skill("saas-unit-economics", "Unit economics"),
  payments: skill("payments", "Payments"),
  landing: skill("campaign-landing-page", "Campaign pages"),
  destination: skill("destination-readiness", "Destination checks"),
  knowledge: skill("gtm-knowledge", "GTM research"),
  research: skill("research", "Research"),
  paidTest: {
    label: "Paid acquisition loop",
    url: "https://egbe.dev/skills/egbe-os-product-routines/resources/references/presets/paid-acquisition-test.md",
    instruction: "egbe-os-product-routines (paid-acquisition-test)",
  },
  signals: {
    label: "Market Signals",
    url: "https://egbe.dev/skills/egbe-os-product-routines/resources/references/presets/market-signals.md",
    instruction: "egbe-os-product-routines (market-signals)",
  },
  reports: skill("product-report", "Product reports"),
  redditPlan: channel("reddit", "Reddit"),
  youtube: channel("youtube", "YouTube"),
  social: channel("x-and-threads", "X & Threads"),
  paidSearch: channel("google-search", "Google Search"),
  metaPlan: channel("meta", "Meta"),
  linkedinPlan: channel("linkedin", "LinkedIn"),
  openaiPlan: channel("openai", "OpenAI"),
  organic: playbook("market-and-acquisition/organic", "Organic playbook"),
  choose: playbook("market-and-acquisition/choose-test", "Choose a test"),
  diagnose: playbook("product/diagnose", "Product diagnosis"),
};

type Action = {
  title: string;
  text: string;
  method: keyof typeof methods;
  icon: Illustration;
};

export type Flow = {
  id: string;
  label: string;
  steps: [Action, Action, Action];
  output: string;
  example?: { summary: string; detail: string };
  prompt: string;
};

export type Story = {
  title: string;
  headline: [string, string];
  accountLine?: string;
  pitch: string;
  heading: string;
  workflow: string;
  flows: [Flow] | [Flow, Flow, Flow] | [Flow, Flow, Flow, Flow];
  faq: [string, string][];
  closing: string;
};
