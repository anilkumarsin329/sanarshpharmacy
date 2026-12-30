"use client";
import { FileText, Share2, Truck } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { categories, img, type Product } from "@/lib/data";
import { inr, site } from "@/lib/site";
import { useReady, useStore } from "@/lib/store";
import { AddButton, Price, WishButton } from "./product";
import { ProductScene } from "./three/lazy";

export function ProductTop({ p }: { p: Product }) {
  const view = useStore((s) => s.view), say = useStore((s) => s.say);
  const pinId = useId();
  const [pin, setPin] = useState(""), [msg, setMsg] = useState("");
  const ready = useReady(), inCart = useStore((s) => s.cart.some((l) => l.slug === p.slug)) && ready;
  const buy = useRef<HTMLDivElement>(null), [bar, setBar] = useState(false);
  useEffect(() => { const o = new IntersectionObserver(([e]) => setBar(!e.isIntersecting), { rootMargin: "0px 0px 9999px 0px" }); // true only once the button is above the screen
    o.observe(buy.current!); return () => o.disconnect(); }, []);
  useEffect(() => { view(p.slug); }, [view, p.slug]);
  const tint = categories.find((c) => c.slug === p.category)!.tint;
  const share = async () => { try { if (navigator.share) await navigator.share({ title: p.name, url: location.href }); else { await navigator.clipboard.writeText(location.href); say("Link copied"); } } catch { /* the share sheet was closed */ } };
  return <div className="grid gap-6 md:grid-cols-2 md:gap-8 xl:grid-cols-[1.15fr_1fr] xl:gap-12">
    <div className="relative h-[min(92vw,420px)] overflow-hidden rounded-[2rem] sm:h-[460px] md:sticky md:top-[calc(var(--hh)+16px)] lg:h-[min(600px,calc(100dvh-var(--hh)-48px))]" style={{ background: tint }}>
      <div className="absolute inset-x-0 bottom-9 top-0"><ProductScene look={p} image={img(p.slug)} className="size-full" /></div>
      <WishButton slug={p.slug} className="absolute right-4 top-4 !size-12" />
      <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-sm font-bold">Drag to turn</p>
    </div>
    <div className="min-w-0 self-center py-2"><p className="font-bold text-teal">{p.brand}</p><h1 className="mt-1 text-[clamp(1.9rem,4vw,3rem)]">{p.name}</h1><p className="mt-2 text-soft">{p.pack}</p><p className="mt-4 text-[17px] leading-relaxed">{p.desc}</p>
      <div className="mt-6"><Price p={p} big /><p className="mt-1 text-sm text-soft">Inclusive of all taxes</p></div>
      {p.rx && <div className="mt-5 flex gap-3 rounded-2xl bg-[#fde7e4] p-4"><FileText className="mt-0.5 shrink-0 text-alert" size={22} /><p><b>Prescription needed.</b> Add it to your cart now; we ask for a valid prescription at checkout. <Link href="/prescriptions/upload" className="font-bold underline underline-offset-4">Upload one</Link></p></div>}
      <div ref={buy} className="mt-6 flex flex-wrap items-center gap-3"><div className={inCart ? "" : "w-52 max-sm:flex-1"}><AddButton p={p} wide /></div>{inCart && <Link href="/cart" className="btn btn-main">Go to cart</Link>}<button onClick={share} aria-label="Share" className="icon-btn"><Share2 size={20} /></button></div>
      <form className="mt-7 rounded-2xl border border-line p-4" onSubmit={(e) => { e.preventDefault(); setMsg(/^[1-9]\d{5}$/.test(pin) ? `Usually 2 to 4 days to ${pin}, after any prescription check.` : "Enter a six-digit PIN code."); }}>
        <label htmlFor={pinId} className="flex items-center gap-2 font-bold"><Truck size={20} className="text-teal" />Check delivery</label><div className="mt-3 flex gap-2"><input id={pinId} name="pin" inputMode="numeric" maxLength={6} autoComplete="postal-code" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))} placeholder="PIN code" className="field" /><button className="btn btn-line">Check</button></div>
        <p aria-live="polite" className="mt-2 text-sm text-soft">{msg || `Free delivery on orders of ${inr(site.freeDelivery)} or more.`}</p></form>
    </div>
    {bar && <div className="rise fixed inset-x-0 bottom-[calc(60px+env(safe-area-inset-bottom))] z-30 flex items-center gap-3 border-t border-line bg-white px-4 py-2.5 shadow-[0_-8px_24px_-14px_rgb(4_63_60/.4)] lg:hidden"><div className="flex-1"><b className="block truncate">{p.name}</b><span className="font-display text-lg font-extrabold">{inr(p.price)}</span></div>{inCart && <Link href="/cart" className="link px-1">Cart</Link>}<AddButton p={p} /></div>}
  </div>;
}
