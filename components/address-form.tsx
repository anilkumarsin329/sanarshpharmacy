"use client";
import { uid, type Address } from "@/lib/store";
export const states = ["Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"];
export function Field({ label, name, hint, ...p }: { label: string; name: string; hint?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return <label className="block"><span className="mb-1.5 block font-bold">{label}</span><input name={name} className="field" {...p} />{hint && <span className="mt-1 block text-sm text-soft">{hint}</span>}</label>;
}
export function AddressForm({ value, onSave, onCancel }: { value?: Address; onSave: (a: Address) => void; onCancel?: () => void }) {
  return <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget)) as unknown as Address; onSave({ ...f, id: value?.id ?? uid("A") }); }}>
    <Field label="Full name" name="name" defaultValue={value?.name} autoComplete="name" required maxLength={60} />
    <Field label="Mobile number" name="phone" type="tel" inputMode="numeric" defaultValue={value?.phone} autoComplete="tel-national" required pattern="[6-9][0-9]{9}" title="Ten-digit Indian mobile number" maxLength={10} />
    <div className="sm:col-span-2"><Field label="House, street and area" name="line" defaultValue={value?.line} autoComplete="street-address" required maxLength={140} /></div>
    <Field label="City" name="city" defaultValue={value?.city} autoComplete="address-level2" required maxLength={50} />
    <Field label="PIN code" name="pin" inputMode="numeric" defaultValue={value?.pin} autoComplete="postal-code" required pattern="[1-9][0-9]{5}" title="Six-digit PIN code" maxLength={6} />
    <label className="block"><span className="mb-1.5 block font-bold">State</span><select name="state" required defaultValue={value?.state ?? ""} className="field"><option value="" disabled>Choose a state</option>{states.map((s) => <option key={s}>{s}</option>)}</select></label>
    <label className="block"><span className="mb-1.5 block font-bold">Save as</span><select name="label" defaultValue={value?.label ?? "Home"} className="field"><option>Home</option><option>Work</option><option>Other</option></select></label>
    <div className="flex gap-3 sm:col-span-2"><button className="btn btn-main">Save address</button>{onCancel && <button type="button" onClick={onCancel} className="btn btn-line">Cancel</button>}</div>
  </form>;
}
export const AddressText = ({ a }: { a: Address }) => <><b>{a.name}</b><span className="ml-2 rounded-md bg-mint px-2 py-0.5 text-sm font-bold text-teal">{a.label}</span><span className="mt-1 block text-soft">{a.line}, {a.city}, {a.state} {a.pin}</span><span className="block text-soft">Mobile {a.phone}</span></>;
