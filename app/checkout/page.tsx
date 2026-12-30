import type { Metadata } from "next";
import { Checkout } from "@/components/checkout";
import { PageHead } from "@/components/ui";
export const metadata: Metadata = { title: "Checkout" };
export default function Page() {
  return <main><PageHead title="Checkout" crumbs={[["Cart", "/cart"], ["Checkout"]]} /><Checkout /></main>;
}
