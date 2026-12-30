import type { Metadata } from "next";
import { ContactForm } from "@/components/support";
import { PageHead } from "@/components/ui";
import { site } from "@/lib/site";
export const metadata: Metadata = { title: "Contact" };
export default function Page() {
  return <main><PageHead title="Contact us" text="Ask about an order, a prescription or a product." crumbs={[["Help", "/help"], ["Contact"]]} image="/s/van.webp" /><div className="wrap grid items-start gap-6 py-10 lg:grid-cols-[1.6fr_1fr]"><ContactForm /><div className="rounded-3xl bg-deep p-6 text-white sm:p-8"><h2 className="text-2xl">Reach the store</h2><dl className="mt-4 space-y-4">{[["Phone", site.phone], ["Email", site.email], ["Address", site.address], ["Hours", site.hours]].map(([k, v]) => <div key={k}><dt className="text-[#c4dcd4]">{k}</dt><dd className="break-words text-lg font-bold">{v}</dd></div>)}</dl><p className="mt-6 rounded-2xl bg-white/10 p-4">Medical emergency? Do not write here. Call <a href="tel:112" className="font-bold text-lime underline">112</a>.</p></div></div></main>;
}
