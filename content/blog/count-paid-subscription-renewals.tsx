import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import layout from "./renewals.module.css";
import styles from "./comparison.module.css";

const slug = "count-paid-subscription-renewals";

export const paidRenewals: Post = {
  slug,
  title: "How many subscriptions actually renewed this month?",
  description: "Two apps end November with ten active subscriptions each. Use payment records to find eight renewals in one and three in the other, and spot a restart.",
  category: "Subscriptions",
  publishedAt: "2026-12-26",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Ten subscriptions grant access in each app, but only eight in A and three in B renewed in November.",
  },
  sections: [
    ["two-apps", "Two apps"],
    ["check-a-payment", "Check a payment"],
    ["restarts", "Restarts"],
    ["charts-and-events", "Charts and events"],
    ["check-totals", "Check totals"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>Your month-end report says ten subscriptions are active. What goes in the “paid renewals” line of your November report?</p>
        <p><strong>Leave it blank until you can check the payments.</strong> Ten people might still have access because they paid for a year in June. Or they might all have paid again yesterday. The same number on the screen fits both stories.</p>
        <p>For this count, a paid renewal is one confirmed payment that buys the next period of an existing subscription without a break in coverage. Count it in the month the payment succeeded. Keep first payments and purchases after a confirmed break separate.</p>
      <section id="two-apps">
        <h2>Two apps with ten active subscriptions each</h2>
        <p>Imagine two US apps that sell music lessons. The first sells monthly access. The second offers monthly and annual plans. Both have a complete record of November payments and the periods each payment covered.</p>
        <p>In this fictional example, each person has one subscription with at most one renewal during the month. There are no refunds, plan changes, trials or grace periods. All ten subscriptions in each app still grant access at month-end.</p>
        <table role="table" className={`${styles.comparison} ${layout.renewals}`}>
          <caption>One subscription per person, at most one renewal each. Count each confirmed subscription payment once from November 1, 2026 at 00:00 UTC up to but excluding December 1 at 00:00 UTC. Subtract first payments and restarts after a confirmed gap. The rest must each cover the next uninterrupted paid period. If payment or coverage history is incomplete, leave the final count unknown.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">App</th><th role="columnheader" scope="col">Active at November close</th><th role="columnheader" scope="col">Unique November payments</th><th role="columnheader" scope="col">First payments</th><th role="columnheader" scope="col">Restarts after a gap</th><th role="columnheader" scope="col">Annual plans paid earlier with no November charge</th><th role="columnheader" scope="col">Paid November renewals</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">A · Monthly lessons</th><td role="cell"><span aria-hidden="true">Active at November close</span>10</td><td role="cell"><span aria-hidden="true">Unique November payments</span>10</td><td role="cell"><span aria-hidden="true">First payments</span>2</td><td role="cell"><span aria-hidden="true">Restarts after a gap</span>0</td><td role="cell"><span aria-hidden="true">Annual plans paid earlier with no November charge</span>0</td><td role="cell"><span aria-hidden="true">Paid November renewals</span>10 − 2 − 0 = 8</td></tr>
            <tr role="row"><th role="rowheader" scope="row">B · Monthly and annual lessons</th><td role="cell"><span aria-hidden="true">Active at November close</span>10</td><td role="cell"><span aria-hidden="true">Unique November payments</span>3</td><td role="cell"><span aria-hidden="true">First payments</span>0</td><td role="cell"><span aria-hidden="true">Restarts after a gap</span>0</td><td role="cell"><span aria-hidden="true">Annual plans paid earlier with no November charge</span>7</td><td role="cell"><span aria-hidden="true">Paid November renewals</span>3 − 0 − 0 = 3</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Same snapshot with only the active count available</th><td role="cell"><span aria-hidden="true">Active at November close</span>10</td><td role="cell"><span aria-hidden="true">Unique November payments</span>Unknown</td><td role="cell"><span aria-hidden="true">First payments</span>Unknown</td><td role="cell"><span aria-hidden="true">Restarts after a gap</span>Unknown</td><td role="cell"><span aria-hidden="true">Annual plans paid earlier with no November charge</span>Unknown</td><td role="cell"><span aria-hidden="true">Paid November renewals</span>Unknown</td></tr>
          </tbody>
        </table>
        <p>For App A, two people paid for their first lessons and eight paid for another month. For App B, seven annual plans already covered November. The three monthly payments all extended existing subscriptions.</p>
        <p>App B’s seven annual plans never entered the payment column. Subtracting them again would give you a negative number. Start your count from the month’s payments, even when the number of people with access is easier to find.</p>
      </section>
      <section id="check-a-payment">
        <h2>How to check one payment</h2>
        <p>A <a href="https://community.revenuecat.com/dashboard-tools-52/chart-showing-the-number-of-renewed-subscriptions-827" target="_blank" rel="noopener">RevenueCat community member</a> asked in 2021 how to separate the number of renewals from revenue and active subscriptions. Here’s a way to answer that question with your own records.</p>
        <ol>
          <li><strong>Find the successful payment.</strong> Use the payment time in your chosen time zone. A November 30 UTC payment reported by a notification on December 1 still belongs to November in this example. A payment at midnight UTC on December 1 belongs to December.</li>
          <li><strong>Match it to a paid period.</strong> Check the subscription, the period the charge bought and the end of the prior coverage. If a second notification describes the very same payment and service period, <a href="/blog/marketing-stack-for-ai-agents/#reconcile-payments">count that payment once</a>.</li>
          <li><strong>Classify the purchase.</strong> A first payment starts the buyer’s paid history. A renewal continues it without a break. A payment after access ended and a gap is confirmed starts a new stretch. If you can’t establish which happened, mark the payment unresolved.</li>
        </ol>
        <p>Look at every payment in the month, including any from subscriptions that ended before month-end. Filtering to people who still have access can hide a payment you need to count. To <a href="/blog/check-subscription-payback-from-collected-payments/">check when a group covered its acquisition cost</a>, keep each payment tied to the group that made it.</p>
      </section>
      <section id="restarts">
        <h2>One November payment, two possible histories</h2>
        <p>Suppose an existing subscriber pays at noon UTC on November 10. The receipt covers the month starting at that moment.</p>
        <p>If their last paid period runs right up to noon on November 10, count one paid renewal. If access ended on October 31 and the records confirm a gap until November 10, count one restart and zero renewals for this person.</p>
        <p>Now take away the prior coverage record. You still have proof of payment. You can’t tell which of those two histories applies. A missing row is too little evidence to declare a gap.</p>
        <p>That distinction can change App B’s answer. If one of its three payments turns out to be a restart, the total falls to <strong>two renewals and one restart</strong>. If the third payment’s history is missing, report two confirmed renewals and one unresolved payment. Leave the final count open.</p>
      </section>
      <section id="charts-and-events">
        <h2>Why a chart and an event can tell different stories</h2>
        <p>We checked RevenueCat’s documentation on December 17, 2026.</p>
        <ul>
          <li>The <a href="https://www.revenuecat.com/docs/dashboard-and-metrics/charts/active-subscriptions-chart" target="_blank" rel="noopener">Active Subscriptions chart</a> counts paid subscriptions that still grant access at the end of each period. A monthly point answers the access question.</li>
          <li>The <a href="https://www.revenuecat.com/docs/dashboard-and-metrics/charts/subscription-retention-chart" target="_blank" rel="noopener">Subscription Retention chart in Charts v3</a> normally groups subscriptions by their first paid period. A return after a lapse starts a new group based on the return date. The chart follows paid periods by product duration, so a period column alone won’t give you November payments across monthly and annual plans.</li>
          <li>The <a href="https://www.revenuecat.com/docs/integrations/webhooks/event-types-and-fields" target="_blank" rel="noopener">webhook event reference</a> allows the label <code>RENEWAL</code> for both a continuing subscription and someone subscribing again after a lapse. Check the coverage history before putting either in your November count.</li>
        </ul>
        <p>For your own summary, keep the cutoff, the number of distinct confirmed payments and the number still awaiting classification together. That way, a blank renewal count means you’re missing evidence. A zero means you checked and found none.</p>
      </section>
      <section id="check-totals">
        <h2>Check an anonymous monthly summary</h2>
        <PlanPrompt>{"Review these fictional subscription totals in a private draft.\nCount successful payments from November 1, 2026 at 00:00 UTC until\nDecember 1 at 00:00 UTC, excluding that final instant.\nEach person has one subscription with at most one renewal this month.\nNo refunds, plan changes, trials or grace periods.\n\nApp A ends with 10 active subscriptions. Ten distinct payments include\ntwo first payments. The rest continue coverage without a break.\nApp B ends with 10 active subscriptions. Seven annual plans had no\nNovember payment. Three payments extend continuous monthly coverage.\nOne of those three payments triggered the same notification twice.\n\nShow the paid renewal count for each app, separate from active access.\nRecheck B if one payment follows a confirmed gap, then if its prior\ncoverage is unknown. What can we say from the snapshot alone?\nKeep the unit, dates and exclusions with the table.\n\nUse only these totals. Do not request identifiers, access accounts,\nchange records, contact anyone, spend, publish or launch.\nReturn the draft only."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_paid_renewal_check">Open Egbe Dashboard to check your monthly renewal count</a>
      </aside>
    </>
  );
}
