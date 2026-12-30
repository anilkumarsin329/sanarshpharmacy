"use client";
import { FileUp } from "lucide-react";
import { useId, useState } from "react";
import { uid, useStore, type Prescription } from "@/lib/store";

const ok = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
/** Shrinks photos so that a few fit in local storage. */
async function preview(file: File) {
  if (file.type === "application/pdf") return "";
  const b = await createImageBitmap(file), k = Math.min(1, 900 / Math.max(b.width, b.height)), c = document.createElement("canvas");
  c.width = Math.round(b.width * k); c.height = Math.round(b.height * k);
  const x = c.getContext("2d")!; x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height);
  return c.toDataURL("image/jpeg", 0.72);
}
export function UploadForm({ onDone, compact }: { onDone: (p: Prescription) => void; compact?: boolean }) {
  const id = useId(), user = useStore((s) => s.user);
  const [file, setFile] = useState<{ name: string; src: string } | null>(null), [err, setErr] = useState(""), [over, setOver] = useState(false), [busy, setBusy] = useState(false);
  const take = async (f?: File) => {
    if (!f) return;
    setErr("");
    if (!ok.includes(f.type)) return setErr("Use a JPG, PNG, WebP or PDF file.");
    if (f.size > 5 * 1024 * 1024) return setErr("That file is over 5 MB. Try a smaller photo.");
    setBusy(true);
    try { setFile({ name: f.name, src: await preview(f) }); } catch { setErr("That image could not be opened. Try another photo."); }
    setBusy(false);
  };
  return <form className="space-y-5" onSubmit={(e) => {
    e.preventDefault();
    if (!file) return setErr("Choose a photo or PDF of the prescription.");
    const f = new FormData(e.currentTarget), { prescriptions, set } = useStore.getState();
    const p: Prescription = { id: uid("RX"), patient: String(f.get("patient")), doctor: String(f.get("doctor")), note: String(f.get("note") ?? ""), file: file.name, preview: file.src, date: Date.now(), status: "In review" };
    try { set({ prescriptions: [p, ...prescriptions] }); } catch { set({ prescriptions }); return setErr("Browser storage is full. Remove an older prescription and try again."); }
    e.currentTarget.reset(); setFile(null);
    onDone(p);
  }}>
    <label htmlFor={id} onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files[0]); }} className={`flex flex-col items-center justify-center rounded-3xl border-2 border-dashed p-6 text-center transition focus-within:border-teal ${compact ? "min-h-40" : "min-h-64"} ${over ? "border-teal bg-lime/40" : "border-teal/50 bg-mint hover:border-teal"}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {file?.src ? <img src={file.src} alt="Prescription preview" className="max-h-64 rounded-xl" /> : <span className="grid size-14 place-items-center rounded-full bg-teal text-white"><FileUp /></span>}
      <b className="mt-3 max-w-full break-all text-lg">{busy ? "Opening…" : file ? file.name : "Choose a photo or PDF"}</b><span className="text-soft">{file ? "Click to replace" : "Or drop it here. JPG, PNG, WebP or PDF, up to 5 MB"}</span>
      <input id={id} type="file" accept={ok.join(",")} className="sr-only" onChange={(e) => take(e.target.files?.[0])} /></label>
    <p role="alert" className="font-semibold text-alert empty:hidden">{err}</p>
    <div className="grid gap-4 sm:grid-cols-2"><label><span className="mb-1.5 block font-bold">Patient name</span><input name="patient" required defaultValue={user?.name} maxLength={60} className="field" /></label><label><span className="mb-1.5 block font-bold">Doctor&apos;s name</span><input name="doctor" required maxLength={60} className="field" /></label></div>
    {!compact && <label className="block"><span className="mb-1.5 block font-bold">Note for the pharmacist (optional)</span><textarea name="note" rows={3} maxLength={300} className="field py-3" /></label>}
    <button disabled={busy} className="btn btn-main w-full sm:w-auto">Save prescription</button>
    <p className="text-sm text-soft">Demo: the file stays in this browser and is not sent anywhere.</p>
  </form>;
}
