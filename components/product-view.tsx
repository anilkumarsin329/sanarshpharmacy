"use client";
import { FileText, Share2, Truck } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { categories, img, type Product } from "@/lib/data";
import { inr, site } from "@/lib/site";
import { useStore } from "@/lib/store";
import { AddButton, Price, WishButton } from "./product";
import { ProductScene } from "./three/lazy";

export function ProductTop({ p }: { p: Product }) {
  const view = useStore((s) => s.view), say = useStore((s) => s.say);
  const pinId = useId();
  const [pin, setPin] = useState(""), [msg, setMsg] = useState("");
  useEffect(() => { view(p.slug); }, [view, p.slug]);
  const tint = categories.find((c) => c.slug === p.category)!.tint;
  const share = async () => { try { if (navigator.share) await navigator.share({ title: p.name, url: location.href }); else { await navigator.clipboard.writeText(location.href); say("Link copied"); } } catch { /* the share sheet was closed */ } };
  return <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
    <div className="relative h-[min(100vw,440px)] overflow-hidden rounded-[2rem] sm:h-[520px] lg:sticky lg:top-36 lg:h-[600px]" style={{ background: tint }}>
      <ProductScene look={p} image={img(p.slug)} className="size-full" />
      <WishButton slug={p.slug} className="absolute right-4 top-4 !size-12" />
      <p className="pointer-events-none absolute inset-x-0 bottom-4 text-center text-sm font-bold">Drag to turn</p>
    </div>
    <div className="min-w-0 self-center py-2"><p className="font-bold text-teal">{p.brand}</p><h1 className="mt-1 text-[clamp(1.9rem,4vw,3rem)]">{p.name}</h1><p className="mt-2 text-soft">{p.pack}</p><p className="mt-4 text-[17px] leading-relaxed">{p.desc}</p>
      <div className="mt-6"><Price p={p} big /><p className="mt-1 text-sm text-soft">Inclusive of all taxes</p></div>
      {p.rx && <div className="mt-5 flex gap-3 rounded-2xl bg-[#fde7e4] p-4"><FileText className="mt-0.5 shrink-0 text-alert" size={22} /><p><b>Prescription needed.</b> Add it to your cart now; we ask for a valid prescription at checkout. <Link href="/prescriptions/upload" className="font-bold underline underline-offset-4">Upload one</Link></p></div>}
      <div className="mt-6 flex flex-wrap items-center gap-3"><div className="min-w-52 [&>button]:w-full"><AddButton p={p} wide /></div><Link href="/cart" className="btn btn-line">Go to cart</Link><button onClick={share} aria-label="Share" className="icon-btn"><Share2 size={20} /></button></div>
      <form className="mt-7 rounded-2xl border border-line p-4" onSubmit={(e) => { e.preventDefault(); setMsg(/^[1-9]\d{5}$/.test(pin) ? `Estimated 2 to 4 days to ${pin}. Sample estimate for this demo.` : "Enter a six-digit PIN code."); }}>
        <label htmlFor={pinId} className="flex items-center gap-2 font-bold"><Truck size={20} className="text-teal" />Check delivery</label><div className="mt-3 flex gap-2"><input id={pinId} name="pin" inputMode="numeric" maxLength={6} autoComplete="postal-code" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))} placeholder="PIN code" className="field" /><button className="btn btn-line">Check</button></div>
        <p aria-live="polite" className="mt-2 text-sm text-soft">{msg || `Free delivery on orders of ${inr(site.freeDelivery)} or more.`}</p></form>
    </div>
  </div>;
}
