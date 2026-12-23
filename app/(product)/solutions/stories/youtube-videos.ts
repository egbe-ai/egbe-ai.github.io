import type { Story } from "./schema";

export default {
  title: "Plan and record a product demo for YouTube",
  headline: ["Show your product", "in action on YouTube."],
  pitch: "Egbe gives your agent a YouTube playbook and a shot list based on your app. With its own browser and capture tools, your agent can also record the demo.",
  heading: "What can your agent record for you?",
  workflow: "The YouTube playbook starts with a viewer’s question. Egbe’s demo checklist guides your agent through a test run, screen capture and playback review.",
  flows: [
    {
      id: "plan",
      label: "Plan a video",
      steps: [
        { icon: "question", method: "youtube", title: "Start with a search", text: "Find the question someone would type when they need your product." },
        { icon: "site", method: "video", title: "Try the task", text: "Check which screens a viewer needs to follow along." },
        { icon: "draft", method: "youtube", title: "Write the walkthrough", text: "Get a title and script that show the result early and explain how to repeat it." }
      ],
      output: "A title, opening shot and script you can follow in your product.",
      prompt: "Ask for the intended viewer, product URL and task. Check public questions and inspect the available product flow with permission. Propose a truthful title, opening result, short script and screen sequence. Mark anything you could not verify. Do not record yet."
    },
    {
      id: "record",
      label: "Record a demo",
      steps: [
        { icon: "account", method: "video", title: "Prepare a safe session", text: "Use test records and a clean browser so customer data stays off screen." },
        { icon: "video", method: "video", title: "Capture the task", text: "After approval, your agent records the working product with compatible browser tools." },
        { icon: "check", method: "youtube", title: "Review the footage", text: "Check that the result is visible and a viewer can repeat the steps." }
      ],
      output: "A screen recording for review, or a shot list if capture is unavailable.",
      prompt: "Confirm an approved test environment, synthetic data and a safe route. Check browser and recording support. Ask before recording. Capture the agreed task and inspect playback for secrets, interruptions and unreadable text. If capture is unavailable, provide the exact shot list. Do not upload."
    },
    {
      id: "review",
      label: "Check impact",
      steps: [
        { icon: "bars", method: "youtube", title: "Find confusing moments", text: "Use your retention report and comments to spot where viewers struggle." },
        { icon: "link", method: "destination", title: "Test the description link", text: "Check whether it opens the right place to try the task." },
        { icon: "funnel", method: "analytics", title: "See who tried it", text: "Look for tracked viewers who completed the same action in your product." }
      ],
      output: "A specific improvement to the video or the path into your product.",
      prompt: "Ask for my YouTube performance summary, viewer questions, video URL and destination. Compare retention drops with the corresponding steps. Check tracked visits and product actions where supported. Separate incomplete measurement from drop-off and propose one change."
    }
  ],
  faq: [
    ["Can I use a private beta?", "Yes, if your agent can access a safe demo environment. Use test records and keep customer details and credentials off screen."],
    ["What if my agent can’t record video?", "You still get a script, screen order and shot list. The recording step requires a working browser and compatible capture tools."],
    ["Who uploads the video?", "You review the footage and upload it from your YouTube account."]
  ],
  closing: "Plan your next product demo"
} satisfies Story;
