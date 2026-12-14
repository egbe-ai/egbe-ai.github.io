"use client";

import { useState } from "react";

export function PlanPrompt({ children }: { children: string }) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(children);
      setStatus("Copied");
    } catch {
      setStatus("Select the text above to copy it.");
    }
  }

  return (
    <blockquote>
      <p>{children}</p>
      <div className="plan-copy">
        <button type="button" onClick={copy}>Copy prompt</button>
        <span role="status">{status}</span>
      </div>
    </blockquote>
  );
}
