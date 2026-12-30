import type { Metadata } from "next";
import { Auth } from "@/components/account";
export const metadata: Metadata = { title: "Log in" };
export default function Page() { return <Auth mode="login" />; }
