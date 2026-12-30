"use client";
import { Check } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLayoutEffect, useState, type ReactNode } from "react";
import { inr } from "@/lib/site";
import { now, totals, uid, useReady, useStore } from "@/lib/store";
import { AddressForm, AddressText } from "./address-form";
import { Bill } from "./cart";
import { Empty, Loading } from "./ui";
import { UploadForm } from "./upload";

const Choice = ({ name, checked, onChange, children }: { name: string; checked: boolean; onChange: () => void; children: ReactNode }) => <label className={`flex cursor-pointer gap-4 rounded-2xl border-2 p-4 transition ${checked ? "border-teal bg-mint" : "border-line hover:border-teal/50"}`}><input type="radio" name={name} checked={checked} onChange={onChange} className="mt-1 size-5 shrink-0 accent-[#027a6b]" /><span className="min-w-0">{children}</span></label>;
const Step = ({ title, done, children }: { title: string; done: boolean; children: ReactNode }) => <section className="panel"><h2 className="mb-5 flex items-center justify-between text-2xl">{title}{done && <span className="grid size-8 place-items-center rounded-full bg-leaf text-ink"><Check size={19} /><span className="sr-only">Done</span></span>}</h2>{children}</section>;

const pay = "Cash on delivery";
export function Checkout() {
  const ready = useReady(), router = useRouter(), s = useStore();
  const [addr, setAddr] = useState<string | null>(null), [adding, setAdding] = useState(false), [rx, setRx] = useState<string | null>(null), [newRx, setNewRx] = useState(false), [speed, setSpeed] = useState("Standard"), [err, setErr] = useState(""), [placing, setPlacing] = useState(false);
  // Next keeps this page alive after leaving it, so clear the busy state for the next visit.
  useLayoutEffect(() => () => setPlacing(false), []);
  if (!ready || placing) return <Loading />;
  const t = totals(s.cart, s.coupon, speed === "Express");
  if (!t.count) return <Empty image="/s/parcel.webp" title="Nothing to check out" text="Your cart is empty." href="/products" cta="Browse products" />;
  const address = s.addresses.find((a) => a.id === addr) ?? s.addresses[0], script = s.prescriptions.find((p) => p.id === rx) ?? s.prescriptions[0];
  const place = () => {
    if (!address) return setErr("Add a delivery address first.");
    if (t.needsRx && !script) return setErr("Add a prescription for the medicines that need one.");
    const id = uid("SP");
    setPlacing(true);
    s.set({ orders: [{ id, date: now(), lines: t.items.map(({ p, qty }) => ({ slug: p.slug, qty, price: p.price })), total: t.total, discount: t.discount, delivery: t.delivery, address, payment: pay, speed, rxId: t.needsRx ? script.id : undefined, stage: 0 }, ...s.orders], cart: [], coupon: null });
    router.replace(`/order-success?id=${id}`);
  };
  return <div className="wrap grid items-start gap-6 py-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:py-12">
    <div className="min-w-0 space-y-5">
      <Step title="Delivery address" done={!!address}>{s.addresses.length > 0 && !adding ? <div className="space-y-3">{s.addresses.map((a) => <Choice key={a.id} name="address" checked={a.id === address?.id} onChange={() => setAddr(a.id)}><AddressText a={a} /></Choice>)}<button onClick={() => setAdding(true)} className="link min-h-11">Add another address</button></div>
        : <AddressForm onSave={(a) => { s.set({ addresses: [...s.addresses, a] }); setAddr(a.id); setAdding(false); setErr(""); }} onCancel={s.addresses.length ? () => setAdding(false) : undefined} />}</Step>
      {t.needsRx && <Step title="Prescription" done={!!script}><p className="mb-4 text-soft">Needed for {t.items.filter((i) => i.p.rx).map((i) => i.p.name).join(", ")}. A pharmacist checks it before packing.</p>{s.prescriptions.length > 0 && !newRx ? <div className="space-y-3">{s.prescriptions.map((p) => <Choice key={p.id} name="rx" checked={p.id === script?.id} onChange={() => setRx(p.id)}><b>{p.patient}</b><span className="block text-soft">Dr. {p.doctor.replace(/^dr\.?\s*/i, "")}, {p.file}</span></Choice>)}<button onClick={() => setNewRx(true)} className="link min-h-11">Use a new prescription</button></div> : <UploadForm compact onDone={(p) => { setRx(p.id); setNewRx(false); setErr(""); }} />}</Step>}
      <Step title="Delivery speed" done><div className="grid gap-3 sm:grid-cols-2">{[["Standard", "2 to 4 days", "Regular delivery charge"], ["Express", "Next day in selected cities", `${inr(60)} extra`]].map(([n, d, c]) => <Choice key={n} name="speed" checked={speed === n} onChange={() => setSpeed(n)}><b>{n}</b><span className="block text-soft">{d}</span><span className="block text-soft">{c}</span></Choice>)}</div></Step>
      <Step title="Payment" done><div className="grid gap-3 sm:grid-cols-2"><Choice name="pay" checked onChange={() => {}}><b>{pay}</b><span className="block text-soft">Pay when the parcel arrives</span></Choice><div className="rounded-2xl border-2 border-dashed border-line p-4 pl-13"><b>UPI and cards</b><span className="block text-soft">Coming soon</span></div></div></Step>
    </div>
    <aside className="panel lg:sticky lg:top-36"><h2 className="text-xl">Your order</h2><ul className="my-4 space-y-2 border-b border-line pb-4">{t.items.map(({ p, qty }) => <li key={p.slug} className="flex justify-between gap-4"><span className="min-w-0">{p.name}{qty > 1 && <span className="text-soft"> × {qty}</span>}</span><b className="shrink-0">{inr(p.price * qty)}</b></li>)}</ul><Bill t={t} code={s.coupon} />
      <p role="alert" className="mt-4 font-semibold text-alert empty:hidden">{err}</p><button onClick={place} className="btn btn-main mt-4 w-full">Place order</button><p className="mt-3 text-center text-sm text-soft">By placing this order you accept the <Link href="/terms" className="underline">terms</Link>.</p></aside>
  </div>;
}
