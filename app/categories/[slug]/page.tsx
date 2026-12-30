import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Listing } from "@/components/listing";
import { Loading, PageHead } from "@/components/ui";
import { categories, img } from "@/lib/data";
export const generateStaticParams = () => categories.map(({ slug }) => ({ slug }));
const find = async (p: Promise<{ slug: string }>) => { const { slug } = await p; return categories.find((c) => c.slug === slug); };
export async function generateMetadata({ params }: PageProps<"/categories/[slug]">): Promise<Metadata> { const c = await find(params); return { title: c?.name, description: c?.blurb }; }
export default async function Page({ params }: PageProps<"/categories/[slug]">) {
  const c = await find(params);
  if (!c) notFound();
  return <main><PageHead title={c.name} text={`${c.blurb}.`} crumbs={[["Categories", "/categories"], [c.name]]} tint={c.tint} image={img(c.cover)} /><Suspense fallback={<Loading />}><Listing lock={{ category: c.slug }} /></Suspense></main>;
}
