import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Listing } from "@/components/listing";
import { Loading, PageHead } from "@/components/ui";
import { concerns } from "@/lib/data";
export const generateStaticParams = () => concerns.map(({ slug }) => ({ slug }));
const find = async (p: Promise<{ slug: string }>) => { const { slug } = await p; return concerns.find((c) => c.slug === slug); };
export async function generateMetadata({ params }: PageProps<"/health-concerns/[slug]">): Promise<Metadata> { const c = await find(params); return { title: c?.name, description: c?.blurb }; }
export default async function Page({ params }: PageProps<"/health-concerns/[slug]">) {
  const c = await find(params);
  if (!c) notFound();
  return <main><PageHead title={c.name} text={c.blurb} crumbs={[["Health concerns", "/health-concerns"], [c.name]]} image={`/i/${c.slug}.webp`} />
    <section className="wrap grid gap-5 pt-10 lg:grid-cols-[1.6fr_1fr]"><div className="panel"><h2 className="text-2xl">Simple steps at home</h2><ul className="mt-4 list-disc space-y-2.5 pl-5 text-[17px] leading-relaxed marker:text-leaf">{c.tips.map((t) => <li key={t}>{t}</li>)}</ul></div><div className="rounded-3xl bg-[#fde7e4] p-5 sm:p-7"><h2 className="text-2xl">When to see a doctor</h2><p className="mt-4 text-[17px] leading-relaxed">{c.doctor}</p></div></section>
    <Suspense fallback={<Loading />}><Listing lock={{ concern: c.slug }} /></Suspense></main>;
}
