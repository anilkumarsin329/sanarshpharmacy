import type { Metadata } from "next";
import { Policy } from "@/components/policy";
export const metadata: Metadata = { title: "Returns", description: "What can come back, and how to ask." };
export default function Page() {
  return <Policy title="Returns" text="What can come back, and how to ask." sections={[
  [
    "Items you can return",
    [
      "Request a return within 7 days if an item is damaged, expired, near expiry, or not what you ordered."
    ]
  ],
  [
    "Items we cannot take back",
    [
      "For safety, opened medicines, cut strips, and personal care items with a broken seal cannot be returned unless they arrived faulty. Items that need cold storage cannot be returned either."
    ]
  ],
  [
    "How to request one",
    [
      "Open Account, choose Orders, select a delivered order and press Request a return. Keep the packaging and bill until the request is closed."
    ]
  ]
]} />;
}
