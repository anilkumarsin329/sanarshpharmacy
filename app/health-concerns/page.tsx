import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Tilt } from "@/components/tilt";
import { PageHead } from "@/components/ui";
import { concerns } from "@/lib/data";
export const metadata: Metadata = { title: "Health concerns" };
export default function Page() {
  return <main><PageHead title="Health concerns" text="Start from how you feel. Each page has simple self-care, signs to see a doctor, and related products." crumbs={[["Health concerns"]]} /><ul className="wrap grid gap-4 py-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:py-14">{concerns.map((c) => <li key={c.slug}><Tilt className="h-full"><Link href={`/health-concerns/${c.slug}`} className="flex h-full items-center gap-4 rounded-3xl bg-mint p-5 sm:flex-col sm:items-start"><Image src={`/i/${c.slug}.webp`} alt="" width={320} height={320} sizes="150px" className="lift size-24 sm:size-36" /><div><h2 className="text-xl">{c.name}</h2><p className="mt-1.5 leading-snug">{c.blurb}</p></div></Link></Tilt></li>)}</ul></main>;
}
