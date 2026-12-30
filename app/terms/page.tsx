import type { Metadata } from "next";
import { Policy } from "@/components/policy";
export const metadata: Metadata = { title: "Terms", description: "The basics of using this website." };
export default function Page() {
  return <Policy title="Terms" text="The basics of using this website." sections={[
  [
    "Orders and prices",
    [
      "Prices include taxes. An order is confirmed only after we check stock and, where needed, the prescription. Product pictures are illustrations; the pack you receive may look different."
    ]
  ],
  [
    "Prescription medicines",
    [
      "Prescription medicines are supplied only against a valid prescription from a registered medical practitioner. The pharmacist may refuse an order that is unclear, out of date or unsafe."
    ]
  ],
  [
    "Health information",
    [
      "Articles and product pages are general information. They do not diagnose or replace advice from your doctor. In an emergency, call 112."
    ]
  ],
  [
    "Complaints",
    [
      "Use the contact page to raise a complaint, and include your order number so we can find it quickly."
    ]
  ]
]} />;
}
