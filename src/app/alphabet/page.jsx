import Link from "next/link";
import SiteHeader from "@/components/ambavi/landing/SiteHeader";
import { LETTERS } from "@/data/ambavi/letters";
export const metadata={title:"Georgian alphabet — AMBAVI"};
export default function AlphabetPage(){
 return <><SiteHeader/><main className="mx-auto min-h-screen max-w-7xl px-5 py-12">
  <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Stage 1 · Alphabet</p><h1 className="mt-3 font-display text-4xl font-extrabold">The 33 letters of Mkhedruli</h1>
  <p className="mt-3 max-w-2xl text-muted-foreground">Learn every Georgian letter with pronunciation, examples and a handwriting practice canvas.</p>
  <div className="mt-9 grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-11">{LETTERS.map(l=><Link key={l.id} href={`/alphabet/${encodeURIComponent(l.id)}`} className="flex aspect-square flex-col items-center justify-center rounded-2xl border border-border bg-white shadow-sm transition hover:-translate-y-1 hover:border-primary"><span className="ka text-3xl font-extrabold text-primary">{l.id}</span><span className="text-xs font-semibold text-muted-foreground">{l.translit}</span></Link>)}</div>
  <div className="mt-9 rounded-3xl border border-border bg-white p-6"><h2 className="font-display text-xl font-extrabold">Begin with the first letter</h2><p className="mt-2 text-sm text-muted-foreground">Trace ა, practise its strokes, and learn the word ამბავი.</p><Link href="/alphabet/%E1%83%90" className="mt-4 inline-flex rounded-full bg-primary px-5 py-3 font-semibold text-white">Start tracing ა →</Link></div>
 </main></>;
}
