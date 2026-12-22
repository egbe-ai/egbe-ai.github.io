import { notFound } from "next/navigation";
import { pageCount } from "../../../../../lib/blog-catalog";
import { Catalog, catalogMetadata } from "../../catalog";

type Props = { params: Promise<{ number: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return Array.from({ length: pageCount - 1 }, (_, i) => ({ number: String(i + 2) }));
}

export async function generateMetadata({ params }: Props) {
  return catalogMetadata(Number((await params).number));
}

export default async function Archive({ params }: Props) {
  const page = Number((await params).number);
  if (!Number.isInteger(page) || page < 2 || page > pageCount) notFound();
  return <Catalog page={page} />;
}
