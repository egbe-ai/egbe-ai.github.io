import { monitorCampaign, optimizeCampaign } from "./ad-prompts";
import type { Story } from "./schema";

export default {
  title: "Launch and optimize OpenAI Ads in ChatGPT",
  headline: ["Run OpenAI Ads", "in ChatGPT."],
  accountLine: "Use Egbe’s OpenAI Ads account with a page on egbe.app.",
  pitch: "Your agent can turn buyer questions into ads, launch an approved campaign and refine the message using campaign results.",
  heading: "When would your offer be useful?",
  workflow: "Egbe’s playbook helps you choose when an ad fits. Your agent can make approved edits in Egbe’s account. In your own Ads Manager, you apply the suggested changes.",
  flows: [
    {
      id: "plan",
      label: "Plan an ad",
      steps: [
        { icon: "site", method: "destination", title: "Check your page", text: "Confirm your offer is available on egbe.app or plan a page for it." },
        { icon: "question", method: "openaiPlan", title: "Describe the need", text: "Start with a question a buyer might ask when your product could help." },
        { icon: "write", method: "openai", title: "Draft the ad", text: "Review ad copy and context hints that describe when the offer fits." }
      ],
      output: "An ad draft, suggested contexts and a check of which account can run it.",
      prompt: "Check my product, market, advertiser and destination. For Egbe’s account, confirm a real offer on an egbe.app page. If I use a different domain, offer a dedicated egbe.app page or materials for my own Ads Manager and let me choose. Draft truthful ad copy and context hints from buyer needs. Never assume access to private chats or infer demand from hints. Outline the objective, daily budget and measurement plan. Prepare drafts only."
    },
    {
      id: "launch",
      label: "Set up & launch",
      steps: [
        { icon: "account", method: "openai", title: "Verify access", text: "Check the market, account and destination before preparing the campaign." },
        { icon: "wallet", method: "openaiPlan", title: "Review the cost", text: "Choose an objective, bid and average daily budget. Check the wallet reservation before launch." },
        { icon: "ad", method: "openai", title: "Start delivery", text: "After approval, your agent activates the selected ads and checks for review or delivery issues." }
      ],
      output: "A launch status for Egbe’s account or a setup package for your own Ads Manager.",
      prompt: "If my site is outside egbe.app, offer a dedicated egbe.app page or setup materials for my business’s own Ads Manager. Let me choose. If I choose my own account, return manual Ads Manager instructions only and stop. For Egbe’s account, verify a genuine egbe.app destination, market, review state, objective, tracking, bid strategy and average daily USD budget. Explain how daily spend can vary. If OpenAI rejects a low budget, ask before increasing it. Obtain approval before building paused. Verify saved settings and the expected wallet reservation. Ask for separate launch approval. Enable only the approved groups and ads while the campaign is paused, then launch that campaign. Read back review, serving issues and actual delivery. Never promise a review date or hard daily cap."
    },
    {
      id: "monitor",
      label: "Monitor results",
      steps: [
        { icon: "time", method: "paidTest", title: "Watch for blockers", text: "Schedule checks for pending reviews, rejected destinations and interruptions in delivery." },
        { icon: "bars", method: "openai", title: "Track campaign costs", text: "See impressions, clicks and spend for the campaign over the dates you choose." },
        { icon: "funnel", method: "analytics", title: "Check conversions", text: "Compare reported conversions with visits and signups you can trace to the campaign." }
      ],
      output: "A campaign report showing delivery, spend and the customer actions you can verify.",
      prompt: monitorCampaign("For an account outside Egbe, offer to review a supplied export only and stop. For a selected campaign in Egbe’s account, check review and serving issues, the dated results report and conversion reports where available. Separate click-through and view-through results from attributed site activity. Never infer prompt, conversation or ad-level performance from campaign totals.")
    },
    {
      id: "optimize",
      label: "Refine the ad",
      steps: [
        { icon: "search", method: "openaiPlan", title: "Choose what to test", text: "Use campaign results to pick one idea, such as a headline that names the buyer’s task." },
        { icon: "write", method: "openai", title: "Check who can edit", text: "In your own account, you enter the suggested headline in Ads Manager. Your agent needs access and approval to edit in Egbe’s account." },
        { icon: "trend", method: "analytics", title: "Check the outcome", text: "After an edit, check that it was saved. Allow time for conversions before comparing costs and signups." }
      ],
      output: "A suggested edit with manual steps, or a verified update in Egbe’s account after approval.",
      prompt: optimizeCampaign("If I use my own Ads Manager or you lack edit access, return suggested edits only. Include manual steps to apply and verify the recommendation in Ads Manager. Do not change anything or claim an edit was made. Stop there. For an authorized campaign in Egbe’s account, compare campaign outcomes without claiming to know which conversation drove a sale. Propose one headline or context hint update. Read the full ad or group, preserve unaffected creative fields, URL, budget, bid, objective and delivery settings. After my approval, verify the saved change and review status. Report any unconfirmed result as pending. Changing the campaign objective requires a separate campaign. Do not create one.")
    }
  ],
  faq: [
    ["Can I advertise my own website?", "Egbe’s account requires an offer on egbe.app. Your agent can prepare that page. For direct traffic to your own domain, you need a business account in a supported country and must complete OpenAI’s verification. You run the ads in Ads Manager. Your agent can draft copy and review exports."],
    ["Can my agent see what people ask in private chats?", "No. Context hints describe situations where your offer could help. They do not reveal conversations or measure how often a question is asked."],
    ["How do I turn the ads on?", "Choose Set up & launch for an eligible egbe.app page. You approve setup and launch separately. Your agent checks actual delivery after activation. OpenAI review and market availability can affect when ads appear."],
    ["Is the daily budget a hard limit?", "No. With an unchanged budget, OpenAI can spend up to twice the daily average on a single day. If OpenAI rejects a low budget, your agent asks before increasing it."],
    ["Can I change my campaign goal?", "A new objective or conversion optimization goal needs a new campaign. In Egbe’s account, your agent can edit copy and context hints with your approval. In your own account, you make those edits yourself."]
  ],
  closing: "Plan your first OpenAI ad"
} satisfies Story;
