import type { Metadata } from "next";
import { UploadPage } from "@/components/prescriptions";
import { PageHead } from "@/components/ui";
export const metadata: Metadata = { title: "Upload a prescription" };
export default function Page() {
  return <main><PageHead title="Upload a prescription" text="A clear photo is enough. We match it to your order before anything is packed." crumbs={[["Prescriptions", "/prescriptions"], ["Upload"]]} image="/s/clipboard.webp" /><UploadPage /></main>;
}
