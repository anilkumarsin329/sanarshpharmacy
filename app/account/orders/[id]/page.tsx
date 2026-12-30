import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderView } from "@/components/orders";
import { Loading } from "@/components/ui";
export const metadata: Metadata = { title: "Order details" };
export default function Page() { return <Suspense fallback={<Loading />}><OrderView /></Suspense>; }
