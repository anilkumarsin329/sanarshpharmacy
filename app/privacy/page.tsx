import type { Metadata } from "next";
import { Policy } from "@/components/policy";
export const metadata: Metadata = { title: "Privacy", description: "What this website stores, in plain words." };
export default function Page() {
  return <Policy title="Privacy" text="What this website stores, in plain words." sections={[
  [
    "What we keep",
    [
      "Your cart, wishlist, name, email, phone, addresses, orders and prescription images are saved on your own device, in this browser. We do not ask for card details.",
      "You can erase everything from Account, then Settings."
    ]
  ],
  [
    "Health information",
    [
      "A prescription is sensitive. It is used only to check the medicines in your order, and never for advertising."
    ]
  ],
  [
    "Your choices",
    [
      "You can correct your details in your account, remove a prescription at any time, or erase all saved data in one step."
    ]
  ]
]} />;
}
