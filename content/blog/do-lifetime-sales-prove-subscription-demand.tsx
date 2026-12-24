import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "do-lifetime-sales-prove-subscription-demand";

export const lifetimeSales: Post = {
  slug,
  title: "Do lifetime sales prove subscription demand?",
  description: "Separate the first annual payment from a lifetime purchase. See what each receipt proves and how long $30 covers a $2 monthly cost.",
  category: "Pricing",
  publishedAt: "2026-12-24",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Six lifetime buyers and two annual buyers make eight people even after one upgrades.",
  },
  sections: [
    ["flighty-pro", "Flighty Pro"],
    ["first-purchases", "First purchases"],
    ["storage-costs", "Storage costs"],
    ["compare-offers", "Compare offers"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>Six people paid for lifetime access to your app. How many annual subscribers can you count?</p>
        <p><strong>Zero from those six receipts.</strong> Each buyer agreed to pay once. To say someone chose your annual plan, find a first payment for a year under the subscription terms. If you have only lifetime receipts, leave demand for the annual plan open.</p>
        <p>That distinction matters when you’re deciding whether to drop a one-time offer. A <a href="https://www.reddit.com/r/SaaS/comments/1ufbsfa/did_i_break_my_saas_by_switching_from_lifetime/" target="_blank" rel="noopener">software founder described a slowdown after switching to subscriptions</a>. Their experience raises a question you can answer about your own buyers before changing a price. Which deal did each person actually see and accept?</p>
      <section id="flighty-pro">
        <h2>Two ways to buy Flighty Pro</h2>
        <p>On December 17, 2026, the <a href="https://apps.apple.com/us/app/flighty-live-flight-tracker/id1358823008" target="_blank" rel="noopener">US App Store listing for Flighty</a> showed these individual purchases in US dollars.</p>
        <table role="table" className={styles.comparison}>
          <caption>Two individual Flighty Pro offers in the US App Store</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Offer</th><th role="columnheader" scope="col">What the buyer agrees to</th><th role="columnheader" scope="col">Evidence you would need to count a sale</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Pro Annual Savings</th><td role="cell"><span aria-hidden="true">What the buyer agrees to</span>$59.99 billed each year</td><td role="cell"><span aria-hidden="true">Evidence you would need to count a sale</span>A successful first annual charge. Starting a free trial doesn’t count.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Lifetime</th><td role="cell"><span aria-hidden="true">What the buyer agrees to</span>$299 paid once</td><td role="cell"><span aria-hidden="true">Evidence you would need to count a sale</span>A completed Lifetime purchase. It creates no annual charge.</td></tr>
          </tbody>
        </table>
        <p><a href="https://flighty.com/pricing" target="_blank" rel="noopener">Flighty’s pricing page</a> places both choices under Pro. It describes flight alerts, delay predictions, unlimited flight history and calendar sync. The monthly figure shown for the annual option spreads the price over 12 months. The buyer pays for a year at a time.</p>
        <p>That makes the offers useful for comparing payment terms within one tier. Flighty lists Pro features together, and <a href="https://flighty.com/legal/terms" target="_blank" rel="noopener">its terms</a> allow features to change. You can’t assume identical features forever or that every traveler saw both offers at checkout.</p>
        <p>At those prices, four annual payments total $239.96. Five total $299.95, just 95 cents above the one-time price. That fifth payment requires <strong>four renewals</strong> after the first purchase. The calculation holds prices constant and ignores the value of paying later. Neither price tells you how many people chose either option.</p>
        <p>There’s another reason to check the receipts. <a href="https://flighty.com/help/upgrade-plans" target="_blank" rel="noopener">Flighty’s upgrade instructions</a> describe a separate Lifetime purchase and say previous payments don’t count toward it. A traveler who buys a year and later upgrades can appear on two receipts. You still have one buyer.</p>
      </section>
      <section id="first-purchases">
        <h2>Count the first choice once</h2>
        <p>Imagine you sell a photo journal for gardeners. Over one week, 40 distinct US visitors from one gardening newsletter each saw both offers for the same features. Lifetime cost $36 and the annual subscription cost $18 a year. These figures are fictional.</p>
        <table role="table" className={styles.comparison}>
          <caption>First purchases among the same 40 visitors</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">First paid choice that week</th><th role="columnheader" scope="col">People who saw the offer</th><th role="columnheader" scope="col">Distinct first-time buyers</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Lifetime</th><td role="cell"><span aria-hidden="true">People who saw the offer</span>40</td><td role="cell"><span aria-hidden="true">Distinct first-time buyers</span>6</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Annual</th><td role="cell"><span aria-hidden="true">People who saw the offer</span>40</td><td role="cell"><span aria-hidden="true">Distinct first-time buyers</span>2</td></tr>
          </tbody>
        </table>
        <p>The same 40 people saw both choices. You have <strong>eight buyers among 40 people</strong>, including two who paid for a first year. Those two receipts are evidence that some people accepted the annual terms with Lifetime available. You still don’t know what the other six would have done with Annual as their only option.</p>
        <p>Use settled purchases, remove tests and duplicates, and keep refunds and later plan changes in separate rows. If someone upgrades, keep their original choice in the first-purchase table and record the upgrade once in the payment history. If you want to <a href="/blog/next-acquisition-channel/#trace-the-first-ten">check which sales came from the same channel</a>, keep the offer name alongside the source.</p>
        <p>What if you can find only the six Lifetime purchases?</p>
        <ul>
          <li><strong>Both offers were visible and the records are complete.</strong> You observed zero annual purchases in this group over this week. Keep the scope that narrow.</li>
          <li><strong>Only Lifetime was available.</strong> Nobody had the chance to choose Annual. Leave the annual buyer count for a comparison blank.</li>
          <li><strong>The annual records are missing.</strong> You can’t distinguish no sales from missing receipts. Mark the count unknown.</li>
        </ul>
        <p>In all three cases, hold off on using those six sales to justify a switch. Look for an actual first annual payment tied to the offer shown. Even that payment leaves the next year undecided.</p>
      </section>
      <section id="storage-costs">
        <h2>How long will one payment cover photo storage?</h2>
        <p><a href="https://www.revenuecat.com/blog/growth/lifetime-subscriptions" target="_blank" rel="noopener">RevenueCat’s guide to lifetime offers</a> raises the question of ongoing costs. For the fictional journal, suppose the $36 purchase leaves $30 after $6 in one-time deductions. The $30 is what you have available before paying for storage.</p>
        <table role="table" className={styles.comparison}>
          <caption>Cloud storage covered by one lifetime purchase</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Cost per buyer</th><th role="columnheader" scope="col">What one $30 receipt covers</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Cloud storage at $2 a month</th><td role="cell"><span aria-hidden="true">What one $30 receipt covers</span>$30 ÷ $2 per month = 15 months. At the end of month 15, the balance is $0. Month 16 needs another $2.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Photos stored locally at $0 a month in cloud charges</th><td role="cell"><span aria-hidden="true">What one $30 receipt covers</span>The $30 stays intact for this expense. There’s no month when cloud charges use it up.</td></tr>
          </tbody>
        </table>
        <p>Don’t subtract the $6 again. Support and other costs could still draw down the balance. These figures describe the journal alone. If you’re deciding how much cash is available to find another buyer, <a href="/blog/ai-agent-google-ads/#first-payment">set aside the cost of serving the first one</a>.</p>
      </section>
      <section id="compare-offers">
        <h2>Compare the obligations in your own records</h2>
        <PlanPrompt>{"Draft a private comparison using only these fictional US totals.\nFor one week, the same 40 people from one newsletter saw identical\nfeatures for $36 lifetime or an $18 annual subscription.\nSix distinct people bought Lifetime first. Two others paid for a year.\nOne of those two later upgraded. No refunds or test purchases.\n\nCount first choices, upgrades and distinct buyers separately.\nExplain what each purchase commits the buyer to. Repeat the conclusion\nwith zero verified annual purchases, then with missing annual records.\nName the evidence needed before drawing a conclusion about annual demand.\n\nA lifetime purchase leaves $30 after $6 of one-time deductions.\nCompare $2 and $0 per buyer per month for cloud storage. Show units,\nthe balance after month 15 and the expense in month 16.\nDo not infer future purchases, access accounts, change prices,\ncontact anyone, spend, publish or launch. Return a draft only."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_payment_terms_compare">Open Egbe Dashboard to compare what each payment commits you to</a>
      </aside>
    </>
  );
}
