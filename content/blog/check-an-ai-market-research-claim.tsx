import type { Post } from "../../lib/blog";
import { dashboardUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";
import styles from "./comparison.module.css";

const slug = "check-an-ai-market-research-claim";

export const researchClaim: Post = {
  slug,
  title: "How to check an AI market research claim before choosing an audience",
  description: "Check the sample behind a percentage in an AI research brief. See when 12 out of 40 supports a claim and what you need to say anything about US buyers.",
  category: "Market Research",
  publishedAt: "2026-12-29",
  minutes: 5,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "In a fictional March survey, 12 of 40 people across all countries paid. In the US group, 2 of 10 paid.",
  },
  sections: [
    ["survey-claim", "Survey claim"],
    ["same-people", "Same people"],
    ["claim-review", "Claim review"],
  ],
  Content: Article,
};

function Article() {
  return (
    <>
        <p>“30% of US home cooks paid for a meal planner.” If that line in an AI research brief is the reason you’re about to spend your next five interviews on one audience, open the source first. Find the people who paid and the people they were counted against. Can you point to the US group in <strong>both</strong> counts?</p>
        <p>If you can’t, cross out the US claim. Now try to explain why those five interviews should go to that group. If the argument falls apart, leave the slots open while you check the evidence.</p>
      <section id="survey-claim">
        <h2>How a correct percentage picked the wrong audience</h2>
        <p>Imagine you’ve sold your first few subscriptions to a meal planning app. Your agent suggests interviewing US home cooks who plan a week of dinners at a time. It cites a survey of weekly meal planners.</p>
        <p>Here’s the entire result in our fictional report. Of 40 home cooks surveyed across several countries, 12 said they paid for a meal planning app in March 2026. Each person answered once. The report includes people in the US.</p>
        <p>You can reproduce the agent’s number. Divide 12 by 40 and you get 30%. You still can’t tell whether a single US participant paid. All 12 could live elsewhere.</p>
        <table role="table" className={styles.comparison}>
          <caption><strong>What the survey supports.</strong> Fictional March 2026 survey of weekly meal planners. Count each respondent once. A payer reported paying for any meal planning app that month.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Claim to check</th><th role="columnheader" scope="col">Survey sample and payers</th><th role="columnheader" scope="col">Decision for the research brief</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">30% of respondents paid</th><td role="cell"><span aria-hidden="true">Survey sample and payers</span>All countries, 12 payers among 40 respondents</td><td role="cell"><span aria-hidden="true">Decision for the research brief</span>Keep 30% for this sample</td></tr>
            <tr role="row"><th role="rowheader" scope="row">30% of US respondents paid</th><td role="cell"><span aria-hidden="true">Survey sample and payers</span>US counts missing. Only 12 of 40 worldwide reported payment</td><td role="cell"><span aria-hidden="true">Decision for the research brief</span>Remove the US percentage</td></tr>
            <tr role="row"><th role="rowheader" scope="row">30% of US respondents paid</th><td role="cell"><span aria-hidden="true">Survey sample and payers</span>10 US respondents identified, US payers still unknown</td><td role="cell"><span aria-hidden="true">Decision for the research brief</span>Leave the rate blank until payment answers can be matched to the US group</td></tr>
          </tbody>
        </table>
        <p>Finding the ten US respondents solves only half the problem. Using all 12 payers would give you 120%. Assigning three of the 12 to the US because a quarter of respondents live there would quietly assume the very rate you’re trying to check.</p>
      </section>
      <section id="same-people">
        <h2>Rebuild the number from the same people</h2>
        <p>Suppose the survey author supplies a breakdown by country. Each payment answer now belongs to a respondent in a known country. You can check the calculation without seeing any names.</p>
        <table role="table" className={styles.comparison}>
          <caption><strong>Revised fictional survey, March 2026.</strong> Each weekly meal planner appears once, grouped by residence. The share is respondents who reported paying for any meal planning app in March divided by everyone in that row.</caption>
          <thead role="rowgroup"><tr role="row"><th role="columnheader" scope="col">Residence</th><th role="columnheader" scope="col">Respondents who paid</th><th role="columnheader" scope="col">All respondents</th><th role="columnheader" scope="col">Share who paid</th></tr></thead>
          <tbody role="rowgroup">
            <tr role="row"><th role="rowheader" scope="row">US</th><td role="cell"><span aria-hidden="true">Respondents who paid</span>2</td><td role="cell"><span aria-hidden="true">All respondents</span>10</td><td role="cell"><span aria-hidden="true">Share who paid</span>20%</td></tr>
            <tr role="row"><th role="rowheader" scope="row">Other countries combined</th><td role="cell"><span aria-hidden="true">Respondents who paid</span>10</td><td role="cell"><span aria-hidden="true">All respondents</span>30</td><td role="cell"><span aria-hidden="true">Share who paid</span>33.3%</td></tr>
            <tr role="row"><th role="rowheader" scope="row">All countries</th><td role="cell"><span aria-hidden="true">Respondents who paid</span>12</td><td role="cell"><span aria-hidden="true">All respondents</span>40</td><td role="cell"><span aria-hidden="true">Share who paid</span>30%</td></tr>
          </tbody>
        </table>
        <p>The totals agree with the original report. You can now write “Two of the ten US respondents said they paid for a meal planning app in March.” Someone who made their first payment in April stays in the March sample and contributes zero to March payers.</p>
        <p>Would you move all five interviews to another country? I’d keep looking. The second row pools several countries, and the survey tells us nothing about how the author recruited those ten US respondents. One more payer in that group would take its share from 20% to 30%.</p>
        <p>For your next interview, look at <a href="/blog/find-more-customers-like-your-first-buyers/#where-buyers-looked">what your own buyers were trying to find</a>. If several independently mention a Sunday scramble to plan dinners, you have a concrete behavior to ask about. You can <a href="/blog/market-research-for-founders/#segment-after-sales">compare that group with other possible audiences</a> without betting the week on a country ranking.</p>
      </section>
      <section id="claim-review">
        <h2>Ask for the evidence behind each claim</h2>
        <p><a href="https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations" target="_blank" rel="noopener">Anthropic’s guidance on checking model answers</a> recommends grounding claims in original passages, allowing an uncertain answer and withdrawing claims the model can’t support. For a percentage, ask for the two counts as well. A citation can take you to the right report and still leave you with the wrong population.</p>
        <p>Copy this into a private conversation with your agent. Try it once with the summary alone, then add the breakdown. For a real brief, replace the example with an excerpt you can share and remove personal details.</p>
        <PlanPrompt>{"Draft a private review of my audience choice using only the material below.\nDecision: Reserve five interviews for US home cooks who plan weekly dinners.\nClaim: 30% of US weekly meal planners paid for a meal planning app in March 2026.\nSource: Fictional survey, Table 1. Across all countries, 12 of 40 weekly\nmeal planners reported paying for a meal planning app in March 2026.\nEach person responded once. The sample includes US residents.\n\nFor each claim show the source location, supporting words, period,\ngroup, geography, payer count, total count and narrowest defensible wording.\nCalculate a share only if both counts cover the same people and period.\nMark missing details unknown. Say what evidence would fill the gap.\nRemove unsupported claims and reconsider the five interviews.\nKeep this in chat. Do not use tools, contact anyone, book interviews,\nspend money, launch or publish anything."}</PlanPrompt>
        <p>The first answer should leave the US share unknown. Now add this detail to the source and run the same check again.</p>
        <p>“Table 2 of the same survey. Of the 10 US residents among those 40 respondents, two reported paying for a meal planning app in March 2026.”</p>
        <p>The revised answer can say that two of the ten US respondents reported paying. If it says “20% of US home cooks,” the conclusion still goes beyond the survey. Neither table tells you whether to give this group all five interviews.</p>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_research_claim_check">Open Egbe Dashboard to check an audience claim with your agent</a>
      </aside>
    </>
  );
}
