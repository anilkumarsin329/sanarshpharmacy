import type { Metadata } from "next";
import { Settings } from "@/components/account";
export const metadata: Metadata = { title: "Settings" };
export default function Page() { return <Settings />; }
