import type { Story } from "./schema";

export default {
  title: "Competitor ad analysis for Google and Meta",
  headline: ["See what happens", "after a competitor’s ad."],
  pitch: "Egbe searches Google and Meta ad archives for your competitors. Your agent checks the offers it can reach and suggests a test for your own page.",
  heading: "What are competitors asking buyers to do?",
  workflow: "Start with dated ad links. Where the copy and destination are visible, your agent compares the promise with the price, trial or signup a buyer sees.",
  flows: [
    {
      id: "ads",
      label: "Find their ads",
      steps: [
        { icon: "account", method: "market", title: "Identify advertisers", text: "Match a product to the company or brand that places its ads." },
        { icon: "ad", method: "archives", title: "Search ad archives", text: "Find Google and Meta ad records and keep the original links." },
        { icon: "compare", method: "research", title: "Group the offers", text: "Separate changes in the offer from simple variations in ad copy." }
      ],
      output: "A collection of public ads grouped by offer, with links and dates you can check.",
      prompt: "Ask for competitor names, domains, market and networks. Use the competitor_ads workflow to search Google and Meta archives, verify advertiser identity and record source links and observation dates. Group offers only for visible creative. Flag missing copy, uncertain matches, duplicates and unavailable archives. Do not infer spend or performance."
    },
    {
      id: "route",
      label: "Trace the offer",
      steps: [
        { icon: "quote", method: "buyerPath", title: "Read the promise", text: "Record what the ad offers and who it appears to target." },
        { icon: "site", method: "read", title: "Check the destination", text: "Verify the price, limits and trial terms visible on the public page." },
        { icon: "route", method: "destination", title: "Find the first hurdle", text: "See where the visitor is asked for an account, card or sales call." }
      ],
      output: "An ad-to-page comparison.",
      example: {
        summary: "The ad offers a free trial. The US page shows 14 days free on Pro only.",
        detail: "The next screen requires sign-in, so the card requirement is unknown. If your trial has limits, test stating them next to the button and compare signup completion rates.",
      },
      prompt: "Use a public ad archive or ad and destination URLs I supply. Inspect the destination without clicking paid placements or submitting forms. Compare promise, plan, price and CTA for the same market. Stop at logins and label inaccessible steps. Save dated evidence and identify the biggest mismatch."
    },
    {
      id: "test",
      label: "Plan your test",
      steps: [
        { icon: "compare", method: "market", title: "Compare your offer", text: "Spot differences that matter to the same buyer." },
        { icon: "draft", method: "landing", title: "Write your version", text: "Change one claim or next step using evidence from your product." },
        { icon: "funnel", method: "analytics", title: "Choose the outcome", text: "Pick a measurable action that would tell you whether the change helped." }
      ],
      output: "An original change to try on your page and a way to judge it.",
      prompt: "Compare verified rival offers against my current page and product capabilities. Identify one relevant source of friction. Propose an original change, an expected customer action and a measurement plan. Explain why the competitor’s results remain unknown. Do not change the page."
    }
  ],
  faq: [
    ["Can I tell whether their ad is profitable?", "No. A visible ad or long run time can’t tell you the advertiser’s acquisition costs, sales or margin."],
    ["What if I can’t find an ad?", "Provide a public link or a screenshot you’re allowed to share. Your agent can label the missing steps and still review the offer."],
    ["Can it follow an app install or a paywall?", "The public review stops at the last accessible step. You can provide your own permitted screenshots to extend the comparison."]
  ],
  closing: "Investigate a competitor’s offer"
} satisfies Story;
