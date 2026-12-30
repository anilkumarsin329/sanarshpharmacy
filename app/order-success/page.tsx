import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderSuccess } from "@/components/orders";
import { Loading } from "@/components/ui";
export const metadata: Metadata = { title: "Order placed" };
export default function Page() {
  return <main><Suspense fallback={<Loading />}><OrderSuccess /></Suspense></main>;
}
