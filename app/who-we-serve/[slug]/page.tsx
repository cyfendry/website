import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MarketDetail from "@/components/MarketDetail";
import { getMarket, marketHref, markets } from "@/lib/markets";

type Props = { params: Promise<{ slug: string }> };
const list = () => markets.filter((m) => m.sector !== "public");

export function generateStaticParams() {
  return list().map((m) => ({ slug: m.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = getMarket((await params).slug);
  if (!m) return {};
  return { title: m.name, description: m.summary, alternates: { canonical: marketHref(m) } };
}

export default async function Page({ params }: Props) {
  const slug = (await params).slug;
  const m = list().find((x) => x.slug === slug);
  if (!m) notFound();
  return <MarketDetail m={m} />;
}
