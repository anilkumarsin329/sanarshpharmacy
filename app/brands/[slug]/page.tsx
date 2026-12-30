import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Listing } from "@/components/listing";
import { Loading, PageHead } from "@/components/ui";
import { brands, img, products } from "@/lib/data";
export const generateStaticParams = () => brands.map(({ slug }) => ({ slug }));
const find = async (p: Promise<{ slug: string }>) => { const { slug } = await p; return brands.find((c) => c.slug === slug); };
export async function generateMetadata({ params }: PageProps<"/brands/[slug]">): Promise<Metadata> { const b = await find(params); return { title: b?.name, description: b?.about }; }
export default async function Page({ params }: PageProps<"/brands/[slug]">) {
  const b = await find(params);
  if (!b) notFound();
  const first = products.find((p) => p.brand === b.name);
  return <main><PageHead title={b.name} text={`${b.about}.`} crumbs={[["Brands", "/brands"], [b.name]]} image={first && img(first.slug)} /><Suspense fallback={<Loading />}><Listing lock={{ brand: b.name }} /></Suspense></main>;
}
