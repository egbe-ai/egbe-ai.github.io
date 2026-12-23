import type { Story } from "./schema";

export default {
  title: "Choose marketing channels for your startup",
  headline: ["Where should you look", "for your next customers?"],
  pitch: "Egbe lets your agent compare channels using your product data and past Egbe experiments with similar buyers. Get a first test that fits your time and budget.",
  heading: "Which channel deserves a test?",
  workflow: "Egbe’s research tools check where buyers already look for help. Its playbook weighs that evidence against what you can actually run and measure.",
  flows: [
    {
      id: "shortlist",
      label: "Find channels",
      steps: [
        { icon: "people", method: "channels", title: "Start with the buyer", text: "Find where potential customers ask questions or look for alternatives." },
        { icon: "search", method: "knowledge", title: "Look for similar launches", text: "Check which channels other Egbe projects tried with a similar audience." },
        { icon: "decide", method: "choose", title: "Narrow the list", text: "Rule out options that need more money, time or access than you have." }
      ],
      output: "A shortlist with evidence of buyer activity and the work each channel requires.",
      prompt: "Read my product notes and available acquisition data. Clarify missing buyer, offer and resource constraints. Find public evidence of where buyers discover alternatives. Look up comparable Egbe experiments, flag weak matches and show a dated source or evidence gap for each viable channel. Recommend where to investigate first."
    },
    {
      id: "compare",
      label: "Compare options",
      steps: [
        { icon: "compare", method: "knowledge", title: "Check the comparison", text: "See whether earlier experiments reached similar buyers at a similar price." },
        { icon: "time", method: "costs", title: "Estimate the effort", text: "Account for both ad costs and the time it takes to produce content." },
        { icon: "target", method: "choose", title: "Choose a first bet", text: "Use your constraints to pick a channel and see when the alternative would fit." }
      ],
      output: "A side-by-side recommendation that names what could change the decision.",
      prompt: "Compare my shortlisted channels for the same buyer, offer and goal. Check comparable experiments for differences in price, market and customer type. Include cost, effort, measurement delay and gaps. Explain what would reverse the recommendation. Do not start a test."
    },
    {
      id: "test",
      label: "Plan a test",
      steps: [
        { icon: "draft", method: "choose", title: "Define the offer", text: "Choose one audience and a reason to take action now." },
        { icon: "funnel", method: "analytics", title: "Check measurement", text: "Verify you can tell which visitors take the action that matters." },
        { icon: "time", method: "reports", title: "Set a review date", text: "Decide when you will have enough evidence to continue or move on." }
      ],
      output: "A test brief with a first action, a spending limit and a decision date.",
      prompt: "Use the selected channel, my existing tracking and agreed resources. Define one offer, audience, destination and measurable outcome. Set a proposed limit and review date suited to the buying cycle. Explain when to stop, change or repeat the test. Return a plan only."
    }
  ],
  faq: [
    ["What if I haven’t sold anything yet?", "Start with an audience and a problem you can describe. Your agent can look for examples of people already trying to solve it."],
    ["What if there’s no comparable launch?", "Your agent shows where the match breaks down and uses your product history and public buyer signals to propose a test."],
    ["Will a tactic from another startup work for me?", "Treat it as a lead. Your agent can compare products, buyers and constraints, and tell you when the differences are too large."]
  ],
  closing: "Choose your next channel"
} satisfies Story;
