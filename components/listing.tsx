"use client";
import { SlidersHorizontal, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useMemo, useRef, type ReactNode } from "react";
import { brands, categories, concerns, off, products, type Product } from "@/lib/data";
import { search } from "@/lib/filter";
import { Grid } from "./product";

type Lock = { category?: string; brand?: string; concern?: string };
const sorts: Record<string, [string, (a: Product, b: Product) => number]> = {
  low: ["Price: low to high", (a, b) => a.price - b.price],
  high: ["Price: high to low", (a, b) => b.price - a.price],
  save: ["Biggest saving", (a, b) => off(b) - off(a)],
  name: ["Name: A to Z", (a, b) => a.name.localeCompare(b.name)],
};
const prices: [string, string, number, number][] = [["0-200", "Under ₹200", 0, 200], ["200-500", "₹200 to ₹500", 200, 500], ["500-1000", "₹500 to ₹1,000", 500, 1000], ["1000-", "Above ₹1,000", 1000, 1e9]];
const types: [string, string][] = [["otc", "No prescription needed"], ["rx", "Prescription needed"]];

/** Filters live in the URL, so a filtered list can be shared and the back button works. */
export function Listing({ lock = {}, query = false }: { lock?: Lock; query?: boolean }) {
  const sp = useSearchParams(), dialog = useRef<HTMLDialogElement>(null);
  const q = query ? (sp.get("q") ?? "") : "", sort = sp.get("sort") ?? "";
  const pick = (k: string) => sp.getAll(k);
  const base = useMemo(() => (query && q ? search(q) : products).filter((p) => (!lock.category || p.category === lock.category) && (!lock.brand || p.brand === lock.brand) && (!lock.concern || p.concerns.includes(lock.concern))), [q, query, lock.category, lock.brand, lock.concern]);
  const tests: Record<string, (p: Product, v: string) => boolean> = {
    category: (p, v) => p.category === v, brand: (p, v) => p.brand === v, concern: (p, v) => p.concerns.includes(v), type: (p, v) => p.rx === (v === "rx"),
    price: (p, v) => { const r = prices.find((x) => x[0] === v); return !!r && p.price >= r[2] && p.price < r[3]; }, stock: (p) => p.stock,
  };
  const pass = (p: Product, skip?: string) => Object.entries(tests).every(([k, t]) => { const vs = pick(k); return k === skip || !vs.length || vs.some((v) => t(p, v)); });
  let shown = base.filter((p) => pass(p));
  if (sorts[sort]) shown = [...shown].sort(sorts[sort][1]);

  const write = (f: (n: URLSearchParams) => void) => { const n = new URLSearchParams(sp); f(n); window.history.replaceState(null, "", `${location.pathname}${n.size ? `?${n}` : ""}`); };
  const toggle = (k: string, v: string) => write((n) => { const has = n.getAll(k), next = has.includes(v) ? has.filter((x) => x !== v) : [...has, v]; n.delete(k); next.forEach((x) => n.append(k, x)); });
  const clear = () => write((n) => Object.keys(tests).forEach((k) => n.delete(k)));

  const groups: [string, string, [string, string][]][] = [
    ...(lock.category ? [] : [["category", "Category", categories.map((c) => [c.slug, c.name])] as [string, string, [string, string][]]]),
    ["type", "Prescription", types], ["price", "Price", prices.map((p) => [p[0], p[1]])],
    ...(lock.concern ? [] : [["concern", "Health concern", concerns.map((c) => [c.slug, c.name])] as [string, string, [string, string][]]]),
    ...(lock.brand ? [] : [["brand", "Brand", brands.map((b) => [b.name, b.name])] as [string, string, [string, string][]]]),
    ["stock", "Availability", [["in", "In stock only"]]],
  ];
  const chips = groups.flatMap(([k, , os]) => os.filter(([v]) => pick(k).includes(v)).map(([v, l]) => ({ k, v, l })));
  const panel: ReactNode = <div className="divide-y divide-line">{groups.map(([k, title, os]) => {
    const live = os.map(([v, l]) => [v, l, base.filter((p) => pass(p, k) && tests[k](p, v)).length] as const).filter(([v, , n]) => n || pick(k).includes(v));
    return live.length > 0 && <fieldset key={k} className="py-4"><legend className="float-left mb-1 w-full font-display text-lg font-extrabold">{title}</legend><div className="clear-both">{live.map(([v, l, n]) => <label key={v} className="flex min-h-10 cursor-pointer items-center gap-3 text-[15px] hover:text-teal"><input type="checkbox" checked={pick(k).includes(v)} onChange={() => toggle(k, v)} className="size-5 shrink-0 accent-[#027a6b]" /><span className="flex-1">{l}</span><span className="text-sm text-soft">{n}</span></label>)}</div></fieldset>;
  })}</div>;

  return <div className="wrap grid gap-8 py-8 lg:grid-cols-[210px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)] lg:py-12">
    <aside aria-label="Filters" className="hidden lg:block">{panel}</aside>
    <div className="min-w-0">
      <div className="mb-4 flex flex-wrap items-center gap-3"><p className="mr-auto font-semibold max-sm:w-full" aria-live="polite">{shown.length} {shown.length === 1 ? "product" : "products"}{q && <> for “{q}”</>}</p>
        <button onClick={() => dialog.current?.showModal()} className="btn btn-line btn-sm lg:hidden"><SlidersHorizontal size={17} />Filters{chips.length > 0 && ` (${chips.length})`}</button>
        <label className="flex items-center gap-2 text-sm font-semibold max-sm:flex-1"><span className="max-sm:sr-only">Sort by</span><select value={sort} onChange={(e) => write((n) => { if (e.target.value) n.set("sort", e.target.value); else n.delete("sort"); })} className="h-11 min-w-0 rounded-full border-2 max-sm:w-full border-line bg-white px-4 text-base"><option value="">{query ? "Best match" : "Recommended"}</option>{Object.entries(sorts).map(([k, [l]]) => <option key={k} value={k}>{l}</option>)}</select></label></div>
      {chips.length > 0 && <div className="mb-5 flex flex-wrap gap-2">{chips.map((c) => <button key={c.k + c.v} onClick={() => toggle(c.k, c.v)} aria-label={`Remove filter ${c.l}`} className="flex min-h-10 items-center gap-1.5 rounded-full bg-mint pl-4 pr-3 text-sm font-bold hover:bg-lime">{c.l}<X size={15} /></button>)}<button onClick={clear} className="link min-h-10 px-2 text-sm">Clear all</button></div>}
      {shown.length ? <Grid items={shown} cols="xl:grid-cols-4" /> : <div className="rounded-3xl bg-mint px-6 py-14 text-center"><h2 className="text-2xl">No products match</h2><p className="mt-2">{q ? "Try fewer words, a brand, or the generic name on your strip." : "Remove a filter to see more."}</p>{chips.length > 0 && <button onClick={clear} className="btn btn-main mt-5">Clear filters</button>}</div>}
    </div>
    <dialog ref={dialog} data-lenis-prevent aria-label="Filters" className="m-0 mt-auto max-h-[86dvh] w-full max-w-none overflow-y-auto rounded-t-3xl bg-white p-0 text-ink backdrop:bg-ink/60"><div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-white px-5 py-3"><h2 className="text-2xl">Filters</h2><button className="icon-btn" aria-label="Close filters" onClick={() => dialog.current?.close()}><X /></button></div><div className="px-5">{panel}</div><div className="sticky bottom-0 bg-white p-4"><button onClick={() => dialog.current?.close()} className="btn btn-main w-full">Show {shown.length} products</button></div></dialog>
  </div>;
}
