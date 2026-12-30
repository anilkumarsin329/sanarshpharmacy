import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Grid, Recent } from "@/components/product";
import { ProductTop } from "@/components/product-view";
import { Crumbs } from "@/components/ui";
import { bySlug, categories, concerns, products } from "@/lib/data";
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> { const p = bySlug[(await params).slug]; return { title: p?.name, description: p?.desc }; }

export default async function Page({ params }: PageProps<"/products/[slug]">) {
  const p = bySlug[(await params).slug];
  if (!p) notFound();
  const cat = categories.find((c) => c.slug === p.category)!;
  const device = ["devices", "first-aid"].includes(p.category) && p.kind !== "tube", outer = ["tube", "pump", "dropper"].includes(p.kind) || p.slug === "herbal-balm" || p.slug === "baby-wash";
  const use = p.rx ? "Take exactly as written on your prescription. Do not change the dose, stop early or share it with anyone." : device ? "Read the instruction leaflet before first use. Keep the leaflet and bill for service." : p.slug === "tulsi-drops" ? "Add to water or tea as directed on the label. Do not exceed the amount on the pack." : p.slug === "saline-nasal-spray" ? "Use in the nose as directed on the label. For hygiene, one bottle per person." : outer ? "For external use only. Apply as directed on the label, and avoid eyes and broken skin unless the label says otherwise." : "Follow the directions on the pack. Do not exceed the stated amount unless your doctor advises it.";
  const care = device ? "Home readings and dressings support medical care; they do not replace it. If a reading worries you or a wound is deep, see a doctor." : "Talk to a doctor or pharmacist first if you are pregnant or breastfeeding, have a long-term condition, take other medicines, or are buying for a child. Stop and get help if you notice a rash, swelling or trouble breathing.";
  const rows: [string, string][] = [["Contains", p.contains], ["Pack", p.pack], ["Category", cat.name], ["Type", p.rx ? "Prescription medicine" : "No prescription needed"], ["Country of origin", "India (sample)"], ["Storage", device ? "Keep dry, away from direct sun" : "Below 30°C, dry, out of children's reach"]];
  const score = (q: typeof p) => (q.category === p.category ? 2 : 0) + q.concerns.filter((c) => p.concerns.includes(c)).length + (q.kind === p.kind ? 0.5 : 0);
  const related = products.filter((q) => q.slug !== p.slug && q.rx === p.rx).sort((a, b) => score(b) - score(a)).slice(0, 4);
  return <main><div className="wrap pb-12 pt-5"><Crumbs items={[[cat.name, `/categories/${cat.slug}`], [p.name]]} /><div className="mt-4"><ProductTop p={p} /></div>
    <section className="mt-14 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12"><div className="space-y-8 text-[17px] leading-relaxed"><div><h2 className="text-2xl">How to use</h2><p className="mt-3">{use}</p></div><div><h2 className="text-2xl">Safety</h2><p className="mt-3">{care}</p></div>
      {p.concerns.length > 0 && <div><h2 className="text-2xl">Related health concerns</h2><ul className="mt-4 flex flex-wrap gap-2">{p.concerns.map((s) => <li key={s}><Link href={`/health-concerns/${s}`} className="flex min-h-11 items-center rounded-full bg-mint px-5 text-base font-bold hover:bg-lime">{concerns.find((c) => c.slug === s)?.name}</Link></li>)}</ul></div>}</div>
      <div><h2 className="text-2xl">Product details</h2><dl className="mt-3 divide-y divide-line">{rows.map(([k, v]) => <div key={k} className="grid grid-cols-[8.5rem_1fr] gap-4 py-3"><dt className="text-soft">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl></div></section></div>
    <section className="bg-mint"><div className="wrap py-12"><h2 className="mb-6 text-2xl sm:text-3xl">You may also need</h2><Grid items={related} /></div></section><Recent except={p.slug} /></main>;
}
