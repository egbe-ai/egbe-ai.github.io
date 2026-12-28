"use client";

import { useRef, useState, type FormEvent } from "react";
import { PromptDialog } from "../prompt";
import { countFlow } from "../flow-events";
import { redditInfo } from "./brief-info";
import { publicPage } from "../public-page";
import styles from "../solution.module.css";

const info = { ...redditInfo, flow: "site" };

const research = `Find recent Reddit discussions relevant to my customers. Use egbe-os-search if needed. Read the replies and community rules before recommending anything. Filter out irrelevant, closed or fully answered threads.

Show me up to three useful results, each with a dated source link and a reason it fits.
1. Find a potential customer asking for help and draft a useful reply.
2. Find a conversation where I can add something new. Give me a concrete tip to share and a follow-up question.
3. Find a recurring question and suggest a community, title and original post based on my own experience. Ask for an example if needed. Never invent results.

Return fewer results if the evidence is thin. Flag gaps in the rules and respect restrictions on AI content. Leave out promotional links. Only mention my product if useful and allowed, and disclose my role.`;

function makeTask(value: string) {
  const source = publicPage(value);
  if (!source) return;
  const url = new URL(source);
  if (/(^|\.)reddit\.com$/.test(url.hostname) || url.hostname === "redd.it") {
    const post = url.hostname === "redd.it"
      ? url.pathname.match(/^\/([a-z0-9]+)\/?$/i)
      : url.pathname.match(/^\/(?:r\/[\w]+\/)?comments\/([a-z0-9]+)(?:\/|$)/i);
    if (!post) return;
    return "Find threads like https://www.reddit.com/comments/" + post[1] + "/ for my product. Ask what I sell if needed. Identify the problem, the workaround and the phrases people use.\n\n" + research;
  }
  return "Read my product page at " + source + " and use my Egbe product notes if available. Identify the buyer, the problem and three phrases that buyer might use on Reddit. Ask if the product or buyer is unclear.\n\n" + research;
}

export function BriefBuilder() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [task, setTask] = useState("");
  const [error, setError] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    const prompt = makeTask(input.current!.value);
    if (!prompt) {
      setError(true);
      input.current?.focus();
      return;
    }
    if (!dialog.current) return;
    setTask(prompt);
    // A valid submission is the explicit choice of the custom Reddit workflow.
    void countFlow(info, "select");
    dialog.current.showModal();
    void countFlow(info, "open");
  }

  return (
    <div className={styles.builder}>
      <div>
        <h3>Try it with your product</h3>
        <p>Start with your website or a thread that brought you a customer.</p>
      </div>
      <form onSubmit={submit} aria-label="Build a Reddit prompt">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
          <path d="M10 13.5a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4l-1.6 1.6m2.4 5a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4l1.6-1.6"/>
        </svg>
        <input id="reddit-url" aria-label="Your website or a Reddit thread" placeholder="Your website or a Reddit thread" inputMode="url"
          autoComplete="off" autoCapitalize="off" spellCheck={false} ref={input} maxLength={1024}
          aria-invalid={error} aria-describedby={error ? "hint" : undefined} onChange={() => setError(false)} />
        <button type="submit" className={styles.primary}>Build my prompt <span aria-hidden="true">→</span></button>
      </form>
      {error && <span id="hint" className={styles.error} role="alert">Enter a website like egbe.ai or a full Reddit post URL with /comments/.</span>}
      <PromptDialog info={info} dialog={dialog} task={task} />
    </div>
  );
}
