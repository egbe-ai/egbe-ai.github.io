import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "referral-incentive-calculator";

export const referralLimit: Post = {
  slug,
  title: "Referral incentive calculator for a $24 app",
  description: "How much can you give a customer and a friend? Calculate a combined reward limit after refunds and check whether a $2 credit for each person makes sense.",
  category: "Customer acquisition",
  publishedAt: "2026-12-21",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "The pair costs 85 cents more than the $3.15 limit.",
  },
  sections: [
    ["first-payment", "First payment"],
    ["reward-limit", "Reward limit"],
    ["without-a-credit", "Without a credit"],
    ["run-the-numbers", "Run the numbers"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>Your first customers already recommend your family photo app. You’re considering a $2 print credit for them and another $2 for each friend who buys the $24 annual plan. <strong>Would you spend $4 to get a sale you might have made anyway?</strong></p>
        <p>Start with a limit for the pair. In the example below, that limit falls from $12.60 to $3.15 as the assumptions change. At the low end, promising $2 each loses money even before you pay someone to run the program.</p>
      <section id="first-payment">
        <h2>What does one first payment leave?</h2>
        <p>Imagine the app lets a household make one printed album each year. You collect $24 before sales tax. Some households get full refunds. You still pay for processing and the print work you’ve already committed to.</p>
        <p>These are fictional US dollar amounts. Each cost figure is an average across <strong>all</strong> first orders, including refunded ones. The proposed credits are extra. Leave future renewals out.</p>
        <table role="table" className={styles.comparison}>
          <caption>What remains from a $24 first payment</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Per first order</th><th role="columnheader" scope="col">Usual case</th><th role="columnheader" scope="col">Costly case</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Full refund rate</th><td role="cell"><span aria-hidden="true">Usual case</span>5%</td><td role="cell"><span aria-hidden="true">Costly case</span>10%</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Expected receipts after refunds</th><td role="cell"><span aria-hidden="true">Usual case</span>$24 × 0.95 = $22.80</td><td role="cell"><span aria-hidden="true">Costly case</span>$24 × 0.90 = $21.60</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Processing, printing and delivery</th><td role="cell"><span aria-hidden="true">Usual case</span>$6.00</td><td role="cell"><span aria-hidden="true">Costly case</span>$9.00</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Left before rewards and overhead</th><td role="cell"><span aria-hidden="true">Usual case</span><strong>$16.80</strong></td><td role="cell"><span aria-hidden="true">Costly case</span><strong>$12.60</strong></td></tr>
          </tbody>
        </table>
        <p>If you already use net receipts from your payment report, skip the refund deduction. Otherwise you’ll subtract the same refunds twice.</p>
      </section>
      <section id="reward-limit">
        <h2>Calculate the limit for both people</h2>
        <p><a href="https://www.revenuecat.com/blog/growth/how-to-build-a-referral-program-for-mobile-apps" target="_blank" rel="noopener">RevenueCat’s referral guide</a> discusses ways to reward customers who bring a friend. Before choosing a reward, write down exactly when you owe it. Here you issue both credits at the friend’s first payment. Assume every credit is fully used and you never recover it after a refund.</p>
        <p><strong>Combined break-even reward = amount left per first order × share of referred buyers who needed the offer to buy.</strong></p>
        <p>Why apply that share? Imagine 100 purchases earn rewards. If 75 would have happened without the offer, only 25 extra orders can pay for all 100 pairs of credits. This assumes those extra orders have the same economics as the rest.</p>
        <table role="table" className={styles.comparison}>
          <caption>Combined break-even credit per rewarded order</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Share who would have bought anyway</th><th role="columnheader" scope="col">Usual case</th><th role="columnheader" scope="col">Costly case</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">25%</th><td role="cell"><span aria-hidden="true">Usual case</span>$16.80 × 75% = $12.60</td><td role="cell"><span aria-hidden="true">Costly case</span>$12.60 × 75% = $9.45</td></tr>
            <tr role="row"><th role="rowheader" scope="row">75%</th><td role="cell"><span aria-hidden="true">Usual case</span>$16.80 × 25% = $4.20</td><td role="cell"><span aria-hidden="true">Costly case</span>$12.60 × 25% = <strong>$3.15</strong></td></tr>
          </tbody>
        </table>
        <p>Each cell is the most you could give <strong>in total</strong> per rewarded order before overhead. Subtract any program cost per rewarded order and whatever you want to keep. If the result is zero or less, leave the reward out.</p>
        <p>In the costly case with 75% buying anyway, 25 extra orders leave 25 × $12.60 = $315. Giving $2 to each person costs 100 × $4 = $400. <strong>Pass on that offer.</strong> You’d be short $85. Even the usual case at that same share leaves just $20 across 100 orders.</p>
        <p>A smaller proposal of $1 each costs $200. That leaves $115 for the whole test under the costly assumptions. If setup and support take $120, skip that version too.</p>
      </section>
      <section id="without-a-credit">
        <h2>What happens without the credit?</h2>
        <p>A referral link can tell you who shared the app. It can’t tell you whether the friend would have bought at full price. If you haven’t separated introductions from other orders yet, <a href="/blog/next-acquisition-channel/#trace-the-first-ten">reconstruct your first sales</a> and <a href="/blog/marketing-stack-for-ai-agents/#reconcile-payments">count each payment once</a>.</p>
        <p>Before authorizing anything, sketch a comparison. Say you have two equally sized groups of eligible households, assigned at random. Both get the same sharing option. Only one group sees the proposed credit. Use the same dates, eligibility rules and follow-up window. Give both groups time for refunds.</p>
        <p>For example, suppose 100 households offered credits bring eight first orders and 100 without credits bring six. You paid for eight pairs of credits to get an observed difference of two orders. The implied share that might have come anyway is 6 ÷ 8 = 75%.</p>
        <p>That’s a shaky estimate. An offer can make people use a link for a purchase they had already planned. If you can count only link uses, the difference might reflect better tagging. Look for an independent way to connect a purchase to a household, such as a family invitation accepted in the app before checkout, used in both groups. If the groups overlap, evidence is sparse or the comparison is missing, keep both scenarios on the page. Don’t raise the reward on the strength of eight orders.</p>
      </section>
      <section id="run-the-numbers">
        <h2>Run the numbers for your app</h2>
        <p>Use this prompt with the sample figures or replace them with anonymous totals. Egbe’s <a href="https://docs.egbe.ai/reference/capabilities/#saas-unit-economics" target="_blank" rel="noopener">unit economics guide</a> describes the cost check. Review <a href="https://docs.egbe.ai/reference/access-and-costs/" target="_blank" rel="noopener">access and costs</a> before approving any paid work.</p>
        <PlanPrompt>{"Draft a referral reward calculation using only these assumptions.\nFirst payment $24. Case A has 5% full refunds and $6 average costs.\nCase B has 10% full refunds and $9 average costs. Costs include refunded\norders. Credits are issued on every first payment and never recovered.\nCompare 25% and 75% of buyers coming anyway. Ignore renewals.\nShow the combined break-even reward in all four cases. For 100 rewarded\norders compare $2 each and $1 each, then include $120 in setup costs.\nShow when to decline and propose a comparison with no reward.\nFlag missing evidence. No external calls, account changes, spending,\ncredits, invitations, publishing or launch. Stop at a draft in this chat."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_referral_limit">Open Egbe Dashboard to calculate your reward limit</a>
      </aside>
    </>
  );
}
