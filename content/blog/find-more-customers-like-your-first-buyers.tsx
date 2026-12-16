import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "find-more-customers-like-your-first-buyers";

export const findCommunities: Post = {
  slug,
  title: "How to find communities where people have the same problem as your first buyers",
  description: "Use three buyer interviews to compare two photography communities. Check the questions people ask, what they’ve tried and how you can participate.",
  category: "Customer research",
  publishedAt: "2026-12-16",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "The camera display looks nearly black, but the saved photo shows stars.",
  },
  sections: [
    ["where-buyers-looked", "Where buyers looked"],
    ["search-by-problem", "Search by problem"],
    ["compare-communities", "Compare communities"],
    ["one-hour-check", "One-hour check"],
    ["challenge-your-choice", "Challenge your choice"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
      <section id="where-buyers-looked">
        <h2>Where did your buyers look for help before they paid?</h2>
        <p>Eight people bought your night photography guide. Six know you through a local camera club. When you ask three of them where they looked for help, two remember trying to focus on stars with a nearly black camera screen. The third wanted a dark place to shoot.</p>
        <p><strong>Look for the two photographers’ problem first.</strong> Someone asking how to find a dark location needs a map. Someone standing outside with a tripod and a blank screen could use your guide’s offline focusing checklist.</p>
        <p>The sales and interviews in this example are fictional. The questions and community rules below are public. Use these questions to practice checking for the same problem outside your own circle.</p>
      </section>
      <section id="search-by-problem">
        <h2>Turn the interview into a search</h2>
        <p>Ask each buyer to walk you through the last time the problem came up. What did they try first? Where did they look for help? What finally made them pay?</p>
        <table role="table" className={styles.comparison}>
          <caption>What three buyers tried before paying</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Interview summary</th><th role="columnheader" scope="col">Where the buyer looked</th><th role="columnheader" scope="col">Reason to buy</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">A hobbyist struggled to frame stars above a city skyline and tried focusing on a rooftop.</th><td role="cell"><span aria-hidden="true">Where the buyer looked</span>Photography Q&A sites</td><td role="cell"><span aria-hidden="true">Reason to buy</span>Needed a sequence to follow at the next shoot.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">A beginner could see stars in a finished exposure but barely any on the screen.</th><td role="cell"><span aria-hidden="true">Where the buyer looked</span>An astronomy forum</td><td role="cell"><span aria-hidden="true">Reason to buy</span>Wanted to check focus in the field without a laptop.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">A club member was planning a weekend trip.</th><td role="cell"><span aria-hidden="true">Where the buyer looked</span>A local dark-sky map</td><td role="cell"><span aria-hidden="true">Reason to buy</span>Wanted a short list of nearby locations.</td></tr>
          </tbody>
        </table>
        <p>Two of three interviews point to the same situation. Five buyers haven’t told you their stories. Treat the pair as a lead for your next hour of research. If the rest bought for the location list, change the search.</p>
        <p>Try these searches in a browser. Use the words a photographer would type in the field.</p>
        <blockquote><p style={{whiteSpace: "pre-wrap", overflowWrap: "anywhere", fontVariantNumeric: "tabular-nums"}}>{"site:photo.stackexchange.com stars \"live view\" focus\nsite:cloudynights.com/forums stars \"live view\" manual focus"}</p></blockquote>
        <p>Open the original questions. A reply that repeats the question adds no new evidence. Two threads by the same person about one night out still count as one incident.</p>
      </section>
      <section id="compare-communities">
        <h2>Compare the two communities</h2>
        <p><strong>Photography Stack Exchange.</strong> In <a href="https://photo.stackexchange.com/questions/137013/how-to-manually-focus-onto-stars-in-live-view" target="_blank" rel="noopener">September 2025</a>, a photographer could see stars by eye and tried using a distant building to focus when the display showed too little. In <a href="https://photo.stackexchange.com/questions/116680/why-do-the-stars-look-so-blurry-how-can-i-improve-the-focus" target="_blank" rel="noopener">April 2020</a>, another photographer tried changing exposure time and still got blurry stars. Only the first explicitly describes our blank-screen problem.</p>
        <p><strong>Cloudy Nights.</strong> In <a href="https://www.cloudynights.com/forums/topic/963343-canon-r7-exposure-sim-issues/" target="_blank" rel="noopener">April 2025</a>, a photographer saw an almost black preview but got an overexposed image. In <a href="https://www.cloudynights.com/forums/topic/550367-how-to-focus-stars-using-live-view/" target="_blank" rel="noopener">September 2016</a>, a photographer could already see the star and was trying to judge focus as its color changed. A checklist that starts with finding a visible star would be less useful to the second person.</p>
        <p>Each site has one close match and one related question in this small selection. The examples establish that the problem exists. They tell you little about how often it comes up today, where the readers live or what they’d pay. Use the rules to break the tie.</p>
        <table role="table" className={styles.comparison}>
          <caption>Participation rules by community</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Community</th><th role="columnheader" scope="col">How you could help</th><th role="columnheader" scope="col">When to pass</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">Photography Stack Exchange</th><td role="cell"><span aria-hidden="true">How you could help</span>Write a complete answer from your own experience explaining how you distinguished a dark preview from a dark photo. <a href="https://photo.stackexchange.com/help/promotion" target="_blank" rel="noopener">Disclose your connection</a> if you mention your guide. The site also requires <a href="https://photo.stackexchange.com/help/gen-ai-policy" target="_blank" rel="noopener">attribution for AI-generated content</a>.</td><td role="cell"><span aria-hidden="true">When to pass</span>Skip an answered question if all you can add is a sales link.</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Cloudy Nights</th><td role="cell"><span aria-hidden="true">How you could help</span>Compare your own camera’s preview and saved frame in an objective, nonpromotional discussion. The <a href="https://www.cloudynights.com/terms/" target="_blank" rel="noopener">vendor rules</a> require administrator approval for vendor status and direct product announcements to a designated forum.</td><td role="cell"><span aria-hidden="true">When to pass</span>An ordinary help thread is the wrong place to announce your paid guide. Vendors may not solicit business in private messages.</td></tr>
          </tbody>
        </table>
      </section>
      <section id="one-hour-check">
        <h2>Spend one hour checking for current demand</h2>
        <p>Start with Photography Stack Exchange. The first example closely matches the city photographer’s workaround, and you can evaluate a specific question against an existing answer. You don’t need to pitch the guide.</p>
        <ol>
          <li><strong>First 20 minutes.</strong> Look for distinct questions from the past 90 days. Count only cases where someone could see stars by eye or in a saved image but struggled to see them on the camera display.</li>
          <li><strong>Next 25 minutes.</strong> Read the replies. Record the date, link, attempted fix and detail that remains unanswered. Ignore vote totals. Keep personal details out of your notes.</li>
          <li><strong>Last 15 minutes.</strong> If at least two separate incidents match and one still needs an answer you can demonstrate, prepare a comparison of the preview and the saved shot using your own photos. Otherwise, try the same check on Cloudy Nights before investing in a tutorial.</li>
        </ol>
        <p>That two-incident threshold is a way to ration one hour. If the archive is unavailable, mark the check incomplete. If both communities come up empty, ask another buyer where they looked before spending more time on either one.</p>
      </section>
      <section id="challenge-your-choice">
        <h2>Ask your agent to challenge your choice</h2>
        <p>In <a href="/blog/market-research-for-founders/#questions">Market Research</a>, open “Who should I sell to first?” and look for <strong>Communities analysis</strong>. Use Egbe’s <a href="https://docs.egbe.ai/reference/capabilities/#market-and-acquisition" target="_blank" rel="noopener">Market and acquisition playbook</a> to compare your notes. Check <a href="https://docs.egbe.ai/reference/access-and-costs/" target="_blank" rel="noopener">access and costs</a> before requesting fresh research.</p>
        <PlanPrompt>{"Draft a one-hour plan to check one community for [specific problem].\nUse only these anonymous interview summaries [notes], public question\nsummaries with dates and links [examples], and participation rules for\nthe two communities [rules and links]. No external calls.\n\nCount independent incidents. Separate an exact match from a related\nproblem. For each community, give one way I could help and one reason\nto pass. Flag old evidence, missing permissions and unsupported claims\nabout geography or willingness to pay. Choose one community to check\nfirst, a time window and a stopping rule. Say what would change the pick.\nDo not collect profiles, write public replies, contact anyone, spend,\npost or launch anything. Stop at a private draft."}</PlanPrompt>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_communities_compare">Open Egbe Dashboard to compare two communities</a>
      </aside>
    </>
  );
}
