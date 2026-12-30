import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
export async function POST(req: Request) {
  if (process.env.NODE_ENV === "production") return new Response(null, { status: 404 });
  const { file, data } = (await req.json()) as { file: string; data: string };
  if (!/^[psi]\/[a-z0-9-]+$/.test(file)) return new Response("Bad name", { status: 400 });
  const out = path.join(process.cwd(), "public", `${file}.webp`);
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, Buffer.from(data.split(",")[1], "base64"));
  return Response.json({ ok: true });
}
