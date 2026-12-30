import type { Metadata } from "next";
import { Policy } from "@/components/policy";
export const metadata: Metadata = { title: "Shipping", description: "Where we deliver, what it costs and how long it takes." };
export default function Page() {
  return <Policy title="Shipping" text="Where we deliver, what it costs and how long it takes." sections={[
  [
    "Charges",
    [
      "Delivery is ₹49, and free when your items total ₹499 or more. Express delivery adds ₹60."
    ]
  ],
  [
    "Delivery time",
    [
      "Standard delivery takes 2 to 4 days. Express arrives the next day in selected cities. Orders with a prescription medicine start after the pharmacist approves the prescription."
    ]
  ],
  [
    "At your door",
    [
      "Check the seal before you accept the parcel. If it is broken, refuse the delivery and contact us.",
      "Someone aged 18 or over should receive prescription medicines."
    ]
  ]
]} />;
}
