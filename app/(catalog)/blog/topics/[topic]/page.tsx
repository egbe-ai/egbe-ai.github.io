import { notFound } from "next/navigation";
import { topics } from "../../../../../lib/blog-catalog";
import { Catalog, catalogMetadata } from "../../catalog";

type Props = { params: Promise<{ topic: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return topics.map(({ key }) => ({ topic: key }));
}

async function current({ params }: Props) {
  const { topic } = await params;
  return topics.find(item => item.key === topic) ?? notFound();
}

export async function generateMetadata(props: Props) {
  return catalogMetadata(1, await current(props));
}

export default async function Topic(props: Props) {
  return <Catalog page={1} topic={await current(props)} />;
}
