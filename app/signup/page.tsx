import type { Metadata } from "next";
import { Auth } from "@/components/account";
export const metadata: Metadata = { title: "Create account" };
export default function Page() { return <Auth mode="signup" />; }
