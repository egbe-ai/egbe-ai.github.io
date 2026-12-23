import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "size-your-first-waitlist-invite-batch";

export const waitlistBatch: Post = {
  slug,
  title: "How many people should you invite from a feature waitlist?",
  description: "Size your first batch using support minutes, a reserve and invitations people can still use. Compare two ways to fill four places and see when to pause.",
  category: "Product launches",
  publishedAt: "2026-12-23",
  minutes: 7,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Two earlier invitations and four new ones take 90 minutes, leaving a 25-minute reserve and five spare minutes.",
  },
  sections: [
    ["support-time", "Support time"],
    ["choose-four-people", "Choose four people"],
    ["check-invitations", "Check invitations"],
    ["next-batch", "Next batch"],
    ["draft-the-plan", "Draft the plan"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>You have two hours to help people try a new feature. Each person might need 15 minutes. You could invite eight people and fill every minute of your afternoon.</p>
        <p><strong>Plan for four new invitations</strong> if you want to keep 25 minutes free for unexpected work and two people can still use earlier invitations. That leaves room to help all six, even if everyone takes you up on the offer.</p>
        <p>Here’s the math for a fictional US hiking app. You already have a few paying customers who use it to pack for overnight trips. You’ve added a way to copy a packing list to a new trip without carrying over the checkmarks. Two people from a preview still have valid invitations. You’re deciding how many more to include in the first batch from the waitlist.</p>
      <section id="support-time">
        <h2>Count the promises you’ve already made</h2>
        <p>Pick one support window. In this example, you have 120 minutes of your own time available today after regular customer work. You can answer requests one at a time during the afternoon. You haven’t promised everyone an immediate call.</p>
        <p>Assume that helping one person copy a list, check the result and resolve a setup question takes at most 15 minutes in total. That’s a planning assumption you’ll need to revisit if one case runs longer.</p>
        <ol>
          <li><strong>Protect the reserve.</strong> Keep 25 minutes for unexpected work. That leaves 120 − 25 = 95 minutes.</li>
          <li><strong>Cover earlier invitations.</strong> Two people could still ask for help today. Set aside 2 × 15 = 30 minutes. That leaves 65.</li>
          <li><strong>Round down.</strong> Four more people could use 60 minutes. A fifth would need 75. You have five spare minutes beyond the reserve.</li>
        </ol>
        <p>Use the same calculation with your own totals. Subtract the reserve and the minutes already promised from the available time. Divide what’s left by the maximum minutes per new person. Round down and stop at zero. If fewer eligible people are waiting, use that smaller number.</p>
        <table role="table" className={styles.comparison}>
          <caption>Support capacity at 15 minutes per person</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Support time</th><th role="columnheader" scope="col">Reserve</th><th role="columnheader" scope="col">Earlier invitations still open</th><th role="columnheader" scope="col">New invitations that fit</th><th role="columnheader" scope="col">Minutes left beyond the reserve</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">120 min</th><td role="cell"><span aria-hidden="true">Reserve</span>0 min</td><td role="cell"><span aria-hidden="true">Earlier invitations still open</span>0</td><td role="cell"><span aria-hidden="true">New invitations that fit</span>8</td><td role="cell"><span aria-hidden="true">Minutes left beyond the reserve</span>0</td></tr>
            <tr role="row"><th role="rowheader" scope="row">120 min</th><td role="cell"><span aria-hidden="true">Reserve</span>25 min</td><td role="cell"><span aria-hidden="true">Earlier invitations still open</span>0</td><td role="cell"><span aria-hidden="true">New invitations that fit</span>6</td><td role="cell"><span aria-hidden="true">Minutes left beyond the reserve</span>5</td></tr>
            <tr role="row"><th role="rowheader" scope="row">120 min</th><td role="cell"><span aria-hidden="true">Reserve</span>25 min</td><td role="cell"><span aria-hidden="true">Earlier invitations still open</span>2</td><td role="cell"><span aria-hidden="true">New invitations that fit</span>4</td><td role="cell"><span aria-hidden="true">Minutes left beyond the reserve</span>5</td></tr>
            <tr role="row"><th role="rowheader" scope="row">120 min</th><td role="cell"><span aria-hidden="true">Reserve</span>25 min</td><td role="cell"><span aria-hidden="true">Earlier invitations still open</span>6</td><td role="cell"><span aria-hidden="true">New invitations that fit</span>0</td><td role="cell"><span aria-hidden="true">Minutes left beyond the reserve</span>5</td></tr>
          </tbody>
        </table>
        <p>In the four-person plan, six people could need 90 minutes together. That leaves 30 minutes in the afternoon, including the 25 you protected. Don’t spend that reserve twice.</p>
        <p>If someone has already accepted an invitation and still needs help, count the remaining work once. Move it from the open invitation estimate to the list of unfinished requests. If you already subtracted that work when setting your available minutes, leave it out here.</p>
      </section>
      <section id="choose-four-people">
        <h2>Which four people get the first places?</h2>
        <p>Start with aggregate counts of people who explicitly asked for an invitation to this feature. Exclude anyone who withdrew, already has access or still has a valid invitation. If you can’t confirm what people agreed to receive, hold the affected places. A purchase or a general newsletter subscription alone doesn’t establish that request.</p>
        <p>Suppose 12 eligible people asked at least 30 days ago and eight asked in the past seven days. Nobody in this example joined between those dates. Here are two ways to fill the same four places.</p>
        <table role="table" className={styles.comparison}>
          <caption>Two ways to fill four places from 12 older and eight recent requests</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Selection rule</th><th role="columnheader" scope="col">Older requests</th><th role="columnheader" scope="col">Recent requests</th><th role="columnheader" scope="col">When to use it</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Oldest requests first</th><td role="cell"><span aria-hidden="true">Older requests</span>4</td><td role="cell"><span aria-hidden="true">Recent requests</span>0</td><td role="cell"><span aria-hidden="true">When to use it</span>You promised access in signup order.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Two from each group</th><td role="cell"><span aria-hidden="true">Older requests</span>2</td><td role="cell"><span aria-hidden="true">Recent requests</span>2</td><td role="cell"><span aria-hidden="true">When to use it</span>You made no order promise and want to check whether the feature description still makes sense to people who asked a month ago.</td></tr>
          </tbody>
        </table>
        <p>For the hiking app, suppose the original announcement said “Reuse a trip.” Last week’s description said “Copy the list and clear the checkmarks.” With no promise about order, we’d take the two oldest eligible requests in each group. Listen for a specific question during setup. Did anyone expect their old checkmarks to come along?</p>
        <p>That gives you a reason to include both groups. Four people can flag confusing wording. They can’t tell you how everyone on the waitlist will respond. If you promised first come, first served, keep that promise even if the mixed group sounds more interesting.</p>
      </section>
      <section id="check-invitations">
        <h2>Check what your invite tool counts</h2>
        <p>In <a href="https://www.reddit.com/r/startups/comments/w9cpsg/how_we_failed_with_a_waitlist/" target="_blank" rel="noopener">one team’s account of its waitlist launch</a>, the founders tried batches and mixed recent signups with people who had joined months earlier. Their experience is a reason to check your assumptions. It gives you no reliable estimate of how many people will need help with your feature. A waitlist request also tells you nothing certain about a future purchase.</p>
        <p><a href="https://getlaunchlist.com/help/docs/audience/early-access" target="_blank" rel="noopener">LaunchList’s early access guide</a> illustrates two details that can change the plan.</p>
        <ul>
          <li><strong>Choosing a number can also choose the order.</strong> LaunchList prioritizes referral counts when you enter a batch size. Earlier signups break ties. It also offers a way to choose people yourself. Check whether the available selection method can honor the rule you promised.</li>
          <li><strong>An unused code can still create work.</strong> Check which personal codes are valid. LaunchList also explains that its display can lag reality if your own signup page doesn’t report usage. If you can’t reconcile the counts, hold the next batch.</li>
        </ul>
        <p>The arithmetic above assumes each invitation lets one person in. An open link can let in more people than you budgeted for. If you can’t put a reliable upper bound on outstanding access, plan zero new invitations.</p>
      </section>
      <section id="next-batch">
        <h2>When to open the next batch</h2>
        <p>Suppose you issue those four invitations and hear nothing for an hour. All six invitations still work. Even if you still have the full 120 minutes available, only five minutes remain uncommitted beyond your reserve. <strong>Open no more places.</strong> Silence hasn’t returned anyone’s time to you.</p>
        <p>Before another batch, count the support time actually left, unresolved requests and invitations that can still be used. Carry commitments forward if they outlast today’s window. If one setup took 25 minutes, try that as the new allowance. With a fresh 120-minute window, a 25-minute reserve and two open invitations, you’d have 45 minutes for new people. Only one fits, with 20 minutes beyond the reserve. If you can’t yet bound the work, wait.</p>
        <p>Keep this decision separate from <a href="/blog/next-acquisition-channel/#compare-channels">choosing where to find more customers</a>. If you later repeat a campaign, <a href="/blog/claude-code-for-marketing/#when-to-stop">write down when you’ll stop</a> before you commit another afternoon.</p>
      </section>
      <section id="draft-the-plan">
        <h2>Draft a batch plan with totals only</h2>
        <p>Give your agent these fictional counts in Egbe. You can check the answer against the table without opening a waitlist account.</p>
        <PlanPrompt>{"Draft a private invitation plan for a hiking app’s new packing list\ncopy feature. Use only these aggregate figures. Assume every person\ncould need help. I have 120 support minutes, a 25-minute reserve,\n15 minutes per person and two valid single-use invitations outstanding.\nNo other unfinished support work.\n\nAfter exclusions, 12 people requested this invitation at least 30 days\nago and 8 in the last 7 days. No signup order was promised. The feature\ndescription changed last week. Compare oldest first with an even split.\nWhat changes if I promised signup order or cannot verify permission?\n\nShow the maximum with no reserve and no open invites, then with the\nreserve, then with both constraints. Separate spare minutes from the\nreserve. Recalculate with six open invitations and with an unknown\nnumber of usable invitations. Give a rule for reopening the batch.\n\nNo names, addresses, lists or message copy. Do not connect accounts,\nselect people, send invitations, grant access, spend, publish or launch.\nReturn the plan only."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_waitlist_batch_plan">Open Egbe Dashboard to plan your first invitation batch</a>
      </aside>
    </>
  );
}
