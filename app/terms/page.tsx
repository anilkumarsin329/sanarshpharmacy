import type { Metadata } from "next";
import { Policy } from "@/components/policy";
export const metadata: Metadata = { title: "Terms", description: "The basics of using this website." };
export default function Page() {
  return <Policy title="Terms" text="The basics of using this website." sections={[
  [
    "A demo store",
    [
      "Products, brands, prices and stock are samples. Orders placed here are not fulfilled and no payment is taken."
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
      "The grievance officer’s name and contact details will be listed here before launch."
    ]
  ]
]} />;
}
