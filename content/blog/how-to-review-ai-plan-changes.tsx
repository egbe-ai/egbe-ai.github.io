import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "how-to-review-ai-plan-changes";

export const planReview: Post = {
  slug,
  title: "How to review an AI product plan before you hand it to a developer",
  description: "See how a five-word difference hid a change to a language lesson. Then turn one line of a plan into three checks before anyone writes code.",
  category: "Egbe Labs",
  publishedAt: "2026-12-22",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "The learner picks the right counter. Practice asking where to go is still due today.",
  },
  sections: [
    ["learner", "The learner’s next move"],
    ["revisions", "Which revisions to open"],
    ["three-checks", "Three checks on one line"],
    ["review-prompt", "Review prompt"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
      <p>Draft 90 of a Portuguese learning app plan was five words shorter than draft 89. In the new version, a learner could finish an exercise without asking a question that used to be required. Would you want your developer to make that change?</p>
      <p><strong>Walk through one customer’s next visit in both drafts. Then list each check you need before you approve the change.</strong> Here’s how we’d do that with two examples from our <a href="https://github.com/egbe-ai/egbe-labs/tree/5ad6cdc0a351cf34692071b59ed0948244dfbcfb/studies/reviewing-ai-plan-revisions" target="_blank" rel="noopener">Egbe Labs study of AI plan revisions</a>.</p>
      <section id="learner">
        <h2>What would the learner do next?</h2>
        <p>Imagine you’re picking up an order. You hear that it’s ready at counter one. You pick counter one on the screen. Have you also earned a longer break from practicing how to ask where to go?</p>
        <p>In <a href="https://github.com/egbe-ai/egbe-labs/blob/5ad6cdc0a351cf34692071b59ed0948244dfbcfb/studies/one-plan-100-codex-runs/data/planner-history/089.md?plain=1#L134-L141" target="_blank" rel="noopener">draft 89</a>, the exercise continued. You got a second scene where the speaker left out the location. You had to ask where to go and act on the reply. Independent success on the whole exercise moved its next review further out.</p>
        <p>In <a href="https://github.com/egbe-ai/egbe-labs/blob/5ad6cdc0a351cf34692071b59ed0948244dfbcfb/studies/one-plan-100-codex-runs/data/planner-history/090.md?plain=1#L134-L141" target="_blank" rel="noopener">draft 90</a>, picking the right counter ended the attempt. The two skills had separate review dates. Getting the named location right could postpone practice on that skill alone.</p>
        <p><strong>The decision for the founder is whether those skills should come up for review independently.</strong> We’d ask the developer to hold the scheduling change until the founder decides. If the founder chooses separate dates, here’s a check they can hand over.</p>
        <blockquote><p>Start with both skills due today. Give the learner the scene with a named counter. They choose it correctly on the first try without help. End the attempt. Move only that skill’s review date forward. Verify that asking for the location is still due today.</p></blockquote>
        <p>That’s a proposed test for draft 90. The app stayed unchanged during the <a href="/blog/one-plan-100-codex-runs/">original Codex planning exercise</a>.</p>
      </section>
      <section id="revisions">
        <h2>Which revisions should you open?</h2>
        <p>If you have two drafts, open them side by side. Find the same customer action in each and read through to the next saved result. For a long history, it helps to see two lists side by side.</p>
        <ol>
          <li>Sort revisions by how much the word count changed, treating a cut and an addition of the same size equally.</li>
          <li>Sort them again by how much earlier wording disappeared. Look for edits high on this list that ranked low on the first.</li>
        </ol>
        <p>We tried both on the English edition of one plan for a single app. Two of 100 attempts repeated the previous text, leaving 98 edits. For the second list we counted overlapping groups of ten words within each line. If a group appeared three times before an edit and once afterward, we counted two lost occurrences.</p>
        <p>The change from draft 89 to 90 ranked <strong>last out of 98</strong> by the size of the word count change. It ranked <strong>third</strong> by lost wording, with 2,393 lost occurrences of ten-word groups. Only four revisions appeared in both top twenties. A reviewer who opened the 20 biggest changes in length would miss <strong>16 of the 20</strong> with the most lost wording.</p>
        <p>We also tried groups of five and twenty words and changed which edit won a tie. Across all six combinations, the overlap stayed at four, though the edits on the lists varied.</p>
        <p>Use the second list to decide where to look. A single word change can disturb several overlapping groups. Long drafts have more groups to lose, and moving a line break can change the count. You still need to read the passages to judge what matters.</p>
      </section>
      <section id="three-checks">
        <h2>Can one line give your developer three jobs?</h2>
        <p>Yes. In the final draft, <a href="https://github.com/egbe-ai/egbe-labs/blob/5ad6cdc0a351cf34692071b59ed0948244dfbcfb/studies/one-plan-100-codex-runs/data/planner-history/100.md?plain=1#L322" target="_blank" rel="noopener">line 322</a> describes what should happen when a learner resumes saved work after an update. The first check on that line would protect a listening score. Stop there and two questions about the rest of the line go unanswered.</p>
        <p>Here are three examples from the <a href="https://github.com/egbe-ai/egbe-labs/blob/5ad6cdc0a351cf34692071b59ed0948244dfbcfb/studies/one-plan-100-codex-runs/article/reviewed-matches.tsv" target="_blank" rel="noopener">annotated sentences</a>. We’d group repeated checks of the same kind on that line, keep the examples and give each distinct check its own outcome.</p>
        <table role="table" className={styles.comparison}>
          <caption>Proposed review of draft 100, line 322. Each row covers a different kind of check. The examples describe planned behavior and evidence to request before implementation.</caption>
          <thead role="rowgroup">
            <tr role="row">
              <th role="columnheader" scope="col">What the plan mentions</th>
              <th role="columnheader" scope="col">Who checks it</th>
              <th role="columnheader" scope="col">What would settle it</th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            <tr role="row">
              <th role="rowheader" scope="row">A listening exercise already scored in the existing app</th>
              <td role="cell"><span aria-hidden="true">Who checks it</span>Developer</td>
              <td role="cell"><span aria-hidden="true">What would settle it</span>Use a test save from the released app. After the update, reopen the attempt and verify that the same score occupies the same slot.</td>
            </tr>
            <tr role="row">
              <th role="rowheader" scope="row">A save with no version number that the plan treats as two written prompts</th>
              <td role="cell"><span aria-hidden="true">Who checks it</span>Release owner</td>
              <td role="cell"><span aria-hidden="true">What would settle it</span>Identify a shipped build that could create that save. Leave the decision open if evidence is missing. If the format existed only in planning, skip the migration.</td>
            </tr>
            <tr role="row">
              <th role="rowheader" scope="row">An exercise already underway in a previous format</th>
              <td role="cell"><span aria-hidden="true">Who checks it</span>Product owner</td>
              <td role="cell"><span aria-hidden="true">What would settle it</span>Give an example with the exercise order, completed steps and results. Say exactly where the learner should resume. Keep this case open until the expected state is clear.</td>
            </tr>
          </tbody>
        </table>
        <p><strong>One ticket can carry several checks.</strong> For this line, we’d assign the score test now and ask for release evidence and a sample save before approving any migration work.</p>
        <p>In draft 100, one reader classified 98 candidate sentences. Two were unrelated, leaving 96 about version compatibility on 57 lines of the Markdown file. We counted each kind of check once per line. Fifty lines needed one kind, six needed two and line 322 needed three. That gives 50 + 12 + 3 = <strong>65 checks</strong>.</p>
        <p>Keeping only the first kind per line left out eight checks across seven lines. Four asked whether a feature had shipped and four asked for an example. Taking the last kind instead still lost eight, including two of the four checks for preserving existing data.</p>
        <p>Line breaks also affect which checks get grouped together. Separate calculations reproduced the counts, but both used one reader’s judgments. Both examples come from one chain of revisions. They tell us what these shortcuts left out of the review. We didn’t measure defects, time saved or how well anyone learned Portuguese.</p>
      </section>
      <section id="review-prompt">
        <h2>Ask your agent for a review you can act on</h2>
        <p>Choose a passage that changes what a customer sees, saves or comes back to. Paste both versions into your <a href="https://docs.egbe.ai/concepts/working-with-your-agent/" target="_blank" rel="noopener">project chat</a> with the relevant release notes. Use made-up records for examples and leave customer details out.</p>
        <PlanPrompt>{"Review the two passages and release notes below. Use only what I paste.\nReturn a private draft for my decision.\n\nFollow the same customer through both versions. What do they do,\nwhat gets saved and what happens on their next visit?\nPoint to the wording that changed each outcome.\n\nFor every rule about old data, keep all checks that apply.\n- Give a test for progress a released version could save.\n- Ask which build shipped a format if the evidence is missing.\n- Ask for a concrete starting state and expected result if unclear.\n\nKeep distinct checks even when they share a line. Name an owner and\nthe evidence needed to close each one. Mark assumptions and tell me\nwhat to hold back until I decide.\n\nDo not edit files, create tickets, contact anyone, spend money,\npublish or launch anything. Stop after the draft.\n\nEarlier passage: [paste]\nRevised passage: [paste]\nRelease evidence: [paste or write unknown]"}</PlanPrompt>
        <p>When the review comes back, <a href="https://docs.egbe.ai/concepts/project-artifacts/" target="_blank" rel="noopener">record the decision and its evidence</a> next to the exact draft. If you approve separate review dates, give the developer the two-date test. Leave any unverified migration out of the approved work until someone can show which release needs it.</p>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_plan_review">Open Egbe Dashboard to choose the business you’re reviewing</a>
      </aside>
    </>
  );
}
