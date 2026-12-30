import { notFound } from "next/navigation";
import { Bake } from "./bake";
export const metadata = { title: "Image studio" };
/** Development only: renders every 3D model to public/ as WebP. Open /studio after adding a product. */
export default function Page() {
  if (process.env.NODE_ENV === "production") notFound();
  return <Bake />;
}
