import type { Story } from "./schema";

export default {
  title: "Check keyword search volume and cost per click",
  headline: ["Which searches", "are worth targeting?"],
  pitch: "With Egbe, your agent can check search volume, historical click costs and which advertisers show up in your market before you open an ad account.",
  heading: "Should you write a page or buy the click?",
  workflow: "Egbe’s Search playbook checks the intent behind a query. Its cost tools compare historical click prices with what you can afford to spend on a customer.",
  flows: [
    {
      id: "demand",
      label: "Check demand",
      steps: [
        { icon: "question", method: "audience", title: "Start with a buyer need", text: "Find the words people use to describe the problem you solve." },
        { icon: "bars", method: "keywords", title: "Look up volume", text: "Compare searches in your country and language using Egbe’s market research." },
        { icon: "search", method: "paidSearch", title: "Check search intent", text: "Inspect ambiguous results to see whether people want a product like yours." }
      ],
      output: "Buyer queries with available search volume, market, source and date.",
      prompt: "Read my offer and confirm buyer, market and language. Use keyword_economics in the configured project to look up volume, cost and visible advertisers, or use a supplied export. Use Google Ads ideas only if connected. Preserve source, dates, currency and missing values. Use search results to check ambiguous phrases. Group queries by buyer task and separate measured demand from unverified ideas."
    },
    {
      id: "cost",
      label: "Check click costs",
      steps: [
        { icon: "wallet", method: "keywords", title: "Read the cost data", text: "See which prices are historical averages and which are bid estimates." },
        { icon: "funnel", method: "analytics", title: "Check conversion rates", text: "Use tracked visits and new buyers when there is enough data." },
        { icon: "target", method: "costs", title: "Set a ceiling", text: "Find the most you could pay for a click at your target cost per buyer." }
      ],
      output: "A click cost you could afford, with the assumptions that matter most.",
      prompt: "For my selected keywords, read available keyword_economics cost and bid data in one market and currency. Separate historical click costs, bid ranges and actual campaign spend. Use my target acquisition cost and conversion evidence to estimate an affordable click. Show sensitivity to assumptions. Never change bids."
    },
    {
      id: "channel",
      label: "Choose SEO or ads",
      steps: [
        { icon: "site", method: "read", title: "Look at your pages", text: "See which searches you can serve by improving an existing page." },
        { icon: "ad", method: "paidSearch", title: "Check paid potential", text: "Find buyer searches that lead to a relevant offer at a plausible cost." },
        { icon: "decide", method: "choose", title: "Prioritize the work", text: "Choose where to write, where to test ads and where demand is still uncertain." }
      ],
      output: "A next step for each query group, with a reason to invest or wait.",
      prompt: "Use the validated query groups, available cost evidence, current pages and my budget. Compare buyer intent and existing coverage. Recommend an update, a new page, a small paid test or a deferral for each group. State what evidence would change the choice. Do not launch."
    }
  ],
  faq: [
    ["Do I need a Google Ads account?", "No. The market research workflow in an Egbe project can look up demand and historical costs without your own ad account. Research calls can cost money. A connected Google Ads account also lets you request keyword ideas."],
    ["Is an estimated bid the same as a paid click?", "No. A bid range describes an auction estimate. Report actual cost per click only when spend and click data support it."],
    ["What if I don’t know my conversion rate?", "Try a range and label each value as an assumption. You can use a small test to replace those assumptions with observed results."]
  ],
  closing: "Find your most promising searches"
} satisfies Story;
