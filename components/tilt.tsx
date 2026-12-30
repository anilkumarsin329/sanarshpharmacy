"use client";
import type { ReactNode } from "react";
/** Feeds the pointer position to the .tilt styles in globals.css. */
export function Tilt({ children, className = "", max = 9 }: { children: ReactNode; className?: string; max?: number }) {
  return <div className={`tilt ${className}`} onPointerMove={(e) => {
    const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5, s = e.currentTarget.style;
    s.setProperty("--ry", `${x * max}deg`); s.setProperty("--rx", `${-y * max}deg`); s.setProperty("--tx", `${x * 16}px`); s.setProperty("--ty", `${y * 16 - 4}px`);
  }}>{children}</div>;
}
