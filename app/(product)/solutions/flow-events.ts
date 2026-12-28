import type { SolutionId } from "../../../lib/solutions";

// Only use identifiers from the published stories, never form or prompt text.
export type FlowKey = { event: SolutionId | "reddit"; flow: string };
type Action = "select" | "open" | "copied" | "failed" | "signup";

export function flowTracker() {
  const site = window as Window & {
    egbeWebsiteTrackingAllowed?: () => boolean;
    umami?: { track?: (name: string) => unknown };
  };
  try {
    if (site.egbeWebsiteTrackingAllowed?.() && site.umami?.track) return site.umami;
  } catch {
    // Unknown consent is never permission to count.
  }
}

export async function countFlow({ event, flow }: FlowKey, action: Action) {
  try {
    // Keep the older "solutions_reddit_*" placement events unchanged.
    const slug = event === "reddit" ? "reddit-marketing" : event;
    await flowTracker()?.track?.(`sol_${slug}_${flow}_${action}`);
  } catch {
    // Measurement must never block the prompt, clipboard or Dashboard link.
  }
}
