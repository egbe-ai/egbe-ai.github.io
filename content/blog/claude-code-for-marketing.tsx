import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "claude-code-for-marketing";

export const repeatCampaign: Post = {
  slug,
  title: "How to repeat a winning campaign with Claude Code",
  description: "Turn six sales and three customer notes into a newsletter test. Copy a Claude Code prompt that changes one headline and sets a budget and a stopping rule.",
  category: "Campaign testing",
  publishedAt: "2026-12-16",
  minutes: 6,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "The same $24 piano offer with a daily habit headline and a ten-minute practice headline.",
  },
  sections: [
    ["repeat-the-campaign", "Repeat the campaign?"],
    ["original-deal", "Original deal"],
    ["change-one-headline", "Change one headline"],
    ["when-to-stop", "When to stop"],
    ["connect-claude-code", "Connect Claude Code"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
      <section id="repeat-the-campaign">
        <h2>What would you pay to run that campaign again?</h2>
        <p>A newsletter sponsorship brought your piano practice app its first six paying customers. The publisher has room for you again on Friday. Three people who use the app tell you they squeeze in a practice session between dinner and the dishes.</p>
        <p><strong>Keep the same sponsorship and test one new headline about short practice sessions.</strong> Ask Claude Code to put the old ad and the proposed one side by side, calculate how many sales would cover another issue and flag any change you didn’t ask for. You can review that draft before you book a thing.</p>
      </section>
      <section id="original-deal">
        <h2>Recover the original deal</h2>
        <p>Here’s an illustrative campaign for a US app for adults learning piano. All figures, feedback summaries and publisher terms are hypothetical.</p>
        <table role="table" className={styles.comparison}>
          <caption>Terms and results of the first sponsorship</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Item</th><th role="columnheader" scope="col">First issue</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Audience and placement</th><td role="cell"><span aria-hidden="true">First issue</span>2,000 subscribers to a beginner piano newsletter, first sponsor block, Friday at noon Eastern</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Offer</th><td role="cell"><span aria-hidden="true">First issue</span>A $24 annual plan with guided ten-minute practice sessions</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Cost</th><td role="cell"><span aria-hidden="true">First issue</span>$60 for one issue, plus $9 per annual customer for payment processing and service over the year</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Result</th><td role="cell"><span aria-hidden="true">First issue</span>Six distinct new paying customers traced to the sponsor link in the first 168 hours, with no known refunds</td></tr>
          </tbody>
        </table>
        <p>Each sale leaves $24 − $9 = $15 to cover the placement. Six sales left 6 × $15 − $60 = <strong>$30</strong> after those costs, before your time and overhead. Four sales would cover the $60 fee exactly. Set a higher bar for another booking if you need room for your time.</p>
        <p>Check the old invoice and the original ad. If the editor also recommended your app in the introduction, that extra mention belongs in the record. A sponsor block alone would be a different deal.</p>
      </section>
      <section id="change-one-headline">
        <h2>Turn the feedback into one change</h2>
        <p>The three active customers gave you a reason to try a more specific promise. You still don’t know whether a busy beginner will respond to it. Here’s the draft to take to the publisher.</p>
        <table role="table" className={styles.comparison}>
          <caption>Sponsor copy for the two groups</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Sponsor block</th><th role="columnheader" scope="col">Original</th><th role="columnheader" scope="col">Challenger</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Headline</th><td role="cell"><span aria-hidden="true">Original</span>Build a daily piano habit</td><td role="cell"><span aria-hidden="true">Challenger</span>Fit piano practice into ten minutes</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Body</th><td role="cell"><span aria-hidden="true">Original</span>Follow a guided lesson at your keyboard. Get a year of practice for $24.</td><td role="cell"><span aria-hidden="true">Challenger</span>Same as original</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Button</th><td role="cell"><span aria-hidden="true">Original</span>See a sample lesson</td><td role="cell"><span aria-hidden="true">Challenger</span>Same as original</td></tr>
          </tbody>
        </table>
        <p>Confirm that the sample really takes ten minutes. Keep the same image, destination, price and checkout. Leave the email subject line alone. <strong>Only the headline inside the sponsor block changes.</strong></p>
        <p>Suppose the publisher can randomly split the same eligible audience into two groups of 1,000 for one Friday send. One group sees the original, the other sees the challenger. Give each version a distinct source label that survives checkout. Test both paths on the same page before approving the placement. Exclude your test orders.</p>
        <p><a href="https://mailchimp.com/help/about-ab-tests/" target="_blank" rel="noopener">Mailchimp’s A/B testing guide</a> explains how a sender can randomize content variations. Ask whether your publisher can send both versions at once to the whole split audience and report the group sizes. If the publisher can only run one version, you could repeat the original to check the economics. Comparing this Friday with last Friday won’t isolate the headline.</p>
      </section>
      <section id="when-to-stop">
        <h2>Write the stopping rule before you book</h2>
        <ul>
          <li><strong>Before Friday</strong> — Allow at most $60 total for one issue, including any split fee, and two hours of your time. This is a proposed budget. If the quote is higher, the group split is unavailable or either label disappears at checkout, stop and revise the plan before agreeing to anything.</li>
          <li><strong>On Friday</strong> — If you approve the placement separately, run one issue. A prepaid spot costs the full $60 even if no one buys. Leave automatic renewals off.</li>
          <li><strong>The following Friday at noon Eastern</strong> — Close the count after 168 hours. Count each first-time buyer once against the matching label. Exclude known refunds and prior customers. If attribution breaks, mark the comparison inconclusive and pause bookings.</li>
          <li><strong>Decide on another issue</strong> — At four or fewer qualifying sales across both versions, stop. At five or more, consider one more test. Five sales leave $15 after the fee. Check that against your two hours of work and any late refunds before you agree.</li>
        </ul>
        <p>Imagine the original gets two buyers and the challenger gets three. That’s 2 ÷ 1,000 = 0.2% and 3 ÷ 1,000 = 0.3% of assigned subscribers. Together they clear your five-sale threshold. A single additional buyer accounts for the entire gap. Keep both headlines for a second comparison if the time is worth it. You have little reason yet to retire the original.</p>
      </section>
      <section id="connect-claude-code">
        <h2>Connect Claude Code and draft the repeat</h2>
        <p>Open the business in Egbe Dashboard and choose <strong>Connect your agent → Claude Code</strong>. Follow the <a href="https://docs.egbe.ai/agents/claude-code/" target="_blank" rel="noopener">Claude Code guide</a> for your environment. For local setup, run the command from Dashboard in your project folder and approve the connection in your browser. Ask Claude to confirm the business and folder before sharing the brief. The <a href="/blog/bring-your-own-ai-agent/#verify-your-setup">workspace guide</a> gives you a quick way to check.</p>
        <p>Use aggregate counts and paraphrased feedback. Leave out subscriber lists, payment records and contact details. Egbe session logging is on by default in configured Claude Code project folders. Check the setup guide for details.</p>
        <p>With Egbe’s <a href="https://docs.egbe.ai/reference/capabilities/#market-and-acquisition" target="_blank" rel="noopener">Market and acquisition playbook</a>, Claude can turn your last result into a proposed next test. You can supply the figures yourself. Review <a href="https://docs.egbe.ai/reference/access-and-costs/" target="_blank" rel="noopener">access and costs</a> before involving any paid services. The newsletter fee in this example is a separate agreement with the publisher.</p>
        <PlanPrompt>{"Use the Egbe Market and acquisition playbook and only the summary below.\nDraft a repeat test in this chat for my piano practice app.\n\nLast Friday at noon Eastern, first sponsor block, beginner piano newsletter.\n2,000 assigned subscribers. Six new buyers in 168 hours via the sponsor\nlink. No known refunds. $24 a year, $9 variable cost per buyer, $60 fee.\nOriginal headline — Build a daily piano habit\nBody — Follow a guided lesson at your keyboard. Get a year of practice for $24.\nButton — See a sample lesson\nThree active users fit ten-minute lessons between dinner and cleanup.\n\nShow the old and proposed sponsor blocks in full. Change only the block\nheadline. Flag any other difference. Hold audience criteria, placement,\ntime, image, subject line, body, button, price and destination constant.\nPropose one simultaneous random split of 1,000 per version. Specify how\nto distinguish orders, exclude repeats and refunds, and handle missing\nlabels. List what I must verify with the publisher before booking.\n\nShow the break-even count and the result at five sales. Budget proposal\nonly — $60 total, two hours, one issue, no renewal. Close after 168 hours.\nStop at four or fewer new buyers. Separate the booking decision from the\nstrength of the headline evidence. Flag unknown costs and access.\nNo external calls, paid tools, spending, bookings, messages, publishing,\nscheduling or launch. Make no changes to any campaign. Stop at the draft."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_claude_code_connect">Open Egbe Dashboard to connect Claude Code</a>
      </aside>
    </>
  );
}
