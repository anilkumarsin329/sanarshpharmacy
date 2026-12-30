import type { Metadata } from "next";
import { WishlistPage } from "@/components/cart";
import { PageHead } from "@/components/ui";
export const metadata: Metadata = { title: "Wishlist" };
export default function Page() {
  return <main><PageHead title="Wishlist" crumbs={[["Wishlist"]]} /><WishlistPage /></main>;
}
