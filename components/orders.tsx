"use client";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { useState } from "react";
import { bySlug, img } from "@/lib/data";
import { inr } from "@/lib/site";
import { day, stages, useReady, useStore, type Order } from "@/lib/store";
import { AddressText } from "./address-form";
import { ParcelScene } from "./three/lazy";
import { Empty, Loading } from "./ui";

const statusOf = (o: Order) => (o.returned ? "Return requested" : o.cancelled ? "Cancelled" : stages[o.stage]);
export function OrderSuccess() {
  const ready = useReady(), id = useSearchParams().get("id"), o = useStore((s) => s.orders.find((x) => x.id === id));
  if (!ready) return <Loading />;
  if (!o) return <Empty page image="/s/parcel.webp" title="Order not found" text="It may have been placed in another browser." href="/account/orders" cta="See your orders" />;
  return <div className="bg-[#cfeadf]"><div className="wrap grid items-center gap-4 py-8 lg:min-h-[640px] md:grid-cols-2"><ParcelScene className="h-80 md:order-2 md:h-[420px] lg:h-[540px]" /><div className="pb-8"><h1 className="text-[clamp(2.2rem,5vw,4rem)]">Order placed. Thank you, {o.address.name.split(" ")[0]}.</h1><p className="mt-4 max-w-md text-lg">Order <b>{o.id}</b> for <b>{inr(o.total)}</b>, {o.payment.toLowerCase()}. {o.rxId ? "A pharmacist will check your prescription first." : "We check stock and pack it next."}</p><p className="mt-2">Follow it any time from your account.</p><div className="mt-7 flex flex-wrap gap-3"><Link href={`/account/orders/${o.id}`} className="btn btn-main">Track order</Link><Link href="/products" className="btn btn-line">Keep shopping</Link></div></div></div></div>;
}
export function OrderList() {
  const ready = useReady(), orders = useStore((s) => s.orders);
  if (!ready) return <Loading />;
  if (!orders.length) return <Empty image="/s/van.webp" title="No orders yet" text="Orders you place in this browser appear here." href="/products" cta="Start shopping" />;
  return <ul className="space-y-4">{orders.map((o) => <li key={o.id}><Link href={`/account/orders/${o.id}`} className="panel block transition hover:border-teal hover:shadow-lg"><div className="flex flex-wrap justify-between gap-2"><div><b className="font-display text-xl font-extrabold">{statusOf(o)}</b><p className="text-soft">Order {o.id}, {day(o.date)}</p></div><b className="shrink-0 font-display text-xl font-extrabold">{inr(o.total)}</b></div><div className="mt-4 flex gap-2">{o.lines.slice(0, 5).map((l) => <span key={l.slug} className="grid size-16 place-items-center rounded-xl bg-mint"><Image src={img(l.slug)} alt={bySlug[l.slug]?.name ?? ""} width={56} height={56} /></span>)}</div></Link></li>)}</ul>;
}
export function OrderView() {
  const ready = useReady(), { id } = useParams<{ id: string }>(), s = useStore(), o = s.orders.find((x) => x.id === id);
  const [asking, setAsking] = useState(false);
  if (!ready) return <Loading />;
  if (!o) return <Empty image="/s/parcel.webp" title="Order not found" text="It may have been placed in another browser." href="/account/orders" cta="See your orders" />;
  const patch = (p: Partial<Order>) => s.set({ orders: s.orders.map((x) => (x.id === o.id ? { ...x, ...p } : x)) }), open = !o.cancelled && !o.returned, last = stages.length - 1;
  return <div className="space-y-5"><Link href="/account/orders" className="link">All orders</Link><div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-3xl">{statusOf(o)}</h2><p className="mt-1 text-soft">Order {o.id}, placed {day(o.date)}</p></div>
    <button className="btn btn-line btn-sm" onClick={() => { o.lines.forEach((l) => bySlug[l.slug]?.stock && s.add(l.slug, l.qty)); s.say("Items added to cart", "/cart", "View cart"); }}>Order again</button></div>
    {open && <div className="panel"><ol className="grid gap-4 sm:grid-cols-5 sm:gap-2">{stages.map((x, i) => <li key={x} aria-current={i === o.stage ? "step" : undefined} className="flex items-center gap-3 sm:flex-col sm:items-start"><span className={`grid size-9 shrink-0 place-items-center rounded-full ${i <= o.stage ? "bg-leaf text-ink" : "bg-mint"}`}>{i <= o.stage && <Check size={19} />}</span><span className={i <= o.stage ? "font-bold" : "text-soft"}>{x}</span></li>)}</ol>
      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">{o.stage < last && <button className="btn btn-main btn-sm" onClick={() => { patch({ stage: last }); s.say("Marked as received"); }}>I have received this order</button>}{o.stage < 3 && <button className="btn btn-line btn-sm" onClick={() => patch({ cancelled: true })}>Cancel order</button>}{o.stage === last && !asking && <button className="btn btn-line btn-sm" onClick={() => setAsking(true)}>Request a return</button>}</div>
      {asking && <form className="mt-5 flex flex-wrap items-end gap-3" onSubmit={(e) => { e.preventDefault(); patch({ returned: String(new FormData(e.currentTarget).get("why")) }); setAsking(false); }}><label className="min-w-60 flex-1"><span className="mb-1.5 block font-bold">Reason</span><select name="why" className="field"><option>Arrived damaged</option><option>Wrong item</option><option>Expired or near expiry</option><option>Seal was broken</option></select></label><button className="btn btn-main">Send request</button></form>}</div>}
    {o.returned && <p className="rounded-2xl bg-mint p-5">Reason given: {o.returned}. You can see it here any time.</p>}
    <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]"><div className="panel"><h3 className="text-xl">Items</h3><ul className="mt-3 divide-y divide-line">{o.lines.map((l) => <li key={l.slug} className="flex items-center gap-3 py-3"><Image src={img(l.slug)} alt="" width={56} height={56} /><Link href={`/products/${l.slug}`} className="min-w-0 flex-1 font-bold hover:text-teal">{bySlug[l.slug]?.name}<span className="block text-sm font-normal text-soft">Quantity {l.qty}</span></Link><b className="shrink-0">{inr(l.price * l.qty)}</b></li>)}</ul><dl className="space-y-1.5 border-t border-line pt-4">{o.discount > 0 && <div className="flex justify-between"><dt>Coupon</dt><dd>−{inr(o.discount)}</dd></div>}<div className="flex justify-between"><dt>Delivery</dt><dd>{o.delivery ? inr(o.delivery) : "Free"}</dd></div><div className="flex justify-between text-lg font-bold"><dt>Total</dt><dd>{inr(o.total)}</dd></div></dl></div>
      <div className="space-y-5"><div className="panel"><h3 className="mb-3 text-xl">Delivery</h3><AddressText a={o.address} /><p className="mt-2 text-soft">{o.speed} delivery</p></div><div className="panel"><h3 className="mb-2 text-xl">Payment</h3><p>{o.payment}</p>{o.rxId && <Link href={`/prescriptions/${o.rxId}`} className="link mt-3 inline-block">View prescription</Link>}</div></div></div>
  </div>;
}
