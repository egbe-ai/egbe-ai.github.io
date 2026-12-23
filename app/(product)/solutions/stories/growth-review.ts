import type { Story } from "./schema";

export default {
  title: "Find where users drop out of your signup funnel",
  headline: ["Where do new users", "get stuck?"],
  pitch: "Your agent uses Egbe analytics and checkout data to find where people drop out between signup, first use and payment. See what to fix before buying traffic.",
  heading: "What should you fix first?",
  workflow: "Egbe’s product analytics show where people stop. The diagnosis playbook helps your agent check for missing events before recommending a product change.",
  flows: [
    {
      id: "funnel",
      label: "Find the drop",
      steps: [
        { icon: "route", method: "diagnose", title: "Define first value", text: "Pick the action that shows a new user got something useful from your product." },
        { icon: "funnel", method: "analytics", title: "Follow new users", text: "Compare signups, first use and payments for people who had the same time to act." },
        { icon: "check", method: "diagnose", title: "Verify the drop", text: "Check for missing events and delayed conversions before blaming the product." }
      ],
      output: "The first drop you can verify, with a specific place to investigate.",
      prompt: "Read available Egbe analytics and payment reports first. Confirm my activation event and time window. Trace comparable users from signup to first value and payment, verify event definitions and label missing tracking. Identify the first meaningful drop with counts and a proposed check. Do not assume a cause."
    },
    {
      id: "sources",
      label: "Compare channels",
      steps: [
        { icon: "link", method: "analytics", title: "Check attribution", text: "Separate signups with a known source from those you cannot trace." },
        { icon: "bars", method: "analytics", title: "Compare first use", text: "See which groups reached the feature that delivers the main benefit." },
        { icon: "wallet", method: "payments", title: "Look at payments", text: "Check whether the same groups went on to pay where records can be linked." }
      ],
      output: "A comparison of which channels bring users who reach first value or pay.",
      prompt: "Compare acquisition sources with equivalent signup dates and opportunity to activate. Read tracked product events and first payments. Report payments only for tracked purchases with reliable attribution. Show unknown sources and small groups separately. Explain which comparisons are reliable."
    },
    {
      id: "test",
      label: "Plan a fix",
      steps: [
        { icon: "site", method: "diagnose", title: "Inspect the step", text: "Walk through the point where new users stop and identify a likely obstacle." },
        { icon: "tools", method: "build", title: "Scope a change", text: "Pick the smallest change that would test your explanation." },
        { icon: "time", method: "reports", title: "Define success", text: "Agree on the event to watch and when to review the next group of users." }
      ],
      output: "A small product change to test and a clear way to check the result.",
      prompt: "Start with a verified drop and inspect the relevant product step using authorized test access. Separate possible causes from observed facts. Choose a reversible change, define an event, comparison group and review date, and specify what would rule out the explanation. Do not implement."
    }
  ],
  faq: [
    ["What if I only have signup counts?", "Ask your agent for a tracking checklist. Choose the action that shows first value, then verify the event before comparing groups."],
    ["Can I compare two channels?", "Yes, when the groups have consistent source tracking, a similar audience and the same time to complete the action. Leave unknown sources separate."],
    ["Does a drop tell me why people left?", "No. It tells you where to investigate. Check the instrumentation and the experience itself, then test one explanation."]
  ],
  closing: "Review your signup funnel"
} satisfies Story;
