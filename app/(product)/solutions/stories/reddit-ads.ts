import { monitorCampaign, optimizeCampaign } from "./ad-prompts";
import type { Story } from "./schema";

export default {
  title: "Launch Reddit Ads and improve audience targeting",
  headline: ["Reach buyers", "with Reddit Ads."],
  accountLine: "Use Egbe’s Reddit Ads account without opening your own.",
  pitch: "Your agent can find relevant communities, launch sponsored ads and refine targeting based on what visitors do after the click.",
  heading: "Which Reddit audiences bring you customers?",
  workflow: "Egbe’s Reddit playbook starts with real discussions. The Reddit Ads skill checks available interests, tracks ad groups and updates the audiences you approve.",
  flows: [
    {
      id: "plan",
      label: "Find an audience",
      steps: [
        { icon: "talk", method: "communities", title: "Find buyer questions", text: "See where people discuss the problem your product solves." },
        { icon: "quote", method: "redditPlan", title: "Shape the message", text: "Use the language of those discussions to draft a clearly sponsored ad." },
        { icon: "target", method: "reddit", title: "Check interests", text: "Match buyers to available interests. Reddit checks specific communities during ad group setup." }
      ],
      output: "Verified interest options, communities to test and an ad written for that audience.",
      prompt: "Review public discussions for my offer, buyer and market. Cite dated examples and draft an original sponsored ad. Check Reddit’s current interest catalog. Mark community eligibility and reach as unverified. Propose a way to distinguish ad groups in product analytics, a budget and stop rules. Do not create objects to check availability or contact users."
    },
    {
      id: "launch",
      label: "Set up & launch",
      steps: [
        { icon: "site", method: "destination", title: "Test the destination", text: "Check that the ad leads to the right offer and that campaign tags reach your site." },
        { icon: "people", method: "reddit", title: "Confirm the audience", text: "Approve the paused setup and wallet hold. See which communities Reddit accepts for targeting." },
        { icon: "ad", method: "reddit", title: "Launch selected ads", text: "After approval, your agent activates the campaign, chosen groups and ads, then checks each status." }
      ],
      output: "The audience Reddit accepted and a delivery check for each selected ad group and ad.",
      prompt: "Verify my approved Reddit audience, sponsored creative, links, tracking, spend and stop rules. Get approval for the build and wallet reservation before creating any paused ad groups. Report rejected communities without substituting others. Check saved settings and request separate launch approval. Only then activate the campaign followed by the selected groups and ads. Verify each object independently. Separate active settings, moderation and actual traffic. If activation is pending, check status without repeating writes. Never post an organic reply."
    },
    {
      id: "monitor",
      label: "Monitor results",
      steps: [
        { icon: "time", method: "paidTest", title: "Watch for stalled ads", text: "Schedule checks for rejected ads, quiet periods or a broken landing page." },
        { icon: "bars", method: "reddit", title: "Compare ad groups", text: "See what each group spent and how many clicks it received where reporting allows." },
        { icon: "link", method: "analytics", title: "Check product visits", text: "Use campaign tags to see whether visitors signed up or tried the feature you promoted." }
      ],
      output: "A breakdown of spend, visits and tracked outcomes, with any delivery problems flagged.",
      prompt: monitorCampaign("Check the selected Reddit campaign, groups, ads and destination. Distinguish moderation and configured status from reported traffic. Use dated group-level reports where available and compare with attributable product visits and actions. Flag stale or incomplete data. Never infer subreddit results from group totals. Investigate flat delivery without toggling ads or changing budgets.")
    },
    {
      id: "optimize",
      label: "Refine targeting",
      steps: [
        { icon: "compare", method: "redditPlan", title: "Find a poor fit", text: "Look for ad groups that bring clicks but few relevant visits or signups." },
        { icon: "target", method: "reddit", title: "Adjust the audience", text: "Your agent can change approved interests or communities on the existing group while keeping its budget." },
        { icon: "check", method: "reddit", title: "Verify the change", text: "Confirm what Reddit saved, then check whether the revised group brings more qualified visits." }
      ],
      output: "A targeting change you can verify and a way to judge the next group of visitors.",
      prompt: optimizeCampaign("Compare Reddit ad groups using their own spend and attributable outcomes. Avoid attributing a result to a single community without evidence. Propose a targeted change to interests or communities. Read the full group first, preserve all other targeting, exclusions, placements and status, and verify targeting and status afterward. Do not change the ad group budget in place or create a replacement. Flag any rejected audience.")
    }
  ],
  faq: [
    ["Do I need my own Reddit Ads account?", "No. Egbe provides the ad account. Your agent checks targeting, billing and creative requirements before you approve a build."],
    ["Can I target every subreddit I find?", "No. Your agent can check the interest list in advance. Reddit can reject a community during setup. You decide whether to try another audience."],
    ["How do I turn the ads on?", "Choose Set up & launch. You approve the paused setup first and authorize delivery separately. Your agent checks the campaign and each selected ad group and ad."],
    ["Can my agent change the budget on an existing group?", "Egbe can update targeting or pause the group. A different group budget requires a separately approved setup and a new wallet reservation."],
    ["Will this post a reply to the thread?", "No. These are sponsored ads. For organic conversations, your agent can draft a reply for you to post from your own account."]
  ],
  closing: "Find an audience for your Reddit ad"
} satisfies Story;
