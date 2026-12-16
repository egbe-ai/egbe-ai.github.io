import type { Post } from "../../lib/blog";
import { dashboardUrl, docsUrl } from "../../lib/site";

const connectionGuide = `${docsUrl}start/connect-agent/`;
const quickstart = `${docsUrl}start/quickstart/`;
const accessAndCosts = `${docsUrl}reference/access-and-costs/`;

const sections = [
  ["what-byoa-means", "What BYOA means"],
  ["choose-a-workspace", "Choose a workspace"],
  ["connect-your-agent", "Connect your agent"],
  ["verify-your-setup", "Verify with a real task"],
  ["keep-work-portable", "Keep work portable"],
  ["common-questions", "Common questions"],
] as const;

export const byoa: Post = {
  slug: "bring-your-own-ai-agent",
  title: "Bring your own AI agent: How to connect it to Egbe",
  description: "Use Claude Code, Codex or another AI agent with Egbe. Choose a workspace, connect the right business, and verify your setup before you run ads or outreach.",
  category: "Getting started",
  publishedAt: "2026-12-11",
  minutes: 6,
  cover: {
    url: "/blog-media/bring-your-own-ai-agent.png",
    illustration: "/blog-media/bring-your-own-ai-agent.svg",
    width: 1200,
    height: 630,
    alt: "An AI agent in your workspace connects to Egbe, which provides tools for your business.",
  },
  sections,
  Content: Article,
};

function Article() {
  return (
    <>
      <section id={sections[0][0]}>
        <h2>{sections[0][1]}</h2>
        <p><strong>Bring your own agent (BYOA)</strong> means using the AI agent you already work with, in a workspace you choose, and connecting it to Egbe for business tasks. You keep your agent and project files. Egbe gives the agent access to the connected business’s tools, instructions, and resources.</p>
        <p>For example, you can have Codex inspect a product you built, then use Egbe to research acquisition options. Connecting the agent makes those tools available; it does not mean you have authorized a campaign or a budget.</p>
        <dl className="term-list">
          <div><dt>Your agent and workspace</dt><dd>Run the agent and its commands and hold the files it works on.</dd></div>
          <div><dt>Egbe OS</dt><dd>Connects the agent to services for your business. Skills explain how to use them; playbooks guide decisions such as choosing and evaluating a channel.</dd></div>
          <div><dt>Product hosting</dt><dd>Serves a published site or app independently of your chat. A recurring agent task is different: its agent environment must be available to run it.</dd></div>
        </dl>
      </section>

      <section id={sections[1][0]}>
        <h2>{sections[1][1]}</h2>
        <p>If you already have product code, plans or research, open the agent in that project rather than starting in your Downloads folder or a blank chat. If you have only an idea, a dedicated empty folder is enough to start.</p>
        <p>Already running a product on Polsia? <a href="/blog/polsia-alternatives/">Compare four ways to handle your next task</a>.</p>
        <p>For a full setup, choose a workspace that keeps its files between sessions and lets the agent read project instructions, run shell commands, use Python 3.10 or later, and make HTTPS requests. A persistent remote workspace can work as well as a local folder. A chat connector alone doesn’t give the chat a terminal or persistent project files.</p>
      </section>

      <section id={sections[2][0]}>
        <h2>{sections[2][1]}</h2>
        <p>First pick the connection method for the agent you intend to use. The installation commands and sign-in steps live in the <a href={connectionGuide}>BYOA documentation</a> so you don’t have to rely on commands copied into a blog post.</p>
        <dl className="term-list">
          <div><dt>Claude Code, Codex, OpenCode, Hermes or Gemini CLI</dt><dd>Use the supported plugin or extension in your project folder. Follow the agent-specific guide, reopen the agent if required, then sign in and approve the connection in your browser. Start with the <a href={`${docsUrl}agents/claude-code/`}>Claude Code</a> or <a href={`${docsUrl}agents/codex/`}>Codex guide</a>, or use the full list linked above.</dd></div>
          <div><dt>Claude app or Cowork</dt><dd>Use the Egbe connector. If you need shell commands or project files, continue the work in a suitable workspace instead of assuming the connector supplies those.</dd></div>
          <div><dt>OpenClaw</dt><dd>Start in Dashboard to get its one-time connection code, then follow the OpenClaw instructions in the BYOA guide.</dd></div>
          <div><dt>Devin or another agent</dt><dd>Use the matching Dashboard instructions, or choose <strong>Other agent</strong> for the standard connection. Keep any project-specific key private and follow the setup instructions for that environment.</dd></div>
        </dl>
        <p>With the plugin route you can start before you have an Egbe account. Sign in when prompted, then ask the agent to connect the business you already use or help you create your first one. If you already have an Egbe business, check the selected business and folder before continuing.</p>
      </section>

      <section id={sections[3][0]}>
        <h2>{sections[3][1]}</h2>
        <p>A useful first check is a small task with a clear finish. For a live product with an existing landing page, try this:</p>
        <blockquote>
          <p>Read the product notes and any previous acquisition tests in this project. Tell me which channel you’d test next, what evidence supports it, and what result would change your mind. Don’t publish anything, contact anyone, or spend money.</p>
        </blockquote>
        <p>Before adding more work, look for three things:</p>
        <ol>
          <li><strong>The right business.</strong> The agent names the business and shows which project files or existing data it used.</li>
          <li><strong>A decision you can inspect.</strong> The recommendation distinguishes what is known from what needs checking. A channel suggestion alone is not evidence that it will work.</li>
          <li><strong>A useful handoff.</strong> The agent can point to where it will keep the agreed plan, so another session can pick it up.</li>
        </ol>
        <p>Already have a campaign that brought in paying customers? <a href="/blog/claude-code-for-marketing/">Draft a repeat test with Claude Code</a> using your last results and one change to the ad.</p>
        <p>If the agent cannot find its tools, check that you reopened the session after installation and approved the correct connection. For environment-specific problems, follow the <a href={quickstart}>Egbe Quickstart</a> for your workspace.</p>
      </section>

      <section id={sections[4][0]}>
        <h2>{sections[4][1]}</h2>
        <p>To switch agents or machines, bring across the repository and the project artifacts that explain what’s underway. Connect the new environment to the same Egbe business and verify that it can read the right project. Don’t rely on a chat transcript as the only record of a plan.</p>
        <p>For a recurring report, <a href="/blog/marketing-stack-for-ai-agents/">trace first payments to their sources</a> and keep the counting rule with your project.</p>
        <p>If the old setup has a recurring task, check where it runs before enabling a replacement. Otherwise two agents can act on the same work. Use the <a href={`${connectionGuide}#continue-with-another-agent-or-computer`}>connection guide’s handoff steps</a> for the switch.</p>
      </section>

      <section id={sections[5][0]}>
        <h2>{sections[5][1]}</h2>
        <h3>Do I have to switch to a different AI agent?</h3>
        <p>No. Use a supported agent you already work with, or check the standard connection and its workspace requirements if your agent does not have a dedicated plugin.</p>
        <h3>Does Egbe keep my local agent running when I close it?</h3>
        <p>No. A product deployed on Egbe hosting can stay online independently, but scheduled agent work needs an available agent environment. Check where the task runs before you rely on it.</p>
        <h3>Does connecting my agent authorize spending?</h3>
        <p>Connecting gives the agent access to the selected business. Before a task that could spend money, agree with your agent on the allowed actions and budget, and check <a href={accessAndCosts}>which services and costs apply</a>.</p>
      </section>

      <aside className="blog-article-cta" aria-label="Next step">
        <h2>Ready to connect your agent?</h2>
        <p>Choose the business your agent will work with or create your first one in Egbe.</p>
        <a className="blog-button" href={dashboardUrl} data-umami-event="blog_byoa_connect_agent">Connect your agent to Egbe</a>
      </aside>
    </>
  );
}
