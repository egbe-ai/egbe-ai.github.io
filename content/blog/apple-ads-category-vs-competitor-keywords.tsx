import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import layout from "./estimate.module.css";
import styles from "./comparison.module.css";

const slug = "apple-ads-category-vs-competitor-keywords";

export const appleKeywordGroup: Post = {
  slug,
  title: "Category terms or competitor names for a first Apple Ads test?",
  description: "Sort six App Store searches for a photo cleaner. Use what two buyers told you to pick one Apple Ads theme, or decide to wait for better evidence.",
  category: "Growth & Marketing",
  publishedAt: "2027-01-02",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Six sample searches split into two category terms, two competitor names and two mixed searches.",
  },
  sections: [
    ["first-question", "First question"],
    ["sort-six", "Sort six"],
    ["buyer-evidence", "Buyer evidence"],
    ["first-payment", "First payment"],
    ["keyword-review", "Keyword review"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>If your first two paying customers both went looking for a way to delete duplicate photos, start your Apple Ads shortlist with <strong>category terms</strong>. If they both searched for a particular app by name and paid you to replace it, start with <strong>competitor names</strong>.</p>
        <p>If all you know is that two people paid, leave the shortlist open. Your own list of competing apps tells you surprisingly little about what those people typed.</p>
      <section id="first-question">
        <h2>Give the first test one question</h2>
        <p>Imagine you run an iPhone photo cleaner. You can review one group of paid searches this week. Your US App Store product page opens with a screenshot of two identical pictures and a choice of which copy to keep. You’ll use that same page for either group.</p>
        <p>One customer told you they searched for a duplicate finder after a photo import. The other wanted to remove extra copies before a trip and searched for a way to delete duplicates. Both paid after trying the preview. Neither mentioned looking for a replacement for another app.</p>
        <p>The first question worth testing is whether people searching for duplicate removal will pay for that preview and cleanup. You have two reasons to ask it. You don’t yet have a reason to put a specific rival’s name first.</p>
      </section>
      <section id="sort-six">
        <h2>Sort six searches before picking keywords</h2>
        <p><a href="https://ads.apple.com/app-store/best-practices/campaign-structure" target="_blank" rel="noopener">Apple’s campaign structure guidance</a> separates terms describing what an app does from names of similar apps. We’d make one extra pile on paper for searches that do both. That lets you see what evidence you have for each idea before assigning anything to a campaign.</p>
        <table role="table" className={[styles.comparison, layout.estimate].join(" ")}>
          <caption><strong>Six invented US App Store searches for the same photo cleaner.</strong> FrameNest 47 and RollSprout 28 are fictional competing apps. Set aside any search containing both a competitor name and a task or comparison.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Search phrase</th><th role="columnheader" scope="col">Group for this review</th><th role="columnheader" scope="col">What the wording tells you</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">remove duplicate photos</th><td role="cell"><span aria-hidden="true">Group for this review</span>Category</td><td role="cell"><span aria-hidden="true">What the wording tells you</span>The person names the problem</td></tr>
            <tr role="row"><th role="rowheader" scope="row">find double pictures on iphone</th><td role="cell"><span aria-hidden="true">Group for this review</span>Category</td><td role="cell"><span aria-hidden="true">What the wording tells you</span>The person wants to find copies</td></tr>
            <tr role="row"><th role="rowheader" scope="row">framenest 47</th><td role="cell"><span aria-hidden="true">Group for this review</span>Competitor</td><td role="cell"><span aria-hidden="true">What the wording tells you</span>The person names an app</td></tr>
            <tr role="row"><th role="rowheader" scope="row">rollsprout 28</th><td role="cell"><span aria-hidden="true">Group for this review</span>Competitor</td><td role="cell"><span aria-hidden="true">What the wording tells you</span>The person names another app</td></tr>
            <tr role="row"><th role="rowheader" scope="row">framenest 47 duplicate remover</th><td role="cell"><span aria-hidden="true">Group for this review</span>Mixed</td><td role="cell"><span aria-hidden="true">What the wording tells you</span>Both a name and a task appear</td></tr>
            <tr role="row"><th role="rowheader" scope="row">alternative to rollsprout 28</th><td role="cell"><span aria-hidden="true">Group for this review</span>Mixed</td><td role="cell"><span aria-hidden="true">What the wording tells you</span>A comparison is explicit</td></tr>
          </tbody>
        </table>
        <p>A search for “framenest 47” could come from someone trying to reinstall the app they like. “Alternative to rollsprout 28” is a better lead for a question about switching. Neither phrase tells you that the person paid for a replacement.</p>
        <p>There are two phrases in each pile. Those counts describe our six examples. They tell you nothing about search volume. The mixed pile is a way to review wording, separate from Apple’s campaign types.</p>
      </section>
      <section id="buyer-evidence">
        <h2>Change the buyer evidence and try again</h2>
        <p>Keep the six phrases, the page and the time available exactly as they are. Change only what you learned when you <a href="/blog/next-acquisition-channel/#trace-the-first-ten">traced the first sales</a>.</p>
        <table role="table" className={[styles.comparison, layout.estimate].join(" ")}>
          <caption><strong>First paid search theme to investigate for one US photo cleaner.</strong> Each row is a separate fictional version of the same two buyers’ history. The decision covers one week of review on one unchanged product page.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">What both paying customers reported</th><th role="columnheader" scope="col">First choice</th><th role="columnheader" scope="col">Question to take into the review</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">They searched for duplicate removal. Neither named a previous app.</th><td role="cell"><span aria-hidden="true">First choice</span>Category</td><td role="cell"><span aria-hidden="true">Question to take into the review</span>Does the preview answer the task they described?</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Both used FrameNest 47, searched for it by name and switched to us so they could inspect copies before deleting them.</th><td role="cell"><span aria-hidden="true">First choice</span>Competitor, starting with FrameNest 47</td><td role="cell"><span aria-hidden="true">Question to take into the review</span>Does our existing preview show the reason they switched?</td></tr>
            <tr role="row"><th role="rowheader" scope="row">They paid, but we have no account of their search or previous app.</th><td role="cell"><span aria-hidden="true">First choice</span>Wait</td><td role="cell"><span aria-hidden="true">Question to take into the review</span>What did they look for just before finding us?</td></tr>
          </tbody>
        </table>
        <p>In the second version, the specific name comes from people who actually switched. RollSprout 28 stays off the first shortlist. Two accounts are enough to explain why you picked a question. They can’t predict which group will bring you more paying customers.</p>
        <p>If the answers conflict, keep the disagreement in your notes. Ask what each person did immediately before opening your page. <a href="/blog/check-competitor-reviews-by-version/#check-the-version">A review of a rival app</a> can suggest what to ask about, but it can’t fill in your buyer’s history.</p>
      </section>
      <section id="first-payment">
        <h2>Know what a first payment would prove</h2>
        <p>Failing to see your own ad on your phone doesn’t tell you how many people it reached, and <a href="https://ads.apple.com/app-store/help/ad-groups/0021-modify-audience-settings" target="_blank" rel="noopener">Apple describes cases where an existing user sees an Open button</a>. If your goal is a first payment, check payment history separately because a new download doesn’t prove someone paid and <a href="https://ads.apple.com/app-store/best-practices/redownloads" target="_blank" rel="noopener">a redownload</a> can precede someone’s first payment.</p>
      </section>
      <section id="keyword-review">
        <h2>Ask your agent for a shortlist</h2>
        <p>Try this exercise before discussing bids. Replace the buyer notes with anonymous summaries if you have them. Leave a blank where you don’t know what someone searched for.</p>
        <PlanPrompt>{"Draft a private Apple Ads keyword review for one US iPhone photo cleaner.\nI have time to evaluate one theme this week. Keep the product page fixed.\nIt shows duplicate photos side by side before deletion. Goal: first payment.\nFrameNest 47 and RollSprout 28 are fictional competing apps.\n\nSort these six invented searches exactly once each:\nremove duplicate photos\nfind double pictures on iphone\nframenest 47\nrollsprout 28\nframenest 47 duplicate remover\nalternative to rollsprout 28\n\nUse category for a task alone, competitor for a name alone and a separate\nmixed pile for a name plus a task or comparison. Explain each choice.\nChoose one theme or wait in each independent case. Replace the prior\nevidence each time. Do not combine the cases.\nA. Both paying buyers searched for duplicate removal. No switch reported.\nB. Both used FrameNest 47, searched for it by name and switched to us\n   for the preview before deletion.\nC. Two payments confirmed. No search or switching history available.\n\nName the supporting evidence and one unanswered question per case.\nDo not infer search volume or payment from downloads. Use this text only.\nNo tools, account access, bids, budget changes, spending, contacting\npeople, publishing or launching campaigns. Reply here only."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_apple_keyword_group">Open Egbe Dashboard to review your first keyword group with your agent</a>
      </aside>
    </>
  );
}
