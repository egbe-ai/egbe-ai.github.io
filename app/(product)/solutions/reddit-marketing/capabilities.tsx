import { Capabilities } from "../capabilities";
import type { Flow } from "../stories/schema";
import { redditInfo } from "./brief-info";

const flows = [
  {
    id: "find",
    label: "Find threads",
    steps: [
      {
        title: "Find the right words",
        text: "Your agent turns your website or a past win into searches in the words buyers use.",
        method: "search",
        icon: "search",
      },
      {
        title: "Compare communities",
        text: "It checks where people ask about the problem your product solves.",
        method: "redditOrganic",
        icon: "talk",
      },
      {
        title: "Find unanswered questions",
        text: "It reads the replies to see who still needs help.",
        method: "redditOrganic",
        icon: "answers",
      },
    ],
    output: "A shortlist of questions from potential customers and a way to help each one.",
    prompt: "Ask for my website or a thread that brought me a customer. Use egbe-os-search if needed. Compare relevant communities and check existing replies and rules. Show only recent questions where I can still help. Include a dated link and a concrete suggestion for each. Flag anything unverified.",
  },
  {
    id: "reply",
    label: "Draft a reply",
    steps: [
      {
        title: "Read the thread",
        text: "Your agent checks what the author tried and what others suggested.",
        method: "read",
        icon: "reply",
      },
      {
        title: "Check the rules",
        text: "It checks whether you can reply, mention your product or include a link.",
        method: "redditOrganic",
        icon: "check",
      },
      {
        title: "Offer one useful step",
        text: "You get a draft based on what you know. If you mention your product, say you work on it.",
        method: "redditPlan",
        icon: "write",
      },
    ],
    output: "A reply you can edit, with a specific tip for the person who asked.",
    prompt: "Ask for the thread URL, my experience and any draft reply. Check existing answers and community rules. Use egbe-os-scrape only for missing public context after budget approval. If there is room to help and the rules allow it, draft or revise a short reply with a specific tip. Leave out promotion. If a mention genuinely helps and is permitted, disclose my role. Link to the rules and flag unknowns.",
  },
  {
    id: "post",
    label: "Write a post",
    steps: [
      {
        title: "Start with a real question",
        text: "Your agent looks for a question people keep asking in a community.",
        method: "redditOrganic",
        icon: "question",
      },
      {
        title: "Share what you learned",
        text: "Give it your own example, test or mistake. It turns that into a post readers can use.",
        method: "redditPlan",
        icon: "draft",
      },
      {
        title: "Pick the right place",
        text: "It checks whether the post belongs on its own or in a weekly discussion.",
        method: "redditOrganic",
        icon: "inbox",
      },
    ],
    output: "A title, a draft and a community where it fits.",
    prompt: "Ask which community I have in mind and what I learned firsthand. Read recent questions and the community rules. Pick one recurring problem I can address. Draft a title and an original post that teaches something specific from my experience. Never invent results. Check whether a weekly thread is required. Flag missing evidence, disclosure needs and reasons to hold the post.",
  },
  {
    id: "measure",
    label: "Review results",
    steps: [
      {
        title: "Check the response",
        text: "Share the links to your posts. What did people ask next? Did moderators remove anything?",
        method: "redditOrganic",
        icon: "link",
      },
      {
        title: "Look for signups",
        text: "If you track visits and signups, your agent checks which ones you can link to a post.",
        method: "analytics",
        icon: "bars",
      },
      {
        title: "Choose the next test",
        text: "Try the question that led to a customer again, or change course if the evidence is thin.",
        method: "redditPlan",
        icon: "decide",
      },
    ],
    output: "One thing to repeat, change or stop, with the evidence behind it.",
    prompt: "Ask me for links and dates of published posts or replies. Check public reactions and visibility. Pause further posting recommendations if anything was removed. Use egbe-os-analytics if connected, or ask for aggregate visits and signups for the same dates. Only link results to specific posts where tracking supports it. Keep Reddit totals and unknown sources separate. Suggest one thing to repeat, change or stop and explain why.",
  },
] satisfies Flow[];

export function RedditCapabilities() {
  return <Capabilities name="Reddit" flows={flows} info={() => redditInfo} />;
}
