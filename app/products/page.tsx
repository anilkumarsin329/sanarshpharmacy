import type { Metadata } from "next";
import { Suspense } from "react";
import { Listing } from "@/components/listing";
import { Loading, PageHead } from "@/components/ui";
export const metadata: Metadata = { title: "All products" };
export default function Page() {
  return <main><PageHead title="All products" text="Browse the full shelf, or narrow it by need, brand and price." crumbs={[["All products"]]} image="/p/first-aid-kit.webp" /><Suspense fallback={<Loading />}><Listing /></Suspense></main>;
}
