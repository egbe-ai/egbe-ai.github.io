import { monitorCampaign, optimizeCampaign } from "./ad-prompts";
import type { Story } from "./schema";

export default {
  title: "Launch and optimize Facebook and Instagram ads",
  headline: ["Find the ads that work", "on Facebook and Instagram."],
  accountLine: "Run both channels through Egbe’s Meta ad account.",
  pitch: "Your agent can launch a creative test, track what each ad costs and update a weak headline without rebuilding the campaign.",
  heading: "Which ad should you keep running?",
  workflow: "Egbe’s Meta playbook helps you test one idea at a time. The Meta Ads skill lets your agent compare ads, check for signups and make the changes you approve.",
  flows: [
    {
      id: "plan",
      label: "Design a test",
      steps: [
        { icon: "people", method: "metaPlan", title: "Choose one audience", text: "Define who should see the ads and what you want them to do." },
        { icon: "photo", method: "images", title: "Pick the visual", text: "Use a photo you own or find a stock image that fits the offer." },
        { icon: "compare", method: "meta", title: "Compare two drafts", text: "Review two versions of the same ad with one difference, such as the headline." }
      ],
      output: "Two ad drafts for the same audience and a way to tell which one works better.",
      prompt: "Check my product, buyer, placements and conversion goal. Plan two Meta ads for one audience and the same destination. Change one element only. Use my approved photo as supplied or suggest stock alternatives. Show the creative, tracking needed to distinguish the ads, budget, review window and stop rules. Provide drafts only."
    },
    {
      id: "launch",
      label: "Set up & launch",
      steps: [
        { icon: "account", method: "meta", title: "Check the identity", text: "See which Page and advertiser people will see on Facebook and Instagram." },
        { icon: "pause", method: "destination", title: "Review before launch", text: "Check the page and tracking. Approve the ads, budget and wallet reservation before the paused build." },
        { icon: "ad", method: "meta", title: "Start the test", text: "After launch approval, your agent verifies which ads are active and whether impressions have started." }
      ],
      output: "A status for each ad, any delivery issues and the funds reserved for the test.",
      prompt: "Use my approved Meta test or an existing paused campaign. Verify the Page, advertiser, placements, assets, destination, tracking and stop rules. Show the exact plan, including the wallet hold at build time. Get approval for that plan and hold before building paused. Use one campaign per audience and confirm each ad and ad set. For changes to the plan, ask again. Request separate launch approval. Activate only the agreed ads, ad sets and campaign. Read back their states, review status, fresh wallet balance and any observed impressions. Leave delivery off without approval."
    },
    {
      id: "monitor",
      label: "Monitor results",
      steps: [
        { icon: "time", method: "paidTest", title: "Watch delivery", text: "Schedule checks for ads stuck in review, unexpected pauses and spend outside your plan." },
        { icon: "bars", method: "meta", title: "Compare ads", text: "See impressions, link clicks and spend for each ad over the same dates." },
        { icon: "funnel", method: "analytics", title: "Follow the clicks", text: "Check which ads brought signups or sales where your tracking identifies the ad." }
      ],
      output: "An ad-by-ad report showing spend, response and which results you can trace to customers.",
      prompt: monitorCampaign("Read the selected Meta campaign, ad set and ad states. Check review issues, delivery and the agreed budget window. Compare per-ad spend, impressions and link clicks. Match signups or purchases only where tracking identifies the ad. Flag unequal exposure and missing attribution. Keep intentionally paused ads off.")
    },
    {
      id: "optimize",
      label: "Improve an ad",
      steps: [
        { icon: "search", method: "metaPlan", title: "Find the weak spot", text: "Check whether an ad gets few clicks or people drop out after reaching your page." },
        { icon: "write", method: "meta", title: "Change one element", text: "Approve a new headline on the existing ad or pause a weak variant." },
        { icon: "trend", method: "analytics", title: "Check the effect", text: "Compare link costs and tracked signups after the change has had time to work." }
      ],
      output: "A verified edit or pause, with the original results saved for comparison.",
      prompt: optimizeCampaign("Compare the approved Meta ads over matching periods. Check unequal delivery and the landing page before blaming the creative. Propose one headline edit or a pause for the exact ad. For an edit, read the full creative first, preserve the image, body and URL, update the existing ad and verify review status. Do not recreate the campaign or ad set. Compare cost per link click and attributed outcomes where available.")
    }
  ],
  faq: [
    ["Do I need my own Meta ad account?", "You can use Egbe’s account. Your agent checks the connected Facebook Page and how your business will appear on each placement."],
    ["Can I use a photo I already have?", "Yes. Share an image you have permission to use. Your agent can use it as supplied or find stock alternatives."],
    ["How do I turn the ads on?", "Choose Set up & launch. Approve the paused build and wallet reservation first. You can then authorize delivery for just the ads you want to run."],
    ["Can I compare Facebook with Instagram?", "Use a separate campaign for each platform. Egbe reports results by ad and doesn’t split a single campaign by placement."],
    ["Can my agent test another audience?", "Yes. Egbe builds a separate campaign for each audience. You review the new budget and wallet reservation before it creates the campaign."]
  ],
  closing: "Test your next Facebook or Instagram ad"
} satisfies Story;
