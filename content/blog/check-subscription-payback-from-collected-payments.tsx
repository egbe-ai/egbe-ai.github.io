import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "check-subscription-payback-from-collected-payments";

export const cohortPayback: Post = {
  slug,
  title: "Has this subscriber cohort paid back its acquisition cost yet?",
  description: "Follow ten subscribers from $216 to $240 in collected contributions. Find the payment that covered acquisition costs and see when the date is still unknown.",
  category: "Customer acquisition",
  publishedAt: "2026-12-24",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "The September group reaches $216 on November 30, $232 on December 5 and $240 on December 8.",
  },
  sections: [
    ["the-estimate", "The estimate"],
    ["september-buyers", "September buyers"],
    ["payback-date", "Payback date"],
    ["missing-records", "Missing records"],
    ["check-your-totals", "Check your totals"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>You spent $240 to bring ten paying subscribers to your piano practice app. Each paid month leaves $8 after the cost of serving that subscriber. Three months have passed. Can you mark the $240 as recovered?</p>
        <p><strong>As of November 30, you’re still $24 short.</strong> Your ten subscribers made 27 monthly payments in total. You need 30. In this fictional example, the payment that closes the gap arrives on December 8.</p>
        <p>If you’re deciding whether the first group has covered what you spent to reach it, put two things side by side. Keep the original cost fixed and add up what each confirmed payment from that group actually left you.</p>
      <section id="the-estimate">
        <h2>Why the estimate says three months</h2>
        <p>A <a href="https://www.reddit.com/r/SaaSMarketing/comments/1sotykf/how_long_is_too_long_for_cac_payback_in_saas/" target="_blank" rel="noopener">founder discussion about subscription payback</a> asks how long is too long to wait. Before choosing a deadline for your app, check what the estimate measures.</p>
        <p><a href="https://stripe.com/resources/more/what-is-the-cac-payback-period" target="_blank" rel="noopener">Stripe’s payback formula</a> divides customer acquisition cost (CAC) by monthly profit per customer. <a href="https://growpanel.io/tools/cac-payback-calculator/" target="_blank" rel="noopener">Growpanel’s calculator</a> uses monthly revenue per account times gross margin to estimate monthly gross profit. We checked both explanations on December 17, 2026.</p>
        <p>For this US app, assume you paid the entire $240 in September to acquire one group of ten new subscribers. The monthly price is $10. Processing and delivery cost $2 per paid month, with no other variable costs. That gives you $8 toward the original expense.</p>
        <ul>
          <li>Acquisition cost per subscriber is $240 ÷ 10 = <strong>$24</strong>.</li>
          <li>At $8 per paid month, $24 ÷ $8 = <strong>three paid months per subscriber on average</strong>.</li>
          <li>Across all ten people, $240 ÷ $8 = <strong>30 monthly payments</strong>.</li>
        </ul>
        <p>You’d reach that total by November 30 if everyone paid once in September, October and November. You can check that assumption against the receipts.</p>
      </section>
      <section id="september-buyers">
        <h2>Keep September’s ten buyers together</h2>
        <p>Start with the ten people whose first payment came from the September campaign. That’s your cohort. Keep their later payments in the same group. Someone who first bought in October belongs in another group, even if they found you through the same ad.</p>
        <p><a href="/blog/marketing-stack-for-ai-agents/#reconcile-payments">Match each payment to its order</a> so a duplicate notification counts once. Keep each distinct monthly payment from the same person, even after their first order. One person paying in three different months contributes $24.</p>
        <p>Here are the complete records through November 30, 2026. All dates use US Eastern time. Each payment covers one month, and there were no refunds, reversals or test charges.</p>
        <table role="table" className={styles.comparison}>
          <caption>September subscribers through November 30, 2026</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Month ending</th><th role="columnheader" scope="col">Confirmed payments</th><th role="columnheader" scope="col">Added this month</th><th role="columnheader" scope="col">Recovered to date</th><th role="columnheader" scope="col">Still needed</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">September 30</th><td role="cell"><span aria-hidden="true">Confirmed payments</span>10</td><td role="cell"><span aria-hidden="true">Added this month</span>10 × $8 = $80</td><td role="cell"><span aria-hidden="true">Recovered to date</span>$80</td><td role="cell"><span aria-hidden="true">Still needed</span>$160</td></tr>
            <tr role="row"><th role="rowheader" scope="row">October 31</th><td role="cell"><span aria-hidden="true">Confirmed payments</span>9</td><td role="cell"><span aria-hidden="true">Added this month</span>9 × $8 = $72</td><td role="cell"><span aria-hidden="true">Recovered to date</span>$152</td><td role="cell"><span aria-hidden="true">Still needed</span>$88</td></tr>
            <tr role="row"><th role="rowheader" scope="row">November 30</th><td role="cell"><span aria-hidden="true">Confirmed payments</span>8</td><td role="cell"><span aria-hidden="true">Added this month</span>8 × $8 = $64</td><td role="cell"><span aria-hidden="true">Recovered to date</span>$216</td><td role="cell"><span aria-hidden="true">Still needed</span>$24</td></tr>
          </tbody>
        </table>
        <p>The group paid $270 in total. That looks like enough to cover $240 until you set aside 27 × $2 = $54 to deliver those months. You have <strong>$270 − $54 = $216</strong> toward acquisition. If you start from the $8 each payment leaves, you’ve already deducted that $54.</p>
        <p>At this point you can say how many more payments would close the gap. You can’t put a date on it. A scheduled charge adds nothing to the total until you confirm it went through.</p>
      </section>
      <section id="payback-date">
        <h2>Find the day the balance reaches zero</h2>
        <p>Now open the same group’s records again on December 8. Three more payments have cleared since November 30, one on each date below. No other transactions changed the balance.</p>
        <table role="table" className={styles.comparison}>
          <caption>Count only cleared monthly payments from the ten September subscribers. Each payment contributes $8 toward the group’s $240 acquisition cost.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Payment date in 2026</th><th role="columnheader" scope="col">Cleared payments from the September group</th><th role="columnheader" scope="col">Recovered to date</th><th role="columnheader" scope="col">Still needed</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">December 2</th><td role="cell"><span aria-hidden="true">Cleared payments from the September group</span>28</td><td role="cell"><span aria-hidden="true">Recovered to date</span>$216 + $8 = $224</td><td role="cell"><span aria-hidden="true">Still needed</span>$16</td></tr>
            <tr role="row"><th role="rowheader" scope="row">December 5</th><td role="cell"><span aria-hidden="true">Cleared payments from the September group</span>29</td><td role="cell"><span aria-hidden="true">Recovered to date</span>$224 + $8 = $232</td><td role="cell"><span aria-hidden="true">Still needed</span>$8</td></tr>
            <tr role="row"><th role="rowheader" scope="row">December 8</th><td role="cell"><span aria-hidden="true">Cleared payments from the September group</span>30</td><td role="cell"><span aria-hidden="true">Recovered to date</span>$232 + $8 = $240</td><td role="cell"><span aria-hidden="true">Still needed</span>$0</td></tr>
          </tbody>
        </table>
        <p><strong>Record December 8 as the first day the group covered its acquisition cost.</strong> On December 5, you still had an $8 gap. If the third charge were still pending, you’d report $232 recovered and leave the date blank.</p>
        <p>At $240, nothing from these payments remains for fixed expenses or a new campaign. If you’re setting a separate budget for another test, <a href="/blog/ai-agent-google-ads/#first-payment">check how much the first payment can support</a>.</p>
      </section>
      <section id="missing-records">
        <h2>When to leave the date blank</h2>
        <p>Use the actual amount left by each payment if your prices or costs vary. Sort the payments by date and keep adding those amounts. Look for the first day the total reaches or exceeds your original spend.</p>
        <p>If all you have is a December total, you may be able to name the month without knowing the day. If refund records are incomplete or you can’t match charges to the original group, pause the calculation. Check the missing records and rebuild the total before claiming payback. A later refund can reopen the gap.</p>
      </section>
      <section id="check-your-totals">
        <h2>Check your own group from totals</h2>
        <PlanPrompt>{"Draft a private payback table using only these fictional US totals.\nTen new subscribers joined in September 2026. Acquisition cost $240.\nEach confirmed monthly payment is $10 with $2 in variable costs.\nAll dates are Eastern. The same group made 10 payments in September,\n9 in October and 8 in November. No duplicates, refunds or reversals.\n\nFirst stop at November 30. Show what remains and whether the payback\ndate is known. Then add one confirmed payment on each of December 2,\n5 and 8. Show the contribution, running total and gap at each date.\nName the first date the total covers the original expense.\n\nRecheck with the December 8 payment pending. Separately, explain\nwhat to verify if refunds are unknown or you can’t match a\npayment to the original group. Keep new buyers and future charges out.\n\nUse aggregate figures only. Do not access accounts, change records,\ncontact anyone, spend, publish or launch. Return a draft only."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_cohort_payback_check">Open Egbe Dashboard to build a running total for one subscriber group</a>
      </aside>
    </>
  );
}
