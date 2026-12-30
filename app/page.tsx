import { FileUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Showcase, Story } from "@/components/home";
import { Grid, Recent } from "@/components/product";
import { HeroScene } from "@/components/three/lazy";
import { Tilt } from "@/components/tilt";
import { bySlug, categories, concerns, coupons, img, posts, products } from "@/lib/data";
import { PostCard } from "@/components/post-card";

const popular = ["daily-multivitamin", "paracetamol-500", "digital-thermometer", "aloe-body-lotion", "ashwagandha-capsules", "ors-orange", "pain-relief-gel", "baby-lotion"].map((s) => bySlug[s]!);
const More = ({ href, children }: { href: string; children: string }) => <Link href={href} className="link shrink-0 py-2">{children}</Link>;

export default function Home() {
  return <main>
    <section className="relative overflow-hidden bg-deep text-white">
      <div className="absolute inset-0" style={{ background: "radial-gradient(60% 90% at 76% 45%, #0a8a76 0%, #04625a 42%, #043f3c 78%)" }} />
      <div className="wrap relative grid md:min-h-[min(700px,calc(100dvh-165px))] md:grid-cols-[1fr_1.12fr]">
        <div className="relative z-10 self-center pt-9 md:py-12">
          <h1 className="text-[clamp(2.4rem,5.4vw,4.6rem)] !leading-[1]">Good health, close to home</h1>
          <p className="mt-5 max-w-md text-lg md:max-lg:max-w-[19rem] leading-relaxed text-[#d9efe6]">Medicines, vitamins and home health devices in one place, with a pharmacist checking every prescription.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Link href="/products" className="btn btn-lime">Shop all products</Link><Link href="/prescriptions/upload" className="btn border-2 border-white/50 hover:bg-white hover:text-ink"><FileUp size={19} />Upload prescription</Link></div>
        </div>
        <div className="relative h-[340px] sm:h-[420px] md:absolute md:inset-y-0 md:-right-4 md:h-auto md:w-[56%]"><HeroScene /></div>
      </div>
    </section>

    <section className="reveal wrap py-14 lg:py-20"><div className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-1"><h2 className="h2">Shop by category</h2><More href="/categories">All categories</More></div>
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">{categories.map((c) => <li key={c.slug}><Tilt className="h-full"><Link href={`/categories/${c.slug}`} className="relative flex h-full min-h-[232px] flex-col overflow-hidden rounded-3xl p-4 sm:min-h-[300px] sm:p-6" style={{ background: c.tint }}>
        <h3 className="text-[17px] min-[360px]:text-[19px] xl:text-2xl">{c.name}</h3><p className="mt-1.5 hidden text-[15px] leading-snug sm:block">{c.blurb}</p>
        <Image src={img(c.cover)} alt="" width={560} height={560} sizes="260px" className="lift mt-auto w-[80%] self-end sm:-mb-3 sm:-mr-2 sm:w-[74%]" /></Link></Tilt></li>)}</ul></section>

    <section className="reveal wrap pb-16 lg:pb-24"><div className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-1"><h2 className="h2">Everyday essentials</h2><More href="/products">{`All ${products.length} products`}</More></div><Grid items={popular} /></section>

    <Story />

    <section className="reveal wrap py-14 lg:py-24"><div className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-1"><h2 className="h2">What do you need help with?</h2><More href="/health-concerns">All health concerns</More></div>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-4">{concerns.map((c) => <li key={c.slug}><Tilt max={16}><Link href={`/health-concerns/${c.slug}`} className="group flex flex-col items-center text-center !shadow-none"><Image src={`/i/${c.slug}.webp`} alt="" width={320} height={320} sizes="170px" className="lift size-32 sm:size-40" /><b className="mt-3 font-display text-lg font-extrabold leading-tight group-hover:text-teal">{c.name}</b></Link></Tilt></li>)}</ul></section>

    <Showcase />

    <section className="bg-sun"><div className="wrap grid items-center gap-8 py-12 lg:grid-cols-[1.1fr_1.6fr] lg:py-16"><div><h2 className="h2">Three codes worth saving</h2><p className="mt-3 max-w-sm text-[17px]">Use them on everyday items at the cart. Prescription medicines are never part of a promotion.</p><Link href="/offers" className="btn mt-6 bg-ink text-white hover:bg-deep">See all offers</Link></div>
      <ul className="grid gap-4 sm:grid-cols-3">{coupons.map((c) => <li key={c.code} className="rounded-3xl bg-white p-4 xl:p-5"><h3 className="text-xl xl:text-2xl">{c.title}</h3><p className="mt-2 text-[15px] text-soft">{c.detail}</p><p className="mt-5 rounded-xl border-2 border-dashed border-ink/40 py-2 text-center font-display text-base xl:text-lg font-extrabold">{c.code}</p></li>)}</ul></div></section>

    <section className="reveal wrap py-14 lg:py-20"><div className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-1"><h2 className="h2">Three-minute health reads</h2><More href="/blog">All articles</More></div><ul className="grid gap-5 md:grid-cols-3">{posts.slice(0, 3).map((p) => <li key={p.slug}><PostCard p={p} /></li>)}</ul></section>
    <Recent />
  </main>;
}
