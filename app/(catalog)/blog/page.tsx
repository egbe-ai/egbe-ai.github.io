import { Catalog, catalogMetadata } from "./catalog";

export const metadata = catalogMetadata(1);

export default function BlogPage() {
  return <Catalog page={1} />;
}
