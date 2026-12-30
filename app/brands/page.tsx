import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHead } from "@/components/ui";
import { brands, img, products } from "@/lib/data";
import { Tilt } from "@/components/tilt";
export const metadata: Metadata = { title: "Brands" };
export default function Page() {
  return <main><PageHead title="Brands" text="Find everything from a name you already trust." crumbs={[["Brands"]]} /><ul className="wrap grid gap-4 py-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:py-14">{brands.map((b) => { const ps = products.filter((p) => p.brand === b.name); return <li key={b.slug}><Tilt max={6} className="h-full"><Link href={`/brands/${b.slug}`} className="flex h-full flex-col overflow-hidden rounded-3xl p-5 text-white sm:p-6" style={{ background: b.color }}><h2 className="text-3xl">{b.name}</h2><p className="mt-1.5">{b.about}</p><div className="mt-6 flex flex-wrap items-center gap-3"><div className="flex -space-x-3">{ps.slice(0, 3).map((p) => <span key={p.slug} className="grid size-16 place-items-center rounded-full xl:size-20 bg-white ring-4" style={{ "--tw-ring-color": b.color } as React.CSSProperties}><Image src={img(p.slug)} alt="" width={64} height={64} /></span>)}</div><b className="ml-auto">{ps.length} {ps.length === 1 ? "product" : "products"}</b></div></Link></Tilt></li>; })}</ul></main>;
}
