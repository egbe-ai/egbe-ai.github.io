"use client";

import { useState } from "react";
import styles from "../solution.module.css";

const examples = [
  {
    goal: "Find potential customers",
    question: "How can I use Claude to reach more users for my open-source project?",
    community: "r/ClaudeAI",
    url: "https://www.reddit.com/r/ClaudeAI/comments/1veptlq/how_are_you_using_claude_for_marketing/",
    output: "A reply for a founder",
    context: "Egbe’s Reddit playbook suggests answering one specific point from the post. This founder built a memory tool, so the reply starts with a problem their users might recognize.",
    draft: <>You mentioned your tool helps Claude remember things between chats. Ask Claude to find Reddit posts where people say they keep explaining their codebase. Pick one example and show what Claude remembers in a fresh chat with and without your tool.</>,
    note: "The community asks for practical advice about Claude. We left out the pitch.",
    reference: "r/ClaudeAI rules · Checked Dec 23, 2026",
    href: "https://www.reddit.com/r/ClaudeAI/about/",
  },
  {
    goal: "Join relevant conversations",
    question: "Where do potential customers talk about their problems?",
    community: "r/SaaS",
    url: "https://www.reddit.com/r/SaaS/comments/1rws0qj/how_do_you_actually_find_where_your_target/",
    output: "A tip to share",
    context: "Egbe’s playbook helps your agent spot what the conversation still needs. Here someone asked for an example, so the draft shows one search they can try.",
    draft: <>Search for the workaround your customers use today. If you sell invoicing software, try “tracking unpaid invoices in Sheets.” Look at the ten newest results. Which community has the most people asking for a better way?</>,
    note: "You can invite a follow-up by asking what their customers still do by hand.",
    reference: "r/SaaS guidelines on self-promotion",
    href: "https://www.reddit.com/r/SaaS/comments/1slno92/new_rule_against_selfpromo/",
  },
  {
    goal: "Create original posts",
    question: "How do you spot what changed when Codex rewrites a plan?",
    community: "r/OpenaiCodex",
    url: "https://www.reddit.com/r/OpenaiCodex/comments/1x4r18s/how_do_you_review_and_incrementally_refine_plans/",
    output: "A draft post",
    context: "The thread asks how to spot a lost requirement. Your agent can match that question to two consecutive drafts from Egbe Labs and show the exact change.",
    draft: <>
      <strong>Our Codex plan got five words shorter. A required step disappeared.</strong>
      At Egbe Labs, we asked Codex to revise a language app plan 100 times. In draft 89, learners had to ask where to pick up an order. In draft 90, they could finish by picking the right counter.
      <span>Try asking Codex, “What can a user do now that they couldn’t do in the previous draft?”</span>
    </>,
    reference: "See the two drafts in the Egbe Labs study",
    href: "/blog/how-to-review-ai-plan-changes/#learner",
  },
];

export function Example() {
  const [selected, setSelected] = useState(0);
  return (
    <div className={styles.example}>
      <div className={styles.product}>
        <img src="/favicon.svg" width="32" height="32" alt="" />
        <strong>egbe.ai</strong>
        <span>Real discussions · Sample drafts · Nothing posted</span>
      </div>
      <div className={styles.threads} role="group" aria-label="Choose a Reddit goal">
        {examples.map(({ goal, question }, index) => (
          <button key={goal} type="button" onClick={() => {
            setSelected(index);
            if (window.matchMedia("(max-width: 700px)").matches) {
              // The selected draft determines the panel height on narrow screens.
              requestAnimationFrame(() => document.getElementById("example-output")?.scrollIntoView({ block: "nearest" }));
            }
          }} aria-pressed={selected === index} aria-controls="example-output">
            <strong><img src="/solutions/icons/reddit-marketing.svg" alt="" width="17" height="17" />{goal}</strong>
            {question}
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m5 2 6 6-6 6"/></svg>
          </button>
        ))}
      </div>
      <div className={styles.results} id="example-output" aria-live="polite" aria-atomic="true">
        {examples.map((example, index) => (
          <article className={styles.result} key={example.goal} data-active={selected === index}>
            <noscript><h3>{example.goal}</h3><p>{example.question}</p></noscript>
            <div className={styles.resultHeading}>
              <strong>{example.output}</strong>
              <a href={example.url} target="_blank" rel="noopener noreferrer" aria-label={"Open original thread on " + example.community}>{example.community} ↗</a>
            </div>
            <p>{example.context}</p>
            <div className={styles.note}>{example.draft}</div>
            <div className={styles.reference}>
              {example.note}
              <a href={example.href} target="_blank" rel="noopener noreferrer">{example.reference} ↗</a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
