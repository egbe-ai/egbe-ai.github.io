import { getMetadata } from "../../../../lib/site";
import { redditPath, solutions } from "../../../../lib/solutions";
import { Example } from "./examples";
import { BriefBuilder } from "./brief";
import { RedditCapabilities } from "./capabilities";
import { SolutionPage } from "../solution-page";
import styles from "../solution.module.css";

const title = "Reddit marketing tools for organic replies and posts | Egbe";
const description = "Find Reddit conversations where your product can help. Egbe helps your AI agent check community rules, draft replies and posts, and see what to try next.";
const reddit = solutions.find(solution => solution.id === "reddit-marketing")!;
export const metadata = getMetadata({ path: redditPath, title, description });

const redditPrompt = "Use Egbe’s Reddit playbook. Ask for my website or a thread that brought me customers. Check public discussions, existing replies and community rules. Show only useful matches with dated links. Draft a reply to a potential customer, suggest a tip I can share in another discussion and turn a recurring question into an original post. Ask for my experience first. Only include results supported by the evidence. Flag gaps, disclose my role where relevant and ask before spending. Don’t publish anything.";

const questions = [
  ["I already use Claude or Codex. Why add Egbe?", "Egbe gives your agent Reddit research tools and a playbook for finding unanswered questions. It uses your product notes to suggest what you can add to each discussion. You can ask it to repeat the search next week."],
  ["Will my agent post on Reddit?", "You post from your own account. The agent drafts the text and flags rules it couldn’t check. You can edit the draft or leave the discussion alone."],
  ["Can I start with a thread that brought me a customer?", "Yes. Give your agent the link. It looks for the words that person used and searches for similar questions in other communities."],
  ["Can I get a fresh list every morning?", "Yes, if your agent can run scheduled tasks. Ask it to remember what it has seen and bring back only new questions that still need an answer."],
  ["How do I know if Reddit brings in customers?", "Look for people who tell you they found you on Reddit. Where links are allowed, use a different tracking link for each post. If you only know that someone came from Reddit, the exact post remains unknown."],
  ["What does it cost?", <>You can build a prompt here for free. Searches and reading public pages can cost money. The prompt tells your agent to ask before spending. <a href="/pricing/">See pricing</a></>],
] as const;

export default function RedditMarketing() {
  return (
    <SolutionPage solution={reddit} title={title} description={description}
      headline={<>Find customers <span>on Reddit.</span></>}
      pitch="Egbe gives your agent Reddit search and a playbook for useful replies. Find open questions from potential customers and get a draft you can post yourself."
      heading="Where can you join the conversation?"
      workflow="The Reddit playbook helps your agent spot unanswered questions, check the community rules and draft a reply based on your experience."
      capabilities={<RedditCapabilities />} questions={questions} closing="Find your first thread to answer">
      <BriefBuilder />
      <details className={styles.evidence}>
        <summary>See real Reddit threads and our draft responses</summary>
        <div className={styles.workbench}><Example /></div>
      </details>
      <noscript><p id="starter" className={styles.fallback}>{redditPrompt}</p></noscript>
    </SolutionPage>
  );
}
