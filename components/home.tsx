"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { bySlug, img } from "@/lib/data";
import { inr } from "@/lib/site";
import { glideTo } from "./smooth-scroll";
import { AddButton } from "./product";
import { ProductScene, StoryScene } from "./three/lazy";

const steps = [
  ["Send your prescription", "Take a photo or choose a PDF. Shopping without one? Add everyday items straight to your cart."],
  ["A pharmacist checks it", "Name, strength, quantity and date are matched before any prescription medicine is packed."],
  ["Packed and sealed", "Your order goes into one sealed parcel, with the bill and batch details inside."],
  ["Out to your door", "Follow each stage from your account, and open the parcel only if the seal is whole."],
];
export function Story() {
  const box = useRef<HTMLElement>(null), progress = useRef(0);
  const [on, setOn] = useState(0);
  useEffect(() => {
    const f = () => { const r = box.current!.getBoundingClientRect(); const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))); progress.current = p; setOn(Math.round(p * (steps.length - 1))); };
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const jump = (i: number) => { const el = box.current!; glideTo(el.getBoundingClientRect().top + scrollY + ((el.offsetHeight - innerHeight) * i) / (steps.length - 1)); };
  return <section ref={box} className="relative h-[300vh] bg-[#cfeadf]" aria-labelledby="how">
    <div className="sticky top-0 flex h-dvh items-center overflow-hidden pb-[76px] pt-[calc(var(--hh)+12px)] lg:pb-4">
      <div className="wrap grid h-full grid-rows-[auto_1fr_auto] items-center gap-2 lg:h-auto lg:grid-cols-[1fr_1.25fr] lg:grid-rows-none lg:gap-6">
        <h2 id="how" className="h2 lg:hidden">From prescription to doorstep</h2>
        <div className="order-3 lg:order-none"><h2 className="h2 mb-6 hidden lg:block [@media(max-height:760px)]:mb-3 [@media(max-height:760px)]:text-3xl" aria-hidden>From prescription to doorstep</h2>
          <ol className="relative min-h-36 lg:min-h-0">{steps.map(([t, d], i) => <li key={t} className={`transition-opacity duration-300 max-lg:absolute max-lg:inset-0 ${on === i ? "opacity-100" : "max-lg:pointer-events-none max-lg:opacity-0"}`}>
            <button onClick={() => jump(i)} aria-current={on === i ? "step" : undefined} className={`block w-full rounded-2xl p-4 text-left transition [@media(max-height:760px)]:py-2.5 ${on === i ? "bg-white shadow-xl shadow-deep/10" : "hover:bg-white/50"}`}><span className="block font-display text-xl font-extrabold lg:text-2xl">{t}</span><span className={`mt-1.5 block leading-relaxed ${on === i ? "" : "lg:hidden"}`}>{d}</span></button></li>)}</ol></div>
        <div className="h-full min-h-0 [mask-image:linear-gradient(90deg,transparent,#000_16%,#000_84%,transparent)] lg:h-[min(72vh,calc(100dvh-var(--hh)-40px))]"><StoryScene progress={progress} /></div>
      </div>
    </div>
  </section>;
}

const picks = ["vitamin-c-serum", "whey-protein", "bp-monitor", "honey-cough-syrup", "first-aid-kit", "sunscreen-spf50"].map((s) => bySlug[s]!);
export function Showcase() {
  const [i, setI] = useState(0), p = picks[i];
  return <section className="bg-deep text-white"><div className="wrap grid items-center gap-6 py-14 md:grid-cols-2 lg:grid-cols-[1fr_1.15fr_.42fr] lg:py-20">
    <div><h2 className="h2">Pick it up. Turn it around.</h2><p className="mt-4 max-w-md text-[17px] leading-relaxed text-[#d2e8df]">Every product page has a full 3D view, so you can look at the pack from every side. Drag this one to try it.</p>
      <div key={p.slug} className="rise mt-7 max-w-md rounded-3xl bg-white p-5 text-ink"><p className="text-sm font-semibold text-soft">{p.brand}</p><h3 className="mt-0.5 text-2xl"><Link href={`/products/${p.slug}`} className="hover:text-teal">{p.name}</Link></h3><p className="mt-1.5 text-soft">{p.desc}</p><div className="mt-4 flex items-center justify-between"><b className="shrink-0 font-display text-3xl font-extrabold">{inr(p.price)}</b><AddButton p={p} /></div></div></div>
    <div className="relative mx-auto aspect-square w-full max-w-[540px]"><div className="absolute inset-[4%] rounded-full bg-teal" /><div className="absolute inset-0"><ProductScene key={p.slug} look={p} image={img(p.slug)} className="size-full" /></div></div>
    <ul className="noscroll flex gap-3 overflow-x-auto p-1 md:col-span-2 md:justify-center lg:col-span-1 lg:grid lg:justify-items-center xl:grid-cols-2">{picks.map((q, k) => <li key={q.slug} className="shrink-0"><button aria-pressed={k === i} aria-label={`Show ${q.name}`} onClick={() => setI(k)} className={`grid size-18 place-items-center rounded-2xl transition ${k === i ? "bg-lime" : "bg-white/15 hover:bg-white/30"}`}><Image src={img(q.slug)} alt="" width={70} height={70} /></button></li>)}</ul>
  </div></section>;
}
