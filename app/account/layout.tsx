import { Suspense } from "react";
import { AccountNav } from "@/components/account";
import { PageHead } from "@/components/ui";
export default function Layout({ children }: LayoutProps<"/account">) {
  return <main><PageHead title="Your account" crumbs={[["Account"]]} /><div className="wrap grid items-start gap-8 py-8 lg:grid-cols-[220px_1fr] lg:py-12"><Suspense><AccountNav /></Suspense><div className="min-w-0">{children}</div></div></main>;
}
