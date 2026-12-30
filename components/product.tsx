"use client";
import { Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { bySlug, categories, img, off, type Product } from "@/lib/data";
import { inr } from "@/lib/site";
import { MAX_QTY, useReady, useStore } from "@/lib/store";
import { Tilt } from "./tilt";

const tint = Object.fromEntries(categories.map((c) => [c.slug, c.tint]));

export function Price({ p, big }: { p: Product; big?: boolean }) {
  return <p className="flex flex-wrap items-baseline gap-x-2"><b className={`font-display font-extrabold ${big ? "text-4xl" : "text-xl"}`}>{inr(p.price)}</b><s className="text-sm text-soft"><span className="sr-only">MRP </span>{inr(p.mrp)}</s><span className="whitespace-nowrap text-sm font-bold text-teal">{off(p)}% off</span></p>;
}
export function WishButton({ slug, className = "" }: { slug: string; className?: string }) {
  const ready = useReady(), on = useStore((s) => s.wishlist.includes(slug)) && ready, toggle = useStore((s) => s.toggleWish);
  return <button aria-pressed={on} aria-label={`Save ${bySlug[slug]?.name} to wishlist`} onClick={() => toggle(slug)} className={`grid size-11 place-items-center rounded-full bg-white text-ink transition hover:scale-110 ${className}`}><Heart size={20} className={on ? "fill-[#e3434a] text-[#e3434a]" : ""} /></button>;
}
export function Stepper({ slug, qty }: { slug: string; qty: number }) {
  const setQty = useStore((s) => s.setQty), name = bySlug[slug]?.name;
  return <div className="flex h-11 w-fit items-center rounded-full border-2 border-teal bg-white">
    <button className="grid h-full w-10 place-items-center rounded-full text-teal hover:bg-mint" aria-label={`One less ${name}`} onClick={() => setQty(slug, qty - 1)}><Minus size={17} /></button>
    <b className="min-w-6 text-center" aria-live="polite">{qty}</b>
    <button className="grid h-full w-10 place-items-center rounded-full text-teal hover:bg-mint disabled:opacity-40" aria-label={`One more ${name}`} disabled={qty >= MAX_QTY} onClick={() => setQty(slug, qty + 1)}><Plus size={17} /></button>
  </div>;
}
export function AddButton({ p, wide }: { p: Product; wide?: boolean }) {
  const ready = useReady(), qty = useStore((s) => s.cart.find((l) => l.slug === p.slug)?.qty ?? 0), add = useStore((s) => s.add);
  if (!p.stock) return <button disabled className={`btn btn-sm bg-[#e8eeea] text-soft ${wide ? "w-full" : ""}`}>Out of stock</button>;
  if (ready && qty) return <Stepper slug={p.slug} qty={qty} />;
  return <button onClick={() => add(p.slug)} aria-label={`Add ${p.name} to cart`} className={`btn btn-main ${wide ? "w-full" : "btn-sm"}`}>{wide && <ShoppingBag size={19} />}{wide ? "Add to cart" : "Add"}</button>;
}
export function ProductCard({ p }: { p: Product }) {
  return <Tilt className="h-full">
    <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white">
      <Link href={`/products/${p.slug}`} className="block" tabIndex={-1} aria-hidden="true"><div className="grid aspect-[1/.92] place-items-center overflow-hidden" style={{ background: tint[p.category] }}><Image src={img(p.slug)} alt="" width={560} height={560} sizes="(max-width: 640px) 46vw, 280px" className="lift w-[86%]" /></div></Link>
      <WishButton slug={p.slug} className="absolute right-2 top-2" />
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <p className="text-sm font-semibold text-soft">{p.brand}</p>
        <h3 className="mt-0.5 text-[15px] leading-tight min-[360px]:text-[17px] tracking-normal"><Link href={`/products/${p.slug}`} className="hover:text-teal">{p.name}</Link></h3>
        <p className="mt-1 text-sm text-soft">{p.pack}</p>
        {p.rx && <p className="mt-2 w-fit rounded-md bg-[#fde7e4] px-2 py-1 text-[13px] font-bold text-alert">Prescription needed</p>}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3"><Price p={p} /><AddButton p={p} /></div>
      </div>
    </article>
  </Tilt>;
}
export function Grid({ items, cols = "lg:grid-cols-4" }: { items: Product[]; cols?: string }) {
  return <ul className={`grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 ${cols}`}>{items.map((p) => <li key={p.slug} className="min-w-0"><ProductCard p={p} /></li>)}</ul>;
}
export function Recent({ except }: { except?: string }) {
  const ready = useReady(), recent = useStore((s) => s.recent);
  const items = recent.filter((s) => s !== except).flatMap((s) => bySlug[s] ?? []).slice(0, 4);
  if (!ready || !items.length) return null;
  return <section className="wrap py-10"><h2 className="mb-5 text-2xl sm:text-3xl">Recently viewed</h2><Grid items={items} /></section>;
}
