import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "choose-a-qr-poster-location-for-an-app";

export const posterLocation: Post = {
  slug,
  title: "Where should you put the first QR poster for your paid app?",
  description: "Compare a cooking class with a shopping center bulletin board. Pick a spot before printing, check the QR destination and learn when App Store data can be missing.",
  category: "Campaign testing",
  publishedAt: "2026-12-22",
  minutes: 6,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "One sign sits beside a grocery list in progress and the other beside the grocery entrance.",
  },
  sections: [
    ["compare-locations", "Compare locations"],
    ["check-each-link", "Check each link"],
    ["reporting-limits", "Reporting limits"],
    ["draft-the-poster", "Draft the poster"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>You sell an iPhone app that helps people check what’s in the pantry before they shop. You can try one poster this month. The shopping center has a steady stream of visitors. A cooking class has 12 students and a few minutes at the end when everyone writes a grocery list.</p>
        <p><strong>Start with the cooking class, next to the recipe handouts.</strong> That’s where someone holding a recipe might wonder, “Do I already have chickpeas?” If a phone can’t open your App Store page from that table, move the test to the shopping center.</p>
        <p>The app, venues and numbers here are fictional. You can make the choice below before paying for a print run.</p>
      <section id="compare-locations">
        <h2>Find the moment someone needs the app</h2>
        <p>If you’re still weighing posters against other ways to reach buyers, <a href="/blog/next-acquisition-channel/#compare-channels">compare the channels first</a>. Once you’ve chosen a poster, rule out any spot where you lack permission, people can’t open the page or you can’t repeat the test. Then look for the closest match to the task.</p>
        <table role="table" className={styles.comparison}>
          <caption>Two possible locations for a pantry app poster</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Check before printing</th><th role="columnheader" scope="col">Cooking class</th><th role="columnheader" scope="col">Shopping center</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Who controls this spot?</th><td role="cell"><span aria-hidden="true">Cooking class</span>The organizer has approved a tabletop sign beside the recipe cards.</td><td role="cell"><span aria-hidden="true">Shopping center</span>The manager has approved one notice on the board by the grocery entrance.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">What is the reader doing?</th><td role="cell"><span aria-hidden="true">Cooking class</span>Writing down ingredients for the same recipe they just cooked.</td><td role="cell"><span aria-hidden="true">Shopping center</span>Passing the board on the way to shop. Some have already made a list.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Can a phone open the listing?</th><td role="cell"><span aria-hidden="true">Cooking class</span>The App Store page opens over cellular at the handout table.</td><td role="cell"><span aria-hidden="true">Shopping center</span>It opens over cellular at the board.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Can you repeat it?</th><td role="cell"><span aria-hidden="true">Cooking class</span>Two Saturday classes end with the same ten-minute planning exercise.</td><td role="cell"><span aria-hidden="true">Shopping center</span>The same board space is available for the same ten minutes on two Saturdays.</td></tr>
          </tbody>
        </table>
        <p>The cooking class gives you two ten-minute windows. Even with 12 seats filled each time, 2 × 12 = 24 seat visits. Some people may come twice. You don’t know how many will look at the sign. Leave the shopping center’s audience size blank until you have a comparable count for the board itself.</p>
        <p><strong>Change one condition.</strong> Keep both approvals, schedules and activities fixed. This time the app page won’t load at the handout table on a visitor’s phone, even after a retry. The board still works. Pick the board. A visitor there could open the app page while deciding what to buy.</p>
        <p><strong>Pass on both.</strong> Now suppose the center also withdraws approval for commercial notices. The classroom still has no working connection. Leave the poster unprinted. Reconsider when you can demonstrate a working destination in the classroom or confirm another permitted spot.</p>
      </section>
      <section id="check-each-link">
        <h2>Give each spot its own link</h2>
        <p><a href="https://spreadcast.app/blog/app-promotion-ideas" target="_blank" rel="noopener">Spreadcast’s guide to promoting an app</a> suggests one campaign link per location. Keep a two-row record even if you only try one place. That way, if the class falls through, you won’t accidentally label a grocery entrance visit as a classroom visit.</p>
        <table role="table" className={styles.comparison}>
          <caption>Proposed campaign names for the two poster files</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Poster file</th><th role="columnheader" scope="col">Example campaign name</th><th role="columnheader" scope="col">Where this code belongs</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">recipe-table.pdf</th><td role="cell"><span aria-hidden="true">Example campaign name</span><code>PantryClass01</code></td><td role="cell"><span aria-hidden="true">Where this code belongs</span>Recipe handout table only</td></tr>
            <tr role="row"><th role="rowheader" scope="row">grocery-board.pdf</th><td role="cell"><span aria-hidden="true">Example campaign name</span><code>PantryBoard01</code></td><td role="cell"><span aria-hidden="true">Where this code belongs</span>Grocery entrance board only</td></tr>
          </tbody>
        </table>
        <p>These are proposed labels. Neither is a working link. For a live app, follow <a href="https://developer.apple.com/help/app-store-connect-analytics/acquisition/campaign-links" target="_blank" rel="noopener">Apple’s campaign link instructions</a>. In App Store Connect, choose the app, then Analytics, Acquisition and Campaigns. Use the campaign name for the selected spot and copy the full link Apple generates. If Campaigns is unavailable, check whether the app has received analytics data yet. Wait for a usable link before printing.</p>
        <p>Here’s the check to run on a digital proof.</p>
        <ol>
          <li>Encode the complete campaign link in the QR code. Keep the provider token (<code>pt</code>) the same for your account. The campaign token (<code>ct</code>) identifies the spot.</li>
          <li>Read the code from the proof on a second device. Compare the decoded URL with the original. For the class, look for <code>ct=PantryClass01</code>. For the board, expect <code>ct=PantryBoard01</code>. Check the app ID as well.</li>
          <li>At the proposed spot, open the destination on a visitor-style connection without staff Wi-Fi. Check that the right app and its price are visible. Record the check separately from the public test.</li>
          <li>Keep each link exclusive to its poster. If both files decode to the same campaign, or you’ve used the link in an email, fix that before trying to compare locations.</li>
        </ol>
        <p>A link can travel. A student might send a photo to a friend, so even a perfectly labeled link tells you which code someone used. It can’t prove where they stood.</p>
      </section>
      <section id="reporting-limits">
        <h2>What will you know afterward?</h2>
        <p>Apple can report product page views, downloads and sales associated with a campaign. A camera scan alone tells you none of those things. There are also two reporting limits worth writing on the back of your plan.</p>
        <ul>
          <li>Apple says a campaign appears after at least five individual users make first-time downloads through it. Four such users can leave the campaign missing from the dashboard.</li>
          <li>Each metric also needs to meet Apple’s minimum of five in the selected date range. If a number is missing, check the dates and leave it unknown. Two separate campaigns with three first-time downloaders each don’t clear the five-person threshold for either one.</li>
        </ul>
        <p>If you need to prove which location produced a paid order, <a href="/blog/marketing-stack-for-ai-agents/#check-one-order">check how you’d trace a payment to its source</a> before committing to the test. If the campaign report stays blank, you don’t have enough evidence to name a winner. Don’t print a second batch on the strength of scans.</p>
      </section>
      <section id="draft-the-poster">
        <h2>Draft the sign before you order it</h2>
        <p>A rough sign for this example could read <strong>“Already have chickpeas?”</strong> Under it, show the app finding a can of chickpeas on a pantry shelf list. Under the code, write <strong>“View the paid iPhone app on the App Store.”</strong> Use that screenshot only if the released app can show the lookup.</p>
        <p>Give your agent these two descriptions in Egbe and ask for a text mockup. You decide whether anything goes to print.</p>
        <PlanPrompt>{"Draft a location comparison and a short text mockup for one poster.\nUse only these fictional notes. My paid iPhone app lets someone\nlook up ingredients in a pantry list. Both venues allow this poster.\nBoth have a working cellular connection and two ten-minute Saturday\nslots. Twelve cooking students write grocery lists beside the recipe\ntable. At the other site, shoppers pass a board by a grocery entrance.\n\nPick one spot. Change only the classroom connection to unavailable.\nThen also remove permission for the board. Give a decision each time.\nUse PantryClass01 and PantryBoard01 as proposed campaign names.\nShow how to catch two codes that point to the same campaign.\nExplain what stays unknown if neither campaign appears.\nDraft a headline, one screenshot idea and a caption for a paid app.\nLeave the QR space empty. Do not access accounts, make links, contact\nvenues, print, place, spend, publish or launch. Return a draft only."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_qr_poster_draft">Open Egbe Dashboard to compare two spots and draft a poster</a>
      </aside>
    </>
  );
}
