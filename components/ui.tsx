import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export function Crumbs({ items }: { items: [string, string?][] }) {
  return <nav aria-label="Breadcrumb"><ol className="flex flex-wrap items-center gap-1 text-sm font-semibold text-soft">
    {[["Home", "/"] as [string, string?], ...items].map(([l, h], i) => <li key={l} className="flex items-center gap-1">{i > 0 && <ChevronRight size={14} aria-hidden />}{h ? <Link href={h} className="py-1.5 hover:text-teal">{l}</Link> : <span aria-current="page" className="text-ink">{l}</span>}</li>)}
  </ol></nav>;
}
export function PageHead({ title, text, crumbs, tint = "var(--color-mint)", image, children }: { title: string; text?: string; crumbs: [string, string?][]; tint?: string; image?: string; children?: ReactNode }) {
  return <div style={{ background: tint }} className="overflow-hidden"><div className="wrap flex items-center justify-between gap-6 py-7 sm:py-10">
    <div className="flex-1"><Crumbs items={crumbs} /><h1 className="mt-2 text-[clamp(1.9rem,4.4vw,3.2rem)]">{title}</h1>{text && <p className="mt-3 max-w-xl text-[17px] leading-relaxed">{text}</p>}{children}</div>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {image && <img src={image} alt="" className="-my-8 hidden size-44 shrink-0 object-contain sm:block lg:size-52" />}
  </div></div>;
}
export function Empty({ image, title, text, href, cta, page }: { page?: boolean; image: string; title: string; text: string; href: string; cta: string }) {
  const H = page ? "h1" : "h2";
  return <div className="mx-auto flex max-w-md flex-col items-center py-12 text-center">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={image} alt="" className="size-44 object-contain" /><H className="mt-4 text-2xl">{title}</H><p className="mt-2 text-soft">{text}</p><Link href={href} className="btn btn-main mt-6">{cta}</Link></div>;
}
export const Loading = () => <div className="wrap min-h-[60vh] py-16" role="status"><span className="sr-only">Loading</span><div className="h-9 w-56 animate-pulse rounded-full bg-mint" /><div className="mt-8 h-64 animate-pulse rounded-3xl bg-mint" /></div>;
