import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "next-acquisition-channel";

export const nextChannel: Post = {
  slug,
  title: "How to choose your next acquisition channel after your first paying customers",
  description: "Seven of your first ten buyers came through friends. Compare two ways to reach strangers and copy a 14-day test plan with a budget and a stopping rule.",
  category: "Customer acquisition",
  publishedAt: "2026-12-16",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "The last group post gets seven days of follow-up. The newsletter would need five more days.",
  },
  sections: [
    ["which-sale", "Which sale?"],
    ["trace-the-first-ten", "Trace the first ten"],
    ["compare-channels", "Compare channels"],
    ["14-day-plan", "14-day plan"],
    ["check-your-plan", "Check your plan"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
      <section id="which-sale">
        <h2>Which sale could you make again next week?</h2>
        <p>Ten people bought your hiking app. Seven came through friends. You have five hours a week to find the next ten. <strong>Start with the sale you can trace back to a place where another buyer will face the same problem.</strong> Then check whether you can show up there again.</p>
        <p>Suppose two buyers found a packing list you shared in a hiking group. A third found the app in a creator’s newsletter. You could spend tonight polishing a pitch to that creator. First, check the date of the next issue.</p>
      </section>
      <section id="trace-the-first-ten">
        <h2>Reconstruct the first ten sales</h2>
        <p>Here’s an illustrative example for a US hiking app that sells a $12 pack of editable overnight checklists. Each row counts distinct first-time buyers. The numbers and placement terms are hypothetical.</p>
        <table role="table" className={styles.comparison}>
          <caption>Where the first ten buyers came from</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">How they found you</th><th role="columnheader" scope="col">Buyers</th><th role="columnheader" scope="col">What you could repeat</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">A friend introduced you</th><td role="cell"><span aria-hidden="true">Buyers</span>7</td><td role="cell"><span aria-hidden="true">What you could repeat</span>Ask what trip they were packing for. You’ve already used those introductions.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">A gear thread in a hiking group</th><td role="cell"><span aria-hidden="true">Buyers</span>2</td><td role="cell"><span aria-hidden="true">What you could repeat</span>Both used the thread’s checkout link. The group has another gear thread this week.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">A creator’s newsletter</th><td role="cell"><span aria-hidden="true">Buyers</span>1</td><td role="cell"><span aria-hidden="true">What you could repeat</span>The buyer named the newsletter. The creator offers another spot for $25.</td></tr>
          </tbody>
        </table>
        <p>The introductions tell you something useful about the offer. Suppose five of the seven were packing for their first overnight hike. Keep that detail when you write for strangers. Leave the seven out of the evidence for either channel.</p>
        <p>For your own tally, match a payment to the buyer’s account of how they found you or to a source you can see on the order. If the two disagree, mark it unresolved. Counting one person twice can make a weak option look like the favorite.</p>
      </section>
      <section id="compare-channels">
        <h2>Give both channels the same deadline</h2>
        <p>You can risk $30 and ten hours over two weeks. You want a full seven days after each placement to see whether anyone buys. That makes day 7 the last day to put the offer in front of someone.</p>
        <table role="table" className={styles.comparison}>
          <caption>Two ways to reach overnight hikers</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Question</th><th role="columnheader" scope="col">Hiking group</th><th role="columnheader" scope="col">Creator newsletter</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Can you reach first-time overnight hikers?</th><td role="cell"><span aria-hidden="true">Hiking group</span>Two upcoming gear threads invite packing questions.</td><td role="cell"><span aria-hidden="true">Creator newsletter</span>The next issue covers first overnight trips.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">When can you appear?</th><td role="cell"><span aria-hidden="true">Hiking group</span>Days 3 and 7. The host allows a relevant maker link with disclosure in each thread.</td><td role="cell"><span aria-hidden="true">Creator newsletter</span>Day 12. The earlier issue is full.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">What would it take?</th><td role="cell"><span aria-hidden="true">Hiking group</span>Up to ten hours, $0 in placement fees.</td><td role="cell"><span aria-hidden="true">Creator newsletter</span>Two hours and $25 for one spot.</td></tr>
          </tbody>
        </table>
        <p><strong>Try the group first.</strong> Both options fit the cash budget. The newsletter would give you only two days of follow-up. If the creator had an opening on day 4 and the group barred product links, the decision would flip. What about search? In this example you have neither a page getting search visits nor a way to predict when the first visitor will arrive. Leave it off this two-week shortlist.</p>
        <p>Check the actual rules before you write. For example, <a href="https://support.reddithelp.com/hc/en-us/articles/360043504051-Spam" target="_blank" rel="noopener">Reddit’s spam guidance</a> points you to each community’s rules and moderators. A useful answer can still break a rule about promoting your own work.</p>
      </section>
      <section id="14-day-plan">
        <h2>Copy this 14-day acquisition test</h2>
        <p>Use this plan as it stands or replace the example details. You can run it on paper. Keep your time budget even when the placements cost nothing.</p>
        <PlanPrompt label="Copy plan" trackPlan>{"Audience — US hikers packing for their first overnight trip.\nFirst sales — 7 introductions, 2 gear thread buyers, 1 newsletter buyer.\nOffer — Show one free packing list. Sell the editable overnight pack for $12.\nChannel — One hiking group, two permitted gear threads. Disclose ownership.\nBudget — $0 approved for placements. No purchases. Five hours per week.\nWindow — 14 days. Record each post time and close its count 168 hours later.\nDays 1–2 (2 hours) — Check rules and dates. Verify a separate source label\nfor each thread reaches the order record. Exclude test orders.\nDays 3 and 7 (3 hours total) — Answer a real packing question in each\nthread. Share the same offer only where allowed. Log time and source.\nDays 8–14 (5 hours) — Answer follow-ups and check orders. Close the first\ncount on day 10 and the second on day 14 at the matching times.\nCount — Distinct new paying buyers outside my network with a matching\nthread label inside its window. Exclude refunds known at review.\nStop — No new placements after day 7. Stop earlier if permission is\nmissing, tracking fails or I run out of time. Do not spend money.\nRepeat — At least one qualifying buyer from EACH thread. Otherwise stop\nthis version. Keep missing evidence separate from zero buyers."}</PlanPrompt>
        <p>Why one from each? Two orders from the first thread and none from the second could reflect a single unusually helpful discussion. One in each gives you a reason to try a third thread. Both outcomes bring in 2 × $12 = $24 before costs. Neither tells you whether ten hours of your time will pay off.</p>
        <p>If the second thread never opens, record one completed placement and one missing test. If both run and neither produces an order, put the newsletter back on the calendar for a week when you can observe the full seven days. The $25 still needs your approval.</p>
      </section>
      <section id="check-your-plan">
        <h2>Ask your agent to check the plan</h2>
        <p>If you’re unsure who had the strongest reason to buy, start with the <a href="/blog/market-research-for-founders/#audience">audience question in Market Research</a>. Otherwise, paste the plan, your tally and your constraints into your project chat. Egbe’s <a href="https://docs.egbe.ai/reference/capabilities/#market-and-acquisition" target="_blank" rel="noopener">Market and acquisition playbook</a> helps your agent compare channels and plan a test. Keep any <a href="https://docs.egbe.ai/reference/access-and-costs/" target="_blank" rel="noopener">paid services and placement costs</a> separate from the work you’ve approved.</p>
        <PlanPrompt>{"Draft a 14-day acquisition test using only this summary and the plan above.\nMy first sales by source were [counts and evidence]. My offer is [offer].\nCompare [channel and dates] with [channel and dates]. I have [hours each\nweek] and can risk [amount]. No spending is authorized. Show which sales\ncame through introductions, what I can repeat, and what is unknown.\nPick one channel or explain why neither fits. Give me the last placement\ndate, count window, time and cash budgets, and the rule for another try.\nFlag any permission I still need. No external lookups, paid tools, posts,\nmessages, bookings or launches. Stop at a draft in this chat."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_acquisition_plan_start">Open Egbe Dashboard to plan your 14-day test</a>
      </aside>
    </>
  );
}
