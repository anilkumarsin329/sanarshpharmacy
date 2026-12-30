import type { Metadata } from "next";
import { CartPage } from "@/components/cart";
import { PageHead } from "@/components/ui";
export const metadata: Metadata = { title: "Your cart" };
export default function Page() {
  return <main><PageHead title="Your cart" crumbs={[["Your cart"]]} /><CartPage /></main>;
}
