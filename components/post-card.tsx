import Image from "next/image";
import Link from "next/link";
import { img, type Post } from "@/lib/data";
import { Tilt } from "./tilt";
export function PostCard({ p }: { p: Post }) {
  return <Tilt max={6} className="h-full"><Link href={`/blog/${p.slug}`} className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white"><div className="grid h-52 place-items-center overflow-hidden" style={{ background: p.tint }}><Image src={img(p.cover)} alt="" width={560} height={560} sizes="230px" className="lift w-52" /></div><div className="p-5"><p className="text-sm font-semibold text-soft">{p.topic}, {p.minutes} min read</p><h3 className="mt-1.5 text-xl">{p.title}</h3></div></Link></Tilt>;
}
