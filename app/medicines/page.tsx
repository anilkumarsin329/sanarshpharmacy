import type { Metadata } from "next";
import { Suspense } from "react";
import { Listing } from "@/components/listing";
import { Loading, PageHead } from "@/components/ui";
export const metadata: Metadata = { title: "Medicines" };
export default function Page() {
  return <main><PageHead title="Medicines" text="Everyday relief you can buy directly, and prescription medicines dispensed after a pharmacist checks your prescription." crumbs={[["Medicines"]]} tint="#cfeadf" image="/p/paracetamol-500.webp" /><Suspense fallback={<Loading />}><Listing lock={{ category: "medicines" }} /></Suspense></main>;
}
