import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "compare-cross-promotion-partners";

export const newsletterSwap: Post = {
  slug,
  title: "How to compare two cross-promotion partners",
  description: "Choose between two newsletter swaps by calculating how many subscribers you might add to your reach. Find the overlap that changes your pick and when to pass.",
  category: "Customer acquisition",
  publishedAt: "2026-12-22",
  minutes: 6,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Photography ranges from 3,500 to 6,000 and stargazing from 4,800 to 5,400, above the 4,500 minimum.",
  },
  sections: [
    ["what-you-trade", "What you trade"],
    ["count-new-readers", "Count new readers"],
    ["tie-point", "Tie point"],
    ["when-to-pass", "When to pass"],
    ["compare-the-offers", "Compare the offers"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>You run a night photography app. Your newsletter has 8,000 active US subscribers and room for one recommendation next month. A photography newsletter with 10,000 subscribers offers a swap. So does a stargazing newsletter with 6,000. Which one gets the spot?</p>
        <p><strong>Take the smaller newsletter if you need at least 4,500 potential new readers and the overlap estimates below hold.</strong> In the least favorable case, it still has 4,800 subscribers outside your list. The larger one could have as few as 3,500. If you have only the two list sizes, hold the spot.</p>
        <p>Here’s how to make that decision with a pencil. The publications, counts and cutoff in this example are fictional.</p>
      <section id="what-you-trade">
        <h2>Check what each side would recommend</h2>
        <p>In a <a href="https://inboxreads.co/blog/how-to-find-cross-promotion" target="_blank" rel="noopener">newsletter swap</a>, each publisher includes a mention and link to the other publication. In this example, both sides offer one short recommendation in the first half of a regular issue, with a clear note that they’re exchanging mentions. No money changes hands. You give up a space you could use for your own tutorial. If a publisher asks for money instead, <a href="/blog/newsletter-sponsorship-calculator/">work out your maximum sponsorship price</a>.</p>
        <p>For the photography newsletter, you could offer a guide to focusing a camera in the dark. For the stargazing newsletter, you could offer a checklist for photographing a meteor shower. What would your own readers get in return? A camera settings guide from the first partner or a calendar of dark nights from the second.</p>
        <p><a href="https://www.adjust.com/resources/guides/mobile-app-marketing" target="_blank" rel="noopener">Adjust’s guide to app partnerships</a> suggests looking for a benefit to both audiences. Apply that idea to the newsletters. If the stargazing publication covers telescope hardware and its readers rarely use cameras, check <a href="/blog/find-more-customers-like-your-first-buyers/#search-by-problem">where people with your buyers’ problem look for help</a> before counting that list as a fit.</p>
        <p>For the calculation, assume either recommendation would be equally useful, take the same effort and go to the full eligible list. We’re comparing the newsletters. The number of people using either app is a separate question.</p>
      </section>
      <section id="count-new-readers">
        <h2>Count the subscribers you don’t already have</h2>
        <p>Use active US subscribers as of the same date, with the same definition of active across all three lists. Count each subscriber once within a list. A person already on yours adds no new address to the audience you could reach.</p>
        <p><strong>Overlap share = subscribers on both lists ÷ subscribers on the partner’s list.</strong></p>
        <p><strong>Potential new audience = partner’s active subscribers × (1 − overlap share).</strong></p>
        <p>Take care with the denominator. If you and the photography newsletter share 4,000 subscribers, that’s 50% of your 8,000 but only 40% of its 10,000. Using 50% in the formula would undercount the potential new audience by 1,000.</p>
        <table role="table" className={styles.comparison}>
          <caption>Count distinct active US subscribers on the same date, using the same definition of active for all three lists. At the highest assumed overlap, require at least 4,500 outside your list. New signups are unknown.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Partner</th><th role="columnheader" scope="col">Assumed share already on your list</th><th role="columnheader" scope="col">Fewest outside your list</th><th role="columnheader" scope="col">Most outside your list</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Photography, 10,000</th><td role="cell"><span aria-hidden="true">Assumed share already on your list</span>40% to 65%</td><td role="cell"><span aria-hidden="true">Fewest outside your list</span>10,000 × 0.35 = 3,500</td><td role="cell"><span aria-hidden="true">Most outside your list</span>10,000 × 0.60 = 6,000</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Stargazing, 6,000</th><td role="cell"><span aria-hidden="true">Assumed share already on your list</span>10% to 20%</td><td role="cell"><span aria-hidden="true">Fewest outside your list</span>6,000 × 0.80 = 4,800</td><td role="cell"><span aria-hidden="true">Most outside your list</span>6,000 × 0.90 = 5,400</td></tr>
          </tbody>
        </table>
        <p>The highest overlap gives the lowest count. The stargazing newsletter clears your 4,500 minimum by 300 even at 20% overlap. Photography has more upside, but it can miss your minimum by 1,000.</p>
        <p>Those are possible addresses outside your list. Some may already know your app. Others may never see the mention. You can’t read opens, visits or signups from this table.</p>
      </section>
      <section id="tie-point">
        <h2>Find the point where your pick changes</h2>
        <p>Suppose the stargazing publisher can substantiate 15% overlap. That leaves 6,000 × 0.85 = 5,100 potential new readers. How much overlap can the photography list have before it loses its size advantage?</p>
        <p><strong>Tie point = 1 − 5,100 ÷ 10,000 = 49%.</strong></p>
        <p>At 48% overlap, photography offers 5,200. At 50%, it offers 5,000. If the two lists tie at 5,100, choose the guide you’d be happier to recommend to your own readers.</p>
        <p>If stargazing can only narrow its estimate to 10% through 20%, check both ends.</p>
        <table role="table" className={styles.comparison}>
          <caption>When the two newsletters reach the same number of potential new readers</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Stargazing overlap</th><th role="columnheader" scope="col">Outside your list</th><th role="columnheader" scope="col">Photography ties at</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">10%</th><td role="cell"><span aria-hidden="true">Outside your list</span>5,400</td><td role="cell"><span aria-hidden="true">Photography ties at</span>1 − 5,400 ÷ 10,000 = 46%</td></tr>
            <tr role="row"><th role="rowheader" scope="row">20%</th><td role="cell"><span aria-hidden="true">Outside your list</span>4,800</td><td role="cell"><span aria-hidden="true">Photography ties at</span>1 − 4,800 ÷ 10,000 = 52%</td></tr>
          </tbody>
        </table>
        <p>Below 46%, photography wins across that whole range. Above 52%, stargazing wins. At either boundary a tie is possible. In between, the answer depends on both shares. That’s why the smaller newsletter is the safer pick for the minimum you set, even though it won’t always put you in front of the larger new audience.</p>
      </section>
      <section id="when-to-pass">
        <h2>When to leave the slot open</h2>
        <p>First, check where the estimates came from. <a href="https://help.tryletterhead.com/developers/guides/retrieve-newsletter-audience-overlap-data-via-api/" target="_blank" rel="noopener">Letterhead’s overlap guide</a> describes shared active subscribers and list totals for newsletters in a portfolio. Independent publishers may have no joint report. Even an accurate worldwide count won’t settle a US-only comparison.</p>
        <p>Use existing aggregate counts for the same audience and date. Keep subscriber lists private. If the ranges above are just guesses, try the widest possible overlap. Up to 8,000 of the photography list’s 10,000 could already be on yours. All 6,000 stargazing subscribers could be. That leaves minimums of 2,000 and zero. Neither clears 4,500. <strong>Pass on both until you have better evidence.</strong></p>
        <p>Second, check how you’d tell what happened. Suppose the partner can give you a delivery count for the issue, but it reuses the same link on social media and reports only combined clicks. You couldn’t tell which visits came from the exchange. Hold the swap until you can get a count for the issue and a link used only in its recommendation, with separate click totals for an agreed window such as seven days. Even then, you’ll know which link drew clicks, not how many people read the paragraph.</p>
      </section>
      <section id="compare-the-offers">
        <h2>Ask your agent to challenge the choice</h2>
        <p>Use this example in your Egbe workspace. Compare the reply with the table before substituting your own aggregate figures.</p>
        <PlanPrompt>{"Draft a private comparison of two newsletter swaps for a night\nphotography app. Use only these fictional figures. The lists count\nactive US subscribers on the same day. Mine has 8,000. I can give\nup one slot. Both offers have equal fit, placement and effort.\nI need at least 4,500 potential readers outside my list even at\nthe highest plausible overlap.\n\nPhotography has 10,000 subscribers and 40% to 65% overlap.\nStargazing has 6,000 and 10% to 20% overlap.\nEach percentage uses the partner's list as its denominator.\n\nShow the low and high counts for each partner. Find the photography\ntie point at 10%, 15% and 20% stargazing overlap. Pick one or pass.\nRepeat with no overlap evidence. What if the newsletter and social\npost share one link and only combined clicks are available?\nName the missing evidence. Do not predict signups, request lists,\ncontact partners, connect services, spend, publish or launch.\nStop after the comparison."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_compare_newsletter_swaps">Open Egbe Dashboard to compare two newsletter swaps</a>
      </aside>
    </>
  );
}
