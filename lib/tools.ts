export const catalogPath = "/tools/";

export const budgetTool = {
  title: "Google Ads budget calculator",
  href: catalogPath + "google-ads-budget-calculator/",
  description:
    "Use your first sales, costs and loss limit to see how much you can set aside for clicks after setup and fees.",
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
