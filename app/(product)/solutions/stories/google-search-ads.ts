import type { Story } from "./schema";

export default {
  title: "Launch, monitor and optimize Google Ads with your AI agent",
  headline: ["Run Google Ads", "from your AI agent."],
  accountLine: "Use Egbe’s Google Ads account with approval, or connect yours.",
  pitch: "Your agent can launch campaigns, monitor the cost of tracked signups and adjust spend within the rules you approve.",
  heading: "How does Egbe manage your campaign?",
  workflow: "The Search playbook guides keyword choices. The Google Ads skill handles launch, budget and reporting in either account. In Egbe’s account, it can also manage ads, bids and targeting.",
  flows: [
    {
      id: "plan",
      label: "Plan a campaign",
      steps: [
        { icon: "search", method: "google", title: "Check demand", text: "See search volume and estimated bid ranges. Without an ad account, start with Egbe’s keyword research." },
        { icon: "target", method: "paidSearch", title: "Choose buyer searches", text: "Match keywords to your offer and flag searches that could waste your budget." },
        { icon: "wallet", method: "paidTest", title: "Set spending rules", text: "Choose a goal, an affordable cost per signup or sale, and when to stop the test." }
      ],
      output: "A keyword and budget plan.",
      example: {
        summary: "QueueNote supports time-stamped comments.",
        detail: "The product page backs the ad copy “Leave time-stamped feedback.” Frame-level accuracy is unverified. Last month, “video feedback software” cost $40 for 20 clicks ($2 per click). Check search volume and bid ranges in an existing US Keyword Planner export without buying new research.",
      },
      prompt: "Use my product and market to plan a Google Search campaign. Check account access, keyword ideas, search volume and bid ranges. If no advertiser is available, use the keyword_economics workflow of egbe-os-product-market-research for volume and historical click costs after I approve research costs, or use my export. Distinguish estimates from actual click costs. Group keywords by intent, check exclusions and match each draft ad to a landing page. Agree on the conversion event, target cost, daily budget, total test limit, review window and stop rules. Return the plan only. Do not create or change anything."
    },
    {
      id: "launch",
      label: "Set up & launch",
      steps: [
        { icon: "pause", method: "google", title: "Build on approval", text: "Review a paused campaign. In your own account, finish ads, targeting and conversion setup in Google Ads." },
        { icon: "check", method: "destination", title: "Test the full path", text: "Check the ad, landing page and conversion tracking before you pay for clicks." },
        { icon: "ad", method: "google", title: "Launch when ready", text: "After you approve launch, your agent checks whether ads are serving or still under review." }
      ],
      output: "A verified campaign status and any issues blocking delivery.",
      prompt: "Use the approved Search plan or a selected paused campaign. Confirm the advertiser, currency, budget, test limit, end date and stop rules. Before building, get explicit approval for the build and any wallet hold. Build paused. In Egbe’s account, include approved ads, keywords and targeting. For Google direct, have me complete ads, keywords, bids, targeting and conversion setup in Google Ads. Verify saved settings, destination and conversion tracking. Resolve any missing prerequisites, including scheduled checks if the plan requires them, before launch. Show the final campaign and ask for separate launch approval. Only then enable the agreed campaign, preserving intentionally paused items. Read back actual delivery and report serving, under review, blocked or unverified. If approval is missing, leave it paused."
    },
    {
      id: "monitor",
      label: "Monitor results",
      steps: [
        { icon: "time", method: "paidTest", title: "Schedule check-ins", text: "Use your agent’s scheduler to check delivery, spend and tracking at the interval you choose." },
        { icon: "funnel", method: "analytics", title: "Track customer costs", text: "Compare spend with signups or sales traced to the campaign over the same dates." },
        { icon: "pause", method: "google", title: "Catch problems early", text: "If tracking breaks or spend hits a limit, your agent can flag it or pause the campaign under an agreed rule." }
      ],
      output: "A report on spend, conversions and actions taken, on schedule or on demand.",
      prompt: "Check the selected Google Search campaign now. Verify delivery, budget, spend, tracking and attributed signups or purchases for matching dates. Flag reporting delays and missing data. Compare cost per result with my target. For recurring checks, agree on frequency, timezone, end date, report location and precise stop rules. Confirm that my agent supports scheduling. With my approval, register the checks, verify the schedule and run a read-only check. If unavailable, give me a one-time report. Default to reporting only. Pause only the named campaign under an explicitly authorized stop rule, verify paused status and report the reason. Never resume or raise spend. Distinguish periodic checks from a real-time spending cap."
    },
    {
      id: "optimize",
      label: "Optimize spend",
      steps: [
        { icon: "bars", method: "google", title: "Find wasted spend", text: "Review available search terms and costs to spot irrelevant clicks or expensive conversions." },
        { icon: "decide", method: "paidSearch", title: "Make a targeted change", text: "In Egbe’s account, your agent can exclude searches or adjust bids. You choose which changes it can make." },
        { icon: "trend", method: "analytics", title: "Check the impact", text: "After customers have had time to act, compare cost per signup or sale before and after the change." }
      ],
      output: "A record of the approved change and a before-and-after comparison once results are in.",
      prompt: "Review the selected campaign’s actual search terms, spend and tracked outcomes for comparable dates. Ask for an export if a report is unavailable. Check conversion lag, attribution gaps and whether the evidence is sufficient. Recommend one change, explain its risk and define a rollback condition. For Egbe’s account, check conflicts before excluding searches or adjusting a bid. For Google direct, give me keyword and bidding instructions for Google Ads and limit agent actions to supported budget or status changes. Apply only the specific change I authorize, verify saved settings and record the baseline. Never raise the approved spending limit or resume delivery. Compare cost per result after the agreed window using an authorized schedule, or give me a review date and follow-up instructions."
    }
  ],
  faq: [
    ["Do I need my own Google Ads account?", "Approved projects can use Egbe’s account. To connect your own, open Settings → Integrations → Connect Google Ads in the Dashboard. Google bills you directly."],
    ["Can I start with an existing campaign?", "Yes. In the Dashboard, choose Ads → Add from Google Ads and select the campaign. Start with Monitor results or Optimize spend."],
    ["What can my agent change in my own account?", "It can create a paused Search campaign, change its budget, start or pause delivery and read results. You manage ads, targeting, keywords, bids and conversion setup in Google Ads."],
    ["How do I turn the ads on?", "Choose Set up & launch. You can stop after setup to review the campaign. Your agent needs separate approval to start delivery and then checks whether Google is showing the ads."],
    ["Can my agent monitor ads while I’m away?", "Yes, if your agent supports scheduled tasks. You set the frequency and decide whether it can pause a campaign or only report a problem. Spend can continue between checks, and Google’s reporting can lag."],
    ["Can I approve changes in advance?", "Yes. You can authorize your agent to pause a specific campaign if tracking fails. Changes outside those rules need your approval. Your agent can only perform actions supported by the connected account."]
  ],
  closing: "Run your next Google Ads campaign"
} satisfies Story;
