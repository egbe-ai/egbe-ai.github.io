import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "flat-fee-or-commission-for-an-app-demo";

export const creatorQuotes: Post = {
  slug,
  title: "Should you pay a creator a flat fee or a commission for an app demo?",
  description: "Compare $60 per demo with $5 per confirmed sale. See why two refunds can flip the choice and how a $60 budget changes which offer you can accept.",
  category: "Creators",
  publishedAt: "2026-12-25",
  minutes: 7,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Thirteen purchases become eleven confirmed sales. The commission drops from $65 to $55 while the video fee stays at $60.",
  },
  sections: [
    ["same-demo", "Same demo"],
    ["compare-payouts", "Compare payouts"],
    ["two-refunds", "Two refunds"],
    ["spending-limit", "Spending limit"],
    ["app-programs", "App programs"],
    ["compare-quotes", "Compare quotes"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>A dog trainer can show how to use your app’s recall timer in a 30-second video. You already have a few paying customers. Now you have two quotes from the same trainer for the same post. One costs $60. The other costs $5 for each sale the video brings in.</p>
        <p><strong>The commission costs less through 11 confirmed sales. At 12, the quotes tie. From 13 on, the flat fee costs less.</strong> That assumes the commission has no ceiling.</p>
        <p>If $60 is all you can pay the trainer, rule out the uncapped commission before you try to guess how many people will buy. The flat fee fits, provided you can afford to spend the full $60 even if nobody buys.</p>
      <section id="same-demo">
        <h2>Check that both quotes buy the same demo</h2>
        <p>Here’s a fictional comparison for a US app. All amounts are in US dollars. You’ve already <a href="/blog/choose-a-creator-for-an-app-demo/">chosen a creator for the demo</a>. Now put the terms of both quotes side by side.</p>
        <table role="table" className={styles.comparison}>
          <caption>Terms shared by both quotes</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Term</th><th role="columnheader" scope="col">What stays the same</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Video</th><td role="cell"><span aria-hidden="true">What stays the same</span>One sponsored Reel on the trainer’s Instagram account, with a clear disclosure of how the trainer gets paid. The trainer shows how to start the timer, call the dog and save the result.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Timing</th><td role="cell"><span aria-hidden="true">What stays the same</span>Same posting date. The Reel stays public for 30 days. Both quotes use the first 14 days after posting to count purchases.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Rights</th><td role="cell"><span aria-hidden="true">What stays the same</span>The trainer owns the video. Only the trainer posts it. Neither price includes reposting, editing or running the clip as an ad.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Eligible sale</th><td role="cell"><span aria-hidden="true">What stays the same</span>One new buyer uses the trainer’s code at web checkout for a first purchase during those 14 days. Confirm each purchase after 30 days without a refund or chargeback. Exclude app store purchases, trials and repeat orders.</td></tr>
          </tbody>
        </table>
        <p>If one quote lets you run ads with the clip and the other doesn’t, stop. Get prices for the same rights before ranking the offers. You may want to keep a copy of the agreed terms alongside the results so you can <a href="/blog/claude-code-for-marketing/#original-deal">check what a repeat would include</a>.</p>
      </section>
      <section id="compare-payouts">
        <h2>How much do you keep?</h2>
        <p>Suppose each confirmed sale leaves <strong>$8 after variable costs</strong>, before paying the trainer. The flat fee is due for the approved, published video regardless of sales. The alternative pays $5 per confirmed sale with no minimum and no video fee. Pick one payment method.</p>
        <p>For the flat fee, multiply confirmed sales by $8 and subtract $60 once. For the commission, you keep $8 − $5 = $3 per confirmed sale. The amounts left still have to cover your fixed costs and time.</p>
        <table role="table" className={styles.comparison}>
          <caption>Count only each new buyer’s first web order with the creator code in the first 14 days after posting. Confirm it after 30 days without a refund or chargeback. Each qualifying sale leaves $8 before creator pay. Compare $60 per post with $5 per qualifying sale, uncapped, for the same rights.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Confirmed sales within the 14-day order window</th><th role="columnheader" scope="col">Pay the trainer, flat fee</th><th role="columnheader" scope="col">Pay the trainer, commission</th><th role="columnheader" scope="col">You keep, flat fee</th><th role="columnheader" scope="col">You keep, commission</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">0</th><td role="cell"><span aria-hidden="true">Pay the trainer, flat fee</span>$60</td><td role="cell"><span aria-hidden="true">Pay the trainer, commission</span>$0</td><td role="cell"><span aria-hidden="true">You keep, flat fee</span>−$60</td><td role="cell"><span aria-hidden="true">You keep, commission</span>$0</td></tr>
            <tr role="row"><th role="rowheader" scope="row">8</th><td role="cell"><span aria-hidden="true">Pay the trainer, flat fee</span>$60</td><td role="cell"><span aria-hidden="true">Pay the trainer, commission</span>$40</td><td role="cell"><span aria-hidden="true">You keep, flat fee</span>$4</td><td role="cell"><span aria-hidden="true">You keep, commission</span>$24</td></tr>
            <tr role="row"><th role="rowheader" scope="row">12</th><td role="cell"><span aria-hidden="true">Pay the trainer, flat fee</span>$60</td><td role="cell"><span aria-hidden="true">Pay the trainer, commission</span>$60</td><td role="cell"><span aria-hidden="true">You keep, flat fee</span>$36</td><td role="cell"><span aria-hidden="true">You keep, commission</span>$36</td></tr>
            <tr role="row"><th role="rowheader" scope="row">16</th><td role="cell"><span aria-hidden="true">Pay the trainer, flat fee</span>$60</td><td role="cell"><span aria-hidden="true">Pay the trainer, commission</span>$80</td><td role="cell"><span aria-hidden="true">You keep, flat fee</span>$68</td><td role="cell"><span aria-hidden="true">You keep, commission</span>$48</td></tr>
          </tbody>
        </table>
        <p><strong>Eight sales cover the fee.</strong> Seven leave $56 before the payout, which is $4 short. Eight leave $64, enough to pay the trainer and keep $4. You’d still keep $20 more with the commission.</p>
        <p><strong>Twelve sales make the quotes equal.</strong> Divide the $60 fee by $5 per sale. At 12 sales, either way you pay $60 out of $96 and keep $36. These are possible outcomes. Neither quote tells you how many views or purchases to expect.</p>
      </section>
      <section id="two-refunds">
        <h2>Two refunds can reverse the decision</h2>
        <p>Imagine the checkout report shows 13 purchases. If all 13 qualify, the app keeps $104 − $60 = <strong>$44</strong> with the fee or $104 − $65 = <strong>$39</strong> with the commission.</p>
        <p>Now suppose two buyers get full refunds before confirmation. Assume you recover all processing and delivery costs on both refunds. Only 11 sales qualify.</p>
        <ul>
          <li>The 11 sales leave 11 × $8 = $88 before the payout.</li>
          <li>The flat fee still costs $60. You keep <strong>$28</strong>.</li>
          <li>The commission falls to 11 × $5 = $55. You keep <strong>$33</strong>.</li>
        </ul>
        <p>The commission now leaves you $5 more. If you lose money on processing refunds, subtract that cost from each applicable result. If the quotes treat refunds differently, redo the payout for each one.</p>
      </section>
      <section id="spending-limit">
        <h2>Your spending limit changes the offer</h2>
        <p>At 16 sales, the original commission leaves $48 for the app, yet you owe the trainer $80. That exceeds your $60 limit by $20. The limit in your budget doesn’t change the trainer’s quote.</p>
        <p>If both sides agree in advance to cap total commission at $60, the calculation changes. At 16 sales you’d pay $60 and keep $68. From 12 sales onward, the capped commission and flat fee would tie. Below 12, the capped commission would cost less.</p>
        <p>Without an agreed cap, decline the commission if you can’t go above $60. If you also can’t risk losing $60 on a post with no sales, pass on both.</p>
      </section>
      <section id="app-programs">
        <h2>What real app programs count as a sale</h2>
        <p>A <a href="https://www.reddit.com/r/SocialMediaMarketing/comments/1xph81l/every_creator_worth_working_with_now_wants_a_flat/" target="_blank" rel="noopener">seller’s account of negotiating creator fees</a> raises a complication. A creator may want both payments. <a href="https://help.impact.com/brand/what-would-you-like-to-learn-about/creator-program/introduction-welcome-to-creator/step-5-pay-your-creators" target="_blank" rel="noopener">impact.com’s guide to creator payouts</a> describes combining a fee with a commission. In that case, add both to the payout before deciding what you keep.</p>
        <p>We checked two app programs on December 17, 2026. Neither supplied the rates in the example.</p>
        <p><strong>Spendify.</strong> Its <a href="https://spendify.money/creator-agreement/" target="_blank" rel="noopener">October 14 creator agreement</a> covers creators who are at least 18 and live in the US. That tells you where the creator lives. It says nothing about where the viewers live.</p>
        <p>Spendify pays for a video once the creator publishes it, supplies the link and earns approval. A separate subscriber bonus can be zero. When offered, it requires the creator’s code before a new customer’s first payment and a first paid annual subscription through the web, App Store or Google Play. A trial alone, a monthly plan or a renewal earns no bonus.</p>
        <p>A full or partial refund or chargeback within 45 days of payment disqualifies the bonus. Later reversals reduce future subscriber earnings. The approved video fee stands. The creator owns the clip, and paid ad use requires a separate fee and duration in the agreed terms. Spendify’s <a href="https://spendify.money/creator-guidelines/" target="_blank" rel="noopener">creator guidelines</a> also explain how to disclose each payment.</p>
        <p><strong>Style AI.</strong> Its <a href="https://getstyle.app/marketing" target="_blank" rel="noopener">creator program</a> suggests demonstrating the app’s stylist and offers 30% of eligible subscription revenue for up to the first two paid service months. There’s no guaranteed video fee. Style AI spreads an annual payment over 12 months and counts only the first two. It takes sales taxes, refunds and chargebacks out of eligible revenue. It calculates the creator’s share before store and processing fees. Tracking, payout timing and usage rights go into the written agreement.</p>
      </section>
      <section id="compare-quotes">
        <h2>Compare your two quotes privately</h2>
        <PlanPrompt>{"Draft a comparison using only these fictional figures. One creator,\none 30-second Reel, same date and 30 days live. No reuse or ad rights.\nCount each new buyer once. Only first web orders with the creator code\nin the first 14 days qualify after 30 days without a refund or chargeback.\n\nEach confirmed sale leaves $8 before creator pay. Choose either $60\nfor the approved post or $5 per confirmed sale with no minimum or cap.\nShow both payouts and both amounts left for 0, 8, 12 and 16 sales.\nWhen does the fee cover itself? When do payouts tie?\nRecheck 13 purchases with two full refunds and no residual costs.\n\nMy maximum payout is $60. Flag any offer that could exceed it.\nSeparately model a mutually agreed $60 commission cap. Stop the\ncomparison if only one quote includes advertising rights.\nList missing terms. Do not forecast sales, access accounts, contact\nanyone, send an offer, agree to terms, spend, publish or launch.\nReturn a draft only."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_creator_quotes_compare">Open Egbe Dashboard to compare two creator quotes</a>
      </aside>
    </>
  );
}
