"use client";
import { useState } from "react";
import { Field } from "./address-form";
import { faqs } from "@/lib/data";
import { site } from "@/lib/site";
import { useStore } from "@/lib/store";

export function CopyCode({ code }: { code: string }) {
  const say = useStore((s) => s.say), set = useStore((s) => s.set);
  return <button className="btn btn-main mt-5 w-full" onClick={() => { set({ coupon: code }); say(`${code} saved to your cart`, "/cart", "View cart"); }}>Use {code}</button>;
}
export function ContactForm() {
  const [done, setDone] = useState(false);
  if (done) return <div className="rounded-3xl bg-mint p-8" role="status"><h2 className="text-3xl">One last step</h2><p className="mt-3 text-[17px]">Your email app has opened with the message ready. Press send there and it is on its way.</p><button className="btn btn-line mt-6" onClick={() => setDone(false)}>Write another</button></div>;
  return <form className="panel grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget), get = (k: string) => String(f.get(k)); location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${get("topic")} (Sanarsh Pharmacy)`)}&body=${encodeURIComponent(`${get("message")}\n\n${get("name")}\n${get("email")}`)}`; setDone(true); }}><h2 className="text-2xl sm:col-span-2">Write to us</h2><Field label="Your name" name="name" autoComplete="name" required /><Field label="Email" name="email" type="email" autoComplete="email" required />
    <label className="block sm:col-span-2"><span className="mb-1.5 block font-bold">What is it about?</span><select name="topic" className="field"><option>An order</option><option>A prescription</option><option>A product question</option><option>Returns or refunds</option><option>Something else</option></select></label>
    <label className="block sm:col-span-2"><span className="mb-1.5 block font-bold">Message</span><textarea name="message" required rows={5} maxLength={1000} className="field py-3" /></label><button className="btn btn-main sm:justify-self-start">Write in email app</button></form>;
}
export function Faqs() {
  const [q, setQ] = useState(""), w = q.trim().toLowerCase();
  const groups = faqs.map((g) => ({ ...g, items: g.items.filter((i) => i.join(" ").toLowerCase().includes(w)) })).filter((g) => g.items.length);
  return <div className="wrap max-w-[860px] py-10"><input type="search" aria-label="Search questions" placeholder="Search questions" value={q} onChange={(e) => setQ(e.target.value)} className="field" />
    {groups.map((g) => <section key={g.group} className="mt-9"><h2 className="text-2xl">{g.group}</h2><div className="mt-2 divide-y divide-line">{g.items.map(([a, b]) => <details key={a} className="group py-1"><summary className="flex min-h-12 list-none items-center justify-between gap-4 text-lg font-bold [&::-webkit-details-marker]:hidden">{a}<span aria-hidden className="shrink-0 text-3xl font-normal text-teal transition group-open:rotate-45">+</span></summary><p className="pb-4 pr-10 leading-relaxed">{b}</p></details>)}</div></section>)}
    {!groups.length && <p className="mt-10 text-center">No question matches “{q}”.</p>}</div>;
}
