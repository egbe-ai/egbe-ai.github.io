import type { Post } from "../../lib/blog";
import { dashboardUrl, docsUrl } from "../../lib/site";
import { PlanPrompt } from "./plan-prompt";

const slug = "market-research-for-founders";

const decisions = [
  {
    id: "market",
    question: "Is there enough demand to build this?",
    outcome: "Decide whether to build, try a paid pilot or test a different market.",
    icon: "M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z",
    sections: [
      {
        name: "Demand validation",
        when: "People like the idea. You’re deciding whether to spend a month building it.",
        result: "Examples of people spending time or money to get the job done today, alongside signs they’re happy with a free workaround. Use the costly workarounds to find candidates for a paid pilot.",
      },
      {
        name: "Market size and dynamics",
        when: "You’ve found willing buyers in a niche. Could that niche support the business?",
        result: "An estimate of how many buyers fit your offer, how the segment is changing and which assumptions move the estimate most. Compare that range with the number of customers you’d need to break even.",
      },
      {
        name: "Geography comparison",
        when: "You can afford to localize for one country. Two look promising.",
        result: "A side-by-side comparison of local alternatives, buyer access and the work each launch requires. A country where you already have a partner might be worth testing before you translate the entire product for a larger market.",
      },
    ],
    goal: "I’m deciding whether to build [offer] for [buyer] in [market].",
    prompt: "Start with Demand validation. Find what these buyers already pay for or do by hand, and the strongest reason they might keep doing it. Recommend a small test before I commit to development.",
  },
  {
    id: "audience",
    question: "Who should I sell to first?",
    outcome: "Choose whom to approach, when to reach out and what to ask.",
    icon: "M15 20v-1a6 6 0 0 0-12 0v1M9 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM16 4a3.5 3.5 0 0 1 0 6.5M17 14a5 5 0 0 1 4 5v1",
    sections: [
      {
        name: "Target audience",
        when: "Several groups could use the product, and your team can only pursue one.",
        result: "A shortlist of buyers grouped by what triggers a purchase. For each, see who feels the problem, who approves the spend and how to recognize a prospect whose need is urgent.",
      },
      {
        name: "Competitor reviews",
        when: "You want to win over customers who already use another product.",
        result: "A comparison of complaints, reasons people actually switched and features they refused to give up. If customers grumble about price but leave when support slows down, lead the sales conversation with response time.",
      },
      {
        name: "Communities analysis",
        when: "You know the problem but struggle to find people talking about it.",
        result: "Links to relevant discussions, the phrases people use to ask for help and the fixes they’ve tried. Take those phrases into interviews to find out which problems keep coming back.",
      },
    ],
    goal: "I’m choosing between [audience A] and [audience B] for [product] in [market].",
    prompt: "Use Target audience to compare the two groups. For each, identify the buyer and the trigger for a purchase. Cite one piece of evidence for choosing each group and one against, where available. Who gets my next call? What answer would change your pick?",
  },
  {
    id: "offer",
    question: "Why would customers choose us?",
    outcome: "Pick the promise to put on your homepage and the proof to show in a demo.",
    icon: "M3 4h9l9 9-8 8-10-10V4ZM8 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
    sections: [
      {
        name: "Competitive landscape",
        when: "Prospects keep saying they already have a way to do this.",
        result: "A comparison of the options a buyer would seriously consider, including manual work, outsourcing and staying put. See which part of their current process you’d have to replace and what they’d lose by switching.",
      },
      {
        name: "Value proposition",
        when: "Your homepage could belong to any of your competitors.",
        result: "A set of promises you can back up in a demo. If buyers say their weekly reports eat up Friday afternoon, replace “Save time with AI” with a concrete offer like “Bring last week’s spreadsheet and leave with your first client report.”",
      },
    ],
    goal: "I want to give [buyer] a reason to switch to [product].",
    prompt: "Use Competitive landscape and Value proposition to compare what buyers do today. Show me which promises competitors already make. Write an offer based on what our product can do now and tell me what to demonstrate to make it credible.",
  },
  {
    id: "pricing",
    question: "What should I charge for?",
    outcome: "Choose a package to test and see what it would cost to deliver.",
    icon: "M4 20V12h4v8H4Zm6 0V8h4v12h-4Zm6 0V4h4v16h-4Z",
    sections: [
      {
        name: "Pricing and monetization",
        when: "Customers like the free product, but you’re unsure what belongs in a paid plan.",
        result: "A comparison of free limits, paid features and total bills for the same usage. If competitors charge for collaboration while you charge for volume, test which limit customers actually reach before they’re willing to pay.",
      },
      {
        name: "Unit economics",
        when: "You’re about to include hands-on setup, unlimited usage or a generous trial.",
        result: "A per-customer breakdown of revenue, direct costs and what’s left for acquisition. See how the picture changes for heavy users or early cancellations before you commit to serving everyone on the same terms.",
      },
    ],
    goal: "I’m reviewing our pricing for [buyer and usage].",
    prompt: "Use Pricing and monetization to compare bills for the same features and usage. Include minimums, billing periods and limits. Use our known costs to show which package we can afford to test and what we still need to learn from buyers.",
  },
  {
    id: "channels",
    question: "Where should I look for customers?",
    outcome: "Choose one channel, a message to try and a response worth measuring.",
    icon: "M4 10v5h5l11 4V5L9 10H4ZM9 10v5M6 15l1 5h4l-2-5",
    sections: [
      {
        name: "Acquisition channels",
        when: "You have an offer and enough time to try one way of reaching buyers.",
        result: "A comparison of plausible routes by access, setup effort, cost and how soon you could learn from a response. Ask which one gives you the best chance of a qualified conversation this week.",
      },
      {
        name: "Keyword economics",
        when: "You’re considering search ads or deciding which landing page to write first.",
        result: "A shortlist of searches your offer can satisfy, with local search volumes and historical click costs where available. See which popular searches would bring people looking for something you don’t sell.",
      },
      {
        name: "Competitor ads",
        when: "You’re writing a campaign and want to see what buyers have already heard.",
        result: "Examples of competitors’ ads, offers and destinations from public ad libraries. Use them to spot repeated pitches and choose a different angle. Ad libraries don’t tell you which ads made money.",
      },
      {
        name: "TikTok and Reels market trends",
        when: "You can film one product demo. Which moment should you show?",
        result: "Relevant clips, recurring formats and audience reactions. If viewers keep asking how a task was done, you have a concrete opening for your own video and a question it should answer.",
      },
    ],
    goal: "I need to reach [buyer] in [market] with [offer]. We have [time and budget].",
    prompt: "Start with Acquisition channels. Recommend one route, show evidence that buyers use it and tell me which customer action would justify a second test.",
  },
] as const;

export const marketResearch: Post = {
  slug,
  title: "Which part of your launch plan is still a guess?",
  description: "Five decisions you can check with Egbe Market Research before you spend a month building or a week chasing the wrong buyers.",
  category: "Market research",
  publishedAt: "2026-12-14",
  minutes: 6,
  cover: {
    url: "/blog-media/" + slug + ".png",
    illustration: "/blog-media/" + slug + ".svg",
    width: 1200, height: 630,
    alt: "Five questions about your market, buyers, offer, pricing and channels.",
    listingOnly: true,
  },
  sections: [
    ["questions", "Choose your research"],
    ["start", "Start in Egbe"],
    ["brief", "Who to call first"],
    ["example", "What to charge"],
  ],
  Content: Article,
};

function QuestionMap() {
  return (
    <section id="questions">
      <h2>Which research is worth running?</h2>
      <p>Open the question closest to yours. Each one points to a few of Egbe’s 14 research sections. Choose <strong>Estimate first</strong> to ask your agent what it can answer from your project and what additional data might cost.</p>
      <div className="research-map">
        {decisions.map(topic => (
          <details key={topic.id} id={topic.id}>
            <summary>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={topic.icon} /></svg>
              <span>{topic.question}<small>{topic.outcome}</small></span>
            </summary>
            <div className="research-answer">
              {topic.sections.map(section => (
                <div key={section.name} className="research-choice">
                  <h3>{section.name}</h3>
                  <dl>
                    <div><dt>When to use it</dt><dd>{section.when}</dd></div>
                    <div><dt>What you get</dt><dd>{section.result}</dd></div>
                  </dl>
                </div>
              ))}
              <h3>A prompt for your agent</h3>
              <div className="research-prompts" role="group" aria-label={topic.question}>
                <label><input type="radio" name={topic.id} defaultChecked /> Research request</label>
                <label><input type="radio" name={topic.id} /> Estimate first</label>
                <PlanPrompt>{topic.goal + " Use Egbe Market Research to compare [my notes or project files] with external evidence. " + topic.prompt + " Link to sources, flag gaps and ask before spending money or contacting anyone."}</PlanPrompt>
                <PlanPrompt>{topic.goal + " Use only [my notes or project files] for a preliminary answer. No external lookups, spending or outreach. " + topic.prompt + " Flag missing evidence. Which extra Egbe research would change your answer? Estimate its cost and identify any unknown charges. Stop after the estimate."}</PlanPrompt>
              </div>
              <p className="research-help">Paste into your project chat and replace the text in brackets. <a href="#start">How to start in Egbe ↓</a></p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

function Article() {
  return (
    <>
      <p>Freelancers and small agencies both liked your demo of a tool that turns spreadsheets into client reports. You can spend the next two weeks selling to one group. <strong>Who gets your next call?</strong></p>
      <p>With <strong>Egbe Market Research</strong>, your AI agent can compare your demo notes with what customers say in public reviews, what competitors charge and what buyers search for. You can ask for a recommendation with sources, then reuse the research in your project when the next decision comes up.</p>

      <QuestionMap />

      <section id="start">
        <h2>How to start in Egbe</h2>
        <p>Open your business in the <a href={dashboardUrl} target="_blank" rel="noopener">Egbe Dashboard</a>, choose <a href={docsUrl + "start/quickstart/"} target="_blank" rel="noopener">Connect your agent</a> and follow the instructions for your agent. Then paste a prompt from the <a href="#questions">five questions above</a> into your project chat.</p>
        <p>If you’re unsure which sections to choose, ask your agent to propose a scope and estimate the cost first. Point it to any interviews, sales notes or earlier research it can reuse.</p>
        <PlanPrompt>I’m deciding whether to [decision] for [customer] in [market]. Use Egbe Market Research. Start with [what we already know]. Recommend the smallest set of research sections that could change my decision and explain why. Tell me what you can answer now and what new data would cost. Ask before spending money or contacting anyone. Give me a short founder brief with sources, the strongest case against your recommendation and one next step.</PlanPrompt>
      </section>

      <section id="brief">
        <h2>So who gets the next call?</h2>
        <p>Start with <strong>Target audience</strong> and choose <strong>Estimate first</strong>. Give your agent the notes from six demos. Ask who can approve a purchase and what would make them do it this month. Here’s what you might bring to your next sales meeting.</p>
        <div className="research-brief">
          <p className="blog-kicker">Illustrative founder brief · Demo notes only</p>
          <h3>Freelancers or small agencies?</h3>
          <dl>
            <div><dt>Recommendation</dt><dd>Call the agency with a client report due on Friday. Offer to prepare that report together as a paid pilot.</dd></div>
            <div><dt>Freelancers</dt><dd>They can buy on the spot. The ones we spoke to already have a template that works, and none named a deadline for replacing it.</dd></div>
            <div><dt>Small agencies</dt><dd>An account lead asked if the team could get set up before Friday. The owner approves purchases and missed the demo.</dd></div>
            <div><dt>Ask on the call</dt><dd>“Can we bring the owner in today to agree on the pilot and pick the report we’ll deliver on Friday?”</dd></div>
            <div><dt>Where to spend the next two weeks</dt><dd>Even if this owner says no, check the other demos. Which agencies have a deadline coming up and can introduce us to the person who approves the pilot? Focus on those agencies. If none qualify, test a paid pilot with freelancers.</dd></div>
          </dl>
        </div>
        <p>Those notes tell you who to call today. <strong>Would you build the next release around agencies?</strong> For that larger bet, add <strong>Competitor reviews</strong> to look for teams that switched tools under similar pressure. Use <strong>Communities analysis</strong> if you need to find out how other account leads handle reporting deadlines.</p>
        <p>If other teams solve the problem with templates, check what made this agency different before changing your roadmap. Ask your agent to link each finding to its source in the full report.</p>
      </section>

      <section id="example">
        <h2>Would you cut your price to match a competitor?</h2>
        <p>“Why would we pay you $49 when the other tool costs $15?” Before offering a discount, ask your agent to use <strong>Pricing and monetization</strong> to compare both plans for the features the agency needs.</p>
        <p>Suppose the competitor charges $15 per editor each month. Your $49 plan includes up to five editors. Both plans let everyone else view reports for free.</p>
        <table className="research-bill">
          <caption>Example monthly bills for the same agency</caption>
          <thead><tr><th scope="col">Editors</th><th scope="col">Competitor</th><th scope="col">Your plan</th></tr></thead>
          <tbody>
            <tr><th scope="row">2</th><td><strong>$30</strong></td><td>$49</td></tr>
            <tr><th scope="row">3</th><td><strong>$45</strong></td><td>$49</td></tr>
            <tr><th scope="row">4</th><td>$60</td><td><strong>$49</strong></td></tr>
            <tr><th scope="row">5</th><td>$75</td><td><strong>$49</strong></td></tr>
          </tbody>
        </table>
        <p>Your plan starts saving the agency money at <strong>four editors</strong>. With five editors, it saves $26 a month. If only two people edit reports and three just read them, the competitor is $19 cheaper.</p>
        <p>That changes the first question on your next call. <strong>“Who needs to edit the report before it goes to the client?”</strong> Show the monthly savings to teams with four or five editors. If most prospects only need one or two, test a smaller plan before cutting the price for everyone.</p>
        <p>Ask your agent to save the comparison in your Egbe project with links to the pricing pages, billing terms and the date checked. When a competitor changes a plan, you can update the affected rows before your next demo.</p>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <h2>What’s on your launch plan this week?</h2>
        <p>Pick one decision you’d reconsider if you had better evidence. Connect your agent to Egbe and start there.</p>
        <a className="blog-button" href={dashboardUrl} target="_blank" rel="noopener" data-umami-event="blog_market_research_start">Research your market with Egbe</a>
      </aside>
    </>
  );
}
