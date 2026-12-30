import type { Metadata } from "next";
import { Faqs } from "@/components/support";
import { PageHead } from "@/components/ui";
export const metadata: Metadata = { title: "FAQs" };
export default function Page() { return <main><PageHead title="Questions, answered" crumbs={[["Help", "/help"], ["FAQs"]]} /><Faqs /></main>; }
