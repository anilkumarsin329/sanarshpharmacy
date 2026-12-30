"use client";
import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { bySlug, coupons, type Product } from "./data";
import { site } from "./site";

export type Address = { id: string; label: string; name: string; phone: string; line: string; city: string; state: string; pin: string };
export type Prescription = { id: string; patient: string; doctor: string; note: string; file: string; preview: string; date: number; status: "In review" | "Approved" };
export type Line = { slug: string; qty: number };
export type Order = {
  id: string; date: number; lines: (Line & { price: number })[]; total: number; discount: number; delivery: number;
  address: Address; payment: string; speed: string; rxId?: string; stage: number; cancelled?: boolean; returned?: string;
};
export type User = { name: string; email: string; phone: string };
export const stages = ["Order placed", "Pharmacist check", "Packed", "Out for delivery", "Delivered"];

type State = {
  cart: Line[]; wishlist: string[]; recent: string[]; coupon: string | null; user: User | null; accounts: User[];
  addresses: Address[]; orders: Order[]; prescriptions: Prescription[];
  settings: { orderUpdates: boolean; refill: boolean; offers: boolean };
  toast: { id: number; text: string; href?: string; cta?: string } | null;
  say: (text: string, href?: string, cta?: string) => void;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  toggleWish: (slug: string) => void;
  view: (slug: string) => void;
  set: (patch: Partial<State>) => void;
};
export const MAX_QTY = 10;

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      cart: [], wishlist: [], recent: [], coupon: null, user: null, accounts: [], addresses: [], orders: [], prescriptions: [],
      settings: { orderUpdates: true, refill: true, offers: false },
      toast: null,
      say: (text, href, cta) => set({ toast: { id: Date.now(), text, href, cta } }),
      add: (slug, qty = 1) => {
        const cart = get().cart;
        const have = cart.find((l) => l.slug === slug);
        const next = Math.min(MAX_QTY, (have?.qty ?? 0) + qty);
        set({ cart: have ? cart.map((l) => (l.slug === slug ? { slug, qty: next } : l)) : [...cart, { slug, qty: next }] });
        get().say(`${bySlug[slug]?.name} added to cart`, "/cart", "View cart");
      },
      setQty: (slug, qty) => set({ cart: qty < 1 ? get().cart.filter((l) => l.slug !== slug) : get().cart.map((l) => (l.slug === slug ? { slug, qty: Math.min(MAX_QTY, qty) } : l)) }),
      toggleWish: (slug) => {
        const on = get().wishlist.includes(slug);
        set({ wishlist: on ? get().wishlist.filter((s) => s !== slug) : [slug, ...get().wishlist] });
        get().say(on ? "Removed from wishlist" : "Saved to wishlist", "/wishlist", "View wishlist");
      },
      view: (slug) => set({ recent: [slug, ...get().recent.filter((s) => s !== slug)].slice(0, 8) }),
      set: (patch) => set(patch),
    }),
    {
      name: "sanarsh",
      storage: createJSONStorage(() => localStorage),
      partialize: ({ cart, wishlist, recent, coupon, user, accounts, addresses, orders, prescriptions, settings }) => ({ cart, wishlist, recent, coupon, user, accounts, addresses, orders, prescriptions, settings }),
    },
  ),
);

const noop = () => () => {};
/** False on the server and during hydration, so saved data never causes a mismatch. */
export const useReady = () => useSyncExternalStore(noop, () => true, () => false);

export type CartItem = { p: Product; qty: number };
export function totals(cart: Line[], code: string | null, express = false) {
  const items = cart.flatMap((l): CartItem[] => { const p = bySlug[l.slug]; return p ? [{ p, qty: l.qty }] : []; });
  const sum = (f: (i: CartItem) => number) => items.reduce((a, i) => a + f(i) * i.qty, 0);
  const mrp = sum((i) => i.p.mrp), subtotal = sum((i) => i.p.price), eligible = sum((i) => (i.p.rx ? 0 : i.p.price));
  const c = coupons.find((x) => x.code === code);
  const active = !!c && eligible >= c.min;
  const discount = !active ? 0 : c.code === "SANARSH10" ? Math.min(150, Math.round(eligible * 0.1)) : c.code === "FIRST50" ? 50 : 0;
  const free = subtotal >= site.freeDelivery || (active && c.code === "FREESHIP");
  const delivery = items.length ? (free ? 0 : site.deliveryFee) + (express ? 60 : 0) : 0;
  return { items, count: items.reduce((a, i) => a + i.qty, 0), mrp, subtotal, eligible, discount, couponActive: active, delivery, total: subtotal - discount + delivery, needsRx: items.some((i) => i.p.rx) };
}
export const uid = (prefix: string) => prefix + Date.now().toString(36).toUpperCase().slice(-6);
export const now = () => Date.now();
export const day = (t: number) => new Date(t).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
