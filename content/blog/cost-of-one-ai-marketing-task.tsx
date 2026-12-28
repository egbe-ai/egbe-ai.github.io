import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import layout from "./estimate.module.css";
import styles from "./comparison.module.css";

const slug = "cost-of-one-ai-marketing-task";

export const taskEstimate: Post = {
  slug,
  title: "How much will one AI marketing task cost before you approve it?",
  description: "Check an AI research quote against $10 available in your Egbe Wallet. See when to approve a smaller task, ask for a maximum or stop.",
  category: "Pricing",
  publishedAt: "2026-12-28",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Two alternative quotes against $10 available. One leaves 80 cents and the other is 35 cents over.",
  },
  sections: [
    ["set-the-scope", "Set the scope"],
    ["compare-costs", "Compare costs"],
    ["other-charges", "Other charges"],
    ["estimate-request", "Estimate request"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>Your meal planning app has its first paying customers. Before rewriting your homepage, you want your AI agent to collect the public pricing pages of five other apps and summarize how each describes its family plan. You have $10 available in your Egbe Wallet. The estimate says $9. Can you approve it?</p>
        <p><strong>Ask whether $9 is the maximum and whether it includes Egbe’s service fee.</strong> If it’s the full price, you’d have $1 left. If it’s the price before the fee, you’d need $10.35. In that case, we’d ask for a smaller job.</p>
      <section id="set-the-scope">
        <h2>Put a dollar figure on one deliverable</h2>
        <p>Two questions come up in discussions about AI agents. <a href="https://www.reddit.com/r/AI_Agents/comments/1v2sl9f/whats_the_real_cost_of_everyday_ai_agents/" target="_blank" rel="noopener">What does a single task cost in dollars?</a> And <a href="https://www.reddit.com/r/ManusOfficial/comments/1jmbqv9/manus_needs_to_give_approximate_credit_usage/" target="_blank" rel="noopener">can you get an estimate before work starts?</a> A useful estimate answers both and tells you where the work stops.</p>
        <p>For the meal planning app, ask for one short document with a link and a summary for each public page. Limit the job to the five pages you name. If one is unavailable, the agent should mark it missing. A search for replacements would need a new estimate.</p>
        <p>Under <a href="https://egbe.ai/pricing/" target="_blank" rel="noopener">Egbe’s pricing</a> and <a href="https://egbe.ai/terms/#wallet" target="_blank" rel="noopener">section 3 of the Wallet terms</a>, paid research through Egbe carries a 15% service fee on the underlying price. The fee applies even when you use promotional credit. We rechecked both pages on December 24, 2026.</p>
      </section>
      <section id="compare-costs">
        <h2>Compare the full cost with what’s available</h2>
        <p>These two estimates are alternatives for the same job. Both use fictional prices. Actual costs depend on the paid services you use.</p>
        <table role="table" className={[styles.comparison, layout.estimate].join(" ")}>
          <caption>One research task, USD. Each option starts independently with $10 available after existing reservations and a $10 task budget. Both quotes are upper bounds before the 15% fee. Assume no other charges, expiring credits or reservation above the estimate before completion. Stop if the maximum is unknown or you can’t tell whether the quote includes the fee.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Option</th><th role="columnheader" scope="col">Maximum service price, fee excluded</th><th role="columnheader" scope="col">Add 15% once</th><th role="columnheader" scope="col">Maximum Wallet cost</th><th role="columnheader" scope="col">Result against $10 available</th><th role="columnheader" scope="col">Decision</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">A</th><td role="cell"><span aria-hidden="true">Maximum service price, fee excluded</span>$8.00</td><td role="cell"><span aria-hidden="true">Add 15% once</span>$8 × 0.15 = $1.20</td><td role="cell"><span aria-hidden="true">Maximum Wallet cost</span>$9.20</td><td role="cell"><span aria-hidden="true">Result against $10 available</span>$10 − $9.20 = $0.80 left</td><td role="cell"><span aria-hidden="true">Decision</span>Can approve this scope up to $9.20. No top-up needed.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">B</th><td role="cell"><span aria-hidden="true">Maximum service price, fee excluded</span>$9.00</td><td role="cell"><span aria-hidden="true">Add 15% once</span>$9 × 0.15 = $1.35</td><td role="cell"><span aria-hidden="true">Maximum Wallet cost</span>$10.35</td><td role="cell"><span aria-hidden="true">Result against $10 available</span>$10.35 − $10 = $0.35 short</td><td role="cell"><span aria-hidden="true">Decision</span>Stop. Reduce the scope and get a new estimate.</td></tr>
          </tbody>
        </table>
        <p>For B, try asking for just the three apps closest to yours. Wait for a revised maximum. Some of the work may cost the same whether you check three pages or five.</p>
        <p><strong>What if the quote already says “$9.20 including the fee”?</strong> Use $9.20 as the total. You still have $0.80 left at that price. Adding another 15% would turn a task you could approve into one you’d reject by mistake.</p>
        <p>If the price is a range, test the high end. A base estimate of $6 to $9 becomes $6.90 to $10.35. The low end fits, but the high end exceeds your budget. If all you have is “about $8,” ask what limits the number of paid searches and retries. Leave the task on hold until you have a credible upper bound.</p>
      </section>
      <section id="other-charges">
        <h2>Check what else can use the money</h2>
        <ul>
          <li><strong>Reservations.</strong> If your Wallet shows $12 in total and $2 already reserved, start with the $10 available. If you started from the available figure, you’ve already accounted for the $2. Check whether the new job will need a larger reservation than its estimated cost.</li>
          <li><strong>Other Wallet charges.</strong> Check your business’s current Wallet policy and available balance before you approve the task. If a separate charge is due before the work ends, count it once and check whether you still have enough available. Both estimates assume no other charges.</li>
          <li><strong>Your agent subscription.</strong> Any subscription you have with your agent provider stays on that provider’s bill. Keep it separate from this Wallet estimate.</li>
        </ul>
        <p>The $0.35 gap in B tells you how far short you are. Check the actual card payment options separately. Egbe charges no Wallet top-up fee. Adding funds would still leave B above the $10 task budget you chose.</p>
        <p>Before any paid work, check the <a href="https://docs.egbe.ai/reference/capabilities/" target="_blank" rel="noopener">available services</a> and <a href="https://docs.egbe.ai/reference/access-and-costs/" target="_blank" rel="noopener">current access and cost rules</a>. The Wallet balance can change as usage settles. Agree on the permitted work and a stopping point, then recheck before the next paid step.</p>
        <p>For an example of <a href="/blog/claude-code-for-marketing/#connect-claude-code">how to give your agent a draft-only assignment</a>, see the campaign brief. If you later buy ads, <a href="/blog/ai-agent-google-ads/#who-bills-you">work out the ad budget separately and check who bills you</a>.</p>
      </section>
      <section id="estimate-request">
        <h2>Copy this estimate request</h2>
        <p>Replace the sample details with your own figures. Leave an unknown amount marked unknown.</p>
        <PlanPrompt>{"Draft a cost estimate only. Use only the figures below.\nDo not access accounts, open pages, run research, call tools, reserve\nfunds, top up, spend, launch, contact anyone or make changes.\n\nDeliverable = one summary of up to five named public pricing pages.\nSkip missing pages. No replacements, paid retries or follow-up work.\nCurrency = USD. Available after reservations = $10. Task budget = $10.\nOther charges and credit expiry before completion = $0.\nMaximum reservation = no more than the total estimate.\nMaximum service price = $8. Fee included = no. Usage fee = 15%.\n\nShow the scope, base price, fee to add, full cost, available balance,\nbudget, amount left or short, and the decision for my review.\nCount a fee already included only once. Never infer a card payment.\nRepeat independently with $9 before the fee and $9.20 including it.\nIf a maximum or fee status is unknown, ask for it and stop.\nIf the task exceeds available funds or budget, suggest a smaller scope\nand ask for a fresh estimate. This request authorizes no paid work."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_task_estimate_draft">Open Egbe Dashboard to draft a cost estimate without running the task</a>
      </aside>
    </>
  );
}
