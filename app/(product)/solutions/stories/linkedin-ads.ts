import { monitorCampaign, optimizeCampaign } from "./ad-prompts";
import type { Story } from "./schema";

export default {
  title: "Run LinkedIn Ads and track cost per qualified lead",
  headline: ["Reach the right buyers", "with LinkedIn Ads."],
  accountLine: "Run campaigns through Egbe’s LinkedIn ad account.",
  pitch: "Your agent can launch ads for specific roles, track spend against qualified leads and adjust targeting or bids with your approval.",
  heading: "Which audience brings qualified leads?",
  workflow: "Egbe’s LinkedIn playbook turns your buyer profile into an audience. The Ads skill checks targeting options and compares spend with the qualified lead totals you share.",
  flows: [
    {
      id: "plan",
      label: "Find buyers",
      steps: [
        { icon: "people", method: "linkedinPlan", title: "Name the buyer", text: "Separate the person who uses your product from the person who approves the purchase." },
        { icon: "target", method: "linkedin", title: "Check available filters", text: "Match roles, seniority and company attributes to the targeting options LinkedIn supports." },
        { icon: "question", method: "linkedinPlan", title: "Qualify inquiries", text: "Choose a question on your site that helps you recognize a good fit." }
      ],
      output: "A LinkedIn audience you can target and a clear definition of a qualified lead.",
      prompt: "Check my buyer, decision maker, target companies and website action. Verify available LinkedIn targeting and allowed combinations. Map supported roles, seniority and company filters. Draft a qualification question for the website. Suggest a website traffic test with one format, manual CPC, an affordable cost per qualified inquiry and stop rules. Return the plan only."
    },
    {
      id: "launch",
      label: "Set up & launch",
      steps: [
        { icon: "ad", method: "linkedinPlan", title: "Pick the format", text: "Review a single image ad or a text ad, the advertiser identity and where the click leads." },
        { icon: "wallet", method: "linkedin", title: "Set the bid", text: "Check LinkedIn’s minimums against your daily budget and the price you will bid per click." },
        { icon: "check", method: "linkedin", title: "Confirm the launch", text: "After approval, your agent activates the selected ads and checks their review and delivery status." }
      ],
      output: "A campaign with a verified schedule, bid and status for each selected ad.",
      prompt: "Verify account access, the linked organization Page, website destination, tags and targeting. Choose Single Image or Text Ads for one website visits campaign. Check manual CPC, USD daily budget, minimums and dates. Never raise my budget to meet a minimum. After build approval, create drafts only and verify them. Show the launch hold and request separate launch approval. Activate the group, selected campaign and selected creatives in order. Verify each, distinguishing review, scheduled start and observed delivery. Do not extend an expired schedule."
    },
    {
      id: "monitor",
      label: "Monitor leads",
      steps: [
        { icon: "time", method: "paidTest", title: "Check delivery", text: "Schedule checks for review delays, campaign dates, impressions and spend." },
        { icon: "funnel", method: "analytics", title: "Count qualified leads", text: "Match tracked inquiries to the qualified totals you share for the same period." },
        { icon: "bars", method: "linkedin", title: "Compare lead costs", text: "See what each campaign spent per qualified inquiry when the source is known." }
      ],
      output: "Cost per qualified lead by campaign, with unassigned inquiries shown separately.",
      prompt: monitorCampaign("Read LinkedIn campaign dates, holds, review state, impressions, clicks and spend. Ask for aggregate inquiries and qualified totals by campaign, without personal data. Match dates and allow time for qualification. Keep provider conversions, site activity and unattributed inquiries separate. Report cost per qualified lead only when the link is reliable and the denominator is positive. Otherwise show spend and what is missing.")
    },
    {
      id: "optimize",
      label: "Tune bids or targeting",
      steps: [
        { icon: "compare", method: "linkedinPlan", title: "Find the bottleneck", text: "Check whether too few people see the ad or the inquiries come from the wrong buyers." },
        { icon: "target", method: "linkedin", title: "Test one adjustment", text: "Approve a change to the audience or the manual bid per click on the existing campaign." },
        { icon: "trend", method: "analytics", title: "Check lead quality", text: "After leads have had time to qualify, compare cost and fit with the previous period." }
      ],
      output: "One verified bid or targeting change and a follow-up check on qualified lead cost.",
      prompt: optimizeCampaign("Compare delivery, spend and attributable qualified lead totals. Check review holds, schedule and minimums before recommending a bid change. Propose one targeting adjustment or manual CPC bid change on the existing LinkedIn campaign. Read current settings first. For targeting, preserve the complete intended audience and exclusions. Keep format, objective, daily budget, dates and status unchanged. Recheck cost per qualified inquiry once qualification has matured.")
    }
  ],
  faq: [
    ["Do I need to set up LinkedIn Campaign Manager?", "You can use Egbe’s LinkedIn ad account. Sponsored content appears under the company Page linked to Egbe’s account. Your agent checks that Page before you commit."],
    ["Can I run a text ad and an image ad together?", "You can test both, but LinkedIn requires separate campaigns for these formats. Each needs its own budget and approval."],
    ["How do I turn the ads on?", "Choose Set up & launch. Review the draft, dates, manual bid and wallet reservation. After you approve launch, LinkedIn reviews the selected ads. Your agent checks for any delivery issues."],
    ["Where do qualified lead numbers come from?", "You supply aggregate counts by campaign from your sales process. LinkedIn’s click report alone cannot tell you which inquiries became qualified leads."],
    ["What if my budget is below the minimum?", "Your agent flags the mismatch and leaves the budget unchanged. You decide whether to change the plan."]
  ],
  closing: "Reach your next B2B buyer"
} satisfies Story;
