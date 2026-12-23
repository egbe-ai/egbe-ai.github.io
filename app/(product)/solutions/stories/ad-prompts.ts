// These instructions are copied into the visitor's agent. The site never runs them.
export function monitorCampaign(checks: string) {
  return checks + " " +
    "Check now. Match reporting periods and distinguish missing data from zero. Agree on cadence, timezone, end date, report location and stop rules. " +
    "Use my agent’s scheduler only with my approval. Verify registration and a read-only check, or give me a one-time report if scheduling is unavailable. " +
    "Default to reporting only. Pause only the named campaign under an explicitly authorized stop rule, verify the pause and report why. " +
    "Scheduled checks cannot guarantee a real-time spending cap. Never restart delivery or raise spend.";
}

export function optimizeCampaign(change: string) {
  return change + " " +
    "If the data is incomplete or too early, explain what to check next and stop. Otherwise show the baseline, expected impact, risk and rollback condition. " +
    "Apply only the specific change I authorize. Preserve unrelated settings, verify saved state and record the result. " +
    "Never raise the approved spending limit or restart delivery. Compare equivalent periods after the agreed window using an authorized schedule, or give me a review date.";
}
