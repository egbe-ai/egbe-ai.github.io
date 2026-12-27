import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "compare-shopify-and-ga4-orders-when-totals-match";

export const orderLists: Post = {
  slug,
  title: "Why can Shopify and GA4 show the same revenue for different orders?",
  description: "Shopify and GA4 each show $60. Match the orders to find the $45 they share, check the two $15 differences and decide whether to compare channels.",
  category: "Analytics",
  publishedAt: "2026-12-27",
  minutes: 4,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Two $60 lists share A, B and C. D and E sit on opposite sides.",
  },
  sections: [
    ["compare-orders", "Compare orders"],
    ["match-ids", "Match IDs"],
    ["newsletter-credit", "Newsletter credit"],
    ["try-the-check", "Try the check"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>Your store sold four $15 packs of walking routes last weekend. Google Analytics 4 (GA4) also shows four purchases and $60. Can you use its channel report to decide whether to buy another newsletter spot?</p>
        <p><strong>Hold off until you’ve matched the orders.</strong> One $15 purchase can disappear from the list while another $15 entry takes its place. The total stays exactly right. The newsletter could get credit for a sale you can’t find in your store.</p>
      <section id="compare-orders">
        <h2>Put the two lists side by side</h2>
        <p>Here’s a fictional US store that sells digital maps to people who use its walking app. We’ll use letters in place of real order numbers. We’ve checked how the store labels orders in GA4, so the same letter always means the same transaction. Each letter appears at most once in each list.</p>
        <table role="table" className={styles.comparison}>
          <caption>Web purchases only, Dec 5, 2026 at 00:00 UTC through Dec 7 at 00:00 UTC exclusive. Compare paid Shopify orders with GA4 purchase records using verified one-to-one labels. Each entry is $15 USD, with no tax, shipping or discounts. Exclude tests, refunds and repeats.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Label</th><th role="columnheader" scope="col">Shopify paid</th><th role="columnheader" scope="col">GA4 recorded</th><th role="columnheader" scope="col">Where the $15 appears</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">A</th><td role="cell"><span aria-hidden="true">Shopify paid</span>$15</td><td role="cell"><span aria-hidden="true">GA4 recorded</span>$15</td><td role="cell"><span aria-hidden="true">Where the $15 appears</span>Both</td></tr>
            <tr role="row"><th role="rowheader" scope="row">B</th><td role="cell"><span aria-hidden="true">Shopify paid</span>$15</td><td role="cell"><span aria-hidden="true">GA4 recorded</span>$15</td><td role="cell"><span aria-hidden="true">Where the $15 appears</span>Both</td></tr>
            <tr role="row"><th role="rowheader" scope="row">C</th><td role="cell"><span aria-hidden="true">Shopify paid</span>$15</td><td role="cell"><span aria-hidden="true">GA4 recorded</span>$15</td><td role="cell"><span aria-hidden="true">Where the $15 appears</span>Both</td></tr>
            <tr role="row"><th role="rowheader" scope="row">D</th><td role="cell"><span aria-hidden="true">Shopify paid</span>$15</td><td role="cell" aria-label="GA4 recorded: no matching entry"><span aria-hidden="true">GA4 recorded</span>—</td><td role="cell"><span aria-hidden="true">Where the $15 appears</span>Shopify only</td></tr>
            <tr role="row"><th role="rowheader" scope="row">E</th><td role="cell" aria-label="Shopify paid: no matching entry"><span aria-hidden="true">Shopify paid</span>—</td><td role="cell"><span aria-hidden="true">GA4 recorded</span>$15</td><td role="cell"><span aria-hidden="true">Where the $15 appears</span>GA4 only</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Total</th><td role="cell"><span aria-hidden="true">Shopify paid</span>4 orders, $60</td><td role="cell"><span aria-hidden="true">GA4 recorded</span>4 records, $60</td><td role="cell"><span aria-hidden="true">Where the $15 appears</span>$45 shared, $15 Shopify only, $15 GA4 only</td></tr>
          </tbody>
        </table>
        <p>Read down the Shopify column and you get A, B, C, D. Read down GA4 and you get A, B, C, E. The three pairs account for 3 × $15 = <strong>$45</strong>. Each side has $60 − $45 = <strong>$15</strong> left over.</p>
        <p>D is a paid order. Keep it in the store total and look for the corresponding purchase in analytics. E is a recorded purchase without a matching paid order in this list. Look for its store record before treating it as a sale. Adding E to the store total would give you $75 without evidence of a fifth payment.</p>
      </section>
      <section id="match-ids">
        <h2>Which numbers can you actually match?</h2>
        <p>A <a href="https://www.reddit.com/r/GoogleAnalytics/comments/1ylgqhq/a_matching_ga4_and_shopify_purchase_total_can/" target="_blank" rel="noopener">practitioner’s reconciliation example</a> raises a useful question. What does your particular store send as the transaction ID? Here’s how to check it locally.</p>
        <ol>
          <li><strong>Start with one order you recognize on both sides.</strong> In <a href="https://help.shopify.com/en/manual/fulfillment/managing-orders/exporting-orders" target="_blank" rel="noopener">Shopify’s order CSV</a>, <code>Name</code> is the displayed order number and <code>Id</code> is the order ID. Check <code>Financial Status</code> and <code>Paid at</code>. An order with several items can span multiple rows. Keep one row per order.</li>
          <li><strong>Find the corresponding GA4 purchase.</strong> Google documents the <a href="https://developers.google.com/analytics/devguides/collection/ga4/reference/events#purchase" target="_blank" rel="noopener">purchase parameter <code>transaction_id</code></a> and the <a href="https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema" target="_blank" rel="noopener">Transaction ID reporting dimension</a>. Check which Shopify value your setup sends, including any prefix. Verify the rule across the lists. Stop if two distinct orders collapse into one label or a label is blank.</li>
          <li><strong>Compare like with like.</strong> Align the time zones and amount definitions. Check payments and purchase events near both ends of the window. Keep only the web orders your setup is meant to record. <a href="https://support.google.com/analytics/answer/12313109?hl=en" target="_blank" rel="noopener">Google’s duplicate purchase guidance</a> explains why repeated IDs matter. In this example every ID within each list is already unique.</li>
        </ol>
        <p>We checked the Shopify and Google documentation on December 18, 2026. Neither field name tells you how your store is configured.</p>
        <p><strong>If you only have two totals</strong>, even the $45 overlap is unknown. At $15 each, four entirely different orders would also give you $60 on each side. So would four identical orders. Matching by price or by position in a sorted list can make either case look perfect.</p>
      </section>
      <section id="newsletter-credit">
        <h2>Would you book the newsletter again?</h2>
        <p>Suppose E is the only purchase GA4 credits to the newsletter. That leaves you with zero matched newsletter purchases and one unresolved record. You still don’t know whether the newsletter brought in a buyer. D could be relevant, but sharing a price with E tells you nothing about its source.</p>
        <p>Now replace E with D in the fictional GA4 list. All four orders match, 4 × $15 = $60, and both differences drop to $0. You can compare the same four purchases across reports. You still need to <a href="/blog/marketing-stack-for-ai-agents/#reconcile-payments">trace each payment to a recorded visit</a> before comparing channels. Once you can explain the source, <a href="/blog/ai-agent-google-ads/#loss-limit">check how much you can afford to spend on another customer</a>.</p>
      </section>
      <section id="try-the-check">
        <h2>Try the order check without sharing customer data</h2>
        <p>Keep real orders in your own records. This exercise uses only invented labels. You can run it on paper or give it to your agent. Review <a href="https://docs.egbe.ai/reference/capabilities/" target="_blank" rel="noopener">Egbe’s capabilities</a> and <a href="https://docs.egbe.ai/reference/access-and-costs/" target="_blank" rel="noopener">access and costs</a> before connecting any services.</p>
        <PlanPrompt>{"Draft a comparison using only these fictional lists. Each label has\na verified one-to-one meaning across systems. Web purchases only,\nDec 5, 2026 00:00 UTC to Dec 7 00:00 UTC exclusive. Each entry is\n$15 USD. No tests, refunds, repeats, discounts, shipping or tax.\nShopify paid orders = A B C D\nGA4 purchase records = A B C E\n\nList each side, the shared labels and the labels unique to each side.\nGive counts and dollars for all five groups. Show the arithmetic.\nIf E alone has newsletter credit, can we compare paid orders by channel?\nRepeat with D replacing E. Then remove all labels and keep only the\ntwo totals. Say what is unknown. Do not invent causes or sales.\nUse no real identifiers, files, tools or accounts. Draft only.\nDo not spend, launch, send messages or change anything."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_order_list_compare">Open Egbe Dashboard to compare the two sample order lists</a>
      </aside>
    </>
  );
}
