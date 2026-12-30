import { categories, concerns, products, type Product } from "./data";
const cat = Object.fromEntries(categories.map((c) => [c.slug, c.name]));
const con = Object.fromEntries(concerns.map((c) => [c.slug, c.name]));
const extra: Record<string, string> = { "cold-fever": "cough flu headache temperature", diabetes: "sugar glucose", heart: "bp hypertension cholesterol", digestion: "acidity gas constipation loose motion", skin: "acne dry rash", joints: "pain sprain back ache", immunity: "energy weakness", sleep: "stress insomnia" };
const index = products.map((p) => ({ p, name: `${p.name} ${p.brand}`.toLowerCase(), all: [p.name, p.brand, p.contains, p.desc, cat[p.category], ...p.concerns.map((c) => `${con[c]} ${extra[c]}`)].join(" ").toLowerCase() }));
/** Every word must match; matches in the name rank first. */
export function search(q: string): Product[] {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return index.filter((x) => words.every((w) => x.all.includes(w)))
    .map((x) => ({ p: x.p, s: words.reduce((a, w) => a + (x.name.startsWith(w) ? 5 : x.name.includes(" " + w) ? 3 : x.name.includes(w) ? 2 : 0), 0) }))
    .sort((a, b) => b.s - a.s).map((x) => x.p);
}
