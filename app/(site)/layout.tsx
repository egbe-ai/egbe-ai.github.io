import type { ReactNode } from "react";
import { SiteTracking } from "../../components/site-tracking";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <SiteTracking />
    </>
  );
}
