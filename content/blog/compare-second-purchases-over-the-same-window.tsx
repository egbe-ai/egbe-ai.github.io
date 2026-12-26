import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "compare-second-purchases-over-the-same-window";

export const repeatWindow: Post = {
  slug,
  title: "How do you compare second purchases when one group has had more time to buy?",
  description: "Give every first-time buyer the same 30 days to buy again. Check which orders count at the cutoff and when to leave the comparison open.",
  category: "Analytics",
  publishedAt: "2026-12-26",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Two of four newsletter repeats and all three class repeats fall within 30 days of each buyer’s first payment.",
  },
  sections: [
    ["equal-time", "Equal time"],
    ["count-buyers", "Count buyers"],
    ["hour-720", "Hour 720"],
    ["incomplete-records", "Incomplete records"],
    ["check-totals", "Check totals"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>Four people from a sewing newsletter bought a second pattern pack in your app. Three people from a sewing class did too. Each channel brought ten first-time buyers. Which group bought again more often?</p>
        <p><strong>Over the first 30 days, it’s the class.</strong> Three of its ten buyers bought again, compared with two of ten from the newsletter. The other two newsletter buyers took more than 30 days. They show up because you’ve had twice as long to watch that group.</p>
        <p>That leaves a difference of one person. Keep the two counts side by side. They give you little reason to move your next sponsorship to the class.</p>
      <section id="equal-time">
        <h2>Decide how much time each buyer gets</h2>
        <p>Suppose you run a US sewing app that sells pattern packs individually. You want to know whether people buy another pack within a month of starting a project. You choose 30 days before looking at the orders. The people and purchase dates here are fictional.</p>
        <p>A <a href="https://community.shopify.com/t/are-repeat-customers-down-compare-cohorts-at-the-same-age/698854" target="_blank" rel="noopener">Shopify Community contributor</a> describes the problem of giving recent buyers less time to return. You can run into it even when the report has a column for the first month.</p>
        <p>In <a href="https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/customers-reports" target="_blank" rel="noopener">Shopify’s customer cohort report</a>, period 0 captures repeat orders in the same period as the first order. With monthly grouping, an October 31 purchase and a November 1 repeat fall in different columns, even if they’re only hours apart. We checked the report definition and discussion on December 17, 2026.</p>
        <p>For the sewing app, use the time of each buyer’s first payment. Someone who starts on October 31 gets the same 720 hours as someone who starts on October 1.</p>
      </section>
      <section id="count-buyers">
        <h2>Rebuild the comparison from paid orders</h2>
        <p>Start by <a href="/blog/marketing-stack-for-ai-agents/#reconcile-payments">checking the first payment and its source</a>. Assign each buyer to one channel and keep them there even if they return another way. In this example all 20 first payments are distinct, with complete order histories and no tests, cancellations or refunds.</p>
        <p>For each person, find the next separate paid order. Record the time between the two payments in UTC. If the person buys three more packs, they still count as one repeat buyer. A single order containing two packs is one purchase.</p>
        <p>Here are the first repeats, measured from each person’s own starting time. The last row shows what to do if you run the same check early.</p>
        <table role="table" className={styles.comparison}>
          <caption>Count each first-time buyer once if they pay for another pack after their first payment and no later than 720 hours from it, measured in UTC. Include hour 720. Divide by all first-time buyers from that channel. Wait until everyone has 30 complete days of records.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Channel and time observed per buyer</th><th role="columnheader" scope="col">First-time buyers</th><th role="columnheader" scope="col">When distinct buyers paid again</th><th role="columnheader" scope="col">Buyers repeating within 30 days</th><th role="columnheader" scope="col">Decision</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">A · Newsletter, 60 days</th><td role="cell"><span aria-hidden="true">First-time buyers</span>10</td><td role="cell"><span aria-hidden="true">When distinct buyers paid again</span>After 6 days, 30 days, 30 days plus 1 hour, and 49 days</td><td role="cell"><span aria-hidden="true">Buyers repeating within 30 days</span>2 ÷ 10 = 20%</td><td role="cell"><span aria-hidden="true">Decision</span>Count the first two of four.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">B · Class, 30 days</th><td role="cell"><span aria-hidden="true">First-time buyers</span>10</td><td role="cell"><span aria-hidden="true">When distinct buyers paid again</span>After 4, 17 and 28 days</td><td role="cell"><span aria-hidden="true">Buyers repeating within 30 days</span>3 ÷ 10 = 30%</td><td role="cell"><span aria-hidden="true">Decision</span>Compare three buyers with A’s two.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">B · Same class viewed after only 25 days</th><td role="cell"><span aria-hidden="true">First-time buyers</span>10</td><td role="cell"><span aria-hidden="true">When distinct buyers paid again</span>After 4 and 17 days so far</td><td role="cell"><span aria-hidden="true">Buyers repeating within 30 days</span>Unknown</td><td role="cell"><span aria-hidden="true">Decision</span>Wait five days. Keep this earlier view out of the comparison.</td></tr>
          </tbody>
        </table>
        <p>The newsletter’s 60-day result is 4 ÷ 10 = 40%. Save it for a future 60-day comparison. At 30 days the difference is 30% − 20% = 10 percentage points. With ten buyers in each group, moving one order across the cutoff could erase that entire gap.</p>
      </section>
      <section id="hour-720">
        <h2>Check the order right on the boundary</h2>
        <p>Imagine a newsletter buyer paid at noon UTC on October 31, 2026. Add 30 × 24 hours. Their window closes at noon UTC on November 30.</p>
        <ul>
          <li>A second payment at noon UTC on November 30 counts. Exactly 720 hours have passed.</li>
          <li>A second payment at 1 p.m. UTC that day falls outside the window. It came 721 hours after the first.</li>
        </ul>
        <p>Both receipts would show the same calendar date. If all you have is the date, you can’t settle this case. Get the time before using that order to break a tie.</p>
      </section>
      <section id="incomplete-records">
        <h2>What if only some buyers have had 30 days?</h2>
        <p>Suppose nine people in the class have 30 full days of records and the tenth has only 25 days. Keep all ten in the original group. Wait for the last buyer’s window to close before reporting the group’s 30-day result. Dropping that person would change the question to how the earliest nine buyers did.</p>
        <p>If five days are missing because the records are incomplete, waiting alone won’t fill them in. Recover the missing orders or leave the result unknown. Once you have comparable figures, you can <a href="/blog/market-research-for-founders/#segment-after-sales">choose a group of buyers to learn more about</a>. The counts alone can’t tell you which channel will do better next time.</p>
      </section>
      <section id="check-totals">
        <h2>Check your totals without sharing order records</h2>
        <PlanPrompt>{"Draft a private comparison of one-time pattern pack purchases.\nUse only these fictional, anonymous totals. Both channels had ten\ndistinct first-time buyers. Each time below belongs to a different\nbuyer and measures the time to their next paid order in UTC.\n\nA has 60 complete days per buyer. First repeats came after 6 days,\n30 days, 30 days plus one hour, and 49 days.\nB has 30 complete days per buyer. First repeats came after 4, 17\nand 28 days. No other repeats, cancellations or refunds.\n\nCount a person once when the next payment comes more than zero\nand at most 720 hours after the first. Show both numerators and\ndenominators. Check hours 720 and 721. Explain what to report\nif B has only 25 days and only the first two repeats are visible.\nInclude the cutoff and the rule for missing days with the table.\n\nDo not infer causes, recommend a spend or predict sales. Do not\naccess accounts, contact anyone, spend, publish or launch.\nReturn the draft only."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_repeat_window_check">Open Egbe Dashboard to check your repeat purchase window and buyer counts</a>
      </aside>
    </>
  );
}
