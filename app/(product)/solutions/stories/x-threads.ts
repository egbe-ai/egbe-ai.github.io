import type { Story } from "./schema";

export default {
  title: "Find buyer questions and draft posts for X and Threads",
  headline: ["Find your next post", "on X or Threads."],
  pitch: "Egbe combines public web search with a playbook for X and Threads. Your agent turns buyer questions and your experience into drafts for each platform.",
  heading: "What can you add to the conversation?",
  workflow: "Your agent reads the public replies it can access and drafts a tip that adds something new. You can also give it a link or paste the discussion.",
  flows: [
    {
      id: "find",
      label: "Find questions",
      steps: [
        { icon: "search", method: "search", title: "Look for the problem", text: "Search for the words buyers use when they need a workaround." },
        { icon: "talk", method: "read", title: "Read the conversation", text: "Check what others have suggested in the replies you can access." },
        { icon: "answers", method: "social", title: "Find an opening", text: "Pick questions where your experience adds something useful." }
      ],
      output: "A list of open questions with links and a way you can help.",
      prompt: "Ask what I sell, my audience and which platform to examine. Find recent public questions or use supplied examples. Verify context and replies where accessible. Return links, dates, unresolved needs and how my experience could help. Flag missing context. Do not interact with accounts."
    },
    {
      id: "reply",
      label: "Draft a reply",
      steps: [
        { icon: "reply", method: "read", title: "Read the original", text: "Identify what the author tried and where they got stuck." },
        { icon: "quote", method: "social", title: "Add your experience", text: "Turn something you learned firsthand into a practical suggestion." },
        { icon: "write", method: "social", title: "Make it a conversation", text: "Get a concise reply with a follow-up question you would actually ask." }
      ],
      output: "A short reply you can edit, with a follow-up that fits the conversation.",
      prompt: "Ask for the post, public context and my firsthand experience. Check what the author tried. Draft a useful reply and a natural follow-up in the right tone. Leave out unsupported claims. Disclose my role if recommending my product. Do not send anything."
    },
    {
      id: "write",
      label: "Write a post",
      steps: [
        { icon: "question", method: "market", title: "Choose a topic", text: "Pick a question that keeps coming up with potential customers." },
        { icon: "draft", method: "social", title: "Tell your story", text: "Use a decision you made, what happened and what you learned." },
        { icon: "compare", method: "social", title: "Adapt each version", text: "See how the same lesson could open on X and on Threads." }
      ],
      output: "Separate drafts for X and Threads built around a lesson you can stand behind.",
      prompt: "Find a repeated question in the supplied or public conversations. Ask what I tried and what I can substantiate. Draft a standalone post for each platform with different openings and a useful takeaway. Check product claims, identify anything unverified and leave publishing to me."
    }
  ],
  faq: [
    ["Does Egbe need my social accounts?", "Public links and a short account of your experience are enough for a draft. You decide what to post from your account."],
    ["What if search misses a thread?", "Paste the public link or a short excerpt you can share. Your agent can work from that and say what it couldn’t verify."],
    ["What should I measure?", "Track relevant replies and visits from links you can identify. Treat likes as feedback on the post."]
  ],
  closing: "Start with a customer question"
} satisfies Story;
