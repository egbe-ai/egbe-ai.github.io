import type { Story } from "./schema";

export default {
  title: "Research TikTok trends and plan Instagram Reels",
  headline: ["What should you film", "for TikTok or Reels?"],
  pitch: "Egbe helps your agent compare recent clips from TikTok and Instagram accounts in your niche. Get a filming plan with links to the posts behind it.",
  heading: "What makes a clip worth adapting?",
  workflow: "Egbe’s short-video research compares posts from your niche on each platform. See which openings show the product clearly and which draw questions on TikTok.",
  flows: [
    {
      id: "research",
      label: "Find a format",
      steps: [
        { icon: "film", method: "trends", title: "Find relevant clips", text: "See recent examples that show the problem your product solves." },
        { icon: "talk", method: "trends", title: "Check the response", text: "Read available TikTok comments and compare Reel captions and engagement." },
        { icon: "compare", method: "formats", title: "Spot a pattern", text: "Find ways to show the product that recur across different creators." }
      ],
      output: "Formats to try, with a source clip and a product angle for each.",
      prompt: "Ask for the product, audience, platform and market. Sample recent clips from relevant public accounts, including mine if supplied. Keep platforms and dates separate. Use available captions, transcripts and metrics. Check TikTok comments where available. Link each post and identify buyer questions only when supported. Distinguish observed footage from inferences. Recommend an adaptable format with its limitations."
    },
    {
      id: "script",
      label: "Plan a shoot",
      steps: [
        { icon: "photo", method: "trends", title: "Choose the first frame", text: "Compare opening shots that make the customer’s problem easy to recognize." },
        { icon: "video", method: "video", title: "Show the product", text: "Plan the shortest sequence that gets a user to the result." },
        { icon: "write", method: "organic", title: "Write the ending", text: "Give viewers a next step tied to what they just watched." }
      ],
      output: "A shot list with two openings you can film for the same product demo.",
      prompt: "Ask for a source clip or format and a feature I can demonstrate. Verify what is visible in the source. Draft two original first shots, a short sequence showing the same product outcome and a closing action. Preserve truthful claims and include recording notes only."
    },
    {
      id: "review",
      label: "Review clips",
      steps: [
        { icon: "bars", method: "trends", title: "Compare similar posts", text: "Review clips from the same platform over similar periods." },
        { icon: "funnel", method: "analytics", title: "Check product visits", text: "Follow tagged links to see whether viewers tried the feature." },
        { icon: "decide", method: "organic", title: "Plan the next take", text: "Keep what drew buyer interest and change one part of the next clip." }
      ],
      output: "A filming decision based on audience response and any visits you can trace.",
      prompt: "Ask for the clip URLs, platform, posting dates and comparable performance summaries. Review available TikTok comments or feedback I supply for Reels. Use tagged visits and product events only where tracking supports them. Separate platforms, label missing signals and propose one change to the next shoot."
    }
  ],
  faq: [
    ["Can I start with my own clips?", "Yes. Share public links or your own performance summaries. Your agent can look for a pattern in clips that already attract your customers."],
    ["Will I get a finished Reel?", "You get a filming plan and copy. You record, edit and publish the clip."],
    ["Can I compare views across apps?", "Keep TikTok and Instagram separate. Audience size, age of each post and distribution can all affect the comparison."]
  ],
  closing: "Find your next video idea"
} satisfies Story;
