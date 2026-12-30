"use client";
import { FileText } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { day, useReady, useStore, type Prescription } from "@/lib/store";
import { Empty, Loading } from "./ui";
import { UploadForm } from "./upload";

const Badge = ({ s }: { s: Prescription["status"] }) => <span className={`w-fit rounded-md px-2.5 py-1 text-sm font-bold ${s === "Approved" ? "bg-[#d4f0c8] text-[#1f5c10]" : "bg-[#ffe3a3]"}`}>{s}</span>;
export function UploadPage() {
  const router = useRouter(), say = useStore((s) => s.say);
  return <div className="wrap grid items-start gap-8 py-8 lg:grid-cols-[1.5fr_1fr] lg:py-12"><div className="panel"><UploadForm onDone={(p) => { say("Prescription saved"); router.push(`/prescriptions/${p.id}`); }} /></div>
    <div className="rounded-3xl bg-mint p-6 sm:p-7"><h2 className="text-2xl">What we look for</h2><ul className="mt-4 list-disc space-y-2.5 pl-5 text-[17px] marker:text-leaf"><li>Doctor’s name, registration number and signature</li><li>Patient’s name and the date</li><li>Each medicine with strength and dose</li><li>All four corners in the photo, in good light</li></ul><Link href="/prescriptions" className="link mt-6 inline-block">See saved prescriptions</Link></div></div>;
}
export function PrescriptionList() {
  const ready = useReady(), list = useStore((s) => s.prescriptions);
  if (!ready) return <Loading />;
  if (!list.length) return <Empty image="/s/clipboard.webp" title="No prescriptions yet" text="Upload one and reuse it at checkout." href="/prescriptions/upload" cta="Upload prescription" />;
  return <div className="wrap py-10"><ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <li key={p.id}><Link href={`/prescriptions/${p.id}`} className="flex h-full gap-4 rounded-3xl border border-line p-4 transition hover:border-teal hover:shadow-lg"><span className="grid h-28 w-20 shrink-0 place-items-center overflow-hidden rounded-xl bg-mint text-teal">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {p.preview ? <img src={p.preview} alt="" className="size-full object-cover" /> : <FileText />}</span><span className="flex min-w-0 flex-col gap-1"><b className="truncate text-lg">{p.patient}</b><span className="truncate text-soft">Dr. {p.doctor.replace(/^dr\.?\s*/i, "")}</span><span className="text-soft">{day(p.date)}</span><Badge s={p.status} /></span></Link></li>)}</ul><Link href="/prescriptions/upload" className="btn btn-main mt-6">Upload another</Link></div>;
}
export function PrescriptionView() {
  const ready = useReady(), router = useRouter(), { id } = useParams<{ id: string }>(), { prescriptions, orders, set, say } = useStore(), p = prescriptions.find((x) => x.id === id);
  if (!ready) return <Loading />;
  if (!p) return <Empty image="/s/clipboard.webp" title="Prescription not found" text="It may have been removed, or saved in another browser." href="/prescriptions" cta="See prescriptions" />;
  const used = orders.filter((o) => o.rxId === p.id);
  return <div className="wrap grid items-start gap-6 py-8 lg:grid-cols-2 lg:py-12"><div className="grid min-h-72 place-items-center overflow-hidden rounded-3xl bg-mint p-4">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {p.preview ? <img src={p.preview} alt={`Prescription for ${p.patient}`} className="max-h-[70vh] rounded-xl" /> : <div className="text-center"><FileText size={52} className="mx-auto text-teal" /><b className="mt-3 block break-all">{p.file}</b><p className="text-soft">PDF preview is not kept in this demo</p></div>}</div>
    <div className="panel"><div className="flex items-center justify-between gap-3"><h2 className="text-2xl">{p.patient}</h2><Badge s={p.status} /></div><dl className="mt-4 divide-y divide-line">{[["Doctor", p.doctor], ["Uploaded", day(p.date)], ["Reference", p.id], ["File", p.file], ...(p.note ? [["Note", p.note]] : [])].map(([k, v]) => <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 py-3"><dt className="text-soft">{k}</dt><dd className="min-w-0 break-words font-semibold">{v}</dd></div>)}</dl>
      {used.length > 0 && <p className="mt-3">Used in {used.map((o) => <Link key={o.id} href={`/account/orders/${o.id}`} className="link mr-2">{o.id}</Link>)}</p>}
      <div className="mt-5 flex flex-wrap gap-3"><Link href="/medicines?type=rx" className="btn btn-main btn-sm">Find medicines</Link>{p.status === "In review" && <button className="btn btn-line btn-sm" onClick={() => set({ prescriptions: prescriptions.map((x) => (x.id === p.id ? { ...x, status: "Approved" } : x)) })}>Demo: approve</button>}<button className="btn btn-sm text-alert hover:bg-[#fde7e4]" onClick={() => { set({ prescriptions: prescriptions.filter((x) => x.id !== p.id) }); say("Prescription removed"); router.push("/prescriptions"); }}>Remove</button></div></div></div>;
}
