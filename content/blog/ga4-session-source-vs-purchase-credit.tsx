import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import layout from "./estimate.module.css";
import styles from "./comparison.module.css";

const slug = "ga4-session-source-vs-purchase-credit";

export const ga4PurchaseCredit: Post = {
  slug,
  title: "Session source or purchase credit in GA4 for a newsletter test?",
  description: "See how two $20 orders can put $40 in newsletter sessions and give email $25 in purchase credit. Pick the right GA4 column and check the totals.",
  category: "Growth & Marketing",
  publishedAt: "2027-01-01",
  minutes: 4,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "One $20 purchase during a newsletter visit splits into $5 for email and $15 for search.",
  },
  sections: [
    ["session-heading", "Session heading"],
    ["purchase-credit", "Purchase credit"],
    ["check-the-orders", "Check the orders"],
    ["review-ga4", "Review GA4"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>You bought a spot in a newsletter. Your Google Analytics 4 report shows $40 in purchases in newsletter sessions. Another report gives the newsletter $25. Which number belongs in your test notes?</p>
        <p>If you agreed to count <strong>purchases during visits from the newsletter</strong>, use $40. Group purchase revenue by <strong>Session source / medium</strong>. If you want to know <strong>how much credit the reporting model gave the newsletter</strong>, use $25. Group the same revenue by the event-scoped <strong>Source / medium</strong>.</p>
        <p>Keep the question next to the number. Otherwise, when you come back to <a href="/blog/newsletter-sponsorship-calculator/#maximum-bid">price another placement</a>, you might mistake the $15 difference for a missing order.</p>
      <section id="session-heading">
        <h2>Find the word “Session” in the column heading</h2>
        <p>Imagine you sell a $20 collection of printable hiking maps. In this fictional test, you used the source label <code>trail_weekly</code> and the medium <code>email</code> only for the sponsored link. Two readers bought a pack. Both purchases happened in sessions GA4 assigned to <code>trail_weekly / email</code>. The second reader had also found the maps through search on an earlier visit.</p>
        <p>In the Traffic acquisition report, look at <strong>Session source / medium</strong>. Find the newsletter row and check the purchases recorded in those sessions. If the placement question is simply how many visits you received, read <strong>Sessions</strong> there. The two orders in this example tell you nothing about the number of readers who visited and left without buying.</p>
        <p>For the credit question, look for <strong>Source / medium</strong> without a prefix in a report that supports attribution. <a href="https://support.google.com/analytics/answer/11080067?hl=en" target="_blank" rel="noopener">Google’s guide to traffic sources</a> explains why that distinction matters. An event-scoped source can get credit for a purchase that took place in a session assigned to another source.</p>
        <p>Use <strong>Purchase revenue</strong> in both views when available. If you see only Total revenue, first check what else it includes. Keep the date range, currency and purchase set the same. A filter that keeps only email in the credit view will hide the very row you need to explain the gap.</p>
      </section>
      <section id="purchase-credit">
        <h2>Follow the second $20</h2>
        <p>Here’s a paper example you can check without access to a GA4 account. Assume two distinct, confirmed US web orders during December 1–7, 2026, with no refunds, taxes or other revenue. We’ve supplied the weights to show the calculation. GA4 didn’t generate them.</p>
        <table role="table" className={[styles.comparison, layout.estimate].join(" ")}>
          <caption><strong>One fictional newsletter placement, December 1–7, 2026.</strong> Both purchases occurred in newsletter sessions. Amounts in USD. The last two columns split each order’s value between all credited sources.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Order</th><th role="columnheader" scope="col">Purchase revenue in newsletter sessions</th><th role="columnheader" scope="col">Newsletter credit</th><th role="columnheader" scope="col">Search credit</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Map pack A</th><td role="cell"><span aria-hidden="true">Purchase revenue in newsletter sessions</span>$20</td><td role="cell"><span aria-hidden="true">Newsletter credit</span>100% × $20 = $20</td><td role="cell"><span aria-hidden="true">Search credit</span>0% × $20 = $0</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Map pack B</th><td role="cell"><span aria-hidden="true">Purchase revenue in newsletter sessions</span>$20</td><td role="cell"><span aria-hidden="true">Newsletter credit</span>25% × $20 = $5</td><td role="cell"><span aria-hidden="true">Search credit</span>75% × $20 = $15</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Same two orders</th><td role="cell"><span aria-hidden="true">Purchase revenue in newsletter sessions</span>$40</td><td role="cell"><span aria-hidden="true">Newsletter credit</span>$25</td><td role="cell"><span aria-hidden="true">Search credit</span>$15</td></tr>
          </tbody>
        </table>
        <p>The second reader paid $20 once. The $5 and $15 describe how the model divides credit for that one purchase. Add those amounts and you get $20. Across both orders, $25 plus $15 accounts for the full $40.</p>
        <p>Adding the newsletter’s $40 in session revenue to its $25 of credit would put $65 in your notes for a business that collected $40.</p>
        <p>Now give the newsletter 100% of the second order and search 0%. The newsletter columns both show $40. You still have two orders and $40. Matching amounts can hide the difference between the two questions.</p>
      </section>
      <section id="check-the-orders">
        <h2>What to check when your numbers disagree</h2>
        <p><a href="https://support.google.com/analytics/answer/10597962?hl=en" target="_blank" rel="noopener">Google’s attribution settings</a> explain how a model can split purchase revenue across interactions. Changing the reporting model affects event-scoped credit and leaves session-scoped traffic dimensions alone. You can do the comparison above on paper without changing a property setting.</p>
        <p>Start with <a href="/blog/marketing-stack-for-ai-agents/#reconcile-payments">the orders you can reconcile</a>. If you can’t establish that both reports cover the same purchases, leave the reason for the difference open. A $15 gap alone can’t tell you the model weights. A report that shows only channel totals can’t tell you which order received a particular split either.</p>
        <p>For this test, we’d record “$40 purchased during newsletter sessions, $25 credited to the newsletter under the example model.” How much those readers would have bought without the placement is still unknown.</p>
      </section>
      <section id="review-ga4">
        <h2>Check the column labels with your agent</h2>
        <p>Try the two orders below. For your own test, remove customer details and use only values you have. Leave any unavailable weights blank.</p>
        <PlanPrompt>{"Draft a private GA4 reconciliation for a fictional newsletter test.\nOur agreed measure is purchase revenue during newsletter sessions.\nDec 1–7, 2026. USD. Two distinct confirmed orders, no refunds or other\nrevenue. Both have Session source / medium = trail_weekly / email.\nThe event-scoped Source / medium credit has only two possible rows,\ntrail_weekly / email and search / organic. Use these illustrative weights:\nOrder A, $20. Newsletter 100%, search 0%.\nOrder B, $20. Newsletter 25%, search 75%.\n\nLabel each dimension by scope. Show the agreed measure and model credit\nseparately. Check weights per order and reconcile all credit to purchases.\nRepeat with B at newsletter 100%, search 0%. Keep A unchanged.\nIf an input is missing, name it. Never invent a weight or add the two views.\nUse only these figures. No tools, account access, settings changes,\nspending, outreach, publishing or launches. Reply in this chat only."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_ga4_purchase_credit">Open Egbe Dashboard to check the two GA4 views with your agent</a>
      </aside>
    </>
  );
}
