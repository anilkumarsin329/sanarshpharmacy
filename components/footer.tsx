import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/data";
import { site } from "@/lib/site";

const cols: [string, [string, string][]][] = [
  ["Shop", [...categories.slice(0, 5).map((c): [string, string] => [`/categories/${c.slug}`, c.name]), ["/offers", "Offers"], ["/brands", "Brands"]]],
  ["Your account", [["/account", "Profile"], ["/account/orders", "Orders"], ["/account/addresses", "Addresses"], ["/prescriptions", "Prescriptions"], ["/wishlist", "Wishlist"]]],
  ["Help", [["/help", "Help centre"], ["/faqs", "FAQs"], ["/contact", "Contact"], ["/shipping", "Shipping"], ["/returns", "Returns"], ["/refunds", "Refunds"]]],
  ["Learn", [["/blog", "Health blog"], ["/health-concerns", "Health concerns"], ["/privacy", "Privacy"], ["/terms", "Terms"]]],
];
export function Footer() {
  return <footer className="bg-ink text-white">
    <div className="wrap grid gap-10 py-14 lg:grid-cols-[1.25fr_2.6fr]">
      <div><Image src="/logo-light.webp" alt="Sanarsh Pharmacy" width={900} height={267} className="h-auto w-52" />
        <p className="mt-5 max-w-xs text-[#c4dcd4]">Medicines and everyday care, with a pharmacist between the shelf and your door.</p>
        <address className="mt-5 leading-7 text-[#c4dcd4] not-italic">{[site.address, site.phone, site.email].filter(Boolean).map((x) => <span key={x} className="block">{x}</span>)}</address></div>
      <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">{cols.map(([t, ls]) => <nav key={t} aria-label={t}><h2 className="mb-2 text-base">{t}</h2><ul>{ls.map(([h, l]) => <li key={h}><Link href={h} className="inline-flex min-h-10 items-center text-[15px] text-[#c4dcd4] hover:text-lime">{l}</Link></li>)}</ul></nav>)}</div>
    </div>
    <div className="border-t border-white/15"><div className="wrap flex flex-wrap gap-x-8 gap-y-2 py-6 text-sm text-[#c4dcd4]">
      {([["Drug licence", site.licence], ["Registered pharmacist", site.pharmacist], ["Grievance officer", site.grievance]] as const).map(([k, v]) => v && <span key={k}>{k}: {v}</span>)}
      <span>© Sanarsh Pharmacy</span><span>Information here does not replace advice from your doctor. In an emergency call 112.</span></div></div>
  </footer>;
}
