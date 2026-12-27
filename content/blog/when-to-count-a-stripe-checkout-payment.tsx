import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import layout from "./checkout-day.module.css";
import styles from "./comparison.module.css";

const slug = "when-to-count-a-stripe-checkout-payment";

export const checkoutDay: Post = {
  slug,
  title: "When does a Stripe Checkout payment count in a campaign report?",
  description: "Two customers reach your success page on Monday. Neither pays that day. See which $12 payment to count, where to put a pending order and how to handle a repeat notice.",
  category: "Payments",
  publishedAt: "2026-12-27",
  minutes: 4,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "B crosses midnight from pending to paid. Two notices add $12 once.",
  },
  sections: [
    ["return-trip", "Return trip"],
    ["daily-totals", "Daily totals"],
    ["campaign-credit", "Campaign credit"],
    ["check-two-days", "Check two days"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>Two people land on your recipe app’s success page on Monday. The only person who paid you that day closed the tab before the page loaded. What do you put in Monday’s campaign report?</p>
        <p><strong>Count one $12 payment.</strong> For a test that measures first payments by day, we use the UTC date when Stripe first confirms each successful charge. Keep a separate list of payments still waiting for confirmation. A visit to the success page adds nothing on its own.</p>
      <section id="return-trip">
        <h2>What can you tell from the return trip?</h2>
        <p>A <a href="https://www.reddit.com/r/stripe/comments/10v5qap" target="_blank" rel="noopener">developer asked</a> whether a return from Checkout was enough to mark someone as paid. For your report, look up the order and check the amount and <a href="https://docs.stripe.com/api/checkout/sessions/object#checkout_session_object-payment_status" target="_blank" rel="noopener">Checkout Session payment status</a>. You need evidence of a successful payment for a positive amount and the time it succeeded.</p>
        <p><a href="https://docs.stripe.com/checkout/fulfillment.md?ui=full-page" target="_blank" rel="noopener">Stripe’s guide to Checkout</a> explains why. A connection can drop after payment. A delayed payment can succeed after Checkout ends, in which case Stripe sends a separate <code className={layout.event}>checkout.session.async_payment_succeeded</code> event. And two notifications can describe the same payment. A <a href="https://docs.stripe.com/billing/subscriptions/trials" target="_blank" rel="noopener">free trial</a> can also give someone access for $0. We checked these Stripe references on December 18, 2026.</p>
        <p>If all you have is a current “paid” status and no date, flag the date for review. The time you opened the report tells you very little about when someone paid.</p>
      </section>
      <section id="daily-totals">
        <h2>Close Monday’s report and carry one order forward</h2>
        <p>Imagine a US recipe app with a few paying cooks. Three new customers choose the $12 monthly plan during a two-day test. These orders and times are fictional. You can try the check by covering the Tuesday columns first.</p>
        <table role="table" className={[styles.comparison, layout.checkout].join(" ")}>
          <caption>First orders A–C only, $12 each in USD. Count each positive first payment once, on Stripe’s success date, from Dec 7, 2026 at 00:00 UTC up to but excluding Dec 9 at 00:00 UTC. No renewals, refunds or test transactions.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Order</th><th role="columnheader" scope="col">Monday, Dec 7 UTC</th><th role="columnheader" scope="col">Add Monday</th><th role="columnheader" scope="col">Tuesday, Dec 8 UTC</th><th role="columnheader" scope="col">Add Tuesday</th><th role="columnheader" scope="col">Two days</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">A</th><td role="cell"><span aria-hidden="true">Monday, Dec 7 UTC</span>$12 paid at 14:10. No return to site.</td><td role="cell"><span aria-hidden="true">Add Monday</span>$12</td><td role="cell"><span aria-hidden="true">Tuesday, Dec 8 UTC</span>Already counted. First visit source still unknown.</td><td role="cell"><span aria-hidden="true">Add Tuesday</span>$0</td><td role="cell"><span aria-hidden="true">Two days</span>$12</td></tr>
            <tr role="row"><th role="rowheader" scope="row">B</th><td role="cell"><span aria-hidden="true">Monday, Dec 7 UTC</span>Returned at 23:56. Payment pending.</td><td role="cell"><span aria-hidden="true">Add Monday</span>$0</td><td role="cell"><span aria-hidden="true">Tuesday, Dec 8 UTC</span>$12 succeeded at 00:04. Repeat notice at 00:09 for that same payment.</td><td role="cell"><span aria-hidden="true">Add Tuesday</span>$12</td><td role="cell"><span aria-hidden="true">Two days</span>$12</td></tr>
            <tr role="row"><th role="rowheader" scope="row">C</th><td role="cell"><span aria-hidden="true">Monday, Dec 7 UTC</span>Returned. Free trial started at $0.</td><td role="cell"><span aria-hidden="true">Add Monday</span>$0</td><td role="cell"><span aria-hidden="true">Tuesday, Dec 8 UTC</span>Still on trial. Future payment unknown.</td><td role="cell"><span aria-hidden="true">Add Tuesday</span>$0</td><td role="cell"><span aria-hidden="true">Two days</span>$0</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Confirmed first payments</th><td role="cell"><span aria-hidden="true">Monday, Dec 7 UTC</span>A only</td><td role="cell"><span aria-hidden="true">Add Monday</span>$12</td><td role="cell"><span aria-hidden="true">Tuesday, Dec 8 UTC</span>B only</td><td role="cell"><span aria-hidden="true">Add Tuesday</span>$12</td><td role="cell"><span aria-hidden="true">Two days</span>$24</td></tr>
          </tbody>
        </table>
        <p>On Monday, carry B forward as <strong>one pending payment for $12</strong>. Keep C in a separate trial row. There’s no outstanding $12 payment to chase for C. On Tuesday, remove B from pending and add $12 to Tuesday. Monday stays at $12. The second notice adds $0.</p>
        <p>If Tuesday ends with <strong>no evidence that B paid</strong>, you can confirm only $12 across the two days. Leave B unresolved until you can check the payment record. A missing notification alone can’t tell you the payment failed. If the record later shows it succeeded on Tuesday, correct Tuesday. If it succeeded on Wednesday, it falls outside this test.</p>
      </section>
      <section id="campaign-credit">
        <h2>Can you credit both payments to the campaign?</h2>
        <p>Suppose you can link B’s first visit to your newsletter and have no source for A. The app collected $24 in the window. Only $12 has a recorded newsletter link. Put the other $12 under “source unknown.” Use <a href="/blog/marketing-stack-for-ai-agents/#reconcile-payments">one order to check the first recorded visit</a> before you give a channel credit.</p>
        <p>For your next test, <a href="/blog/claude-code-for-marketing/#when-to-stop">write down when you’ll close the count</a>. We’d put this line in the plan before the first visitor arrives.</p>
        <blockquote><p>Count a buyer once if their first payment succeeds before the cutoff and within the test window. Show unresolved payments and unknown sources separately.</p></blockquote>
      </section>
      <section id="check-two-days">
        <h2>Try the two-day check</h2>
        <p>You can do this by hand or give your agent the example below. It needs no account connection. Check <a href="https://docs.egbe.ai/reference/capabilities/" target="_blank" rel="noopener">Egbe’s capabilities</a> and <a href="https://docs.egbe.ai/reference/access-and-costs/" target="_blank" rel="noopener">access and costs</a> before using a connected service.</p>
        <PlanPrompt>{"Draft a two-day campaign report using only these fictional first orders.\nUse USD and UTC from Dec 7, 2026 at 00:00 to Dec 9 at 00:00 exclusive.\nCount each positive first payment once on its confirmed success date.\nAll plans cost $12. No renewals, refunds or test transactions.\n\nA paid $12 Monday at 14:10 and never returned to the site. Source unknown.\nB returned Monday at 23:56 with payment pending. Newsletter first visit.\nB paid $12 Tuesday at 00:04. A second notice at 00:09 refers to that payment.\nC returned Monday and started a free trial. No charge through Tuesday.\n\nShow each day's additions, a separate pending row at each day's close,\ntrials, total confirmed dollars and dollars by known or unknown source.\nRepeat with B still pending at Tuesday close and no success notices.\nExplain what remains unknown. Use no accounts, tools or customer records.\nDraft only. Do not spend, launch, send messages or change anything."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_checkout_day_draft">Open Egbe Dashboard to draft the daily payment report</a>
      </aside>
    </>
  );
}
