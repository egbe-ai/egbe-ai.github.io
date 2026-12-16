import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "marketing-stack-for-ai-agents";

export const paymentSources: Post = {
  slug,
  title: "Which marketing tools do you need after your first paying customers?",
  description: "Trace four first payments back to their sources by hand, with Google Analytics or with your agent in Egbe. Compare the time, cost and access each takes.",
  category: "Analytics",
  publishedAt: "2026-12-16",
  minutes: 7,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Four payments total $60. Two came from a newsletter, one from paid search and one has no known source.",
  },
  sections: [
    ["check-one-order", "Check one order"],
    ["reconcile-payments", "Reconcile payments"],
    ["three-methods", "Three methods"],
    ["time-and-cost", "Time and cost"],
    ["copy-the-request", "Copy the request"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
      <section id="check-one-order">
        <h2>Can you explain one order before buying another tool?</h2>
        <p>Your drawing app has four new paying customers. A newsletter sent readers to your site, you ran a search ad, and your tracking log shows five purchases. Should you buy a marketing tool to tell you what worked?</p>
        <p><strong>Start with the four payments.</strong> Pick the order that appears twice and see if you can trace it back to the first recorded visit. If you can do that for a handful of orders in a few minutes, use the tools you already have. If the source disappears at sign-in, fix that handoff before paying for another report.</p>
      </section>
      <section id="reconcile-payments">
        <h2>Reconcile four payments and five events</h2>
        <p>Here’s an illustrative week for a US web app. Each new buyer paid $15 once. The payment records confirm four successful first orders, with no refunds or test charges. The raw website log contains an extra purchase event because a confirmation page fired twice.</p>
        <p>Use the same rule for every tool. Credit the earliest recorded acquisition source you can reliably connect to the buyer. Keep later visits in a separate column. If evidence of the original source is missing, leave it unknown.</p>
        <table role="table" className={styles.comparison}>
          <caption>First payments and recorded visits</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">What the payment record shows</th><th role="columnheader" scope="col">First recorded source</th><th role="columnheader" scope="col">Later visit</th><th role="columnheader" scope="col">Raw purchase events</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">One $15 first order</th><td role="cell"><span aria-hidden="true">First recorded source</span>Newsletter</td><td role="cell"><span aria-hidden="true">Later visit</span>Paid search click</td><td role="cell"><span aria-hidden="true">Raw purchase events</span>2</td></tr>
            <tr role="row"><th role="rowheader" scope="row">One $15 first order</th><td role="cell"><span aria-hidden="true">First recorded source</span>Newsletter</td><td role="cell"><span aria-hidden="true">Later visit</span>Direct return</td><td role="cell"><span aria-hidden="true">Raw purchase events</span>1</td></tr>
            <tr role="row"><th role="rowheader" scope="row">One $15 first order</th><td role="cell"><span aria-hidden="true">First recorded source</span>Paid search click</td><td role="cell"><span aria-hidden="true">Later visit</span>None recorded</td><td role="cell"><span aria-hidden="true">Raw purchase events</span>1</td></tr>
            <tr role="row"><th role="rowheader" scope="row">One $15 first order</th><td role="cell"><span aria-hidden="true">First recorded source</span>Missing before sign-in</td><td role="cell"><span aria-hidden="true">Later visit</span>Direct return</td><td role="cell"><span aria-hidden="true">Raw purchase events</span>1</td></tr>
          </tbody>
        </table>
        <p>The first row is where the decision gets interesting. The buyer arrived through the newsletter, came back through an ad and paid once. Both purchase events carry the same order reference. Credit $15 to the newsletter and record one paid search assist. Adding another $15 for the ad would double-count the sale.</p>
        <p>Use this tally to check your own report.</p>
        <blockquote><p style={{whiteSpace: "pre-wrap", overflowWrap: "anywhere", fontVariantNumeric: "tabular-nums"}}>{"Raw purchase events      5\nRepeated event          −1\nConfirmed first orders   4 × $15 = $60\n\nNewsletter               2 buyers   $30\nPaid search              1 buyer    $15\nUnknown                  1 buyer    $15\nTotal                    4 buyers   $60\n\nPaid search also assisted one newsletter order. Extra revenue counted $0."}</p></blockquote>
        <p>The newsletter brought two confirmed first buyers. Paid search brought one and helped with another. Report visits separately, even if a campaign had far more clicks.</p>
        <p>You know the source for 3 of 4 buyers, or 75%. The missing order is worth $15. If it came through paid search, the channels would be tied at two buyers each. That’s a reason to check the missing source before shifting money between them.</p>
      </section>
      <section id="three-methods">
        <h2>Three ways to do the same check</h2>
        <h3>1. Use a private spreadsheet</h3>
        <p>Open your successful payments and exclude renewals, refunds and test transactions for this exercise. Check prior payment history so a returning subscriber doesn’t slip into the new-buyer count. In your private workspace, match each first payment to the corresponding order reference and the source saved at signup. Collapse repeat notifications for the same order. Two separate $15 charges are different orders even if the amounts match.</p>
        <p>For the first row you should find one order, one newsletter visit and a later ad click. If all you have is a receipt and no source record, write “unknown.” You can finish this check without subscribing to anything.</p>
        <h3>2. Pair Google Analytics with your payment records</h3>
        <p>If you already use GA4 on the web, compare <a href="https://support.google.com/analytics/answer/11080067?hl=en" target="_blank" rel="noopener">First user source and Session source</a>. The first describes how Analytics first saw the user. The second can describe the later session when the buyer clicked the ad.</p>
        <p>Check the purchase against your payment record using a unique, nonpersonal transaction reference. <a href="https://support.google.com/analytics/answer/12313109?hl=en" target="_blank" rel="noopener">Google’s transaction ID guidance</a> explains how duplicate purchases can be removed and why a blank or reused value can hide real orders. The five events in this example are in a raw log, before any such processing.</p>
        <p>Use your existing authorized reports or exports. If the data only shows totals by channel, it can’t establish that this particular ad click followed this particular newsletter visit. Keep that relationship unconfirmed until you can verify it.</p>
        <h3>3. Give your agent a reconciliation task in Egbe</h3>
        <p>Start by checking the <a href="/blog/bring-your-own-ai-agent/#verify-your-setup">business and workspace</a>. Egbe’s <a href="https://docs.egbe.ai/infrastructure/analytics-and-email/" target="_blank" rel="noopener">analytics guide</a> covers preserving the first source through login and checkout and recording a purchase after confirmation. Your agent can review a summary you supply even if those connections aren’t set up yet.</p>
        <p>Ask the agent to reproduce the $60 total, flag the duplicate and explain the missing source. If the original visit was never recorded, the useful output is a proposed check for the next order. The old $15 stays unknown. Keep customer names, payment details and raw exports out of the chat.</p>
      </section>
      <section id="time-and-cost">
        <h2>Compare time, access and cost</h2>
        <p>These are planning estimates for the same four orders with tracking in place. They cover one review and exclude installing tags, connecting an agent, fixing data and paying for the ads themselves. The time estimates are illustrative. No one timed these workflows.</p>
        <table role="table" className={styles.comparison}>
          <caption>Estimated effort for four orders</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Method</th><th role="columnheader" scope="col">Founder time for one review</th><th role="columnheader" scope="col">Access needed</th><th role="columnheader" scope="col">Added cost for this review</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Spreadsheet you already have</th><td role="cell"><span aria-hidden="true">Founder time for one review</span>5 minutes to prepare + 4 × 3 minutes to match = 17 minutes</td><td role="cell"><span aria-hidden="true">Access needed</span>Read access to first-payment history and saved source records</td><td role="cell"><span aria-hidden="true">Added cost for this review</span>$0 in new software</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Standard GA4 plus payments</th><td role="cell"><span aria-hidden="true">Founder time for one review</span>8 minutes to pull reports + 4 × 2 minutes to reconcile = 16 minutes</td><td role="cell"><span aria-hidden="true">Access needed</span>Analytics reports with source and transaction data, plus payment history</td><td role="cell"><span aria-hidden="true">Added cost for this review</span>$0 for standard Analytics with existing tracking</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Connected agent in Egbe</th><td role="cell"><span aria-hidden="true">Founder time for one review</span>6 minutes to prepare a safe summary + 4 × 2 minutes to check the result = 14 minutes</td><td role="cell"><span aria-hidden="true">Access needed</span>You check payment history and sources. The agent gets the summary and project guidance only.</td><td role="cell"><span aria-hidden="true">Added cost for this review</span>$0 in new Egbe usage if the task uses only supplied notes and existing guidance. Check your agent plan separately.</td></tr>
          </tbody>
        </table>
        <p>Price check, December 15, 2026. <a href="https://marketingplatform.google.com/about/analytics/" target="_blank" rel="noopener">Google offers Analytics at no charge</a>. The comparison assumes the standard product and no paid data warehouse. <a href="https://egbe.ai/terms/" target="_blank" rel="noopener">Egbe’s terms</a> list free account creation and agent connection. An active wallet-funded business costs $1 per 30 days of billable time. Paid services through the Wallet add a 15% fee to the underlying usage price. For instance, $2 of separately approved usage would cost $2.30. Check <a href="https://docs.egbe.ai/reference/access-and-costs/" target="_blank" rel="noopener">your actual access and costs</a> before including new services. Existing payment processing costs apply across all three methods.</p>
        <p>For this week, <strong>use the spreadsheet</strong> if you’re starting from scratch. The largest estimated saving is three minutes. Even a 30-minute setup would take ten similar weekly reviews to recover at that rate. If GA4 already has reliable first visits, use it to inspect returning sessions. If you already work with an agent, have it run the same checks from a fresh summary each week and show you exceptions.</p>
      </section>
      <section id="copy-the-request">
        <h2>Copy the reconciliation request</h2>
        <p>Replace the example with anonymous summaries after you check the records privately. Keep the same definition of a first payment across weeks.</p>
        <PlanPrompt>{"Draft a first-payment source report using only these illustrative notes.\nFour distinct new buyers paid $15 each. No refunds or test orders.\nOne newsletter buyer returned via paid search. The same order fired twice.\nOne newsletter buyer returned directly. One buyer first came via paid\nsearch. The last buyer returned directly after the original source was lost.\nThe last three orders fired once each.\n\nReconcile events against first orders. Show buyers and dollars by first\nrecorded source, plus unknowns. Keep later assists separate. Show the\narithmetic and explain what missing evidence could change the decision.\nPropose one way to check the next order without collecting personal data.\nDo not infer missing sources, access live accounts, change tracking,\ncontact anyone, spend, publish or launch. Stop at a draft in this chat."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_payment_sources_review">Open Egbe Dashboard to review your first payments</a>
      </aside>
    </>
  );
}
