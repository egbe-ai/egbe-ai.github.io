import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "newsletter-sponsorship-calculator";

export const newsletterQuote: Post = {
  slug,
  title: "Newsletter sponsorship calculator for your first placement",
  description: "Compare two newsletter quotes using US readers who clicked a sponsor link. Work out your maximum price after refunds and decide when to walk away.",
  category: "Advertising",
  publishedAt: "2026-12-21",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "The $75 quote exceeds a $59 limit. The $30 quote falls below a $35 limit.",
  },
  sections: [
    ["count-clickers", "Count clickers"],
    ["maximum-bid", "Maximum bid"],
    ["compare-quotes", "Compare quotes"],
    ["when-to-pass", "When to pass"],
    ["price-both-offers", "Price both offers"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>One newsletter wants $75 for a sponsor slot. Another wants $30. You sell a $30 annual subscription to a meal planning app. Is the bigger placement worth two and a half times the money?</p>
        <p><strong>Start with what a reader who clicks is worth to you.</strong> In this example, it’s 80 cents. After allowing $5 for preparation, the first publisher needs to deliver 100 unique US clickers for you to expect to break even. The second needs 44.</p>
        <p>The offers and figures below are fictional. You can compare real quotes with the same calculation before booking your first issue.</p>
      <section id="count-clickers">
        <h2>What exactly did the publisher count?</h2>
        <p>A <a href="https://bookasponsor.com/newsletter-sponsorship-calculator" target="_blank" rel="noopener">publisher’s rate calculator</a> helps the seller set an asking price. Your limit depends on how many people might follow <strong>your sponsor link</strong> and what those visits are worth to your app.</p>
        <p>Ask for an anonymous summary of three recent, comparable issues. Match the position in the email, the type of offer and the reporting window. In this example, each figure counts distinct US recipients who clicked the specific sponsor link within seven days of delivery.</p>
        <p>Someone clicking three times in one issue counts once. Someone clicking only an editorial link counts zero. <a href="https://mailchimp.com/help/enable-and-view-click-tracking/" target="_blank" rel="noopener">Mailchimp’s click reports</a> distinguish total and unique clicks for a link. Its <a href="https://mailchimp.com/help/about-bot-activity/" target="_blank" rel="noopener">bot filtering guide</a> explains how automated checks can inflate the count.</p>
        <p>Check how the publisher determined location and excluded automated clicks. A US share for the entire subscriber list won’t tell you the US share of people who clicked that ad. <strong>If the seller can only show opens, total clicks or a list-wide country split, decline the quote for now.</strong> Leave the missing count unknown. You don’t need anyone’s email address.</p>
      </section>
      <section id="maximum-bid">
        <h2>Work out your maximum bid</h2>
        <p>Suppose you collect $30 per first annual payment, excluding sales tax. You expect 10% of payments to be refunded in full. Processing and service for the paid term cost $7 per first order on average, including orders later refunded.</p>
        <table role="table" className={styles.comparison}>
          <caption>Break-even price for a newsletter placement</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Step</th><th role="columnheader" scope="col">Calculation</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Expected receipts per first payment</th><td role="cell"><span aria-hidden="true">Calculation</span>$30 × 90% = $27</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Contribution before acquisition costs</th><td role="cell"><span aria-hidden="true">Calculation</span>$27 − $7 = $20</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Assumed share of US clickers who make a first payment</th><td role="cell"><span aria-hidden="true">Calculation</span>4%</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Expected contribution per unique US clicker</th><td role="cell"><span aria-hidden="true">Calculation</span>$20 × 4% = <strong>$0.80</strong></td></tr>
            <tr role="row"><th role="rowheader" scope="row">Count per issue</th><td role="cell"><span aria-hidden="true">Calculation</span>Count each US recipient who clicked this sponsor link within seven days of delivery once. Exclude automated clicks.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Break-even price for this example</th><td role="cell"><span aria-hidden="true">Calculation</span>Multiply that count by $0.80 and subtract $5 for preparation.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Booking decision</th><td role="cell"><span aria-hidden="true">Calculation</span>If you have only total clicks, leave the price unknown. Reaching break-even gives you no margin. Do not book on that basis alone.</td></tr>
          </tbody>
        </table>
        <p>The 4% is a guess for this exercise. It counts first payments before refunds. We’ve already allowed for refunds in the $20. The example assumes each purchase is additional business and gives no credit for renewals. If some readers would buy anyway, lower the share you credit to the placement.</p>
        <p><strong>Maximum break-even price = unique US sponsor clickers × contribution per clicker − extra preparation costs.</strong> If the result is zero or less, pass. To leave money for overhead or profit, subtract that amount too.</p>
      </section>
      <section id="compare-quotes">
        <h2>Put both quotes through the same calculation</h2>
        <p>Imagine each publisher supplied three comparable sponsor reports. Sort the counts from lowest to highest. Use the middle one as a reference and the other two to see how much the answer can change. They’re past observations in this example. The next issue could fall outside that range.</p>
        <table role="table" className={styles.comparison}>
          <caption>Counts are unique US readers who clicked the sponsor link within seven days. Each price is a break-even limit after $5 for preparation. Total clicks alone cannot establish a limit.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Offer</th><th role="columnheader" scope="col">Low count → maximum price</th><th role="columnheader" scope="col">Middle count → maximum price</th><th role="columnheader" scope="col">High count → maximum price</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Weeknight dinners, $75 quote</th><td role="cell"><span aria-hidden="true">Low count → maximum price</span>80 → $59</td><td role="cell"><span aria-hidden="true">Middle count → maximum price</span>120 → $91</td><td role="cell"><span aria-hidden="true">High count → maximum price</span>160 → $123</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Lunchbox ideas, $30 quote</th><td role="cell"><span aria-hidden="true">Low count → maximum price</span>50 → $35</td><td role="cell"><span aria-hidden="true">Middle count → maximum price</span>80 → $59</td><td role="cell"><span aria-hidden="true">High count → maximum price</span>120 → $91</td></tr>
          </tbody>
        </table>
        <p>For Weeknight dinners, the middle case gives 120 × $0.80 − $5 = $91. Paying $75 would leave $16. At 80 clickers you’d be $16 short. The low case for Lunchbox ideas leaves 50 × $0.80 − $5 − $30 = <strong>$5</strong>.</p>
        <p>You can also work backward. Divide the fee plus preparation by $0.80 and round up to a whole person. For the $75 offer, $80 ÷ $0.80 = 100. For the $30 offer, $35 ÷ $0.80 = 43.75, so you need 44.</p>
        <p>Offered a swap instead of a price? <a href="/blog/compare-cross-promotion-partners/">Compare the subscribers outside your own list</a>.</p>
      </section>
      <section id="when-to-pass">
        <h2>Decide what would make you say no</h2>
        <p>If you want to cover your costs even at the lowest observed count, <strong>take only the $30 offer forward</strong>. If you need at least $10 left after costs in that case, your highest bids are $49 and $25. Both quotes are too high.</p>
        <p>Now halve the assumed purchase rate to 2%. Each clicker is worth $0.40. At the middle counts, the limits fall to $43 and $27. Neither quote clears that test. If you have no reason to favor 4% over 2%, hold off. The cheaper issue can still lose money.</p>
        <p>Even 50 clickers at 4% only gives you two expected first payments. You could get none. If losing the $35 for the smaller placement and its preparation would hurt, skip the booking.</p>
        <p>Before agreeing on a date, <a href="/blog/next-acquisition-channel/#compare-channels">check how long you can observe the placement</a>. If you’ve already run a sponsorship and want to change the ad, <a href="/blog/claude-code-for-marketing/#original-deal">use your previous terms to plan a repeat</a>.</p>
      </section>
      <section id="price-both-offers">
        <h2>Ask your agent to price both offers</h2>
        <p>Use this in your project chat. Egbe’s <a href="https://docs.egbe.ai/reference/capabilities/#saas-unit-economics" target="_blank" rel="noopener">unit economics guidance</a> can help you check the assumptions. Review <a href="https://docs.egbe.ai/reference/access-and-costs/" target="_blank" rel="noopener">service access and costs</a> separately before approving any paid work.</p>
        <PlanPrompt>{"Draft a maximum bid for each of two newsletter placements. Use only\nthese sample numbers. The annual plan is $30. Full refunds are 10%.\nAverage costs per first order including refunded orders are $7.\nPreparation costs $5 for either placement. Ignore renewals.\nOffer A costs $75. Comparable unique US sponsor clickers were 80, 120, 160.\nOffer B costs $30. Comparable counts were 50, 80, 120.\nAssume 4% make an additional first payment before refunds. Also try 2%.\nShow low, middle and high break-even fees, clickers needed at each quote,\nand a bid that leaves $10 in the low case. Show your rounding.\nDecline if the audience, link, time window or bot exclusions cannot be\nverified. Flag unknown costs. No external calls, spending, bookings,\ncontact, publishing or launch. Stop at a draft in this chat."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_newsletter_quote">Open Egbe Dashboard to compare two sponsorship quotes</a>
      </aside>
    </>
  );
}
