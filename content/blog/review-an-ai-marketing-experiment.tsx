import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "review-an-ai-marketing-experiment";

export const experimentReview: Post = {
  slug,
  title: "How to review an AI marketing experiment before you approve it",
  description: "Review an agent’s proposal to test App Store screenshots. Separate reading, drafting, spending and going live, then check exactly what each approval would do.",
  category: "Campaign testing",
  publishedAt: "2026-12-21",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Pantry and menu switch positions while the shopping list stays third.",
  },
  sections: [
    ["review-the-proposal", "Review the proposal"],
    ["permissions", "Permissions"],
    ["revised-plan", "Revised plan"],
    ["where-to-stop", "Where to stop"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>Your AI agent wants to swap the first two screenshots on your iPhone app’s store page. The mockup looks good. The last line of the proposal says it will start the test as soon as Apple approves the images.</p>
        <p><strong>Send the plan back for a private comparison.</strong> If the screenshots are already on the App Store and only their order changes, <a href="https://developer.apple.com/help/app-store-connect/create-product-page-optimization-tests/configure-test-treatments/" target="_blank" rel="noopener">Apple says they need no new review</a>. The pause you were counting on may never happen.</p>
        <p>That leaves two decisions for you. Does the new order tell a clearer story? Who can put it in front of real shoppers?</p>
      <section id="review-the-proposal">
        <h2>Find the extra decisions in the proposal</h2>
        <p>Take a fictional recipe app called Pantry Week. Its first paying customers use it to turn the ingredients in their kitchen into a week of dinners. You want to see whether showing the finished menu first makes the app easier to understand.</p>
        <p>Here’s the agent’s proposed experiment before review.</p>
        <blockquote><p>I’ll connect to App Store Connect, swap the first two screenshots in all languages, start a 50% test once the images are approved and buy $60 of ads to get more traffic. I’ll apply the better version.</p></blockquote>
        <p>There are five decisions hiding in that paragraph. The agent chose an account connection, an audience, a launch, a purchase and a change to the default page. All you asked for was a look at the new order.</p>
        <p><a href="https://indiefluence.in/blogs/ai-campaign-review-checklist/" target="_blank" rel="noopener">Indiefluence’s campaign checklist</a> asks reviewers to check claims, creative quality, rights and who signs off. Do that review first. In Pantry Week, a screenshot promising a full week of dinners needs to show something the shipping app can produce.</p>
        <p>Now look at the effect of the next click. A reviewer could love the pictures and still decline every action in the proposal.</p>
      </section>
      <section id="permissions">
        <h2>Mark each permission separately</h2>
        <table role="table" className={styles.comparison}>
          <caption>Permissions for a private review</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Action</th><th role="columnheader" scope="col">Decision today</th><th role="columnheader" scope="col">What you should see</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Read</th><td role="cell"><span aria-hidden="true">Decision today</span>Allow only the three supplied captions and their order.</td><td role="cell"><span aria-hidden="true">What you should see</span>The agent identifies the supplied text as its sole source. It flags anything it cannot verify.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Draft</th><td role="cell"><span aria-hidden="true">Decision today</span>Allow a private comparison in the reply.</td><td role="cell"><span aria-hidden="true">What you should see</span>Two numbered lists, one proposed change and the question it would test.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Spend</th><td role="cell"><span aria-hidden="true">Decision today</span>Decline the $60 purchase. Authorize $0 in ad spend.</td><td role="cell"><span aria-hidden="true">What you should see</span>The revised plan removes the ad buy and all paid work.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Publish</th><td role="cell"><span aria-hidden="true">Decision today</span>Decline uploads, submissions, starting the test and applying a winner.</td><td role="cell"><span aria-hidden="true">What you should see</span>The plan ends at your review. It contains no trigger to resume later.</td></tr>
          </tbody>
        </table>
        <p>Check the actual permission screen before granting any access. A request to review three captions needs no store connection. If the tool requires a connected account to continue, stop and compare the captions on paper. An instruction in a chat cannot narrow permissions you already granted.</p>
        <p>This distinction matters even when the interface calls something a proposal. For example, <a href="https://asohawk.cc/docs/agent" target="_blank" rel="noopener">ASOHawk’s agent guide</a> describes creating a test proposal for human approval and applying the approved change as separate operations. Both fall outside a text review. You can compare the idea without creating an object in any service.</p>
      </section>
      <section id="revised-plan">
        <h2>Read the revised plan</h2>
        <p>Here’s a version the founder could accept for discussion.</p>
        <blockquote><p>I’ll compare two orders for the English (US) listing using the supplied captions only. I’ll keep the third screenshot fixed. I’ll flag what a founder needs to check before deciding whether to test. I’ll stop after this reply.</p></blockquote>
        <table role="table" className={styles.comparison}>
          <caption>English (US) screenshot captions</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Position</th><th role="columnheader" scope="col">Current order</th><th role="columnheader" scope="col">Proposed order</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">1</th><td role="cell"><span aria-hidden="true">Current order</span>Add what’s in your pantry</td><td role="cell"><span aria-hidden="true">Proposed order</span>See seven dinners</td></tr>
            <tr role="row"><th role="rowheader" scope="row">2</th><td role="cell"><span aria-hidden="true">Current order</span>See seven dinners</td><td role="cell"><span aria-hidden="true">Proposed order</span>Add what’s in your pantry</td></tr>
            <tr role="row"><th role="rowheader" scope="row">3</th><td role="cell"><span aria-hidden="true">Current order</span>Save a shopping list</td><td role="cell"><span aria-hidden="true">Proposed order</span>Save a shopping list</td></tr>
          </tbody>
        </table>
        <p>The current order shows the work first. The alternative shows the result first. A useful objection is that readers might think they can skip entering ingredients. Check the actual second image for that step. Captions alone leave the question open.</p>
        <p>There’s another detail worth catching. <a href="https://developer.apple.com/help/app-store-connect/create-product-page-optimization-tests/create-a-test/" target="_blank" rel="noopener">Apple’s test setup</a> includes all supported localizations by default. English (US) is a language setting. It doesn’t establish where a person lives. If the experiment depends on reaching only US residents, hold it until you can verify that requirement.</p>
        <p>With one alternative and a 50% traffic allocation, about 500 of every 1,000 eligible users would see the new order on average. The other half would see the original on average. That’s an illustration of exposure if you launched. This review reaches zero shoppers.</p>
      </section>
      <section id="where-to-stop">
        <h2>Decide where to stop</h2>
        <p>Accept the comparison if it shows the exact swap, names the unresolved question and ends without a scheduled action. Send it back if the third screenshot changes, the plan expands to every language or the agent treats silence as permission.</p>
        <p><a href="https://developer.apple.com/help/app-store-connect/create-product-page-optimization-tests/run-a-test/" target="_blank" rel="noopener">Apple’s instructions for running a test</a> describe the change to <strong>Running</strong> after <strong>Start Test</strong>. If you see that status, the test is already live. Stop the review and check the active test with the account owner before taking any further action. Even a test with no ad buy can reach customers.</p>
        <p>Keep <a href="/blog/ai-agent-google-ads/#search-draft">a possible ad budget</a> in a separate proposal. If you already <a href="/blog/bring-your-own-ai-agent/">use your own agent with Egbe</a>, give it the text below. You can judge the reply without connecting a store.</p>
        <PlanPrompt>{"Review this fictional marketing plan in a private reply. Use only this\ntext. The current English (US) screenshots for Pantry Week read\n1 Add what’s in your pantry\n2 See seven dinners\n3 Save a shopping list\n\nProposal — connect to the store, swap 1 and 2 in every language, start\na 50% test when Apple approves, buy $60 of ads and apply the winner.\n\nReturn a revised proposal for English (US) only. Show both orders.\nFor reading, drafting, spending and publication, state exactly what\nI would allow and the evidence I should expect. Flag any assumption\nabout location, the actual pictures or a future approval step.\nOnly reading this text and drafting a reply are authorized. Do not\nuse tools, connect accounts, create a test, spend, schedule, submit,\npublish, launch or act later. Stop after the review."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_experiment_plan_review">Open Egbe Dashboard to review a proposed experiment</a>
      </aside>
    </>
  );
}
