import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "compare-acquisition-costs-including-founder-time";

export const founderTime: Post = {
  slug,
  title: "When does a free acquisition channel cost more than a paid placement?",
  description: "Compare two finished tests using cash, hours and first-time buyers. Find the hourly rate where costs tie and check which test you can afford to repeat.",
  category: "Customer acquisition",
  publishedAt: "2026-12-24",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Two buyers took six hours on the forum or two hours and $40 in the newsletter. The four saved hours cost $10 each.",
  },
  sections: [
    ["two-tests", "Two tests"],
    ["value-your-time", "Value your time"],
    ["next-week", "Next week"],
    ["missing-data", "Missing data"],
    ["compare-tests", "Compare tests"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>A photography forum brought two paying customers to your camera app. So did a $40 spot in a newsletter. The forum was free to join, but it took four more hours of your time.</p>
        <p><strong>The forum cost more per buyer if you value those hours above $10 each.</strong> At exactly $10 an hour, the two tests tie. And if you have $30 and four hours left for next week, skip both. One needs more time than you have. The other needs more cash.</p>
        <p>Here’s how to find that dividing line in your own records.</p>
      <section id="two-tests">
        <h2>Start with two finished tests</h2>
        <p>Suppose you sell a camera app to US hobby photographers. You answered questions about shooting in low light in a forum that allows disclosed product links. You also bought a short spot in a photography newsletter. These are fictional results for the same app at the same price.</p>
        <p>Both placements went live at noon Eastern on December 1. You counted first purchases for seven full days, ending just before noon on December 8. You included the work you did before either placement went live.</p>
        <table role="table" className={styles.comparison}>
          <caption>Seven days of first purchases for the camera app</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">What you recorded</th><th role="columnheader" scope="col">Forum</th><th role="columnheader" scope="col">Newsletter</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Cash paid</th><td role="cell"><span aria-hidden="true">Forum</span>$0</td><td role="cell"><span aria-hidden="true">Newsletter</span>$40</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Your work</th><td role="cell"><span aria-hidden="true">Forum</span>2 hours preparing sample photos and 4 answering questions</td><td role="cell"><span aria-hidden="true">Newsletter</span>1 hour arranging the spot and 1 writing and checking the copy</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Distinct new buyers</th><td role="cell"><span aria-hidden="true">Forum</span>2</td><td role="cell"><span aria-hidden="true">Newsletter</span>2</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Cash per new buyer</th><td role="cell"><span aria-hidden="true">Forum</span>$0 ÷ 2 = $0</td><td role="cell"><span aria-hidden="true">Newsletter</span>$40 ÷ 2 = $20</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Your time per new buyer</th><td role="cell"><span aria-hidden="true">Forum</span>6 hours ÷ 2 = 3 hours</td><td role="cell"><span aria-hidden="true">Newsletter</span>2 hours ÷ 2 = 1 hour</td></tr>
          </tbody>
        </table>
        <p>The four buyers are different people. Each has a confirmed first payment, with no refunds or test purchases. Each order has one identifiable source. If a reader visited twice, count the buyer once. You can <a href="/blog/marketing-stack-for-ai-agents/#reconcile-payments">check first orders against source records</a> before doing the arithmetic.</p>
        <p>Two questions come up in founder discussions. <a href="https://www.reddit.com/r/SaaS/comments/1sscous/whats_your_actual_cac_when_you_include_your_own/" target="_blank" rel="noopener">What does your own time cost?</a> And <a href="https://www.reddit.com/r/SaaS/comments/1qbsy5f/saas_organic_channel_economics_9_cac_vs_465_paid/" target="_blank" rel="noopener">how do you compare unpaid work with ads?</a> Both discussions come from the SaaS community. Their reported results can’t tell you what a photography newsletter will do for your app.</p>
      </section>
      <section id="value-your-time">
        <h2>Keep the cash figure and price your hours separately</h2>
        <p><a href="https://louiebernstein.com/articles/should-founder-time-be-included-in-customer-acquisition-cost" target="_blank" rel="noopener">Louie Bernstein’s guide to founder time in customer acquisition cost</a> suggests keeping a separate estimate for the work a founder contributes. We checked the guide and both discussions on December 17, 2026.</p>
        <p>You could use what you’d reasonably pay someone to do the same work. Use the same rate for comparable tasks. If you already counted compensation for those hours in the cash column, leave those hours out of the extra estimate.</p>
        <p>For each test, use <strong>(cash paid + unpaid hours × value per hour) ÷ distinct new buyers</strong>. The hourly value is an assumption. No money changes hands when you enter it. This calculation covers the work and cash in these two tests only.</p>
        <table role="table" className={styles.comparison}>
          <caption>Cost per buyer at three hourly rates</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Value of one hour</th><th role="columnheader" scope="col">Forum cost per new buyer</th><th role="columnheader" scope="col">Newsletter cost per new buyer</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">$5</th><td role="cell"><span aria-hidden="true">Forum cost per new buyer</span>($0 + 6 × $5) ÷ 2 = $15</td><td role="cell"><span aria-hidden="true">Newsletter cost per new buyer</span>($40 + 2 × $5) ÷ 2 = $25</td></tr>
            <tr role="row"><th role="rowheader" scope="row">$10</th><td role="cell"><span aria-hidden="true">Forum cost per new buyer</span>($0 + 6 × $10) ÷ 2 = $30</td><td role="cell"><span aria-hidden="true">Newsletter cost per new buyer</span>($40 + 2 × $10) ÷ 2 = $30</td></tr>
            <tr role="row"><th role="rowheader" scope="row">$15</th><td role="cell"><span aria-hidden="true">Forum cost per new buyer</span>($0 + 6 × $15) ÷ 2 = $45</td><td role="cell"><span aria-hidden="true">Newsletter cost per new buyer</span>($40 + 2 × $15) ÷ 2 = $35</td></tr>
          </tbody>
        </table>
        <p>You can also find the tie without trying three rates. The newsletter saved 6 − 2 = 4 hours and cost $40 more. Divide $40 by four hours and you get <strong>$10 per hour</strong>. That shortcut works here because both tests brought the same number of buyers. If the counts differ, use the per-buyer formula for each one.</p>
      </section>
      <section id="next-week">
        <h2>Check next week’s calendar and bank balance</h2>
        <p>At $15 an hour, the newsletter came out $10 cheaper per buyer. You still need the full $40 to book the spot. The $35 in the table is a cost per customer in the finished test. You can’t buy a placement for that amount.</p>
        <p>Assume the next round requires the same money and hours. With $30 and four hours available, the forum runs two hours over and the newsletter runs $10 over. <strong>Leave both off next week’s calendar.</strong></p>
        <p>If you can spare six hours but still have only $30, the forum fits. If you have four hours and $40, the newsletter fits. If you can reuse the sample photos, estimate how much work that actually saves before you <a href="/blog/next-acquisition-channel/#14-day-plan">plan the next test</a>. Keep the original six hours in the record of the first one.</p>
      </section>
      <section id="missing-data">
        <h2>When to leave the comparison unfinished</h2>
        <ul>
          <li><strong>Zero new buyers.</strong> Keep the cash and hours in the record. Cost per buyer is undefined, even if the cash expense was zero.</li>
          <li><strong>Different observation windows.</strong> If the newsletter has had two days and the forum seven, wait for the other five days. If you can’t reconstruct matching windows, leave the tests unranked.</li>
          <li><strong>An unknown source.</strong> If one of the four orders can’t be traced, keep it under unknown. Don’t split it between channels or rank them as if you knew where it belonged.</li>
        </ul>
        <p>Even with clean records, two purchases per channel tell you what happened once. A second placement could bring no buyers at all.</p>
      </section>
      <section id="compare-tests">
        <h2>Compare your two tests</h2>
        <PlanPrompt>{"Draft a private comparison using only these illustrative totals.\nBoth US tests had seven complete days, the same offer and four\ndifferent first-time buyers with verified sources across the two tests.\n\nForum       $0 cash    6 unpaid hours    2 new buyers\nNewsletter  $40 cash   2 unpaid hours    2 new buyers\n\nShow cash and hours per buyer separately. Then value an hour at\n$5, $10 and $15. Show the cost per buyer and find the tie.\nWhich tests fit $30 and four hours if the work and fees repeat?\nKeep the estimated value of time out of the cash budget.\n\nHandle three separate exceptions. One test has no buyers.\nOne has only two days of observation. One order has no known source.\nSay what can still be counted and when to leave the ranking blank.\n\nDo not forecast sales, access accounts, contact anyone, book a spot,\nspend, publish or launch. Return a draft only."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_compare_channel_costs">Open Egbe Dashboard to compare cash and time for two tests</a>
      </aside>
    </>
  );
}
