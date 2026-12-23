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
  modifiedAt: "2026-12-23",
  minutes: 8,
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
        <p><strong>Hold off on a $75 newsletter ad if all you have is a promise of 100 clicks.</strong> For the meal planning app in this example, you’d need 100 different US readers to click the sponsor link just to cover costs. A $30 placement needs 44.</p>
        <p>Both quotes and all the figures below are fictional. We’ll use US dollars. A <a href="https://bookasponsor.com/newsletter-sponsorship-calculator" target="_blank" rel="noopener">publisher’s rate calculator</a> helps the seller set a price. As the buyer, you can work backward from what a new subscriber to your app is worth.</p>
      <section id="count-clickers">
        <h2>What exactly did the publisher count?</h2>
        <h3 id="ask-the-publisher">What should I ask a newsletter publisher before I book?</h3>
        <p>Ask for the price of one slot and a separate count of unique US readers who clicked that slot’s link in each of three similar issues. You can copy this request.</p>
        <blockquote><p style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{"Hi,\n\nWhat’s the price and currency for one top sponsor slot in one issue?\n\nCould you share figures for three recent issues with that same slot\nand a similar offer? For each issue, please include the date, the ad\nposition and how many different US recipients clicked that ad’s link\nin the first seven days after delivery. Please count each person once\nper issue and exclude automated clicks.\n\nHow did you filter bots and check the country of the people who clicked?\nIf any figure is unavailable, please flag it. A count per issue\nis enough. Please leave out names and email addresses.\n\nThanks!"}</p></blockquote>
        <p><a href="https://mailchimp.com/help/enable-and-view-click-tracking/" target="_blank" rel="noopener">Mailchimp’s click reports</a> show total and unique clicks for each tracked URL. Its <a href="https://mailchimp.com/help/about-bot-activity/" target="_blank" rel="noopener">bot filtering guide</a> explains why a security scan can register a click. If the same URL also appears in the footer, ask whether the publisher can separate the two placements. If the publisher only knows the US share of the entire list, leave the US clicker count unknown.</p>
        <h3 id="100-clicks">The publisher reports 100 clicks. Is a $75 placement worth it?</h3>
        <p><strong>Don’t book on that number alone.</strong> In this example, preparing the ad costs $5. Each distinct US reader who clicks the sponsor link within seven days of delivery is worth an estimated $0.80. Here’s what those 100 clicks could mean if the next issue performs the same way.</p>
        <ul>
          <li><strong>100 qualifying readers</strong> after removing automated clicks would give you 100 × $0.80 − $5 = <strong>$75</strong> to spend on the slot. That leaves no margin. Pass if you need one.</li>
          <li><strong>100 total clicks with one repeat</strong> in the complete seven-day report for that same sponsor link mean at most 99 different readers. Even if all 99 qualify, the most you could pay is 99 × $0.80 − $5 = <strong>$74.20</strong>. The quote is at least $0.80 too high.</li>
          <li><strong>Unclear coverage</strong> means the price limit is unknown. A report for the whole email or just the first three days can’t tell you how many readers clicked this ad over seven days. Ask for the matching report before bidding.</li>
        </ul>
      </section>
      <section id="maximum-bid">
        <h2>Work out your maximum bid</h2>
        <p>Suppose you collect $30 per first annual payment, excluding sales tax. You expect 10% of payments to be refunded in full. Processing and service for the paid term cost $7 per first order on average, including orders later refunded.</p>
        <table role="table" className={styles.comparison}>
          <caption>Break-even price for one fictional newsletter placement in US dollars.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Step</th><th role="columnheader" scope="col">Calculation</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Expected receipts per first payment</th><td role="cell"><span aria-hidden="true">Calculation</span>$30 × 90% = $27</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Contribution before acquisition costs</th><td role="cell"><span aria-hidden="true">Calculation</span>$27 − $7 = $20</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Assumed share of US clickers who make a first payment</th><td role="cell"><span aria-hidden="true">Calculation</span>4%</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Expected contribution per unique US clicker</th><td role="cell"><span aria-hidden="true">Calculation</span>$20 × 4% = <strong>$0.80</strong></td></tr>
            <tr role="row"><th role="rowheader" scope="row">Count per issue</th><td role="cell"><span aria-hidden="true">Calculation</span>Exclude automated clicks. Count each US recipient once if they clicked the top sponsor link within seven days of delivery.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Break-even price for this example</th><td role="cell"><span aria-hidden="true">Calculation</span>Multiply that count by $0.80 and subtract $5 for preparation.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Booking decision</th><td role="cell"><span aria-hidden="true">Calculation</span>Total clicks alone can’t establish an exact limit. Leave it unknown until you can verify the count. At break-even you have no margin.</td></tr>
          </tbody>
        </table>
        <p>We assumed 4% of those readers make a first payment before refunds. We’ve already allowed for refunds in the $20. The example assumes each purchase is additional business and gives no credit for renewals. If some readers would buy anyway, lower the share you credit to the placement.</p>
        <p><strong>Maximum break-even price = unique US sponsor clickers × contribution per clicker − extra preparation costs.</strong> If the result is zero or less, pass. To leave money for overhead or profit, subtract that amount too.</p>
      </section>
      <section id="compare-quotes">
        <h2>Put both quotes through the same calculation</h2>
        <h3 id="ad-moved">Can I compare three issues if the ad moved in one of them?</h3>
        <p><strong>Keep the two matching issues and ask for a replacement for the third.</strong> Suppose the top slot drew 80 and 160 distinct US readers to the sponsor link within seven days of delivery, after bot filtering. In the third issue, 100 readers clicked a footer ad. If you’re buying the top slot, write down 80 and 160 separately. Leave the three-issue median blank. Using 100 as the median would put your limit at $75 on the strength of a different ad position.</p>
        <h3 id="compare-top-slots">Compare the two top slots</h3>
        <p>Now suppose each publisher supplies three matching reports. In this example a third <strong>top-slot report</strong> shows 120 qualifying readers for Weeknight dinners. Sort each set of three counts and use the middle one as a reference. The next issue could fall outside the range.</p>
        <table role="table" className={styles.comparison}>
          <caption>Each count is the number of distinct US recipients who clicked the top sponsor link within seven days of delivery in one comparable issue, excluding automated clicks. Each dollar limit equals that count × $0.80 less $5 for preparation. Leave the median blank until all three reports match. Total clicks alone can’t establish a price.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Offer</th><th role="columnheader" scope="col">Low count → maximum price</th><th role="columnheader" scope="col">Middle count → maximum price</th><th role="columnheader" scope="col">High count → maximum price</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Weeknight dinners, $75 quote</th><td role="cell"><span aria-hidden="true">Low count → maximum price</span>80 → $59</td><td role="cell"><span aria-hidden="true">Middle count → maximum price</span>120 → $91</td><td role="cell"><span aria-hidden="true">High count → maximum price</span>160 → $123</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Lunchbox ideas, $30 quote</th><td role="cell"><span aria-hidden="true">Low count → maximum price</span>50 → $35</td><td role="cell"><span aria-hidden="true">Middle count → maximum price</span>80 → $59</td><td role="cell"><span aria-hidden="true">High count → maximum price</span>120 → $91</td></tr>
          </tbody>
        </table>
        <p>For Weeknight dinners, the middle case gives 120 × $0.80 − $5 = $91. Paying $75 would leave $16. At 80 clickers you’d be $16 short. The low case for Lunchbox ideas leaves 50 × $0.80 − $5 − $30 = <strong>$5</strong>.</p>
        <p>You can also work backward. Divide the sum of the fee and preparation costs by $0.80 and round up to a whole person. For the $75 offer, $80 ÷ $0.80 = 100. For the $30 offer, $35 ÷ $0.80 = 43.75, so you need 44.</p>
        <p>Offered a swap instead of a price? <a href="/blog/compare-cross-promotion-partners/">Compare the subscribers outside your own list</a>.</p>
      </section>
      <section id="when-to-pass">
        <h2>Decide what would make you say no</h2>
        <p>If you want to cover your costs even at the lowest observed count, <strong>take only the $30 offer forward</strong>. If you need at least $10 left after costs in that case, your highest bids are $49 and $25. Both quotes are too high.</p>
        <p>Now halve the assumed purchase rate to 2%. Each clicker is worth $0.40. At the middle counts, the limits fall to $43 and $27. Neither quote clears that test. If you have no reason to favor 4% over 2%, hold off. The cheaper issue can still lose money.</p>
        <p>At 4%, you’d expect just two first payments from 50 clickers. You could get none. If losing the $35 for the smaller placement and its preparation would hurt, skip the booking.</p>
        <p>Before agreeing on a date, <a href="/blog/next-acquisition-channel/#compare-channels">check how long you can observe the placement</a>. If you’ve already run a sponsorship and want to change the ad, <a href="/blog/claude-code-for-marketing/#original-deal">use your previous terms to plan a repeat</a>.</p>
      </section>
      <section id="price-both-offers">
        <h2>Ask your agent to price both offers</h2>
        <p>Use this in your project chat. Egbe’s <a href="https://docs.egbe.ai/reference/capabilities/#saas-unit-economics" target="_blank" rel="noopener">unit economics guidance</a> can help you check the assumptions. Review <a href="https://docs.egbe.ai/reference/access-and-costs/" target="_blank" rel="noopener">service access and costs</a> separately before approving any paid work.</p>
        <PlanPrompt>{"Draft a maximum bid for each of two newsletter placements. Use only\nthese sample numbers. The annual plan is $30. Full refunds are 10%.\nAverage costs per first order including refunded orders are $7.\nPreparation costs $5 for either placement. Ignore renewals.\nCount each US recipient once per issue if they clicked the top sponsor\nlink within seven days of delivery. Assume bots were filtered out.\nOffer A costs $75. Comparable unique US sponsor clickers were 80, 120, 160.\nOffer B costs $30. Comparable counts were 50, 80, 120.\nAssume 4% make an additional first payment before refunds. Also try 2%.\nShow low, middle and high break-even fees, clickers needed at each quote,\nand a bid that leaves $10 in the low case. Show your rounding.\nIf a slot moved, leave the median blank and request a replacement in\nthe draft. Decline if you can’t verify the audience, link, window or\nbot exclusions. Flag unknown costs. No external calls, spending, bookings,\ncontact, publishing or launch. Stop at a draft in this chat."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_newsletter_quote">Open Egbe Dashboard to compare two sponsorship quotes</a>
      </aside>
    </>
  );
}
