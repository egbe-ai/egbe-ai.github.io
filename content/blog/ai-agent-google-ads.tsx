import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "ai-agent-google-ads";

export const adsBudget: Post = {
  slug,
  title: "How to budget for Google Ads after your first sales",
  description: "Work out what a first payment leaves for ads, turn a $45 loss limit into a seven-day Search brief and ask your agent for a draft you can review.",
  category: "Advertising",
  publishedAt: "2026-12-16",
  minutes: 6,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Three first payments leave $42 after variable costs.",
  },
  sections: [
    ["first-payment", "First payment"],
    ["loss-limit", "Loss limit"],
    ["who-bills-you", "Who bills you?"],
    ["daily-vs-total", "Daily vs. total"],
    ["search-draft", "Search draft"],
    ["check-your-numbers", "Check your numbers"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
      <section id="first-payment">
        <h2>How much of your first payment can you spend on a customer?</h2>
        <p>Five people paid $24 each for a year of your sewing pattern app. You’re thinking of trying Google Search to reach people outside your sewing class. Before you set a daily budget, work out <strong>how much one new sale leaves after you deliver the full year</strong>.</p>
        <p>Suppose it costs $10 to serve each new subscriber. That leaves $14 for acquiring a customer if you’re willing to break even on the first payment. If you also want $4 left over, you have $10 for acquisition.</p>
        <p>These are illustrative US dollar amounts. Use your actual receipts, refunds and costs. Leave renewals out until you have a reason to count on them.</p>
      </section>
      <section id="loss-limit">
        <h2>Choose a loss you can live with</h2>
        <table role="table" className={styles.comparison}>
          <caption>Contribution from the first five subscriptions</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">First five paid annual plans</th><th role="columnheader" scope="col">Calculation</th><th role="columnheader" scope="col">Amount</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Payments after refunds, excluding sales tax</th><td role="cell"><span aria-hidden="true">Calculation</span>5 × $24</td><td role="cell"><span aria-hidden="true">Amount</span>$120</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Processing, support and delivery over the year</th><td role="cell"><span aria-hidden="true">Calculation</span>5 × $10</td><td role="cell"><span aria-hidden="true">Amount</span>$50</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Amount left before ads, fixed costs and founder time</th><td role="cell"><span aria-hidden="true">Calculation</span>$120 − $50</td><td role="cell"><span aria-hidden="true">Amount</span>$70</td></tr>
            <tr role="row"><th role="rowheader" scope="row">First-payment contribution per buyer</th><td role="cell"><span aria-hidden="true">Calculation</span>$70 ÷ 5</td><td role="cell"><span aria-hidden="true">Amount</span>$14</td></tr>
          </tbody>
        </table>
        <p>Suppose you can afford to lose <strong>$45</strong> if nobody buys. You also decide that three new buyers should cover the entire test. That’s a decision about risk. Your first five sales can’t predict how many strangers will buy.</p>
        <p>Use the smaller of $45 and 3 × $14. That gives you <strong>$42 for the entire test</strong>. With $4 set aside per buyer, the same calculation drops to 3 × $10 = $30. If a sale costs as much to deliver as the first payment brings in, put the test on hold. Each new order would leave nothing to pay for the ad.</p>
      </section>
      <section id="who-bills-you">
        <h2>Check who will bill you</h2>
        <p>Your $42 includes every extra cost of this test. Subtract any new service fees, creative work, taxes and research costs before you set aside money for clicks. If you can’t price an item yet, keep the brief in draft.</p>
        <ul>
          <li><strong>Your own Google Ads advertiser.</strong> Google bills you directly in the account currency. Egbe Wallet limits and reservations don’t apply to that bill. If the account is in USD and all other incremental costs are zero, the example leaves $42 for media.</li>
          <li><strong>An approved Egbe-funded account.</strong> Check availability and the current <a href="https://docs.egbe.ai/reference/access-and-costs/" target="_blank" rel="noopener">access and costs guide</a>. Under <a href="https://egbe.ai/terms/" target="_blank" rel="noopener">Egbe’s published terms</a> checked December 15, 2026, paid usage through the Wallet carries a 15% service fee. For example, $36 in underlying ad spend plus $5.40 in fees uses $41.40. That leaves only $0.60 for anything else. An active wallet-funded business also incurs $1 per 30 days of billable time. Include any extra business cost the test would trigger.</li>
        </ul>
        <p>Use the actual account terms before making a decision. A Wallet balance alone won’t tell you the final bill.</p>
      </section>
      <section id="daily-vs-total">
        <h2>Why $6 a day can exceed your plan</h2>
        <p>Dividing $42 by seven gives $6. For most campaigns using an average daily budget, <a href="https://support.google.com/google-ads/answer/10486637?hl=en" target="_blank" rel="noopener">Google’s spending limits</a> allow billing up to twice that on a given day. That’s $12. The usual full-month limit at an unchanged $6 average is $6 × 30.4 = $182.40. Neither figure gives you a $42 limit for one week.</p>
        <p>For a new Search campaign, look for a <a href="https://support.google.com/google-ads/answer/15137812?hl=en" target="_blank" rel="noopener">campaign total budget with start and end dates</a>. Google limits campaign billing to the specified total with that budget type. Daily spend can vary. Separate service costs still count against your own limit.</p>
        <p>If your setup only offers an average daily budget and you can’t risk exceeding $42, <strong>leave the campaign unlaunched</strong>. Ask which budget types the account and the tool you’re using support.</p>
      </section>
      <section id="search-draft">
        <h2>Review this Search campaign draft</h2>
        <p>This example assumes a founder-owned US dollar account with no additional test costs. It’s a brief on paper. Nothing has been created in Google Ads.</p>
        <table role="table" className={styles.comparison}>
          <caption>Proposed seven-day Search test</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Setting</th><th role="columnheader" scope="col">Proposal for review</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Audience and channel</th><td role="cell"><span aria-hidden="true">Proposal for review</span>US home sewists looking for a printable pattern organizer, English, Google Search</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Search ideas</th><td role="cell"><span aria-hidden="true">Proposal for review</span>“sewing pattern organizer” and “track sewing patterns app”</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Exclusion to check</th><td role="cell"><span aria-hidden="true">Proposal for review</span>“free sewing patterns” if the app organizes patterns and doesn’t supply them</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Ad and destination</th><td role="cell"><span aria-hidden="true">Proposal for review</span>“Organize Your Sewing Patterns” → a page showing the searchable library and the $24 annual price</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Duration and budget</th><td role="cell"><span aria-hidden="true">Proposal for review</span>Seven calendar days in the account time zone, exact dates to approve, $42 campaign total if supported, no extension</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Success measure</th><td role="cell"><span aria-hidden="true">Proposal for review</span>Distinct new buyers with a confirmed first payment linked to this test. Exclude test orders and known refunds.</td></tr>
          </tbody>
        </table>
        <p>Before any launch, verify the offer on the page and the purchase record. <a href="https://docs.egbe.ai/infrastructure/advertising-and-outreach/" target="_blank" rel="noopener">Egbe’s Google Ads guide</a> describes what a connected personal advertiser supports. Your agent can create a paused Search campaign and adjust its dedicated budget when authorized. Creative, targeting and conversion setup are outside that connection’s current capabilities. Treat those rows as proposals to check yourself. Even creating a paused campaign would change the account.</p>
        <p><strong>At the end of day seven, stop delivery.</strong> Count orders from clicks during the test through the end of day 14, then review the result. If tracking failed, hold the decision. If the full $42 went out, two buyers leave 2 × $14 − $42 = −$14. Three cover the outlay. Four leave $14 before overhead. With fewer than three, skip a repeat at that price. At three, review your time. At four or more, consider a second small test. If spend differs, rerun the subtraction with actual total costs. A few purchases can’t establish a reliable long-term acquisition cost.</p>
      </section>
      <section id="check-your-numbers">
        <h2>Give your agent the numbers</h2>
        <p>If you still need to compare search terms, open “Where should I look for customers?” in <a href="/blog/market-research-for-founders/#questions">Market Research</a>. For a budget decision, start with this prompt.</p>
        <PlanPrompt>{"Draft a Google Search campaign brief in chat for [product, offer, US price].\nUse only my notes. First payments after refunds and excluding tax [amount],\nnew buyers [count], total variable costs for their full paid term [amount],\ndesired remainder per buyer [amount], maximum loss [amount], number of\nsales I want to cover the test [count]. Billing route and currency [known\ndetails]. Extra costs and service fees [amounts or unknown].\n\nCalculate contribution per buyer, the total I can risk and the amount left\nfor ads. Show the math, including fees. If anything is missing or the\nresult is zero or negative, explain why I should wait. Compare a dated\nseven-day campaign total with average daily pacing. Use a seven-day follow-up window after delivery ends. List search ideas,\none ad, the destination, account limitations, owner checks and a stop rule.\nMark unsupported settings and unknown costs. I authorize no account\naccess, external calls, paid research, creation of even a paused campaign,\nchanges, spending or launch. Stop at a draft for my review."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_google_ads_draft">Open Egbe Dashboard to draft a Google Ads test</a>
      </aside>
    </>
  );
}
