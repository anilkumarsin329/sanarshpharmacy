"use client";
import { ChevronDown, FileUp, Heart, Menu, ShoppingBag, User, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { categories, img } from "@/lib/data";
import { inr, site } from "@/lib/site";
import { useReady, useStore } from "@/lib/store";
import { CartCount } from "./chrome";
import { SearchBox } from "./search-box";

const nav = [["/medicines", "Medicines"], ["/products", "All products"], ["/health-concerns", "Health concerns"], ["/brands", "Brands"], ["/offers", "Offers"], ["/blog", "Health blog"]] as const;

export function Header() {
  const ready = useReady(), user = useStore((s) => s.user);
  const [mega, setMega] = useState(false);
  const menu = useRef<HTMLDialogElement>(null), box = useRef<HTMLLIElement>(null);
  useEffect(() => {
    if (!mega) return;
    const f = (e: Event) => { if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setMega(false); };
    document.addEventListener("pointerdown", f); document.addEventListener("keydown", f);
    return () => { document.removeEventListener("pointerdown", f); document.removeEventListener("keydown", f); };
  }, [mega]);
  // On phones the header slides away while reading down and returns on the first scroll up.
  const [away, setAway] = useState(false), [down, setDown] = useState(false), head = useRef<HTMLElement>(null);
  useEffect(() => {
    let last = scrollY;
    const f = () => { const y = scrollY; setDown(y > 40); if (Math.abs(y - last) < 8) return; setAway(y > last && y > 220 && !head.current?.contains(document.activeElement)); last = y; };
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const close = () => menu.current?.close();
  return <>
    <p className="bg-deep px-4 py-2 text-center text-[13px] font-semibold text-white">Free delivery on orders of {inr(site.freeDelivery)} or more</p>
    <header ref={head} className={`sticky top-0 z-50 bg-white transition duration-300 ${away ? "max-lg:-translate-y-full" : ""} ${down && !away ? "shadow-[0_6px_24px_-12px_rgb(4_63_60/.35)]" : ""}`}>
      <div className="wrap flex flex-wrap items-center gap-x-1 gap-y-2 py-2 sm:gap-x-3 lg:gap-x-6 xl:gap-x-8">
        <button className="icon-btn -ml-2 lg:hidden" aria-label="Open menu" onClick={() => menu.current?.showModal()}><Menu /></button>
        <Link href="/" aria-label="Sanarsh Pharmacy, home" className="shrink-0"><Image src="/logo.webp" alt="Sanarsh Pharmacy" width={900} height={267} priority sizes="190px" className="h-auto w-[124px] sm:w-[160px] lg:w-[178px]" /></Link>
        <div className="order-last w-full lg:order-none lg:w-auto lg:flex-1"><SearchBox /></div>
        <div className="ml-auto flex items-center lg:ml-0 lg:gap-1">
          <Link href={ready && user ? "/account" : "/login"} className="icon-btn max-[420px]:hidden lg:flex lg:w-auto lg:gap-2 lg:px-4" aria-label="Account"><User size={22} /><span className="hidden max-w-28 truncate text-[15px] font-bold lg:inline">{ready && user ? user.name.split(" ")[0] : "Log in"}</span></Link>
          <Link href="/wishlist" className="icon-btn" aria-label="Wishlist"><Heart size={22} /></Link>
          <Link href="/cart" className="icon-btn relative" aria-label="Cart"><ShoppingBag size={22} /><CartCount className="absolute -right-0.5 -top-0.5" /></Link>
        </div>
      </div>
      <nav aria-label="Main" className="wrap hidden lg:block">
        <ul className="flex items-center gap-1 pb-2 whitespace-nowrap text-sm min-[1000px]:text-[15px] font-semibold">
          <li ref={box} className="relative -ml-3">
            <button aria-expanded={mega} onClick={() => setMega(!mega)} className="flex min-h-11 items-center gap-1 rounded-full px-3 hover:bg-mint">Categories <ChevronDown size={17} className={`transition ${mega ? "rotate-180" : ""}`} /></button>
            {mega && <div className="rise absolute left-0 top-full z-50 mt-2 grid w-[700px] grid-cols-2 whitespace-normal gap-1 rounded-3xl border border-line bg-white p-3 shadow-2xl">
              {categories.map((c) => <Link key={c.slug} href={`/categories/${c.slug}`} onClick={() => setMega(false)} className="flex items-center gap-3 rounded-2xl p-2 hover:bg-mint">
                <span className="grid size-16 shrink-0 place-items-center rounded-xl" style={{ background: c.tint }}><Image src={img(c.cover)} alt="" width={60} height={60} /></span>
                <span><b className="block">{c.name}</b><span className="text-sm font-normal leading-snug text-soft">{c.blurb}</span></span></Link>)}
              <Link href="/categories" onClick={() => setMega(false)} className="link col-span-2 px-3 py-3">See all categories</Link>
            </div>}
          </li>
          {nav.map(([h, l]) => <li key={h}><Link href={h} className="flex min-h-11 items-center rounded-full px-2 hover:bg-mint min-[1000px]:px-3 xl:px-4">{l}</Link></li>)}
          <li className="ml-auto"><Link href="/prescriptions/upload" className="flex min-h-11 items-center gap-2 rounded-full bg-mint px-4 font-bold text-teal hover:bg-lime hover:text-ink"><FileUp size={18} />Upload prescription</Link></li>
        </ul>
      </nav>
    </header>
    <dialog ref={menu} data-lenis-prevent aria-label="Menu" onClick={(e) => { if (e.target === e.currentTarget) close(); }} className="m-0 h-dvh max-h-none w-[min(88vw,380px)] max-w-none overflow-y-auto bg-white p-0 text-ink backdrop:bg-ink/60">
      <div className="flex items-center justify-between border-b border-line p-4"><Image src="/logo.webp" alt="" width={900} height={267} className="h-auto w-36" /><button className="icon-btn" aria-label="Close menu" onClick={close}><X /></button></div>
      <ul className="p-3 text-lg font-bold">
        {[["/categories", "Categories"], ...nav, ["/prescriptions", "My prescriptions"], ["/account/orders", "My orders"], ["/wishlist", "Wishlist"], ["/help", "Help centre"], ["/contact", "Contact"]].map(([h, l]) => <li key={h}><Link href={h} onClick={close} className="flex min-h-12 items-center rounded-xl px-3 active:bg-mint">{l}</Link></li>)}
      </ul>
    </dialog>
  </>;
}
