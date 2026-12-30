import type { Metadata } from "next";
import { Suspense } from "react";
import { PrescriptionView } from "@/components/prescriptions";
import { Loading, PageHead } from "@/components/ui";
export const metadata: Metadata = { title: "Prescription" };
export default function Page() {
  return <main><PageHead title="Prescription" crumbs={[["Prescriptions", "/prescriptions"], ["Details"]]} /><Suspense fallback={<Loading />}><PrescriptionView /></Suspense></main>;
}
