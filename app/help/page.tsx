import type { Metadata } from "next";
import { CircleHelp, FileText, MessageCircle, Package, RotateCcw, Truck, Wallet } from "lucide-react";
import Link from "next/link";
import { PageHead } from "@/components/ui";
export const metadata: Metadata = { title: "Help centre" };
const items = [["/account/orders", "Track or cancel an order", "See every stage", Package], ["/prescriptions", "Prescriptions", "Upload, view and reuse", FileText], ["/shipping", "Shipping", "Charges and timings", Truck], ["/returns", "Returns", "What can come back", RotateCcw], ["/refunds", "Refunds", "When and where", Wallet], ["/faqs", "All questions", "Short, clear answers", CircleHelp]] as const;
export default function Page() {
  return <main><PageHead title="How can we help?" crumbs={[["Help"]]} /><ul className="wrap grid gap-4 py-10 sm:grid-cols-2 lg:grid-cols-3">{items.map(([h, t, d, Icon]) => <li key={h}><Link href={h} className="flex h-full items-center gap-4 rounded-3xl border border-line p-5 transition hover:border-teal hover:shadow-lg"><span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-lime"><Icon size={26} /></span><span><b className="block font-display text-xl font-extrabold">{t}</b><span className="text-soft">{d}</span></span></Link></li>)}</ul>
    <div className="wrap pb-14"><div className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-deep p-6 text-white sm:p-9"><h2 className="text-3xl">Still stuck?</h2><Link href="/contact" className="btn btn-lime"><MessageCircle size={19} />Contact us</Link></div></div></main>;
}
