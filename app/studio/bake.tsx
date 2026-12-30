"use client";
import dynamic from "next/dynamic";
export const Bake = dynamic(() => import("./baker").then((m) => m.Baker), { ssr: false });
