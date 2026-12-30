"use client";
/* three.js loads after the page is readable; the rendered posters hold the space until then. */
import dynamic from "next/dynamic";
export const HeroScene = dynamic(() => import("./scenes").then((m) => m.HeroScene), { ssr: false, loading: () => <Hold src="/s/hero.webp" /> });
export const StoryScene = dynamic(() => import("./scenes").then((m) => m.StoryScene), { ssr: false, loading: () => <Hold src="/s/clipboard.webp" cls="p-10" /> });
export const ProductScene = dynamic(() => import("./scenes").then((m) => m.ProductScene), { ssr: false });
export const ParcelScene = dynamic(() => import("./scenes").then((m) => m.ParcelScene), { ssr: false, loading: () => <Hold src="/s/parcel.webp" cls="h-80 p-[12%] md:order-2 md:h-[420px] lg:h-[540px]" /> });
export const CrossScene = dynamic(() => import("./scenes").then((m) => m.CrossScene), { ssr: false, loading: () => <Hold src="/s/cross.webp" cls="p-[10%]" /> });
function Hold({ src, cls = "" }: { src: string; cls?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" className={`size-full object-contain ${cls}`} />;
}
