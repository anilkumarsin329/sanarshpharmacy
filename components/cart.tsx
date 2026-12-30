"use client";
import { Tag, Trash2, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { bySlug, categories, coupons, img } from "@/lib/data";
import { inr, site } from "@/lib/site";
import { totals, useReady, useStore } from "@/lib/store";
import { Grid, Recent, Stepper } from "./product";
import { Empty, Loading } from "./ui";

const tint = Object.fromEntries(categories.map((c) => [c.slug, c.tint]));
type T = ReturnType<typeof totals>;
export function Bill({ t, code }: { t: T; code: string | null }) {
  const rows: [string, string, boolean?][] = [["MRP total", inr(t.mrp)], ["Discount on MRP", `−${inr(t.mrp - t.subtotal)}`, true]];
  if (t.discount) rows.push([`Coupon ${code}`, `−${inr(t.discount)}`, true]);
  rows.push(["Delivery", t.delivery ? inr(t.delivery) : "Free", !t.delivery]);
  return <><dl className="space-y-2.5">{rows.map(([k, v, good]) => <div key={k} className="flex justify-between gap-4"><dt>{k}</dt><dd className={`shrink-0 font-bold ${good ? "text-teal" : ""}`}>{v}</dd></div>)}<div className="flex justify-between border-t border-line pt-4 font-display text-2xl font-extrabold"><dt>To pay</dt><dd className="shrink-0">{inr(t.total)}</dd></div></dl>
    <p className="mt-3 rounded-xl bg-mint px-4 py-2.5 font-bold text-teal">You save {inr(t.mrp - t.subtotal + t.discount)}</p></>;
}
export function CouponBox({ t }: { t: T }) {
  const code = useStore((s) => s.coupon), set = useStore((s) => s.set);
  const [text, setText] = useState(""), [msg, setMsg] = useState("");
  const apply = (v: string) => { const c = coupons.find((x) => x.code === v.trim().toUpperCase()); if (!c) return setMsg("That code is not valid."); if (t.eligible < c.min) return setMsg(`Add ${inr(c.min - t.eligible)} more of non-prescription items to use ${c.code}.`); set({ coupon: c.code }); setMsg(""); setText(""); };
  return <div className="panel"><h2 className="flex items-center gap-2 text-xl"><Tag size={20} />Coupon</h2>
    {code ? <div className="mt-4 flex items-center justify-between gap-2 rounded-xl bg-mint py-1 pl-4 pr-1"><p className="py-1"><b>{code}</b> {t.couponActive ? "applied" : <span className="text-alert">needs {inr((coupons.find((c) => c.code === code)?.min ?? 0) - t.eligible)} more of non-prescription items</span>}</p><button className="icon-btn" aria-label="Remove coupon" onClick={() => set({ coupon: null })}><X size={18} /></button></div>
      : <><form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); apply(text); }}><input aria-label="Coupon code" className="field uppercase placeholder:normal-case" placeholder="Enter code" value={text} onChange={(e) => setText(e.target.value)} /><button className="btn btn-line">Apply</button></form>
        <ul className="mt-3 divide-y divide-line">{coupons.map((c) => <li key={c.code} className="flex items-center justify-between gap-3 py-2"><p className="text-sm"><b className="block text-base">{c.code}</b>{c.title}. {c.detail}.</p><button onClick={() => apply(c.code)} className="link min-h-11 px-2" aria-label={`Apply ${c.code}`}>Apply</button></li>)}</ul></>}
    <p role="alert" className="mt-2 text-sm font-semibold text-alert">{msg}</p></div>;
}
export function CartPage() {
  const ready = useReady(), cart = useStore((s) => s.cart), code = useStore((s) => s.coupon), setQty = useStore((s) => s.setQty);
  if (!ready) return <Loading />;
  const t = totals(cart, code), gap = site.freeDelivery - t.subtotal;
  if (!t.count) return <><Empty image="/s/parcel.webp" title="Your cart is empty" text="Add a few essentials and they will wait for you here, even if you close the browser." href="/products" cta="Browse products" /><Recent /></>;
  return <div className="wrap grid items-start gap-6 py-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:py-12">
    <div className="min-w-0 space-y-4">
      <div className="rounded-3xl bg-mint p-5"><p className="font-bold">{gap > 0 ? `Add ${inr(gap)} more for free delivery` : "You have free delivery"}</p><div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white"><div className="h-full rounded-full bg-leaf transition-all duration-500" style={{ width: `${Math.min(100, (t.subtotal / site.freeDelivery) * 100)}%` }} /></div></div>
      <ul className="space-y-3">{t.items.map(({ p, qty }) => <li key={p.slug} className="flex gap-3 rounded-3xl border border-line p-3 sm:gap-4 sm:p-4"><Link href={`/products/${p.slug}`} className="grid size-20 shrink-0 place-items-center self-start rounded-2xl sm:size-28" style={{ background: tint[p.category] }}><Image src={img(p.slug)} alt="" width={100} height={100} /></Link>
        <div className="flex min-w-0 flex-1 flex-col"><div className="flex items-start justify-between gap-2"><div className="min-w-0"><h2 className="text-lg leading-tight"><Link href={`/products/${p.slug}`} className="hover:text-teal">{p.name}</Link></h2><p className="mt-1 text-sm text-soft">{p.pack}</p>{p.rx && <p className="mt-1 text-sm font-bold text-alert">Prescription needed</p>}</div><button className="icon-btn -mr-1 -mt-1 text-soft" aria-label={`Remove ${p.name}`} onClick={() => setQty(p.slug, 0)}><Trash2 size={19} /></button></div>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-3"><Stepper slug={p.slug} qty={qty} /><p className="text-right"><b className="font-display text-xl font-extrabold">{inr(p.price * qty)}</b><s className="ml-1.5 text-sm text-soft">{inr(p.mrp * qty)}</s></p></div></div></li>)}</ul>
    </div>
    <aside className="space-y-4 lg:sticky lg:top-36"><CouponBox t={t} /><div className="panel"><h2 className="mb-4 text-xl">Bill</h2><Bill t={t} code={code} />{t.needsRx && <p className="mt-4 text-sm">Your cart has a prescription medicine. You will add the prescription at checkout.</p>}<Link href="/checkout" className="btn btn-main mt-5 w-full">Continue to checkout</Link></div></aside>
  </div>;
}
export function WishlistPage() {
  const ready = useReady(), list = useStore((s) => s.wishlist);
  if (!ready) return <Loading />;
  const items = list.flatMap((s) => bySlug[s] ?? []);
  return items.length ? <div className="wrap py-10"><Grid items={items} /></div> : <Empty image="/i/heart.webp" title="Nothing saved yet" text="Tap the heart on any product to keep it here." href="/products" cta="Find something" />;
}
