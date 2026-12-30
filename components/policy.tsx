import { PageHead } from "./ui";
export function Policy({ title, text, sections }: { title: string; text: string; sections: [string, string[]][] }) {
  return <main><PageHead title={title} text={text} crumbs={[["Help", "/help"], [title]]} /><div className="wrap max-w-[860px] py-10"><p className="rounded-2xl bg-[#ffe3a3] p-4"><b>Sample policy.</b> Review it with the store owner and a legal adviser before launch.</p>{sections.map(([h, ps]) => <section key={h} className="mt-9"><h2 className="text-2xl">{h}</h2>{ps.map((p) => <p key={p} className="mt-3 text-[17px] leading-relaxed">{p}</p>)}</section>)}</div></main>;
}
