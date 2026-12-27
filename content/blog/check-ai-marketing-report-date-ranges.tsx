import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "check-ai-marketing-report-date-ranges";

export const reportDates: Post = {
  slug,
  title: "Is your AI marketing report ready for a budget decision?",
  description: "Your agent found seven days of ad spend and five days of payments. Check which dates you can use before you act on a cost per buyer.",
  category: "Analytics",
  publishedAt: "2026-12-27",
  minutes: 4,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Two rows cover five complete days together. The final two payment days are still pending.",
  },
  sections: [
    ["complete-days", "Complete days"],
    ["shared-dates", "Shared dates"],
    ["what-to-decide", "What to decide"],
    ["check-the-dates", "Check the dates"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>You ask your AI agent whether to renew a week of ads for your puzzle game. The report lands this morning. It shows $70 spent, four new paying players and a cost of $17.50 per buyer. The division checks out. Should you use that number?</p>
        <p><strong>Leave the weekly cost blank.</strong> Your spend covers seven days. The payment report is complete for only five. For those five days you spent $40, so the figure you can use today is <strong>$10 per buyer for December 1–5</strong>.</p>
      <section id="complete-days">
        <h2>Ask what the last complete day was</h2>
        <p>A fresh download can contain unfinished days. In a <a href="https://www.reddit.com/r/agency/comments/1yg7r3x/using_claude_or_chatgpt_with_client_data_how_are/" target="_blank" rel="noopener">discussion about AI reporting</a>, agency teams raised two questions worth borrowing for your own business. Did the assistant use the right account? Did both sources finish updating?</p>
        <p><a href="https://support.google.com/analytics/answer/11198161?hl=en-CA" target="_blank" rel="noopener">Google’s guide to GA4 data freshness</a> explains that reports can change during processing. Updates during the day can include less information than daily reports, and actual processing times vary. We checked the guide on December 18, 2026. Your payment records may follow a different schedule. The two-day gap below is fictional.</p>
        <p>Here’s what we’d ask your agent to put above the first calculation.</p>
        <blockquote><p>For each export, show the project, campaign, time zone, first day covered and last day confirmed complete. Point to the evidence for each date. Flag any missing days in between.</p></blockquote>
        <p>Compare that answer with the original reports. A purchase at 9 a.m. on December 7 tells you one payment came through. It can’t tell you whether the other 15 hours are in the file.</p>
      </section>
      <section id="shared-dates">
        <h2>Use the days both exports cover</h2>
        <p>Imagine a US game called Pocket Orchard. You already have paying players. For the December puzzle campaign, you want to count only players whose first confirmed payment falls in the period and whose first recorded visit came from that campaign. A second purchase by the same player adds nothing.</p>
        <table role="table" className={styles.comparison}>
          <caption>Pocket Orchard only · December puzzle campaign · Dec 1–7, 2026, full UTC days inclusive. Divide campaign spend in USD by distinct players whose first confirmed payment falls in the same complete days and whose first recorded visit came from this campaign. Stop if the projects differ, a date is missing or completeness is unknown.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Check</th><th role="columnheader" scope="col">Spend export, USD</th><th role="columnheader" scope="col">Payment export, distinct first-time buyers</th><th role="columnheader" scope="col">Shared complete days and cost per buyer</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">First report</th><td role="cell"><span aria-hidden="true">Spend export, USD</span>Dec 1–7 complete, $70. Dec 1–5 subtotal $40.</td><td role="cell"><span aria-hidden="true">Payment export, distinct first-time buyers</span>Dec 1–5 complete, 4 buyers. Dec 6–7 processing.</td><td role="cell"><span aria-hidden="true">Shared complete days and cost per buyer</span>Dec 1–5 only. $40 ÷ 4 = $10. Weekly cost unknown.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">After both sources confirm the week</th><td role="cell"><span aria-hidden="true">Spend export, USD</span>Dec 1–7 complete, $70.</td><td role="cell"><span aria-hidden="true">Payment export, distinct first-time buyers</span>Dec 1–7 complete. 4 buyers on Dec 1–5 plus 1 new buyer on Dec 6–7.</td><td role="cell"><span aria-hidden="true">Shared complete days and cost per buyer</span>Dec 1–7. $70 ÷ 5 = $14.</td></tr>
          </tbody>
        </table>
        <p>The first calculation in your agent’s report put the last <strong>$30</strong> of spending into the week while treating the missing days as zero new buyers. That’s how it got $70 ÷ 4 = $17.50. If you have only the $70 total, ask for the five-day subtotal. Dividing $70 evenly across seven days would give you $50 for the first five days, $10 more than you spent.</p>
        <p>Two small changes should stop the calculation entirely. Erase the payment export’s last complete date and you can’t establish even the five-day overlap. Swap in another game’s spend and matching dates won’t help. In either case, ask for the missing evidence before reporting a cost.</p>
      </section>
      <section id="what-to-decide">
        <h2>What can you decide now?</h2>
        <p>Keep $10 beside the five-day dates and wait to evaluate the full week. Once both sources confirm December 7, record $14 for the week. These are overlapping periods. The difference doesn’t tell you that the ads got worse or that the ads caused the purchases.</p>
        <p>With dates aligned, <a href="/blog/marketing-stack-for-ai-agents/#reconcile-payments">check the orders behind the buyer count</a>. Then <a href="/blog/ai-agent-google-ads/#loss-limit">set a spending limit you can live with</a> before deciding whether to renew.</p>
      </section>
      <section id="check-the-dates">
        <h2>Try the date check on two sample exports</h2>
        <p>Copy this into your agent. The exercise uses only the figures below. For work with connected sources, check <a href="https://docs.egbe.ai/reference/capabilities/" target="_blank" rel="noopener">Egbe’s capabilities</a> and <a href="https://docs.egbe.ai/reference/access-and-costs/" target="_blank" rel="noopener">access and costs</a> first.</p>
        <PlanPrompt>{"Draft a date check before any budget decision. Use only these fictional\nexports for Pocket Orchard, December puzzle campaign, full UTC days in\nDecember 2026, inclusive. All ranges marked complete have no gaps.\n\nSpend for Dec 1–7 is complete at $70 USD, including $40 for Dec 1–5.\nPayments for Dec 1–5 are complete with 4 distinct first-time buyers.\nDec 6–7 are processing. Count each player once on their first confirmed\npayment date if their first recorded visit came from this campaign.\n\nShow each source's scope and last complete date. Calculate spend per\nbuyer only for shared full days. Explain what you would leave blank.\nRepeat after Dec 6–7 are complete with one more qualifying new buyer.\nThen try two separate failures on the original data. Remove the payment\ncompleteness date. In the other test, change the spend project to Lake.\nStop each failed comparison and say what evidence you need.\nDo not infer ad effectiveness. Draft only. No account access, external\ntools, spending, launches, messages or changes."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_report_dates_check">Open Egbe Dashboard to check the dates in both sample exports</a>
      </aside>
    </>
  );
}
