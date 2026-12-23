import type { Story } from "./schema";

export default {
  title: "Market expansion analysis by country",
  headline: ["Which market should", "you enter next?"],
  pitch: "Egbe lets your agent compare search demand, click costs and competitor prices by country. See where to start and what to confirm before taking orders.",
  heading: "Can you serve buyers in this market?",
  workflow: "Egbe’s research tools compare the same customer need across countries. Its destination checks reveal what a local buyer would encounter on your site.",
  flows: [
    {
      id: "demand",
      label: "Compare markets",
      steps: [
        { icon: "map", method: "markets", title: "Find local terms", text: "Check how buyers describe the same task in each market." },
        { icon: "search", method: "search", title: "Check the results", text: "See which products and alternatives show up for local searches." },
        { icon: "bars", method: "keywords", title: "Compare demand", text: "Compare search volume and click costs for the same buyer need and time period." }
      ],
      output: "A country shortlist with local search evidence and any gaps in the comparison.",
      prompt: "Confirm my offer, buyer, candidate countries, languages and current market. Find local ways to express the same need. Use keyword_economics for comparable search demand and click costs where available. Compare demand for matching periods and check search intent with public sources. Link evidence and mark gaps, including missing language coverage. Leave markets unranked if evidence is not comparable."
    },
    {
      id: "cost",
      label: "Estimate costs",
      steps: [
        { icon: "wallet", method: "pricing", title: "Check local pricing", text: "Review what alternatives charge and what buyers get for that price." },
        { icon: "compare", method: "costs", title: "Include local costs", text: "Factor in support, payment fees and localization work." },
        { icon: "target", method: "costs", title: "Set a limit", text: "Estimate what you could afford to spend on a new customer in each market." }
      ],
      output: "A cost comparison that includes local prices, acquisition and support.",
      prompt: "Use market-specific prices, acquisition evidence, margins and expected support costs. Clarify currencies, dates and conversion assumptions. Compare acquisition headroom, flag missing costs and show which input could reverse the shortlist. Do not spend or create campaigns."
    },
    {
      id: "ready",
      label: "Check readiness",
      steps: [
        { icon: "site", method: "destination", title: "Read the offer", text: "Check the language, currency and terms buyers see on the page." },
        { icon: "check", method: "markets", title: "List payment gaps", text: "Compare local payment expectations with the methods you confirm you support." },
        { icon: "route", method: "choose", title: "Plan a local test", text: "Identify what must change before you send your first visitors." }
      ],
      output: "A list of launch blockers and a small test for a market you can serve.",
      prompt: "For the selected market, review the path from offer to first use. Check visible language, price and onboarding using public or authorized test data. Review only documented payment support. Ask me to confirm any unknowns. Report unverified steps. Propose a limited test only if critical blockers are addressed. Do not transact."
    }
  ],
  faq: [
    ["Can Egbe pick a country from search volume alone?", "A volume estimate is a starting point. Your agent also needs comparable intent, costs and a way to serve customers there."],
    ["What if my data comes from different months?", "Ask your agent to find a common period or explain why seasonality could affect the comparison. Leave the ranking open until the inputs match."],
    ["Do I need to translate the whole product?", "Map the smallest complete journey first. If a buyer reaches an untranslated checkout or unsupported payment method, fix that before sending traffic."]
  ],
  closing: "Shortlist a market for your product"
} satisfies Story;
