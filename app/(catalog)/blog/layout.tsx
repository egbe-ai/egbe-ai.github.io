import type { ReactNode } from "react";
import BlogLayout from "../../(site)/blog/layout";
import { SiteTracking } from "../../../components/site-tracking";

// Never load session replay on a document that can contain a search query.
export default function CatalogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <BlogLayout>{children}</BlogLayout>
      <SiteTracking recordSession={false} />
    </>
  );
}
