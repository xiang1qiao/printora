import { products, title } from "../../data";
import { notFound } from "next/navigation";
import Detail from "./detail";
export function generateStaticParams() {
  return products.map(({ id }) => ({ id }));
}
async function find(params: Promise<{ id: string }>) {
  const { id } = await params;
  return products.find((p) => p.id === id) ?? notFound();
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return { title: title(await find(params)) };
}
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return <Detail p={await find(params)} />;
}
