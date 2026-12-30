"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useReady, useStore, type Address } from "@/lib/store";
import { AddressForm, AddressText, Field } from "./address-form";
import { CrossScene } from "./three/lazy";
import { Empty, Loading } from "./ui";

const links = [["/account", "Profile"], ["/account/orders", "Orders"], ["/account/addresses", "Addresses"], ["/prescriptions", "Prescriptions"], ["/wishlist", "Wishlist"], ["/account/settings", "Settings"]];
export function AccountNav() {
  const path = usePathname();
  return <nav aria-label="Account" className="noscroll -mx-4 overflow-x-auto px-4 lg:mx-0 lg:px-0"><ul className="flex gap-1 lg:flex-col">{links.map(([h, l]) => { const on = h === "/account" ? path === h : path.startsWith(h); return <li key={h} className="shrink-0"><Link href={h} aria-current={on ? "page" : undefined} className={`flex min-h-11 items-center rounded-full px-5 font-bold ${on ? "bg-deep text-white" : "hover:bg-mint"}`}>{l}</Link></li>; })}</ul></nav>;
}
export function Auth({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter(), { set, say } = useStore.getState(), up = mode === "signup";
  const [err, setErr] = useState("");
  return <main className="grid lg:min-h-[680px] lg:grid-cols-2"><div className="relative hidden overflow-hidden bg-deep lg:block"><div className="absolute inset-0"><CrossScene dark className="size-full" /></div></div>
    <div className="mx-auto w-full max-w-lg self-center px-5 py-10 sm:px-8"><h1 className="text-4xl sm:text-5xl">{up ? "Create your account" : "Welcome back"}</h1><p className="mt-3 text-soft">{up ? "Keep orders, addresses and prescriptions together." : "Log in to see your orders and prescriptions."}</p>
      <p className="mt-5 rounded-2xl bg-[#ffe3a3] p-4 text-[15px]"><b>Demo screen.</b> Do not enter a real password. It is never checked, stored or sent.</p>
      <form className="mt-6 space-y-4" onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget), email = String(f.get("email"));
        if (up && f.get("password") !== f.get("again")) return setErr("The two passwords do not match.");
        const old = useStore.getState().user;
        set({ user: up ? { name: String(f.get("name")).trim(), email, phone: String(f.get("phone")) } : old?.email === email ? old : { name: email.split("@")[0].replace(/[._\d]+/g, " ").trim().replace(/^./, (c) => c.toUpperCase()) || "Guest", email, phone: "" } });
        e.currentTarget.reset(); setErr("");
        say(up ? "Account created" : "You are logged in"); router.push("/account");
      }}>
        {up && <Field label="Full name" name="name" autoComplete="name" required pattern=".*\S.*" title="Enter your name" maxLength={60} />}
        <Field label="Email" name="email" type="email" autoComplete="email" required />
        {up && <Field label="Mobile number" name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" required pattern="[6-9][0-9]{9}" title="Ten-digit Indian mobile number" maxLength={10} />}
        <Field label="Password" name="password" type="password" autoComplete="off" required minLength={6} hint="Any six characters will do for this demo" />
        {up && <Field label="Repeat password" name="again" type="password" autoComplete="off" required minLength={6} />}
        <p role="alert" className="font-semibold text-alert empty:hidden">{err}</p><button className="btn btn-main w-full">{up ? "Create account" : "Log in"}</button></form>
      <p className="mt-6 text-center">{up ? "Already have an account?" : "New here?"} <Link href={up ? "/login" : "/signup"} className="link">{up ? "Log in" : "Create an account"}</Link></p><p className="mt-2 text-center text-soft">You can also check out without an account.</p></div></main>;
}
export function Profile() {
  const ready = useReady(), { user, orders, prescriptions, addresses, set, say } = useStore();
  if (!ready) return <Loading />;
  if (!user) return <Empty image="/s/cross.webp" title="You are not logged in" text="Log in to see your profile. Orders placed as a guest are still under Orders." href="/login" cta="Log in" />;
  return <div className="space-y-6"><h2 className="text-3xl">Hello, {user.name.split(" ")[0]}</h2><ul className="grid grid-cols-3 gap-3">{([["Orders", orders.length, "/account/orders"], ["Prescriptions", prescriptions.length, "/prescriptions"], ["Addresses", addresses.length, "/account/addresses"]] as const).map(([l, n, h]) => <li key={l}><Link href={h} className="block rounded-3xl bg-mint p-4 transition hover:bg-lime sm:p-6"><b className="block font-display text-4xl font-extrabold">{n}</b><span className="text-sm sm:text-base">{l}</span></Link></li>)}</ul>
    <form key={user.email} className="panel grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); set({ user: { name: String(f.get("name")), email: String(f.get("email")), phone: String(f.get("phone")) } }); say("Profile saved"); }}><h3 className="text-xl sm:col-span-2">Your details</h3><Field label="Full name" name="name" defaultValue={user.name} required /><Field label="Mobile number" name="phone" type="tel" defaultValue={user.phone} pattern="[6-9][0-9]{9}" title="Ten-digit Indian mobile number" /><Field label="Email" name="email" type="email" defaultValue={user.email} required /><div className="flex gap-3 sm:col-span-2"><button className="btn btn-main">Save</button><button type="button" className="btn btn-line" onClick={() => { set({ user: null }); say("You are logged out"); }}>Log out</button></div></form></div>;
}
export function Addresses() {
  const ready = useReady(), { addresses, set, say } = useStore(), [edit, setEdit] = useState<Address | "new" | null>(null);
  if (!ready) return <Loading />;
  if (edit || !addresses.length) return <div className="panel"><h2 className="mb-5 text-2xl">{edit && edit !== "new" ? "Edit address" : "Add an address"}</h2><AddressForm key={edit && edit !== "new" ? edit.id : "new"} value={edit && edit !== "new" ? edit : undefined} onCancel={addresses.length ? () => setEdit(null) : undefined} onSave={(a) => { set({ addresses: addresses.some((x) => x.id === a.id) ? addresses.map((x) => (x.id === a.id ? a : x)) : [...addresses, a] }); setEdit(null); say("Address saved"); }} /></div>;
  return <div><ul className="grid gap-4 sm:grid-cols-2">{addresses.map((a) => <li key={a.id} className="panel"><AddressText a={a} /><div className="mt-4 flex gap-5"><button className="link min-h-11" onClick={() => setEdit(a)}>Edit</button><button className="link min-h-11 !text-alert" onClick={() => { set({ addresses: addresses.filter((x) => x.id !== a.id) }); say("Address removed"); }}>Remove</button></div></li>)}</ul><button className="btn btn-main mt-5" onClick={() => setEdit("new")}>Add address</button></div>;
}
export function Settings() {
  const ready = useReady(), { settings, set, say } = useStore(), [sure, setSure] = useState(false);
  if (!ready) return <Loading />;
  const rows = [["orderUpdates", "Order updates", "Messages as your order moves"], ["refill", "Refill reminders", "A nudge before regular medicines run out"], ["offers", "Offers and health tips", "Occasional, never about prescription medicines"]] as const;
  return <div className="space-y-5"><div className="panel"><h2 className="text-2xl">Notifications</h2><p className="mt-1 text-soft">Saved as preferences. This demo does not send messages.</p><div className="mt-3 divide-y divide-line">{rows.map(([k, l, d]) => <label key={k} className="flex cursor-pointer items-center justify-between gap-4 py-4"><span><b className="block">{l}</b><span className="text-soft">{d}</span></span><input type="checkbox" role="switch" checked={settings[k]} onChange={(e) => set({ settings: { ...settings, [k]: e.target.checked } })} className="relative h-8 w-14 shrink-0 cursor-pointer appearance-none rounded-full bg-[#9db3aa] transition before:absolute before:left-1 before:top-1 before:size-6 before:rounded-full before:bg-white before:transition checked:bg-teal checked:before:translate-x-6" /></label>)}</div></div>
    <div className="panel"><h2 className="text-2xl">Saved data</h2><p className="mt-2 text-soft">Your cart, orders, addresses and prescriptions are kept only in this browser.</p>{sure ? <div className="mt-4 flex flex-wrap items-center gap-3"><b>Erase everything?</b><button className="btn btn-sm bg-alert text-white" onClick={() => { set({ cart: [], wishlist: [], recent: [], coupon: null, user: null, addresses: [], orders: [], prescriptions: [] }); setSure(false); say("Saved data erased"); }}>Yes, erase</button><button className="btn btn-line btn-sm" onClick={() => setSure(false)}>Keep it</button></div> : <button className="btn btn-line btn-sm mt-4" onClick={() => setSure(true)}>Erase saved data</button>}</div></div>;
}
