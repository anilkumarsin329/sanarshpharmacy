import type { Metadata } from "next";
import { Grid } from "@/components/product";
import { CopyCode } from "@/components/support";
import { PageHead } from "@/components/ui";
import { coupons, off, products } from "@/lib/data";
export const metadata: Metadata = { title: "Offers" };
export default function Page() {
  const best = products.filter((p) => !p.rx && p.stock).sort((a, b) => off(b) - off(a)).slice(0, 8);
  return <main><PageHead title="Offers" text="Savings on everyday items. Prescription medicines are never part of a promotion." crumbs={[["Offers"]]} tint="#ffb81c" image="/s/parcel.webp" /><ul className="wrap grid gap-4 py-10 md:grid-cols-3">{coupons.map((c) => <li key={c.code} className="rounded-3xl border-2 border-dashed border-teal/50 bg-mint p-6"><h2 className="text-3xl">{c.title}</h2><p className="mt-2">{c.detail}</p><CopyCode code={c.code} /></li>)}</ul><section className="wrap pb-16"><h2 className="h2 mb-6">Biggest savings</h2><Grid items={best} /></section></main>;
}
