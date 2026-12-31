import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import layout from "./estimate.module.css";
import styles from "./comparison.module.css";

const slug = "small-list-subject-line-test";

export const subjectSplit: Post = {
  slug,
  title: "Should a small launch list get one subject line or two?",
  description: "Split a 200-person list on paper before your first launch email. See how one more clicker can erase a lead and how many people would wait for the winner.",
  category: "Growth & Marketing",
  publishedAt: "2026-12-31",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Two groups of 20 leave 160 people waiting. Two groups of 100 leave nobody waiting.",
  },
  sections: [
    ["list-split", "List split"],
    ["one-clicker", "One clicker"],
    ["send-plan", "Send plan"],
    ["try-your-list", "Try your list"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>For a first launch email to 200 people, I’d choose one clear subject line and send it to everyone at once. If you test two versions on 20% of the list first, a single reader can decide which subject line the other 160 people see.</p>
        <p>There’s a good reason to try two versions anyway. If you want an idea to explore in your next launch, you can split the entire list in half. Both groups get the news on time. Just don’t plan a second send to announce the winner.</p>
      <section id="list-split">
        <h2>How many readers would have to wait?</h2>
        <p>Imagine your piano practice app has its first paying users. Two hundred people have signed up for launch emails and can receive this one. You’re releasing a feature that lets a player loop a difficult passage. You have two subject lines in mind.</p>
        <ul>
          <li><strong>A</strong> — “Loop a tricky passage in your next practice session”</li>
          <li><strong>B</strong> — “Which two bars keep tripping you up?”</li>
        </ul>
        <p>A tells players what they can do. B asks them to picture a problem. The same email shows how to select two bars and play them on repeat. You want readers to click through to a short demo.</p>
        <p>Suppose you hold back 80% of your list until you have a winner. That gives you 200 × 20% = 40 people for the test. Divide them randomly and each subject line gets 20 people. The other 160 wait while you collect results.</p>
        <table role="table" className={[styles.comparison, layout.estimate].join(" ")}>
          <caption><strong>Three ways to send the same fictional launch email to 200 subscribed contacts.</strong> Each person gets one copy. Assume every email arrives. For a test, count each recipient who clicks the demo link within 24 hours of delivery once per email.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Plan</th><th role="columnheader" scope="col">A at launch</th><th role="columnheader" scope="col">B at launch</th><th role="columnheader" scope="col">People waiting 24 hours</th><th role="columnheader" scope="col">Effect of one more distinct clicker in a group</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Send A to everyone</th><td role="cell"><span aria-hidden="true">A at launch</span>200</td><td role="cell"><span aria-hidden="true">B at launch</span>0</td><td role="cell"><span aria-hidden="true">People waiting 24 hours</span>0</td><td role="cell"><span aria-hidden="true">Effect of one more distinct clicker in a group</span>0.5 percentage points for A</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Test on 20%</th><td role="cell"><span aria-hidden="true">A at launch</span>20</td><td role="cell"><span aria-hidden="true">B at launch</span>20</td><td role="cell"><span aria-hidden="true">People waiting 24 hours</span>160</td><td role="cell"><span aria-hidden="true">Effect of one more distinct clicker in a group</span>5 percentage points</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Test on 100%</th><td role="cell"><span aria-hidden="true">A at launch</span>100</td><td role="cell"><span aria-hidden="true">B at launch</span>100</td><td role="cell"><span aria-hidden="true">People waiting 24 hours</span>0</td><td role="cell"><span aria-hidden="true">Effect of one more distinct clicker in a group</span>1 percentage point</td></tr>
          </tbody>
        </table>
        <p>If the email invites people to a live demo this afternoon, the middle row has an obvious cost. Most of your list would hear about the demo after it ended.</p>
      </section>
      <section id="one-clicker">
        <h2>What would it take to erase the lead?</h2>
        <p>Try the middle row with fictional results. Two people who received A click the demo link. Three who received B click it.</p>
        <table role="table" className={[styles.comparison, layout.estimate].join(" ")}>
          <caption><strong>Demo clicks in the first 24 hours after delivery, 20 delivered emails per subject.</strong> Count each person once. Ignore repeat clicks, clicks after the cutoff and the 160 people still waiting.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Possible result</th><th role="columnheader" scope="col">A, distinct clickers</th><th role="columnheader" scope="col">B, distinct clickers</th><th role="columnheader" scope="col">Difference</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">First count</th><td role="cell"><span aria-hidden="true">A, distinct clickers</span>2 of 20 = 10%</td><td role="cell"><span aria-hidden="true">B, distinct clickers</span>3 of 20 = 15%</td><td role="cell"><span aria-hidden="true">Difference</span>B leads by 5 percentage points</td></tr>
            <tr role="row"><th role="rowheader" scope="row">One more A recipient clicks within 24 hours</th><td role="cell"><span aria-hidden="true">A, distinct clickers</span>3 of 20 = 15%</td><td role="cell"><span aria-hidden="true">B, distinct clickers</span>3 of 20 = 15%</td><td role="cell"><span aria-hidden="true">Difference</span>Tie</td></tr>
          </tbody>
        </table>
        <p>If one of A’s original two readers clicks again, the first row still holds. A new reader clicking at hour 25 also leaves it unchanged. Only a third distinct reader within the window produces the tie in this example.</p>
        <p>You could accurately report that B drew one more clicker in the first count. That’s thin evidence for predicting what the next 160 people will do. The arithmetic shows how easily the lead could disappear. It doesn’t establish statistical significance.</p>
      </section>
      <section id="send-plan">
        <h2>Choose a sending plan before looking at results</h2>
        <p>For the piano app, I’d use A for all 200. It gives players a reason to open the email even if they’ve forgotten what they signed up for.</p>
        <p>If both lines fit and you want to learn, randomly assign 100 people to each. Keep the sender, preview text, delivery time, body and demo link the same. A single additional clicker now moves one group’s rate by 1 ÷ 100, or one percentage point. You have <strong>zero people left</strong> to receive a winning version. Save the observation for <a href="/blog/claude-code-for-marketing/#change-one-headline">the next time you change a headline</a>.</p>
        <p><a href="https://mailchimp.com/help/about-ab-tests/" target="_blank" rel="noopener">Mailchimp supports sending both versions across the full list</a>. Its <a href="https://mailchimp.com/help/create-ab-tests/" target="_blank" rel="noopener">email A/B testing instructions</a> list Essentials or higher and let you choose a test duration and a winner by click rate or by hand. Mailchimp recommends at least 5,000 contacts per variation for its most useful results. It also says smaller tests can teach you something. The recommendation alone can’t tell you whether your lead will hold up.</p>
        <p>Check what your report counts. <a href="https://mailchimp.com/help/about-open-and-click-rates/" target="_blank" rel="noopener">Mailchimp’s click rate</a> uses delivered emails with at least one click. Our calculation looks only at the demo link. A click on a different link can make those numbers disagree. Check <a href="https://mailchimp.com/help/about-bot-activity/" target="_blank" rel="noopener">bot filtering</a> too. If only 19 emails arrive in a group, one extra clicker moves its rate by 100 ÷ 19, about 5.26 percentage points.</p>
      </section>
      <section id="try-your-list">
        <h2>Try your own list size</h2>
        <p>Use aggregate counts. You can leave every address and subscriber name out of the conversation.</p>
        <PlanPrompt>{"Draft a private recommendation for the first email about a piano app demo.\n200 eligible contacts. Subject A names the new practice loop.\nSubject B asks which two bars are difficult. Same email and timing.\nCompare sending A to all, a random 20% test split equally between A and B,\nand an equal split of the entire list. Each person gets one email.\nAssume full delivery for planning. Count distinct demo-link clickers\nwithin 24 hours of delivery. Ignore repeats and late clicks.\n\nShow both group sizes, people waiting, and 100 divided by each nonempty\ngroup's deliveries for the percentage-point effect of one more clicker.\nFor the 20% test only, compare 2 clickers in A with 3 in B.\nRecalculate with one additional distinct A clicker inside the window.\nExplain what we can conclude and whether anyone remains for a winner.\nFlag missing data. Do not infer a reliable advantage from one clicker.\nUse these numbers only. Do not access a mailing list, use tools,\nspend money, schedule, launch, publish or send anything."}</PlanPrompt>
        <p>Before you use the answer, add the two initial groups and the waiting list. They should total 200 in every plan. If the full split leaves anyone waiting, check the calculation before you <a href="/blog/next-acquisition-channel/#compare-channels">compare this launch with another channel</a>.</p>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_subject_split">Open Egbe Dashboard to compare list splits with your agent</a>
      </aside>
    </>
  );
}
