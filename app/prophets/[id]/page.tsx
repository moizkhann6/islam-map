import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProphetDetail from "@/components/ProphetDetail";
import { prophetData, prophetById, allRefs } from "@/lib/prophets";
import { getVerses } from "@/lib/quran";

export const revalidate = 3600;

export function generateStaticParams() {
  return prophetData.prophets.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = prophetById[id];
  return { title: p ? `${p.name.en} | Islam Map` : "Islam Map" };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!prophetById[id]) notFound();
  const verses = await getVerses(allRefs(prophetById[id]));
  return <ProphetDetail id={id} verses={verses} />;
}
