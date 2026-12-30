import type { Metadata } from "next";
import { PostCard } from "@/components/post-card";
import { PageHead } from "@/components/ui";
import { posts } from "@/lib/data";
export const metadata: Metadata = { title: "Health blog" };
export default function Page() { return <main><PageHead title="Health blog" text="Short, practical reads on medicines and everyday care." crumbs={[["Health blog"]]} /><ul className="wrap grid gap-5 py-10 sm:grid-cols-2 lg:grid-cols-3 lg:py-14">{posts.map((p) => <li key={p.slug}><PostCard p={p} /></li>)}</ul></main>; }
