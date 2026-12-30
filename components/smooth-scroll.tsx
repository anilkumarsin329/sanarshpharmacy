"use client";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

let lenis: Lenis | null = null;
/** Eases mouse-wheel scrolling. Touch keeps its native feel, and reduced-motion settings are respected by Lenis. */
export function SmoothScroll() {
  const path = usePathname();
  useEffect(() => {
    lenis = new Lenis({ autoRaf: true, lerp: 0.12, anchors: true });
    return () => { lenis?.destroy(); lenis = null; };
  }, []);
  // Drop leftover momentum so a new page opens still, wherever the router puts it.
  useEffect(() => { lenis?.stop(); lenis?.start(); lenis?.resize(); }, [path]);
  return null;
}
export function glideTo(top: number) {
  if (lenis) lenis.scrollTo(top, { duration: 1.1 });
  else window.scrollTo({ top });
}
