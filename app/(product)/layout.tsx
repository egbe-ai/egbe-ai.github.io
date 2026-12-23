import type { ReactNode } from "react";
import { SiteTracking } from "../../components/site-tracking";

export default function SolutionLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      {/* Keep website and thread inputs out of session replays. */}
      <SiteTracking recordSession={false} />
    </>
  );
}
