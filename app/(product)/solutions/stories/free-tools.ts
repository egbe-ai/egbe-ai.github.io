import type { Story } from "./schema";

export default {
  title: "Build a quiz funnel or free calculator for your site",
  headline: ["Turn a customer question", "into a free tool."],
  pitch: "Egbe helps your agent find a question worth solving, build a quiz or calculator in your project and track what people do after the result.",
  heading: "How does a free tool lead to signups?",
  workflow: "Egbe’s quiz tools connect personalized results to signup and track where people stop. For a calculator, your agent builds and tests your own formula.",
  flows: [
    {
      id: "idea",
      label: "Choose an idea",
      steps: [
        { icon: "question", method: "communities", title: "Find a repeated question", text: "Look for decisions buyers keep asking others to help them make." },
        { icon: "search", method: "search", title: "Check existing tools", text: "See what people can already calculate or compare for free." },
        { icon: "route", method: "quiz", title: "Define the payoff", text: "Sketch the answer a visitor gets and why they might try your product next." }
      ],
      output: "A tool idea backed by actual questions and a reason to use your product next.",
      prompt: "Ask who my buyers are and what task brings them to my product. Gather recurring questions from public sources or my notes with dated links. Compare a quiz and a calculator against existing alternatives. Recommend an idea only if you can define a useful standalone result and a natural next step. State remaining demand gaps."
    },
    {
      id: "build",
      label: "Build a prototype",
      steps: [
        { icon: "draft", method: "quiz", title: "Map the results", text: "Decide how each answer changes the recommendation a visitor sees." },
        { icon: "tools", method: "build", title: "Build inside your site", text: "After approval, your agent turns the rules into an interactive preview." },
        { icon: "check", method: "quiz", title: "Test the answers", text: "Try different inputs and confirm that each result leads to the right place." }
      ],
      output: "A private quiz or calculator you can try, with test cases for each result.",
      prompt: "Confirm a question, inputs, outcome rules and destination. For a calculator, ask for a verified formula and units. For a quiz, map answer combinations to outcomes. Show the plan first. After approval, build a private preview and test invalid inputs, boundary cases and links with synthetic data. Report gaps without publishing."
    },
    {
      id: "review",
      label: "Check signups",
      steps: [
        { icon: "funnel", method: "analytics", title: "Check completions", text: "Find out how many visitors reach a useful result." },
        { icon: "link", method: "quiz", title: "Follow the next step", text: "Check whether each recommendation sends visitors to the relevant feature." },
        { icon: "bars", method: "analytics", title: "Look for signups", text: "Compare tracked product starts across results and flag gaps in the data." }
      ],
      output: "A view of where people stop between starting the tool and trying your product.",
      prompt: "Review the same cohort from tool start to result, CTA and product activation. Check event coverage, duplicate runs, consent and source attribution. Separate untracked exits from measured ones. Propose a single improvement and a check for the next cohort."
    }
  ],
  faq: [
    ["Can I build a calculator instead?", "Yes. Give your agent the formula, units and a worked example. It can build a custom prototype and test boundary values with you."],
    ["Where does the tool live?", "You choose a page on your site or in your product. The agent asks you to approve the plan before building a private prototype. You choose when to publish."],
    ["Do visitors have to sign up?", "You can show the full result first and ask people to sign up only when they want to save it."]
  ],
  closing: "Build a tool your buyers can use"
} satisfies Story;
