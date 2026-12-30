"use client";
import { Search } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { img } from "@/lib/data";
import { search } from "@/lib/filter";
import { inr } from "@/lib/site";

export function SearchBox() {
  const router = useRouter(), id = useId(), form = useRef<HTMLFormElement>(null);
  const [q, setQ] = useState(""), [open, setOpen] = useState(false), [at, setAt] = useState(-1);
  const hits = useMemo(() => (q.trim().length > 1 ? search(q).slice(0, 6) : []), [q]);
  useEffect(() => {
    const f = (e: PointerEvent) => { if (!form.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", f);
    return () => document.removeEventListener("pointerdown", f);
  }, []);
  const go = (href: string) => { setOpen(false); setAt(-1); (document.activeElement as HTMLElement | null)?.blur(); router.push(href); };
  const show = open && q.trim().length > 1;
  return <form ref={form} role="search" className="relative" onSubmit={(e) => { e.preventDefault(); if (at >= 0 && hits[at]) go(`/products/${hits[at].slug}`); else if (q.trim()) go(`/search?q=${encodeURIComponent(q.trim())}`); }}>
    <input type="search" role="combobox" aria-expanded={show} aria-controls={id} aria-activedescendant={at >= 0 ? `${id}-${at}` : undefined} aria-autocomplete="list" aria-label="Search medicines and health products" autoComplete="off" placeholder="Search medicines, brands or symptoms" value={q}
      onChange={(e) => { setQ(e.target.value); setOpen(true); setAt(-1); }} onFocus={() => setOpen(true)}
      onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); if (!hits.length) return; if (e.key === "ArrowDown") { e.preventDefault(); setAt((at + 1) % hits.length); } if (e.key === "ArrowUp") { e.preventDefault(); setAt(at <= 0 ? hits.length - 1 : at - 1); } }}
      className="h-12 w-full rounded-full border-2 border-line bg-white pl-5 pr-14 text-base outline-none transition focus:border-teal [&::-webkit-search-cancel-button]:hidden" />
    <button aria-label="Search" className="absolute right-1 top-1 grid size-10 place-items-center rounded-full bg-teal text-white hover:bg-deep"><Search size={19} /></button>
    {show && <div className="rise absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-3xl border border-line bg-white p-2 shadow-2xl">
      <ul id={id} role="listbox" aria-label="Suggestions">
        {hits.map((p, i) => <li key={p.slug} id={`${id}-${i}`} role="option" aria-selected={i === at} onPointerDown={(e) => e.preventDefault()} onClick={() => go(`/products/${p.slug}`)} className={`flex cursor-pointer items-center gap-3 rounded-2xl p-2 hover:bg-mint ${i === at ? "bg-mint" : ""}`}>
          <Image src={img(p.slug)} alt="" width={48} height={48} /><span className="min-w-0 flex-1"><b className="block truncate">{p.name}</b><span className="text-sm text-soft">{p.brand}{p.rx && ", prescription needed"}</span></span><b className="shrink-0">{inr(p.price)}</b></li>)}
      </ul>
      {!hits.length && <p className="p-4 text-soft">Nothing matches “{q}”. Try a generic name such as paracetamol.</p>}
      {hits.length > 0 && <button className="link min-h-11 px-3">See all results</button>}
    </div>}
  </form>;
}
