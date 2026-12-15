import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { getPlanFigures, media, planSlug } from "./plan-figures";
import { PlanPrompt } from "./plan-prompt";

const labs = "https://github.com/egbe-ai/egbe-labs/";
const path = "main/studies/" + planSlug;
const files = labs + "blob/" + path;
const history = files + "/data/planner-history/";
const log = files + "/data/RUNS.MD";
const sections = [
  ["experiment", "Why draft 20 looked good enough"],
  ["cafe", "The café test"],
  ["scope", "What would we ship?"],
  ["versions", "Earlier versions"],
  ["pilot", "A brief for the next run"],
  ["methods", "Methods and data"],
] as const;

const premise = "We asked Codex to improve one plan 100 times.";
const question = "When should we have stopped?";

export const onePlan: Post = {
  slug: planSlug,
  title: premise + " " + question,
  heading: <><strong>{premise}</strong> {question}</>,
  description: "Drafts 20 and 100 earned the same six scores. One of the first things we’d build came from draft 57.",
  category: "Egbe Labs",
  publishedAt: "2026-12-14",
  minutes: 7,
  cover: {
    url: media + "/cover.png",
    illustration: media + "/cover.svg",
    width: 1200, height: 630,
    alt: "Draft 20 had 8,697 words and draft 100 had 51,012.",
    listingOnly: true,
  },
  sections,
  Content: Article,
};

function draft(n: number, line?: number) {
  return history + String(n).padStart(3, "0") + ".md" + (line ? "?plain=1#L" + line : "");
}

function Article() {
  const figures = getPlanFigures();
  return (
    <>
      <p>We built a web app called <em>Olá, Portugal!</em> to help beginners practice everyday conversations in European Portuguese. We gave Codex a <a href={draft(0)}>684-word plan</a> describing the app’s lessons and exercises and asked it to improve the course one change at a time.</p>

      <p>On <a href={draft(57, 180)}>run 57</a>, Codex replaced a two-part test in the plan with a single café conversation. Order a drink, say whether you’re staying or taking it to go, then tell the barista how you’ll pay. Three replies and you’re done.</p>
      <p>In the same edit, Codex wrote instructions for learners halfway through the old test. How many people needed them?</p>
      <p><strong>Zero. The old test had only ever existed in the plan.</strong></p>
      <p>In one edit, Codex cut 1,658 words, simplified the test and invented work for our engineer. How much earlier could we have started testing the lesson?</p>

      <section id="experiment">
        <h2>Why draft 20 looked good enough</h2>
        <p>The app had 12 short lessons, flashcards and three multiple-choice dialogues. We kept it unchanged throughout the experiment.</p>
        <p>Each time, we gave a fresh Codex session just the latest plan and <a href={log + "#cli-prompt-in-english"}>the same request</a>. Make one substantial improvement for the learner. Cut, combine or add whatever helps. Keep the affected sections consistent.</p>
        <p><a href={draft(5)}>Draft 5</a> linked two café lessons to a conversation. If you got a line wrong, you’d practice it and try again. By draft 20, the test asked you to put familiar words together in a way you’d never practiced.</p>
        <p>Then the scores stopped moving. Codex gave all five later drafts it reviewed exactly the same six ratings as draft 20. Meanwhile, <strong>the plan grew from 8,697 to 51,012 words.</strong></p>
        {figures.ratings}
        <p>Between drafts 15 and 20, the score for using a skill in a new setting rose from 3 to 4. Readability fell from 3 to 2. A total score would hide both changes. And once a skill gets 4 out of 4, how do you spot the next improvement?</p>
      </section>

      <section id="cafe">
        <h2>What a cup of tea tells us about the scores</h2>
        <p>Suppose you’ve practiced ordering coffee and water in Portuguese. You’ve also ordered tea and water, and coffee and juice. Can you put the words together to order <em>tea and juice</em> without hearing the whole phrase first?</p>
        <table className="plan-cafe">
          <caption>The first line of the café conversation</caption>
          <thead><tr><th scope="col">Draft</th><th scope="col">You practice</th><th scope="col">You’re asked to order</th></tr></thead>
          <tbody>
            <tr><th scope="row"><a href={draft(20, 32)}>20</a></th><td>Coffee and water, tea and water, coffee and juice</td><td>Tea and juice</td></tr>
            <tr><th scope="row"><a href={draft(61, 90)}>61</a></th><td><strong>Tea and juice</strong> in a mini-dialogue and rehearsal</td><td><strong>Tea and juice</strong> again, with a different speaker</td></tr>
            <tr><th scope="row"><a href={draft(68, 97)}>68</a></th><td>Tea and juice, plus the word for lemonade</td><td>Tea and lemonade or coffee and lemonade</td></tr>
          </tbody>
        </table>
        <p>By draft 61 the lesson had given away the answer. Seven passes later, Codex brought in lemonade and made the order unfamiliar again. The problem appeared and disappeared between reviews.</p>
        <p>The test also shrank from seven turns in <a href={draft(30)}>draft 30</a> to five in <a href={draft(33)}>draft 33</a> and three in <a href={draft(57)}>draft 57</a>. Now you had to get all three right in a single attempt. Would beginners finish faster, or spend longer starting over?</p>
        <p>Codex can check whether the lesson gives away the answer. To find out how often beginners start over, we need to watch them try.</p>
      </section>

      <section id="scope">
        <h2>What would we ship first?</h2>
        <p>Codex made the plan longer 94 times. After draft 20, the section on implementation grew more than the other four sections combined.</p>
        {figures.sections}
        <p>Imagine you have one engineer free next week. Two tasks in the plan sound almost identical. Both promise to save a learner’s progress after an update.</p>
        <ul>
          <li><strong>Resume a half-finished lesson.</strong> The <a href={draft(0, 13)}>live app saved the step and score</a>. We’d open a real saved lesson after the update and check that both survived.</li>
          <li><strong>Resume the old two-part test.</strong> The <a href={draft(100, 301)}>rule from run 57</a> was still there in draft 100. No released version could have created that save. We’d drop the task.</li>
        </ul>
        <p><strong>First release scope scored 2 out of 4 every time Codex rated it.</strong> The plan named the café as the first scenario. Which recordings and practice modes had to ship together? What would justify building a second topic? We’d asked Codex to improve the lessons and left those decisions open.</p>
      </section>

      <section id="versions">
        <h2>How much of the plan was about earlier drafts?</h2>
        <p>Was the two-part test a one-off? We searched every draft for phrases like “previous version,” “old save” and “before the update.”</p>
        {figures.versions}
        <p>From draft 30 to 100 the count nearly quadrupled, from 25 to 98. The share rose just 0.18 percentage points, from 3.48% to 3.66%. It peaked earlier, at 4.61% in draft 61.</p>
        <p>We read all 98 matches in the final draft. <strong>68 described progress that could only exist in an unreleased design.</strong> Four covered real app data, 24 were ambiguous and two were unrelated.</p>
        <p>Take the flashcards. In run 56 Codex paired two cards on one review schedule. In run 62 it separated them again. By run 100 the plan still explained <a href={draft(100, 307)}>how to split a learner’s old pair</a>.</p>
        <p>We’d start our review in Implementation. That section contained <strong>65 of the 68 sentences</strong>. Before adding a task to the backlog, ask which released version created the data it protects.</p>
        <details className="planning-methods">
          <summary>Did cutting words remove those references?</summary>
          <p>Three of the four edits that shortened the plan left more matches than before. The biggest cut, run 57, took the count from 52 to 56.</p>
          {figures.cuts}
        </details>
      </section>

      <section id="pilot">
        <h2>So when should we have stopped?</h2>
        <p><strong>We’d have paused at draft 5 to prototype the café lesson.</strong> We already had a question only a learner could answer. After getting an order wrong, would they practice the difficult line and try again?</p>
        <p>We’d still use Codex, with a specific question for each pass. For example, “Does the practice exercise give away the test?”</p>
        <p>Looking back through all 100 runs, we’d borrow the three-turn conversation from draft 57 and the unfamiliar order from draft 68. Here’s the brief we’d use.</p>
        <dl className="term-list plan-brief">
          <div><dt>Build one café visit.</dt><dd>Two lessons, a three-turn conversation with typed answers, a review of mistakes and one retry. List the recordings and accepted answers. Check that an existing lesson resumes with the correct score.</dd></div>
          <div><dt>Write down what waits.</dt><dd>Other topics, spoken self-assessment, weekly reminders and support for saves that no released version could create.</dd></div>
          <div><dt>Test the decision to expand.</dt><dd>Give one group the existing lesson and another the pilot, with equal practice time. A week later, play both groups the same unfamiliar recording. How many learners in each group can complete a new order without a hint?</dd></div>
          <div><dt>Decide what would earn a second topic.</dt><dd>Before the pilot, agree on the minimum gain in unaided completions and the extra time you’ll accept. Compare completion rates across everyone assigned to each group. Track retries and missed follow-ups separately.</dd></div>
        </dl>
        <h3>A prompt for your next planning session</h3>
        <PlanPrompt>Read the release brief and the list of what’s live. Name one decision that still blocks the pilot. Quote the evidence. If an old feature needs support, show me a released version and a saved example. Flag anything you can’t verify. Propose the smallest change, one acceptance test and what can wait. If we need a customer or a working prototype to answer the question, leave the plan unchanged and describe that test.</PlanPrompt>
        <h3>How this applies to a marketing campaign</h3>
        <p>Imagine your agent suggests excluding everyone who received last month’s offer. Ask it to check the send log. If the campaign only existed in a draft, keep those people eligible. If it ran, use the actual recipient list. If the record is incomplete, flag the gap before launch.</p>
        <p><strong>What decision would one more edit change?</strong> That’s what we’d ask before run 101. For the café lesson, the next answer has to come from a beginner.</p>
      </section>

      <section id="methods">
        <h2>Methods and data</h2>
        <p><a href={labs + "tree/" + path}>Egbe Labs</a> includes all 101 snapshots of the same plan and the scripts behind the charts. The café pilot is our proposal for what to test next.</p>
        <details className="planning-methods">
          <summary>Run conditions, scoring and downloads</summary>
          <p>Each session used Codex CLI 0.176.0-alpha.10 with gpt-6.2-sol at xhigh reasoning effort. The only accessible project file was PLAN.MD. Runs 77 and 95 repeat the preceding snapshot, leaving 98 edits for comparison.</p>
          <p>Counts use the edited English snapshots. Word counts include headings and tables. The sentence search excludes both and counts each matching sentence once. One reader classified the final matches. We traced the two-stage test separately because the search missed that sentence.</p>
          <p><a href={log}>Prompt and run log</a> · <a href={files + "/data/ANALYSIS.MD"}>Rubric and early ratings</a> · <a href={files + "/data/ANALYSIS-100.MD"}>Later ratings</a> · <a href={files + "/article/README.md"}>All results and scripts</a></p>
          <p><a download href={media + "/by-draft.tsv"}>Drafts</a> · <a download href={media + "/runs.tsv"}>Edits</a> · <a download href={media + "/scores.tsv"}>Scores</a> · <a download href={media + "/version-rules.tsv"}>Search counts</a> · <a download href={media + "/reviewed-matches.tsv"}>Labels with line numbers</a></p>
        </details>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <h2>What would you test before draft 101?</h2>
        <p>Would people planning a trip to Lisbon sign up for a lesson on ordering coffee in Portuguese?</p>
        <p>With Egbe, your agent can build a landing page for your offer, run a small campaign on a budget you approve and track how many visitors sign up.</p>
        <a className="blog-button" href={dashboardUrl} data-umami-event="blog_one_plan_test_offer">Test your offer with Egbe</a>
      </aside>
    </>
  );
}
