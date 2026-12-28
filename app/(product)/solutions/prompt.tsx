"use client";

import { useRef, useState, type RefObject } from "react";
import { dashboardUrl } from "../../../lib/site";
import { countFlow, flowTracker, type FlowKey } from "./flow-events";
import { publicPage } from "./public-page";
import styles from "./solution.module.css";

const setup = "If needed, connect Egbe first using the agent instructions at https://docs.egbe.ai/start/connect-agent.md. I’ll sign in when prompted.";

export type PromptInfo = FlowKey & { name: string; instructions: string };

export function WorkflowChoice({ event, flow, first }: FlowKey & { first: boolean }) {
  return (
    <input type="radio" name="workflow" id={"flow-" + flow} defaultChecked={first} aria-controls={"steps-" + flow}
      onChange={() => countFlow({ event, flow }, "select")} />
  );
}

export function PromptDialog({ dialog, task, info, label }: {
  dialog: RefObject<HTMLDialogElement | null>; task: string; info: PromptInfo; label?: string;
}) {
  const reddit = info.event === "reddit";
  const heading = reddit ? "Your Reddit prompt" : "Your agent prompt";
  const [includeSetup, setIncludeSetup] = useState(true);
  const [status, setStatus] = useState("");
  const message = useRef<HTMLTextAreaElement>(null);
  const [site, setSite] = useState("");
  const url = publicPage(site);
  const invalid = Boolean(site.trim() && !url);
  const prompt = [
    includeSetup && setup,
    url && "My product page is " + url + ".",
    task,
    info.instructions,
  ].filter(Boolean).join("\n\n");

  async function copy() {
    // Require permission both at the click and when the asynchronous write settles.
    const countResult = Boolean(flowTracker());
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      if (countResult) void countFlow(info, "failed");
      message.current?.focus();
      message.current?.select();
      setStatus("Text selected. Use your device’s copy command.");
      return;
    }
    if (countResult) void countFlow(info, "copied");
    setStatus("Copied. Paste it into your agent to start.");
  }

  return (
    <dialog className={styles.dialog} ref={dialog} aria-label={heading}
      onClose={() => setStatus("")} onClick={event => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.current?.close();
      }}>
      <button className={styles.close} type="button" aria-label="Close" onClick={() => dialog.current?.close()}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M5 5l10 10M15 5 5 15" />
        </svg>
      </button>
      <div className={styles.kicker}>{info.name}</div>
      <h2>{label ?? heading}</h2>
      <p>Paste this into your agent. The prompt asks it to confirm costs with you first.</p>
      {!reddit && (
        <label className={styles.website}>Product website (optional)
          <input inputMode="url" autoCapitalize="off" autoComplete="off" spellCheck={false}
            value={site} placeholder="yourproduct.com" maxLength={1024} aria-invalid={invalid}
            onChange={event => { setSite(event.target.value); setStatus(""); }} />
          {invalid && <span className={styles.error}>Enter a public website or leave this blank.</span>}
        </label>
      )}
      <label><input type="checkbox" checked={includeSetup} onChange={event => {
        setIncludeSetup(event.target.checked);
        setStatus("");
      }} />Include Egbe setup instructions</label>
      <textarea aria-label="Prompt for your agent" ref={message} readOnly value={prompt} />
      <button className={styles.primary} type="button" disabled={invalid} onClick={copy} data-umami-event={"solutions_" + info.event + "_copy"}>Copy prompt</button>
      <small role="status">{status}</small>
      <div className={styles.promptSignup}>
        New to Egbe? <a href={dashboardUrl} onClick={() => countFlow(info, "signup")}
          data-umami-event={"solutions_" + info.event + "_prompt_sign_up"}>Sign up free <span aria-hidden="true">→</span></a>
      </div>
    </dialog>
  );
}

export function TaskPrompt({ label, prompt, info }: { label: string; prompt: string; info: PromptInfo }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className={styles.getPrompt} type="button" aria-label={"Get prompt for " + label}
        onClick={() => {
          if (!dialog.current) return;
          dialog.current.showModal();
          void countFlow(info, "open");
        }}>Get prompt <span aria-hidden="true">↗</span></button>
      <noscript><details><summary>Read prompt</summary><p>{setup} {prompt} {info.instructions}</p></details></noscript>
      <PromptDialog info={info} dialog={dialog} task={prompt} label={label} />
    </>
  );
}
