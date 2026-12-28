export const catalogPath = "/tools/";

export const budgetTool = {
  title: "Google Ads budget calculator",
  href: catalogPath + "google-ads-budget-calculator/",
  description:
    "Compare your loss limit with what your first sales could cover. Check how much remains for ads after setup and fees.",
  action: "Calculate a budget",
  preview: "budget",
} as const;

export const trialTool = {
  title: "Free trial payback calculator",
  href: catalogPath + "free-trial-payback-calculator/",
  description:
    "Enter three numbers to see how much of your ad spend first payments covered. Check different plans and refunds in detail.",
  action: "Check payback",
  preview: "trial",
} as const;

export const tools = [
  budgetTool,
  trialTool,
  {
    title: "Growth Scan",
    href: "https://scan.egbe.ai/",
    description:
      "Enter your product URL to review your market, buyers and landing page. Get a suggestion for your next growth experiment.",
    action: "Open scan.egbe.ai",
    preview: "scan",
  },
] as const;
