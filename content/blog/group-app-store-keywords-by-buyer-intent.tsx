import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "group-app-store-keywords-by-buyer-intent";

export const storeKeywords: Post = {
  slug,
  title: "How to group App Store keywords by buyer intent",
  description: "Decide when two searches belong on one App Store page. Map four meal planning queries to the first screenshot a buyer needs and check which keywords you can use.",
  category: "App marketing",
  publishedAt: "2026-12-23",
  minutes: 6,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Two grocery searches share a checklist while the weekly plan opens on a calendar.",
  },
  sections: [
    ["buyer-intent", "Buyer intent"],
    ["try-one-screenshot", "Try one screenshot"],
    ["available-keywords", "Available keywords"],
    ["map-the-searches", "Map the searches"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>Someone searching for a grocery list wants to see what’s left to buy. Someone planning a week of dinners wants to see what’s for Thursday. Your iPhone app does both. Should those searches lead to the same App Store page?</p>
        <p><strong>Keep the weekly menu on your default page. Draft one custom page for the grocery list if your opening screenshot hides it.</strong> Put “grocery list” and “shopping list” together when both mean checking off food in the store. A second name for the same task gives you very little reason to maintain another set of screenshots.</p>
        <p>Here’s a way to make that decision before you open App Store Connect.</p>
      <section id="buyer-intent">
        <h2>Write down what the buyer needs to see first</h2>
        <p>Start with the exact words people use. If you have a few paying customers, <a href="/blog/market-research-for-founders/#segment-after-sales">check which task gave them a reason to buy</a>. For unfamiliar wording, <a href="/blog/find-more-customers-like-your-first-buyers/#search-by-problem">look for the problem in context</a>. A shopping list for school supplies might have very little to do with dinner.</p>
        <p>For each phrase, finish the sentence “I’d know this app could help me if I saw…” Then name a screen in the released app that could finish it. If two phrases lead to the same action on the same screen, keep them together.</p>
        <p>Take a fictional US meal planner. It lets people put dinners on a calendar and combine ingredients into a checklist. Its default page leads with a weekly calendar. The grocery list first appears in screenshot four. The app can’t scan a barcode.</p>
        <table role="table" className={styles.comparison}>
          <caption>Four searches for a fictional meal planner in the US App Store</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Example search</th><th role="columnheader" scope="col">What the buyer wants to do</th><th role="columnheader" scope="col">First screenshot that would show it</th><th role="columnheader" scope="col">Page decision</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">grocery list</th><td role="cell"><span aria-hidden="true">What the buyer wants to do</span>Check off ingredients in the store</td><td role="cell"><span aria-hidden="true">First screenshot that would show it</span>A combined list with milk checked and rice still open</td><td role="cell"><span aria-hidden="true">Page decision</span>Grocery list custom page</td></tr>
            <tr role="row"><th role="rowheader" scope="row">shopping list</th><td role="cell"><span aria-hidden="true">What the buyer wants to do</span>In this example, check off food while shopping</td><td role="cell"><span aria-hidden="true">First screenshot that would show it</span>The same milk and rice checklist</td><td role="cell"><span aria-hidden="true">Page decision</span>Same grocery list page</td></tr>
            <tr role="row"><th role="rowheader" scope="row">weekly meal planner</th><td role="cell"><span aria-hidden="true">What the buyer wants to do</span>See which nights still need dinner</td><td role="cell"><span aria-hidden="true">First screenshot that would show it</span>A week of meals with Thursday open</td><td role="cell"><span aria-hidden="true">Page decision</span>Keep the default page</td></tr>
            <tr role="row"><th role="rowheader" scope="row">barcode grocery scanner</th><td role="cell"><span aria-hidden="true">What the buyer wants to do</span>Add groceries by scanning the package</td><td role="cell"><span aria-hidden="true">First screenshot that would show it</span>No such screen in the released app</td><td role="cell"><span aria-hidden="true">Page decision</span>Exclude the phrase</td></tr>
          </tbody>
        </table>
        <p>Those are sample searches, not a report of what people typed. The page decision is a draft. You still need to check which keywords Apple makes available for your app.</p>
      </section>
      <section id="try-one-screenshot">
        <h2>Try the same first screenshot twice</h2>
        <p>Cover the captions on the default page. Can you point to the missing dinner on Thursday? Can you point to the groceries still left to buy?</p>
        <p>Our example calendar answers the first question. To answer the second, the buyer has to scroll to the fourth image. That’s the reason to try a different opening image. A new headline above the same calendar would still leave the shopper looking for the list.</p>
        <p>Here’s the smallest useful difference between the two pages.</p>
        <ul>
          <li><strong>Default page.</strong> Open with the weekly calendar. Show how to fill Thursday with a recipe. Then show how the ingredients get onto the list.</li>
          <li><strong>Grocery list page.</strong> Open with ingredients from two dinners combined into one list. Show someone checking off milk. Then show which recipes called for it.</li>
        </ul>
        <p>Use screenshots from features you can demonstrate. If the released app has no way to trace an ingredient back to its recipes, leave that last step out.</p>
        <p><strong>When one page is enough.</strong> Suppose the first screen already shows the week next to a short grocery checklist. At actual phone size, a reader can identify Thursday’s empty slot and the unchecked rice without zooming. Keep one page. If the list shrinks to an unreadable strip, the same screenshot no longer passes both checks.</p>
      </section>
      <section id="available-keywords">
        <h2>Check the keywords you can actually assign</h2>
        <p>A <a href="https://www.reddit.com/r/appmarketing/comments/1y1zre2/custom_product_pages_with_keywords_how_would_you/" target="_blank" rel="noopener">developer weighing a small keyword list</a> asked how far to split it. There are two separate decisions here. You can group any phrases on paper. Apple limits what you can assign to a custom product page.</p>
        <p><a href="https://developer.apple.com/help/app-store-connect/create-custom-product-pages/configure-multiple-product-page-versions/" target="_blank" rel="noopener">Apple’s App Store Connect instructions</a> give you a way to check the proposal.</p>
        <ol>
          <li><strong>Check app availability.</strong> To create a custom product page, your app needs Ready for Distribution status in at least one country or region. For this example, also confirm that the app is available in the US. Apple lists custom product pages for iOS 15 and iPadOS 15 or later.</li>
          <li><strong>Check the approved version.</strong> Look at the keywords offered for the custom page in your English (US) localization. Apple draws them from your latest approved app version. A phrase in a customer note or a pending update doesn’t make it selectable. Check each localization separately.</li>
          <li><strong>Map only what’s available.</strong> If the relevant grocery terms are available but the shopping synonym is missing, keep the synonym in the research column. Leave it unassigned. If none of the relevant terms are available, pause the search plan for that page. Don’t borrow an unrelated keyword just to fill the gap.</li>
          <li><strong>Check the page itself.</strong> Apple generates a URL when a custom page is created. For search, the page needs assigned keywords, approval and visible status. A URL alone won’t establish any of those conditions.</li>
        </ol>
        <p><a href="https://developer.apple.com/app-store/custom-product-pages/" target="_blank" rel="noopener">Apple recommends a unique keyword combination for each page</a>. In this example, keep the grocery combination on one custom page. Leave the menu searches with the default experience. The names of our sample searches don’t guarantee an exact match or a position in results.</p>
      </section>
      <section id="map-the-searches">
        <h2>Hand your agent the map</h2>
        <p>You can do this review in Egbe with a few lines of text. Keep the buyer’s words in one column and the available keywords in another. That way a missing term stays visible without turning into a promise about what the store will show.</p>
        <PlanPrompt>{"Draft a US English App Store page map using only these fictional notes.\nThe released meal planner has a dinner calendar and a combined grocery\nchecklist. There is no barcode scanner. The default first screenshot\nshows the calendar. The checklist is fourth.\nExample searches — grocery list, shopping list, weekly meal planner,\nbarcode grocery scanner. The first two mean checking off food here.\n\nFor each search, show the buyer's task, the first screenshot that\nproves it, the proposed page and the evidence still needed.\nKeep synonyms together. Drop any promise the app cannot demonstrate.\nNow assume the grocery terms are available in the latest approved\nversion but the shopping synonym is absent. Separate what we can\nassign from what we would keep for research. Treat page approval\nand visibility as unknown. Do not promise placement.\n\nRepeat the decision if one readable first screenshot already shows\nboth a missing dinner and an unchecked ingredient.\nReturn a private draft only. Do not access the store, change metadata,\ncontact anyone, spend, submit, publish or launch."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_app_store_page_map">Open Egbe Dashboard to map searches to product pages</a>
      </aside>
    </>
  );
}
