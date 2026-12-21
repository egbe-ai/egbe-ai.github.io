import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "recruit-customer-interview-participants";

export const interviewSample: Post = {
  slug,
  title: "How to recruit six customer interview participants outside your network",
  description: "Plan six interviews across two recruiting channels. Use a short screener, reserve places for different habits and decide what to do if a seat stays empty.",
  category: "Customer research",
  publishedAt: "2026-12-21",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Two people check the same grocery list or keep separate reminders for milk.",
  },
  sections: [
    ["screener", "Screener"],
    ["recruiting-routes", "Recruiting routes"],
    ["an-empty-seat", "An empty seat"],
    ["interview-plan", "Interview plan"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>Your grocery list app has a few paying customers. All of them know you. They want a way to see who added each item. Before building it, you want to understand what happens when two people buy groceries for the same household.</p>
        <p><strong>Reserve three interviews for households that used one shared list and three for households that coordinated another way.</strong> Look for both habits in each of two places. Otherwise, you could spend six conversations learning how people organize a list they already share and never hear how anyone shops without one.</p>
        <p>Here’s a fictional US study you can plan on paper today. Six is the number of conversations the founder has time for. It says nothing about how many people in the market share either habit.</p>
      <section id="screener">
        <h2>Start with the last grocery trip</h2>
        <p>If you still have several audiences in mind, <a href="/blog/market-research-for-founders/#segment-after-sales">choose one group to study</a>. For this round, the founder wants adults in the US who decided what groceries to buy with another adult in their household in the last seven days.</p>
        <p>Use the same short screener in both places. These are sample questions for the plan.</p>
        <ol>
          <li>Think about your most recent grocery shop. How long ago was it?</li>
          <li>Who decided what to buy? Roles are enough. Please leave out names.</li>
          <li>How did each person know what to get? Walk me through one item from the first mention to the purchase.</li>
        </ol>
        <p>Suppose someone put milk on a paper list on the fridge and both adults checked it. That counts as <strong>one shared list</strong>, even if only one person went to the store. A text asking for milk followed by a reminder on the shopper’s own phone goes under <strong>another method</strong>. A list in a group chat that both adults used counts as shared. The deciding detail is whether both worked from the same list.</p>
        <p>Exclude someone who made all the decisions alone, even if they bought groceries for five people. If the example is unclear, leave the seat open. A person who likes your app idea still needs a recent trip that fits.</p>
      </section>
      <section id="recruiting-routes">
        <h2>Give each recruiting route a job</h2>
        <p><a href="https://wynter.com/post/customers-for-interviews" target="_blank" rel="noopener">Wynter’s interview guide</a> compares discussion groups with research platforms. The <a href="https://www.gov.uk/service-manual/user-research/find-user-research-participants" target="_blank" rel="noopener">GOV.UK Service Manual</a> explains how recruitment methods and session times can skew the sample. Here’s what those limits mean for this study.</p>
        <table role="table" className={styles.comparison}>
          <caption>Six interviews by recruiting route and shopping habit</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Possible route</th><th role="columnheader" scope="col">Shared list</th><th role="columnheader" scope="col">Another method</th><th role="columnheader" scope="col">Who could be missing</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">A meal planning group that permits research, with moderator approval</th><td role="cell"><span aria-hidden="true">Shared list</span>2</td><td role="cell"><span aria-hidden="true">Another method</span>1</td><td role="cell"><span aria-hidden="true">Who could be missing</span>Households that shop on the fly and never join planning groups</td></tr>
            <tr role="row"><th role="rowheader" scope="row">A general consumer research panel with a household screener</th><td role="cell"><span aria-hidden="true">Shared list</span>1</td><td role="cell"><span aria-hidden="true">Another method</span>2</td><td role="cell"><span aria-hidden="true">Who could be missing</span>People outside the panel or unable to make its available times</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Completed interviews</th><td role="cell"><span aria-hidden="true">Shared list</span>3</td><td role="cell"><span aria-hidden="true">Another method</span>3</td><td role="cell"><span aria-hidden="true">Who could be missing</span>People who decided what to buy on their own are outside this study by design</td></tr>
          </tbody>
        </table>
        <p>Plan for volunteers who opt in to research. Keep friends, coworkers and their introductions out of both routes. Count each household once. Before committing to a panel, check its fees and whether you can screen for a recent trip. A fee or incentive would need its own budget decision. This plan books nothing.</p>
        <p>Why put a seat for someone without a shared list in the planning group? They may plan meals carefully and still divide the shopping by text. That case helps you separate meal planning from list sharing.</p>
      </section>
      <section id="an-empty-seat">
        <h2>What if the sixth seat stays empty?</h2>
        <p>Imagine the group yields two shared-list interviews and one other method. The panel yields one of each. You have <strong>five completed interviews</strong>. Another shared-list shopper is available. Taking that offer would give you four shared lists and two other methods, with only one alternative from the panel.</p>
        <p>Keep the remaining panel seat for another method. If time runs out, report three shared lists and two alternatives. A booking that fell through counts as zero completed interviews. If a whole route falls through, name the gap before interpreting the stories.</p>
        <p>Start each conversation with the same question. “On that trip, how did you decide who would pick up each item?” Follow up with “Was anything left undecided?” If accounts point to confusion over who will buy the milk, sketch an assignment feature alongside the proposed author label. The person who added milk may be staying home.</p>
        <p>That gives you two ideas to compare. You chose the split in advance, so three out of six tells you nothing about the share of US households that use a common list. Keep the interview plan separate from <a href="/blog/find-more-customers-like-your-first-buyers/">finding communities for potential buyers</a>. Volunteering for research says nothing about intent to buy.</p>
      </section>
      <section id="interview-plan">
        <h2>Draft your interview plan</h2>
        <p>Give your agent these fictional details in your Egbe workspace. The useful output is a table with a reason for every seat.</p>
        <PlanPrompt>{"Draft a private plan for six completed interviews about a grocery list app.\nUse only these fictional details. US adults outside my network decided\nwhat to buy with another household adult in the last seven days.\nUse one seat per household. Exclude solo decisions.\nCompare a meal planning group and a general consumer research panel.\nReserve 2 shared lists and 1 other method in the group. Reverse those\ncounts in the panel. Give a neutral screener and one example that could\nfit either category. Explain who each route misses.\nThe second panel interview for another method falls through. Show the\nremaining counts and what I can still learn. Flag any unknown costs.\nNo searches, personal data, names, contact lists, invitations, bookings,\nspending, publication or launch. Return the comparison only."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_interview_sample_plan">Open Egbe Dashboard to plan your interview sample</a>
      </aside>
    </>
  );
}
