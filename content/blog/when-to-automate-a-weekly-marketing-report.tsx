import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import layout from "./estimate.module.css";
import styles from "./comparison.module.css";

const slug = "when-to-automate-a-weekly-marketing-report";

export const reportTime: Post = {
  slug,
  title: "When does automating your weekly marketing report save time?",
  description: "Compare doing the report by hand, using a template and working with an AI agent. Six extra minutes of review can move the first time savings from week 7 to week 16.",
  category: "Automation",
  publishedAt: "2026-12-28",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "At seven reports the template takes 160 minutes. The agent takes 150 or 192 depending on review time.",
  },
  sections: [
    ["time-one-report", "Time one report"],
    ["reports-left", "Reports left"],
    ["what-can-change", "What can change"],
    ["compare-times", "Compare times"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>You have four Friday reports left before your language app’s newsletter sponsorship ends. You can spend 30 minutes on each by hand or set up an AI agent that needs just 10 minutes of your time each week. Which would you choose?</p>
        <p><strong>We’d spend 20 minutes making a template.</strong> In this example the template takes 100 minutes in total. The agent takes 120 minutes once you include setup. So does doing all four reports by hand.</p>
        <p>The number to write down first is how many times you’ll use the same report <strong>from today onward</strong>.</p>
      <section id="time-one-report">
        <h2>Time one finished report</h2>
        <p>A <a href="https://www.reddit.com/r/codex/comments/1ti49r0/noncoder_codex_users/" target="_blank" rel="noopener">Codex user working in academic research</a> described spending more time refining repeated tasks than doing them. It’s a useful question to bring to marketing. <a href="https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/" target="_blank" rel="noopener">OpenAI’s guide to building agents</a> recommends checking whether straightforward rules can handle the job. We checked both sources on December 18, 2026. The times below are invented.</p>
        <p>Imagine you sell Spanish lessons to US travelers. Every Friday you <a href="/blog/claude-code-for-marketing/#original-deal">review the same sponsorship terms</a>, compare the week’s results with the original deal and write one sentence about whether to book again.</p>
        <p>Pick a past week and make the same report three ways. For each version, check that you have the full week, that the totals agree with the source and that the sentence follows from the numbers. Stop the clock when you’d trust the finished report. Include the time you spent correcting it.</p>
        <ul>
          <li><strong>By hand</strong>, you start with a blank page. Writing and checking take 30 minutes.</li>
          <li><strong>With a template</strong>, you set up the headings and formulas once in 20 minutes. Filling the sheet and checking the result take 20 minutes each week.</li>
          <li><strong>With an agent</strong>, writing instructions and testing the output take 80 minutes upfront. Each week you prepare the inputs in 4 minutes, then spend 6 minutes checking and fixing the draft. Try a second estimate with 12 minutes of review and fixes.</li>
        </ul>
      </section>
      <section id="reports-left">
        <h2>How many Fridays are left?</h2>
        <table role="table" className={[styles.comparison, layout.estimate].join(" ")}>
          <caption>Total founder minutes for n remaining weekly reports on one campaign, starting from scratch. Each method produces the same complete, checked report. Count setup once plus preparation, review and corrections for every report. Compare one agent review time at a time. No rebuilds or service charges included.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Reports left (n)</th><th role="columnheader" scope="col">By hand, 30 × n</th><th role="columnheader" scope="col">Template, 20 + 20 × n</th><th role="columnheader" scope="col">Agent, 80 + (4 + 6) × n</th><th role="columnheader" scope="col">Agent, 80 + (4 + 12) × n</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">1</th><td role="cell"><span aria-hidden="true">By hand, 30 × n</span>30</td><td role="cell"><span aria-hidden="true">Template, 20 + 20 × n</span>40</td><td role="cell"><span aria-hidden="true">Agent, 80 + (4 + 6) × n</span>90</td><td role="cell"><span aria-hidden="true">Agent, 80 + (4 + 12) × n</span>96</td></tr>
            <tr role="row"><th role="rowheader" scope="row">4</th><td role="cell"><span aria-hidden="true">By hand, 30 × n</span>120</td><td role="cell"><span aria-hidden="true">Template, 20 + 20 × n</span>100</td><td role="cell"><span aria-hidden="true">Agent, 80 + (4 + 6) × n</span>120</td><td role="cell"><span aria-hidden="true">Agent, 80 + (4 + 12) × n</span>144</td></tr>
            <tr role="row"><th role="rowheader" scope="row">6</th><td role="cell"><span aria-hidden="true">By hand, 30 × n</span>180</td><td role="cell"><span aria-hidden="true">Template, 20 + 20 × n</span>140</td><td role="cell"><span aria-hidden="true">Agent, 80 + (4 + 6) × n</span>140</td><td role="cell"><span aria-hidden="true">Agent, 80 + (4 + 12) × n</span>176</td></tr>
            <tr role="row"><th role="rowheader" scope="row">7</th><td role="cell"><span aria-hidden="true">By hand, 30 × n</span>210</td><td role="cell"><span aria-hidden="true">Template, 20 + 20 × n</span>160</td><td role="cell"><span aria-hidden="true">Agent, 80 + (4 + 6) × n</span>150</td><td role="cell"><span aria-hidden="true">Agent, 80 + (4 + 12) × n</span>192</td></tr>
            <tr role="row"><th role="rowheader" scope="row">15</th><td role="cell"><span aria-hidden="true">By hand, 30 × n</span>450</td><td role="cell"><span aria-hidden="true">Template, 20 + 20 × n</span>320</td><td role="cell"><span aria-hidden="true">Agent, 80 + (4 + 6) × n</span>230</td><td role="cell"><span aria-hidden="true">Agent, 80 + (4 + 12) × n</span>320</td></tr>
            <tr role="row"><th role="rowheader" scope="row">16</th><td role="cell"><span aria-hidden="true">By hand, 30 × n</span>480</td><td role="cell"><span aria-hidden="true">Template, 20 + 20 × n</span>340</td><td role="cell"><span aria-hidden="true">Agent, 80 + (4 + 6) × n</span>240</td><td role="cell"><span aria-hidden="true">Agent, 80 + (4 + 12) × n</span>336</td></tr>
          </tbody>
        </table>
        <p>For <strong>one report</strong>, do it by hand. For <strong>four</strong>, the template wins either way. For <strong>seven</strong>, the agent saves 10 minutes with the shorter review. With the longer review, the template saves 32 minutes.</p>
        <p>Here’s how to find the first week you actually save time. The agent needs 80 − 20 = <strong>60 extra minutes</strong> of setup compared with the template.</p>
        <ul>
          <li>With six minutes of review, you save 20 − (4 + 6) = 10 minutes per report. You recover the 60 minutes after six reports. Both methods have taken 140 minutes. <strong>Report seven</strong> puts you ahead.</li>
          <li>With twelve minutes of review, you save 20 − (4 + 12) = 4 minutes each week. After fifteen reports, both methods have taken 320 minutes. <strong>Report sixteen</strong> saves you the first four minutes overall.</li>
        </ul>
        <p>If review takes 16 minutes, the agent needs 4 + 16 = 20 minutes every week. You never recover the extra setup time at that pace.</p>
      </section>
      <section id="what-can-change">
        <h2>What could change your choice?</h2>
        <p><strong>You might cancel.</strong> If four Fridays are booked and three depend on a renewal, price the work for four first. Keep seven as a separate estimate. Don’t count last month’s reports toward the setup you’re considering today.</p>
        <p><strong>You might have to rebuild.</strong> Suppose a new export format adds 20 minutes of one-time work to the agent in week five. With the shorter review, seven reports now take 170 minutes. The template still takes 160 if its format holds. That one change wipes out the saving.</p>
        <p><strong>You might pay for a tool.</strong> Keep dollars separate from minutes. Check the actual charge and decide whether ten minutes back over seven weeks is worth it. To compare the two, <a href="/blog/compare-acquisition-costs-including-founder-time/#value-your-time">put a value on an hour of your time</a>. If the price is unknown, leave that part of the decision open. For Egbe, check <a href="https://docs.egbe.ai/reference/capabilities/" target="_blank" rel="noopener">available capabilities</a> and <a href="https://docs.egbe.ai/reference/access-and-costs/" target="_blank" rel="noopener">access and costs</a> before connecting a service.</p>
      </section>
      <section id="compare-times">
        <h2>Run the comparison with your own review time</h2>
        <p>Replace the review minutes with your timed result. If you already built the template, set its remaining setup time to zero.</p>
        <PlanPrompt>{"Draft a time comparison for one checked weekly campaign report.\nUse founder minutes. All options must cover the same full week,\nmatch the source totals and include a checked recommendation.\nReports still booked = 4. If renewed, total remaining reports = 7.\nBy hand = 0 setup + 30 per report including checks.\nTemplate = 20 setup + 20 per report including checks.\nAgent = 80 setup + 4 preparation per report plus review and fixes.\nReview and fixes per report = 6 minutes. Also try 12 minutes.\n\nShow totals for one report and both remaining schedules. Name the\nfastest method in each case. For each review time show the first\nwhole report where the agent beats both alternatives. Show ties\nseparately. If it never wins, say why. Then try a one-time 20-minute\nagent rebuild in week five only if we reach that week.\nService charges are unknown. Do not assume savings in dollars.\nUse only these numbers. Draft only. No account access, external\ntools, spending, launches, messages or changes."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_report_time_compare">Open Egbe Dashboard to compare report times using your review minutes</a>
      </aside>
    </>
  );
}
