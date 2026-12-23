import type { Story } from "./schema";

export default {
  title: "SEO content planning for new and existing pages",
  headline: ["What should you write", "or update next?"],
  pitch: "Egbe helps your agent match search queries to pages you already have. Get a writing brief and a way to check whether the page brings signups.",
  heading: "Does this search need a new page?",
  workflow: "Egbe can look up search volume in your market. Your agent compares that demand with your pages and any Search Console data you share, then recommends what to write.",
  flows: [
    {
      id: "prioritize",
      label: "Choose a page",
      steps: [
        { icon: "search", method: "keywords", title: "Check search demand", text: "Group queries by what visitors are trying to accomplish in your market." },
        { icon: "site", method: "read", title: "Inspect the current pages", text: "Find where your site already answers the question and where it falls short." },
        { icon: "decide", method: "market", title: "Choose the right URL", text: "Decide which pages to update and where a new article would serve a different need." }
      ],
      output: "A ranked list of pages to improve and questions that still need their own page.",
      prompt: "Ask for my website, target market, buyer and available Search Console exports. Use keyword_economics for market-specific search volume when available, or my exports. Flag missing volume. Group queries by task, compare relevant existing pages and verify intent with search results. Separate observed demand from hypotheses. Recommend updates, new pages or no change with a reason and a target action for each."
    },
    {
      id: "brief",
      label: "Write a brief",
      steps: [
        { icon: "question", method: "search", title: "Read the results", text: "Check what searchers already get and what they still need to know." },
        { icon: "quote", method: "research", title: "Find original evidence", text: "Identify product data, a test or a firsthand example that would support the answer." },
        { icon: "draft", method: "research", title: "Plan the article", text: "Give the writer a clear opening answer, outline and next step for the reader." }
      ],
      output: "A brief with a direct answer, evidence to collect and relevant internal links.",
      prompt: "Confirm the chosen query, target reader and existing URL. Review current results for the market, verify product claims and list original evidence needed. Draft a short answer, outline, internal links and next action. Cite sources and mark gaps. Do not publish."
    },
    {
      id: "review",
      label: "Check results",
      steps: [
        { icon: "trend", method: "analytics", title: "Compare queries", text: "Use your Search Console export to see which searches started bringing readers." },
        { icon: "link", method: "research", title: "Check citations", text: "Inspect saved AI answers for links to this page and see which claim they support." },
        { icon: "funnel", method: "analytics", title: "Follow the reader", text: "Check whether tracked visitors reached the product or signed up." }
      ],
      output: "A decision to update the page, improve its next step or keep collecting data.",
      prompt: "Use aggregate Search Console page and query exports for matching periods and authorized product analytics. Compare relevant clicks, landing visits and tracked signups. Review AI citations only from supplied answer samples and distinguish links from mentions. Flag missing data. Recommend one next action."
    }
  ],
  faq: [
    ["Do I need search-volume data?", "No. Start with questions from customers. Where data is missing, your agent can prepare a list of terms to check before you prioritize."],
    ["Can I use Search Console data?", "Yes. Share an aggregate query and page export for the relevant market and period. This prompt does not require account access."],
    ["Will this get me cited by AI answers?", "A clear answer with original evidence gives readers something to reference. Rankings and AI citations need separate tracking and can’t be guaranteed."]
  ],
  closing: "Choose your next SEO priority"
} satisfies Story;
