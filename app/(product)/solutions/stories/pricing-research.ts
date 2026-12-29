import type { Story } from "./schema";

export default {
  title: "Pricing research for pay-per-use and subscription plans",
  headline: ["Charge per use", "or by the month?"],
  pitch: "Use Egbe with your agent to compare what a buyer pays on each plan. See when a subscription saves them money and what a quiet month changes.",
  heading: "How often do your first buyers come back?",
  workflow: "Start with one group of buyers and two offers. Egbe’s pricing research workflow helps your agent check the terms, cite the sources and flag missing evidence.",
  flows: [
    {
      id: "compare",
      label: "Compare two plans",
      steps: [
        { icon: "compare", method: "pricing", title: "Match the offers", text: "Check what counts as one use, which features buyers need and when free access ends." },
        { icon: "wallet", method: "pricing", title: "Find the turning point", text: "Compare both bills for the same number of uses. Include limits, then try a month with no use." },
        { icon: "talk", method: "pricing", title: "Check repeat purchases", text: "Ask a buyer about the last time they paid again. Compare their answer with repeat payments in your records." }
      ],
      output: "Two sample bills, the point where the cheaper plan changes and a question for your next buyer interview.",
      example: {
        summary: "A subscription saves $5 on six website audits in a month.",
        detail: "If the plan renews and the buyer needs no more audits, paying per use saves $44 over two months."
      },
      prompt: "Help me choose which offer to test with one group of paying customers. Compare pay per use with a monthly subscription. Ask for the two offers and typical paid usage if missing. Start with existing material only. Cite dated sources for currency, billing period, unit, features, free allowance, limits, extra charges and renewal terms. Show both bills for the same usage, the first whole unit where the choice changes, and a second month with no use. Explain what happens if the buyer cancels before renewal. Leave unmatched costs unknown. Use only anonymous totals for repeat payments. Suggest one question about a buyer’s last repeat purchase. Keep the decision open if the evidence is weak. Before any paid research, show an estimate including fees and wait for my explicit approval. If I decline, use existing evidence and list the gaps. Do not change prices or contact buyers."
    }
  ],
  faq: [
    ["What if I only have a few sales?", "Start with two offers and one buyer’s usage pattern. You can compare the bills even if you have no repeat purchases yet. Leave demand for a subscription open."],
    ["Which offer should I test first?", "If buyers pay repeatedly above the threshold, try offering a subscription. If most purchases cluster around a launch, keep a pay-per-use option. Check your own cost of serving each plan before setting a price."],
    ["Can I decline paid research?", "Yes. Ask your agent to work from your existing material. A new Egbe research job uses your Wallet for AI usage and searches. Ask for an estimate including Egbe’s 15% service fee before approving it. The estimate can change and there’s no hard spending cap per job. If you need a strict limit, skip the job."]
  ],
  closing: "Compare two offers for your first buyers"
} satisfies Story;
