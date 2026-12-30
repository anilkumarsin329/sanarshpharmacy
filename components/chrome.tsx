"use client";
import { FileUp, House, LayoutGrid, ShoppingBag, User, X } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { useReady, useStore } from "@/lib/store";

export function CartCount({ className = "" }: { className?: string }) {
  const ready = useReady();
  const n = useStore((s) => s.cart.reduce((a, l) => a + l.qty, 0));
  if (!ready || !n) return null;
  return <span className={`grid h-5 min-w-5 place-items-center rounded-full bg-sun px-1 text-xs font-extrabold text-ink ${className}`}>{n}</span>;
}
const tabs = [["/", "Home", House], ["/categories", "Categories", LayoutGrid], ["/prescriptions/upload", "Upload", FileUp], ["/cart", "Cart", ShoppingBag], ["/account", "Account", User]] as const;
export function TabBar() {
  return <nav aria-label="Quick links" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
    {tabs.map(([href, label, Icon]) => <Link key={href} href={href} className="relative flex min-h-[60px] flex-col items-center justify-center gap-1 text-xs font-semibold text-soft min-[360px]:text-[13px] active:text-teal">
      <Icon size={21} aria-hidden /><span>{label}</span>{href === "/cart" && <CartCount className="absolute left-1/2 top-1 ml-2" />}
    </Link>)}
  </nav>;
}
export function Toast() {
  const toast = useStore((s) => s.toast), set = useStore((s) => s.set);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => set({ toast: null }), 3800); return () => clearTimeout(t); }, [toast, set]);
  return <div aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-20 z-[70] flex justify-center lg:bottom-8">
    {toast && <div key={toast.id} className="rise pointer-events-auto flex max-w-md items-center gap-3 rounded-2xl bg-ink py-2 pl-5 pr-2 text-[15px] font-semibold text-white shadow-2xl">
      <span className="min-w-0">{toast.text}</span>
      {toast.href && <Link href={toast.href} onClick={() => set({ toast: null })} className="whitespace-nowrap px-2 py-2 font-bold text-lime underline underline-offset-4">{toast.cta}</Link>}
      <button aria-label="Dismiss" onClick={() => set({ toast: null })} className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-white/10"><X size={18} /></button>
    </div>}
  </div>;
}
