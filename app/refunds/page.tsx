import type { Metadata } from "next";
import { Policy } from "@/components/policy";
export const metadata: Metadata = { title: "Refunds", description: "When your money comes back, and where." };
export default function Page() {
  return <Policy title="Refunds" text="When your money comes back, and where." sections={[
  [
    "After a return",
    [
      "Once the item is checked, the refund is approved within 2 working days."
    ]
  ],
  [
    "After a cancellation",
    [
      "Orders cancelled before shipping are refunded in full, including delivery."
    ]
  ],
  [
    "Where it goes",
    [
      "Refunds go to the original payment method, usually within 5 to 7 working days. For cash on delivery, we ask for a bank account or UPI ID after approval."
    ]
  ]
]} />;
}
