import type { Metadata } from "next";
import { Suspense } from "react";
import { Listing } from "@/components/listing";
import { Loading, PageHead } from "@/components/ui";
export const metadata: Metadata = { title: "Search" };
export default function Page() {
  return <main><PageHead title="Search results" crumbs={[["Search"]]} /><Suspense fallback={<Loading />}><Listing query /></Suspense></main>;
}
