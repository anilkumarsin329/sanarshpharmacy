import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/post-card";
import { ProductCard } from "@/components/product";
import { PageHead } from "@/components/ui";
import { bySlug, img, posts } from "@/lib/data";
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));
const find = async (p: Promise<{ slug: string }>) => { const { slug } = await p; return posts.find((c) => c.slug === slug); };
export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> { const p = await find(params); return { title: p?.title, description: p?.intro }; }
export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const p = await find(params);
  if (!p) notFound();
  const item = bySlug[p.cover];
  return <main><PageHead title={p.title} text={p.intro} crumbs={[["Health blog", "/blog"], [p.topic]]} tint={p.tint} image={img(p.cover)} />
    <div className="wrap grid items-start gap-10 py-10 lg:grid-cols-[1fr_290px] lg:py-14"><article className="max-w-[68ch] text-lg leading-[1.75]">{p.body.map(([h, t]) => <section key={h} className="mb-8"><h2 className="text-2xl sm:text-3xl">{h}</h2><p className="mt-3">{t}</p></section>)}<p className="border-t border-line pt-5 text-base text-soft">General information, not medical advice. Ask your doctor or pharmacist about your own situation.</p></article>
      {item && !item.rx && <aside className="lg:sticky lg:top-36"><h2 className="mb-3 text-xl">In this article</h2><ProductCard p={item} /></aside>}</div>
    <section className="bg-mint"><div className="wrap py-12"><h2 className="mb-6 text-3xl">Keep reading</h2><ul className="grid gap-5 md:grid-cols-3">{posts.filter((x) => x.slug !== p.slug).slice(0, 3).map((x) => <li key={x.slug}><PostCard p={x} /></li>)}</ul></div></section></main>;
}
