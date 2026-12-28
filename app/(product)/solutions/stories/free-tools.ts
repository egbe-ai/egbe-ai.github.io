import type { Story } from "./schema";

export default {
  title: "Build a quiz funnel or free calculator for your site",
  headline: ["Turn a customer question", "into a free tool."],
  pitch: "Start with a customer question. Your agent can design a quiz or calculator, then build and test it with your permission once the project is ready.",
  heading: "How does a free tool lead to signups?",
  workflow: "Map each answer to a useful next step. For example, a buyer who knows their costs can estimate a budget. Someone who doesn’t can start with a cost checklist.",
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
        { icon: "draft", method: "quiz", title: "Map the results", text: "Pair each quiz answer with a next step. For a calculator, check the formula, units and a worked example." },
        { icon: "tools", method: "build", title: "Check the project", text: "Without a working project, you get a specification and a list of checks still to run." },
        { icon: "check", method: "quiz", title: "Test a private preview", text: "Once the project is ready and you approve the build, your agent can test each result and link." }
      ],
      output: "A specification listing pending checks, or a private prototype with test results after an approved build.",
      prompt: "Map each quiz answer to a result and next step. For a calculator, confirm the formula, units and a worked example. Show the specification first. Check for a working project and explicit permission to build. Design approval alone is insufficient. If either is missing, return the specification and list untested cases. Stop there. Otherwise build a private preview and test each branch, invalid inputs, boundary values and links with synthetic data. Report what passed, failed or remains untested. Do not publish."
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
    ["Can I build a calculator instead?", "Yes. Share the formula, units and a worked example. For instance, 20 clicks at $2 per click cost $40. Your agent can use that example as a test case."],
    ["Where does the tool live?", "You choose a page on your site or in your product. With a working project and your permission to build, your agent can create a private preview. You decide when to publish."],
    ["Do visitors have to sign up?", "You can show the full result first and ask people to sign up only when they want to save it."]
  ],
  closing: "Build a tool your buyers can use"
} satisfies Story;
