import type { Story } from "./schema";

export default {
  title: "Monitor competitor pricing and product changes",
  headline: ["Know when a competitor", "changes the offer."],
  pitch: "With Egbe, your agent can compare public pricing and product pages on a schedule you approve. Get a report when a change could affect a sale.",
  heading: "Which changes deserve your attention?",
  workflow: "Egbe’s Market Signals routine gives your agent a way to track the same prices and features over time. Your agent runs each check and links to the evidence.",
  flows: [
    {
      id: "baseline",
      label: "Pick pages",
      steps: [
        { icon: "target", method: "signals", title: "Choose what matters", text: "Pick a change that would affect a sales conversation or pricing decision." },
        { icon: "site", method: "read", title: "Record the offer", text: "Capture the public price, plan limits and trial terms for the same market." },
        { icon: "draft", method: "reports", title: "Save the evidence", text: "Keep the page link and observation date so you can verify a later change." }
      ],
      output: "A dated starting point for the prices, limits and offers you care about.",
      prompt: "Use the market-signals preset. Ask which competitor changes would affect my decisions. Select public URLs and fields, record locale, currency, billing interval and observation date, and save a dated comparison in my authorized workspace after approval. Keep unavailable fields explicit. Do not schedule checks yet."
    },
    {
      id: "changes",
      label: "Check changes",
      steps: [
        { icon: "compare", method: "read", title: "Compare versions", text: "See the old and current terms side by side with their source links." },
        { icon: "check", method: "market", title: "Rule out false alarms", text: "Check for currency, billing period or location differences." },
        { icon: "decide", method: "signals", title: "Choose a response", text: "Identify whether the change affects your offer or simply needs another check." }
      ],
      output: "A report on changes to verify.",
      example: {
        summary: "The same US monthly plan included 5 seats on Dec 21 and 3 on Dec 28.",
        detail: "Monthly billing still costs $12. The $9 monthly rate requires annual billing. Confirm the new seat limit in the plan terms before updating your sales comparison.",
      },
      prompt: "Use the market-signals preset. Find the previous dated observation or ask for one. Recheck the same public pages, market and billing settings. Compare like for like. Separate verified changes, possible experiments and collection failures. Show before and after evidence and recommend an action only for material differences."
    },
    {
      id: "monitor",
      label: "Repeat checks",
      steps: [
        { icon: "time", method: "signals", title: "Choose a schedule", text: "Set the frequency and cost you are comfortable with if your agent supports scheduling." },
        { icon: "link", method: "read", title: "Repeat the same check", text: "Revisit the selected pages and flag failed checks separately from changes." },
        { icon: "inbox", method: "reports", title: "Verify the report", text: "Check that a scheduled result reaches the agreed workspace." }
      ],
      output: "An agreed monitoring schedule and a delivery check, or a checklist to run manually.",
      prompt: "Use the market-signals preset in Egbe product routines. Check whether my agent supports scheduling. Confirm scope, frequency, costs, trigger conditions and a private report destination. Ask before enabling any recurrence or paid checks. If approved, set up a local scheduled report, verify the first run and flag pending delivery. Otherwise provide manual instructions. Never send external notifications."
    }
  ],
  faq: [
    ["Does Egbe run the monitor for me?", "Your agent runs the checks. If it supports schedules, you can separately approve a recurring task. Verify that a real scheduled report reaches you."],
    ["What if the page is personalized?", "Compare the same public settings and label differences that might come from location or a pricing experiment. Skip private or restricted pages."],
    ["Can I track more than pricing?", "Yes. Choose a visible change that would affect a decision, such as a new trial limit, a feature moving plans or a different offer in a public ad."]
  ],
  closing: "Choose what to monitor"
} satisfies Story;
