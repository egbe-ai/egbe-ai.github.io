import type { Story } from "./schema";

export default {
  title: "Track ad spend and cost per new customer",
  headline: ["Which ads bring you", "paying customers?"],
  pitch: "Egbe lets your agent compare campaign spend with tracked first payments, so you can decide where your next ad dollar goes.",
  heading: "What did a new customer cost?",
  workflow: "Egbe’s analytics and payment tools help your agent match spend to first purchases. Renewals and sales with no known source stay separate.",
  flows: [
    {
      id: "cost",
      label: "Compare costs",
      steps: [
        { icon: "bars", method: "analytics", title: "Line up campaigns", text: "Match spend from connected ad accounts or exports with visits for the same dates." },
        { icon: "wallet", method: "payments", title: "Find first payments", text: "Count new paying customers separately from repeat charges and refunds." },
        { icon: "compare", method: "costs", title: "Compare buyer costs", text: "See which campaigns brought in new customers at a cost you can afford." }
      ],
      output: "Cost per new buyer by campaign, with unattributed spend and purchases shown separately.",
      prompt: "Read the dated performance report for each campaign through its Egbe ad skill. Check connected payment and product reports first. Exclude test activity. Ask only for missing spend, currency, dates, tags or purchase windows. Use authorized aggregates or exports only. Separate first payments, renewals and refunds. Compare spend per unique new buyer only for defensible links, keeping unmatched totals and zero-buyer periods explicit. Do not edit budgets."
    },
    {
      id: "gaps",
      label: "Check tracking",
      steps: [
        { icon: "link", method: "analytics", title: "Follow the source", text: "Check whether a campaign tag survives the trip from the ad to signup." },
        { icon: "check", method: "payments", title: "Reconcile payments", text: "Compare tracked purchases with payment totals and flag duplicates." },
        { icon: "draft", method: "reports", title: "Explain the gaps", text: "See which sales are unattributed and where to check tracking first." }
      ],
      output: "A list of missing links and which campaign numbers you can trust today.",
      prompt: "Trace source tags through registration and first payment with authorized aggregates. Check for broken handoffs, missing tags, duplicate payments and reporting lag. Identify the first point where attribution is lost and propose a verification step. Leave unresolved sales unassigned."
    },
    {
      id: "budget",
      label: "Review budget",
      steps: [
        { icon: "target", method: "costs", title: "Set a limit", text: "Use your margins and payback goal to set an affordable cost per buyer." },
        { icon: "time", method: "analytics", title: "Allow time to buy", text: "Check whether recent visitors have had enough time to become customers." },
        { icon: "decide", method: "choose", title: "Decide where to invest", text: "See where to try a small increase and where to wait for better data." }
      ],
      output: "A proposed budget change and the evidence you need before acting on it.",
      prompt: "Ask for my target acquisition cost, margins, fees, current caps and review period. Compare mature campaign cohorts with attributable first payments. Show which assumptions change the recommendation, a spend limit and a review trigger. Recommend only. Leave budgets unchanged."
    }
  ],
  faq: [
    ["What if nobody has paid yet?", "If the full period has passed, show the spend and zero buyers. Cost per buyer is undefined. If tracking is incomplete, investigate that first."],
    ["Can I use a spreadsheet?", "You can give your agent aggregate campaign and payment totals for the same dates. It will need a reliable way to connect the two."],
    ["Is this my full cost to acquire a customer?", "This review starts with ad spend. Include production, agency fees and other acquisition costs if your target covers them."]
  ],
  closing: "Review your ad spend"
} satisfies Story;
