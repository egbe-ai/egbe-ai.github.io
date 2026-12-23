import type { Story } from "./schema";

export default {
  title: "Build and test landing pages for paid ads",
  headline: ["Give each ad", "a page that delivers."],
  pitch: "With Egbe, your agent can build a page around your ad and test the path from the first click to a signup or booking.",
  heading: "What happens after someone clicks?",
  workflow: "Egbe connects your campaign page to signup or booking flows and product analytics. Your agent can test the handoff and check which conversions you can trace back to the ad.",
  flows: [
    {
      id: "audit",
      label: "Check a page",
      steps: [
        { icon: "ad", method: "landing", title: "Read the ad", text: "Identify what someone expects to get when they click." },
        { icon: "site", method: "destination", title: "Open the page", text: "Check the headline, offer and primary button on a phone." },
        { icon: "route", method: "destination", title: "Follow the button", text: "Find redirects, login walls or broken links that get in the way." }
      ],
      output: "A prioritized fix for the first place visitors can lose the offer.",
      prompt: "Ask for the ad, destination and desired action. Follow the public route on mobile, compare each promise with the page, inspect the CTA and stop before submitting anything. Report the first mismatch with evidence, suggested copy and a way to verify the fix."
    },
    {
      id: "build",
      label: "Build a page",
      steps: [
        { icon: "draft", method: "landing", title: "Write the first screen", text: "Start with the exact offer and a clear next step." },
        { icon: "tools", method: "build", title: "Build in your project", text: "After approval, your agent creates a private preview that fits your site." },
        { icon: "check", method: "destination", title: "Test the route", text: "Verify that a visitor can reach the promised action on mobile." }
      ],
      output: "A private page you can review alongside the original ad.",
      prompt: "Ask for my ad, proof for each claim, intended action, site and brand constraints. Propose a page and tracking plan. After approval, implement a private preview in my authorized project. Verify mobile layout, CTA and tracking handoff with test data. Report what still needs sign-off. Do not deploy."
    },
    {
      id: "track",
      label: "Verify tracking",
      steps: [
        { icon: "link", method: "destination", title: "Follow campaign tags", text: "Check which source details survive redirects and domain changes." },
        { icon: "funnel", method: "analytics", title: "Check the final event", text: "Distinguish a button click from a completed signup or booking." },
        { icon: "check", method: "reports", title: "Locate missing data", text: "See which handoff needs a fix and how to confirm it worked." }
      ],
      output: "A map of which steps you can measure, from campaign visit to completion.",
      prompt: "Ask for approved test access, expected events and attribution rules. Inspect campaign tags, consent, redirects and completion signals using test data only. Request permission before any test submission. Distinguish outbound clicks from confirmed bookings or signups and document gaps without changing production."
    }
  ],
  faq: [
    ["Do I need a new URL for every ad?", "If several ads make the same promise, they can share a page. Split the page when the offer or next action changes."],
    ["Can the agent check an existing page?", "Yes. Start with the ad copy and public URL. A private environment is only needed to implement or test changes safely."],
    ["Can I keep my current booking provider?", "Yes, if the link carries visitors to the right session. If the provider hides confirmation data, report the outbound click separately."]
  ],
  closing: "Connect your ad to the right page"
} satisfies Story;
