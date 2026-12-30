import type { Metadata } from "next";
import { Policy } from "@/components/policy";
export const metadata: Metadata = { title: "Privacy", description: "What this website stores, in plain words." };
export default function Page() {
  return <Policy title="Privacy" text="What this website stores, in plain words." sections={[
  [
    "In this demo",
    [
      "Your cart, wishlist, name, email, phone, addresses, orders and prescription images are saved only in this browser. They are not sent to a server. Passwords are not stored at all.",
      "You can erase everything from Account, then Settings."
    ]
  ],
  [
    "When the store goes live",
    [
      "Health information is sensitive. The live store should collect only what an order needs, limit prescriptions to the pharmacy team, and explain how long records are kept."
    ]
  ],
  [
    "Your choices",
    [
      "You will be able to ask for a copy of your data, correct it, or ask for its deletion, except for records the law requires a pharmacy to keep."
    ]
  ]
]} />;
}
