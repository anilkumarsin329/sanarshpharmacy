import type { Metadata } from "next";
import { PrescriptionList } from "@/components/prescriptions";
import { PageHead } from "@/components/ui";
export const metadata: Metadata = { title: "My prescriptions" };
export default function Page() {
  return <main><PageHead title="My prescriptions" crumbs={[["Prescriptions"]]} /><PrescriptionList /></main>;
}
