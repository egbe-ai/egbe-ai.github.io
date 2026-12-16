"use client";

import { useState } from "react";

type Props = { children: string; label?: string; trackPlan?: boolean };

export function PlanPrompt({ children, label = "Copy prompt", trackPlan = false }: Props) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(children);
    } catch {
      setStatus("Select the text above to copy it.");
      return;
    }
    setStatus("Copied");
    if (trackPlan) {
      const analytics = (window as Window & { umami?: { track?: (name: string) => void } }).umami;
      analytics?.track?.("blog_acquisition_plan_copy");
    }
  }

  return (
    <blockquote>
      <p style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{children}</p>
      <div className="plan-copy">
        <button type="button" onClick={copy}>{label}</button>
        <span role="status">{status}</span>
      </div>
    </blockquote>
  );
}
