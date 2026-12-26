import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "google-ads-conversion-actions-for-purchase-bidding";

export const purchaseGoals: Post = {
  slug,
  title: "Which Google Ads conversion actions should count toward purchase bidding?",
  description: "Check whether a checkout marked Secondary still affects Google Ads bidding. Compare two campaign goals against the same two paid orders.",
  category: "Google Ads",
  publishedAt: "2026-12-26",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Only Web purchase appears in A. Both Web purchase and Begin checkout appear in B. Both have two paid orders.",
  },
  sections: [
    ["selected-goals", "Selected goals"],
    ["compare-drafts", "Compare drafts"],
    ["when-to-wait", "When to wait"],
    ["check-a-draft", "Check a draft"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>You sell a drawing app through your website. Your first two customers have paid. You’re reviewing a Google Search campaign draft, and the person who prepared it marked <strong>Begin checkout</strong> as <strong>Secondary</strong>. Can you be sure the campaign will bid only for purchases?</p>
        <p><strong>Check which goal the campaign uses.</strong> If the only selected goal is Purchases and its only primary action is a verified web purchase, the draft matches your objective. If the campaign uses a custom goal that includes Begin checkout, Google Ads will use that action for bidding too. The Secondary label can stay exactly the same.</p>
        <p>For a draft meant to bid only on completed web purchases, keep the first version. Here’s how to tell the two apart from a short written summary.</p>
      <section id="selected-goals">
        <h2>Read the goal and its actions together</h2>
        <p>A <a href="https://www.reddit.com/r/PPC/comments/1xe5zk8/changing_live_conversions_to_secondary_conversions/" target="_blank" rel="noopener">practitioner asked whether changing cart and checkout actions to Secondary would be enough</a>. To answer that question for one campaign, you need two pieces of information.</p>
        <ol>
          <li><strong>Which goal does this campaign use for bidding?</strong> A campaign can use the account’s default goals or a selection specific to that campaign. Look for the actual selection in the draft. A list of every goal available in the account won’t tell you which ones apply.</li>
          <li><strong>Which conversion actions belong to that goal?</strong> An action is something the site records, such as a checkout starting or an order being paid. A goal groups actions. Look at the members even if the goal has a reassuring name like “Web sales.”</li>
        </ol>
        <p>We checked <a href="https://support.google.com/google-ads/answer/10995103?hl=en" target="_blank" rel="noopener">Google’s guide to conversion goals</a> and <a href="https://support.google.com/google-ads/answer/11461796?hl=en" target="_blank" rel="noopener">its rules for primary and secondary actions</a> on December 17, 2026.</p>
        <p>With a selected <strong>standard goal</strong>, Google Ads uses its primary actions for bidding. Secondary actions are normally available for observation in the All conversions column. With a selected <strong>custom goal</strong>, Google Ads uses every action included in that goal for bidding, even one labeled Secondary.</p>
      </section>
      <section id="compare-drafts">
        <h2>Compare the same three actions in two drafts</h2>
        <p>Imagine your US site recorded 12 cart additions, five checkout starts and two purchase events before the campaign. You’ve matched each purchase to a different paid order. These figures are fictional. They describe the site records you’re using to review a proposed setup.</p>
        <p>Assume both drafts use conversion-based Smart Bidding. Each uses just one goal, and the action labels stay the same.</p>
        <ul>
          <li><strong>Draft A</strong> uses the standard Purchases goal. Its only action is Web purchase, marked Primary. The cart and checkout actions belong to other standard goals that this campaign doesn’t use.</li>
          <li><strong>Draft B</strong> uses a custom goal called Web sales. It contains Web purchase and Begin checkout. Add to cart is outside it.</li>
        </ul>
        <table role="table" className={styles.comparison}>
          <caption>Three website actions under standard and custom goals</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Website action and label</th><th role="columnheader" scope="col">Recorded events</th><th role="columnheader" scope="col">A · Used for bidding?</th><th role="columnheader" scope="col">B · Used for bidding?</th><th role="columnheader" scope="col">Evidence of payment?</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Add to cart · Secondary</th><td role="cell"><span aria-hidden="true">Recorded events</span>12</td><td role="cell"><span aria-hidden="true">A · Used for bidding?</span>No</td><td role="cell"><span aria-hidden="true">B · Used for bidding?</span>No</td><td role="cell"><span aria-hidden="true">Evidence of payment?</span>No</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Begin checkout · Secondary</th><td role="cell"><span aria-hidden="true">Recorded events</span>5</td><td role="cell"><span aria-hidden="true">A · Used for bidding?</span>No</td><td role="cell"><span aria-hidden="true">B · Used for bidding?</span>Yes</td><td role="cell"><span aria-hidden="true">Evidence of payment?</span>No</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Web purchase · Primary</th><td role="cell"><span aria-hidden="true">Recorded events</span>2</td><td role="cell"><span aria-hidden="true">A · Used for bidding?</span>Yes</td><td role="cell"><span aria-hidden="true">B · Used for bidding?</span>Yes</td><td role="cell"><span aria-hidden="true">Evidence of payment?</span>Yes, both matched to paid orders</td></tr>
          </tbody>
        </table>
        <p>Cover the goal names and read the checkout row. The count stays at five and the label stays Secondary. The only thing that changes is whether checkout belongs to the custom goal selected for bidding.</p>
        <p><strong>Both drafts have the same two confirmed payments.</strong> Starting checkout doesn’t establish that money changed hands. One person can trigger several events. The counts don’t tell you how many distinct people visited or which orders a future ad might bring in.</p>
      </section>
      <section id="when-to-wait">
        <h2>What if someone says the custom goal is already there?</h2>
        <p>Suppose a teammate finds Web sales in the account. That alone leaves the question open. <a href="https://support.google.com/google-ads/answer/10993988?hl=en" target="_blank" rel="noopener">Google’s instructions for managing goals</a> tie the exception to a custom goal the campaign actually uses.</p>
        <table role="table" className={styles.comparison}>
          <caption>When to keep a purchase-only draft and when to wait</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">What the draft tells you</th><th role="columnheader" scope="col">Decision for purchase-only bidding</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Web sales exists, but the campaign uses only Draft A’s Purchases goal.</th><td role="cell"><span aria-hidden="true">Decision for purchase-only bidding</span>Keep A. The unused custom goal doesn’t bring checkout into this campaign’s bidding.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">The campaign uses Web sales, with both actions in Draft B.</th><td role="cell"><span aria-hidden="true">Decision for purchase-only bidding</span>Hold B. Ask for a revised draft with only the verified purchase action eligible for bidding.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">The summary shows action labels but omits the campaign’s selected goals or their members.</th><td role="cell"><span aria-hidden="true">Decision for purchase-only bidding</span>Leave the bidding decision open. Get the missing selection and membership details before launch.</td></tr>
          </tbody>
        </table>
        <p>There’s one more reason to hold the draft. If you have two receipts but can’t verify that the site sends the corresponding purchase events to the intended Google Ads action, you know you made two sales. You still don’t know whether the bidding setup receives the right signal.</p>
        <p><a href="/blog/marketing-stack-for-ai-agents/#reconcile-payments">Check the orders against the recorded events</a> and flag any missing or repeated purchase. Keep the campaign on hold until you can trace the action to the confirmed payment. Once that’s clear, <a href="/blog/ai-agent-google-ads/#loss-limit">work out your spending limit separately</a>. These two orders can’t predict the auction result.</p>
      </section>
      <section id="check-a-draft">
        <h2>Check a draft without sharing account access</h2>
        <p>Copy the summary below and replace the labels and counts with your own. Leave out customer details, order numbers and account identifiers. If you don’t know which goal is selected, write “unknown.”</p>
        <PlanPrompt>{"Review two fictional US Search campaign drafts in this chat.\nThe objective is bidding only on paid web orders. Each draft uses\nconversion-based Smart Bidding and only the goal listed for it.\n\nSite records before launch\nAdd to cart, Secondary, 12 events\nBegin checkout, Secondary, 5 events\nWeb purchase, Primary, 2 events matched to two paid orders\n\nA uses standard Purchases with Web purchase only.\nB uses custom Web sales with Web purchase and Begin checkout.\nFor this exercise, a selected standard goal uses its primary actions.\nA selected custom goal uses every action it includes.\n\nMake one row per action. Show whether each draft uses it for bidding\nand whether it confirms a payment. Explain which draft matches the\nobjective. Keep confirmed orders separate from event counts.\nWhat if Web sales merely exists in the account? What if the selected\ngoal is unknown or purchase event delivery is unverified?\n\nUse only this summary. Do not infer visitor counts or predict auctions.\nDo not sign in, access accounts, change settings, contact anyone,\nspend, publish or launch. Return a private draft only."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_purchase_goal_review">Open Egbe Dashboard to review a campaign’s goal and action table</a>
      </aside>
    </>
  );
}
