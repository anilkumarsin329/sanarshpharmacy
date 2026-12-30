import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Tilt } from "@/components/tilt";
import { PageHead } from "@/components/ui";
import { categories, img, products } from "@/lib/data";
export const metadata: Metadata = { title: "Categories" };
export default function Page() {
  return <main><PageHead title="Categories" text="Eight aisles, from fever tablets to fitness." crumbs={[["Categories"]]} /><ul className="wrap grid gap-4 py-10 sm:grid-cols-2 sm:gap-5 lg:py-14">{categories.map((c) => <li key={c.slug}><Tilt max={5} className="h-full"><Link href={`/categories/${c.slug}`} className="flex h-full items-center justify-between gap-2 overflow-hidden rounded-3xl p-5 sm:p-7" style={{ background: c.tint }}><div className="min-w-0"><h2 className="text-2xl sm:text-3xl">{c.name}</h2><p className="mt-2 leading-snug">{c.blurb}</p><p className="mt-4 font-bold">{products.filter((p) => p.category === c.slug).length} products</p></div><Image src={img(c.cover)} alt="" width={560} height={560} sizes="220px" className="lift w-32 shrink-0 sm:w-48" /></Link></Tilt></li>)}</ul></main>;
}
