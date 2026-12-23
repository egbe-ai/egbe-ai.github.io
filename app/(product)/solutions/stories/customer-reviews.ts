import type { Story } from "./schema";

export default {
  title: "Review mining for G2 and Trustpilot feedback",
  headline: ["Find out why", "customers switch."],
  pitch: "Egbe collects competitor reviews from G2 and Trustpilot. Your agent finds the problems that prompted a switch and links you to the original reviews.",
  heading: "Which complaints could win you customers?",
  workflow: "Your agent groups dated reviews by problem and checks public release notes to see which issues a competitor may have fixed.",
  flows: [
    {
      id: "switch",
      label: "Find reasons",
      steps: [
        { icon: "search", method: "reviews", title: "Collect reviews", text: "Gather recent public feedback for the products your buyers consider." },
        { icon: "quote", method: "research", title: "Find the turning point", text: "Look for what happened just before a reviewer decided to leave." },
        { icon: "check", method: "market", title: "Verify the pattern", text: "Check other reviews for the same trigger and for counterexamples." }
      ],
      output: "A list of reasons people switched, linked to the reviews that support them.",
      prompt: "Ask for my category, competing products, market and time period. Use review_mining for available G2 and Trustpilot reviews, or reviews I supply. Preserve dates and source links. Deduplicate and separate explicit switching accounts from general complaints. Identify triggering events, alternatives and contradictory evidence. Avoid reviewer identifiers and state coverage limits."
    },
    {
      id: "compare",
      label: "Compare products",
      steps: [
        { icon: "target", method: "audience", title: "Match use cases", text: "Compare reviews from people trying to get the same job done." },
        { icon: "time", method: "read", title: "Check recent fixes", text: "Review release notes to see if the complaint still applies." },
        { icon: "compare", method: "research", title: "Identify a gap", text: "Find where users report the same problem across alternatives." }
      ],
      output: "A comparison of current buyer frustrations and which products address them.",
      prompt: "Compare the same use case across products. Use versions only when explicitly supplied or reported. Check public release notes for fixes, keep unknown versions separate and record conflicting evidence. Link sources. Separate sampling differences from product differences and avoid market share claims."
    },
    {
      id: "message",
      label: "Test a message",
      steps: [
        { icon: "talk", method: "research", title: "Understand the need", text: "Translate a recurring complaint into something buyers want to accomplish." },
        { icon: "site", method: "destination", title: "Check your product", text: "Verify that a customer can actually do it with your offer." },
        { icon: "write", method: "market", title: "Draft a message", text: "Get a claim for your page and a question to ask potential customers." }
      ],
      output: "A product claim you can substantiate and an interview question to test it.",
      prompt: "Take a verified theme and check it against my actual product. Suggest a truthful message in original language, cite the source insight and propose a neutral interview question. Identify unsupported claims. Do not contact reviewers."
    }
  ],
  faq: [
    ["How many reviews do I need?", "Start with enough recent examples to see whether a theme repeats. Keep the sample size visible and look for counterexamples before acting."],
    ["Will a top complaint tell me market size?", "No. Reviews reflect people who chose to write them. Check the pattern in other sources before estimating demand."],
    ["Can I compare two versions of one product?", "Only when the reviews or your own records identify the version. A review date alone cannot establish which version someone used."]
  ],
  closing: "Find a reason buyers might switch"
} satisfies Story;
