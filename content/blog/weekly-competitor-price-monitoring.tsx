import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "weekly-competitor-price-monitoring";

export const weeklyPrices: Post = {
  slug,
  title: "Can you still say your app costs less than three competitors?",
  description: "Check three US music plans, separate monthly billing from an annual discount and try a weekly price report with your AI agent.",
  category: "Market Research",
  publishedAt: "2026-12-29",
  minutes: 7,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "The $9 monthly equivalent requires annual payment. Paying monthly costs $13.",
  },
  sections: [
    ["monthly-prices", "Monthly prices"],
    ["price-changes", "Price changes"],
    ["weekly-report", "Weekly report"],
    ["schedule-check", "Schedule check"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>You’re about to record a demo for your $10 music app. The opening slide says, “We cost less than all three.” One competitor now advertises $9 a month. Do you cut the line?</p>
        <p><strong>Check how often the customer pays.</strong> If the $9 rate requires a year’s payment up front, you still need the monthly offer. For a comparison of monthly plans, keep the line only if you can verify that all three comparable prices are <strong>above $10</strong>. A tie makes the claim false. A missing price leaves it unproven.</p>
        <p>Here’s a weekly competitor price check you can run by hand or review with your agent. We’ll use three public offers for a first reading, then a separate practice report to see what happens when you miss a week.</p>
      <section id="monthly-prices">
        <h2>Compare what one listener would pay</h2>
        <p>For this example, our fictional app costs $10 per month on the web. We want the regular US price for one listener paying month to month after any trial. That leaves out student discounts, family plans, bundles and annual prepayments.</p>
        <table role="table" className={styles.comparison}>
          <caption>US web prices observed December 22, 2026, at 14:42 UTC. USD per month for one listener billed monthly after any trial. For the fictional $10 app to cost less, all three prices must be known and above $10.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Plan and source</th><th role="columnheader" scope="col">Monthly price</th><th role="columnheader" scope="col">What to check on the page</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row"><a href="https://www.spotify.com/us/premium/" target="_blank" rel="noopener">Spotify Premium Individual</a></th><td role="cell"><span aria-hidden="true">Monthly price</span>$12.99</td><td role="cell"><span aria-hidden="true">What to check on the page</span>Find the rate after the $0 introductory offer.</td></tr>
            <tr role="row"><th role="rowheader" scope="row"><a href="https://www.apple.com/apple-music/" target="_blank" rel="noopener">Apple Music Individual</a></th><td role="cell"><span aria-hidden="true">Monthly price</span>$11.99</td><td role="cell"><span aria-hidden="true">What to check on the page</span>Read the Individual offer. The $6.99 student rate has different eligibility.</td></tr>
            <tr role="row"><th role="rowheader" scope="row"><a href="https://www.qobuz.com/us-en/music/streaming/offers/studio" target="_blank" rel="noopener">Qobuz Studio Solo</a></th><td role="cell"><span aria-hidden="true">Monthly price</span>$12.99</td><td role="cell"><span aria-hidden="true">What to check on the page</span>Look for one account with monthly payments. The $10.83 figure requires a single annual payment.</td></tr>
          </tbody>
        </table>
        <p>The lowest monthly price was $11.99. That put the example app <strong>$1.99 below the least expensive of the three</strong>. Here’s how we’d make the claim specific enough to check.</p>
        <blockquote><p>Our $10 plan cost less per month than Spotify Premium Individual, Apple Music Individual and Qobuz Studio Solo. US web prices checked December 22, 2026, for one listener paying monthly after any trial.</p></blockquote>
        <p>We used Spotify’s US page, Apple’s United States storefront and Qobuz’s US English page. We didn’t sign in or check personalized offers at checkout. This gives us a baseline. Refresh it before using the comparison.</p>
      </section>
      <section id="price-changes">
        <h2>What counts as a change?</h2>
        <p>Save the link, market, currency, plan name, audience, billing period, regular price and time you checked. Note where the page explains the terms. Next week, compare each offer with its own last verified reading. If the page is blocked or switches markets, report “unknown” and keep the old price with its original date.</p>
        <ul>
          <li><strong>A lower headline.</strong> Look for the monthly option again. If only an annual equivalent is visible, leave the monthly price unknown.</li>
          <li><strong>A new plan name.</strong> Suppose One becomes Plus and both show $13. Look for an official notice connecting the two names or a stable plan ID. Check that the audience and billing terms still match. If they do and you can confirm the rename, record the new name and an unchanged price. Otherwise keep the old record and mark the comparison unknown.</li>
          <li><strong>A different monthly price.</strong> Reopen the same offer and confirm the amount. Copying one reading twice gives you no new evidence. If the readings conflict, keep the last verified observation and flag the discrepancy.</li>
        </ul>
      </section>
      <section id="weekly-report">
        <h2>Try a weekly report with your agent</h2>
        <p>Copy the exercise below into your project chat. It uses fictional offers and dates so you can check the answer without fetching any pages. The task ends with a private draft.</p>
        <PlanPrompt>{"Draft one private weekly price report here from the records below.\nUse the supplied text only. No browsing, spending, account changes,\nfile writes, scheduling, sending, publishing or launch.\n\nOur price is $10/month. Our claim is that we cost less than all three.\nCompare the same US individual web plan in USD, billed monthly after\nany trial. Ignore headlines, trials and annual equivalents.\nUse the first observations as a baseline. A change needs a matching\nsecond check. Mark missing, blocked or conflicting evidence unknown.\nCompare with the last verified observation per page. Keep it when a\nrow is unknown. A trial or annual equivalent alone is insufficient.\n\nReturn one row per page with dates, before, now, status and evidence.\nList missed runs separately. Give the owner one decision. Flag a\nverified price at or below $10. Hold the claim for any unknown.\nStop after the draft.\n\nPractice log for Tuesdays at 09:00 America/New_York, November 2026.\nOn Nov 10 the scheduler recorded no execution. All amounts are USD.\ndate | page/plan | observed text | second check\nNov 03 | A/Solo | monthly $12 | -\nNov 03 | B/One | monthly $13 | -\nNov 03 | C/Basic | monthly $11 | -\nNov 17 | A/Solo | monthly $10 | monthly $10\nNov 17 | B/One | $9/month billed annually, monthly $13 | -\nNov 17 | C/Basic | page unavailable | -"}</PlanPrompt>
        <h3 id="report-result">Check your result</h3>
        <p>We ran these records through a local calculation. Here’s the report your agent’s draft should support.</p>
        <table role="table" className={styles.comparison}>
          <caption>Practice report for November 17, 2026. US individual web plans billed monthly in USD after trials. The November 10 run was missed. Compare with November 3. Every verified price must exceed $10, and any unknown blocks the claim.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Fictional plan</th><th role="columnheader" scope="col">Nov 3</th><th role="columnheader" scope="col">Nov 17</th><th role="columnheader" scope="col">Evidence and decision</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">A · Solo</th><td role="cell"><span aria-hidden="true">Nov 3</span>$12</td><td role="cell"><span aria-hidden="true">Nov 17</span>$10</td><td role="cell"><span aria-hidden="true">Evidence and decision</span>Two readings agree. The $2 drop brings Solo level with your app.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">B · One</th><td role="cell"><span aria-hidden="true">Nov 3</span>$13</td><td role="cell"><span aria-hidden="true">Nov 17</span>$13</td><td role="cell"><span aria-hidden="true">Evidence and decision</span>Unchanged. The $9 figure applies to annual billing.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">C · Basic</th><td role="cell"><span aria-hidden="true">Nov 3</span>$11</td><td role="cell"><span aria-hidden="true">Nov 17</span>Unknown</td><td role="cell"><span aria-hidden="true">Evidence and decision</span>The page was unavailable. Retain the November 3 observation for the next check.</td></tr>
          </tbody>
        </table>
        <p><strong>Take the claim off the slide.</strong> Even if Basic comes back at $11, Solo now costs exactly what you charge. And even if Solo had stayed at $12, you’d still need a current price for Basic.</p>
        <p>Try changing the records yourself. Set both November 17 readings for Solo to $12 and replace “page unavailable” with “monthly $11.” All three prices now clear the $10 threshold. If your agent still flags One at $9, ask it to show which billing period it used.</p>
      </section>
      <section id="schedule-check">
        <h2>Should you schedule this check?</h2>
        <p>Start with one manual review. If you reuse the slide in campaigns, consider a weekly check. We tested the example locally. We haven’t verified a live weekly run, delivery or shutdown.</p>
        <p>For an Egbe project, <a href="https://docs.egbe.ai/start/quickstart/" target="_blank" rel="noopener">connect your agent to the right business</a>. The workspace setup uses a persistent project folder, HTTPS access, shell commands and Python 3.10 or later. A live review needs permission to read the public offers and save the report privately. Keep changes to ads, pricing and public copy outside that permission.</p>
        <p>Check <a href="https://docs.egbe.ai/reference/access-and-costs/" target="_blank" rel="noopener">access and costs</a> before approving paid lookups. As of December 29, 2026, <a href="https://egbe.ai/pricing/" target="_blank" rel="noopener">Egbe adds a 15% fee</a> to the price of services you buy through Egbe, such as web searches or competitor data. You pay your agent provider separately for your subscription. A budget in chat doesn’t enforce a spending limit. If the proposed check needs a paid service you haven’t approved, stop at the proposal.</p>
        <p>Ask for a proposal first.</p>
        <blockquote><p>Draft a Tuesday price check for these three URLs at 9 a.m. New York time. Show me the monthly terms you’d compare, where the check would run, what it would cost and how I’d verify a private report. Use my notes only. Don’t spend, send, schedule or publish anything. Stop at the proposal.</p></blockquote>
        <p>Use <a href="https://docs.egbe.ai/guides/continuity/#set-up-one-verifiable-schedule" target="_blank" rel="noopener">Recurring work</a> to check the proposed schedule. Identify the business, the job, the environment that runs it, the time zone and the private destination. Check for an existing job first. If you later approve a schedule, make sure the device or service can run it at that time. At the next agreed time, look for a run record, a dated three-row report and separate evidence of delivery or agreed silence.</p>
        <p><strong>If a Tuesday is missing,</strong> <a href="https://docs.egbe.ai/guides/continuity/#reports-and-missed-runs" target="_blank" rel="noopener">check the run history</a>. If delivery failed after the report was saved, retry only the authorized delivery. If the job never ran, make one current comparison and show the gap. In the example we can date the two readings for Solo, but we can’t say the price fell on November 10. If the records conflict or the scheduler is unreachable, verify the job’s state before repeating any work.</p>
        <p><strong>When you retire the comparison,</strong> <a href="https://docs.egbe.ai/guides/continuity/#change-machines-reschedule-or-stop" target="_blank" rel="noopener">pause the routine and check the original scheduler</a>. Confirm the saved preference is paused and the right job is disabled. After the next expected time, check that it didn’t run and that unrelated jobs are intact. Without that evidence, leave the stop unconfirmed.</p>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_check_demo_claim">Open Egbe Dashboard to check your price claim with your agent</a>
      </aside>
    </>
  );
}
