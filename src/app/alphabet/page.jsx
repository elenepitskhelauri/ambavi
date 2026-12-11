import { Suspense } from "react";
import Link from "next/link";
import { LETTERS } from "@/data/ambavi/letters";
import { getLearner } from "@/lib/ambavi/learner";
import StudentShell from "@/components/ambavi/StudentShell";
export const metadata={title:"Georgian alphabet — AMBAVI"};
async function Content(){
 const {alphabet}=await getLearner();
 const scores=new Map(alphabet.map(x=>[x.letter,x.best_score]));
 return <StudentShell>
   <p className="text-xs font-bold uppercase tracking-widest text-primary">STAGE 1 · ALPHABET</p><h1 className="mt-3 font-display text-4xl font-extrabold">The 33 letters of Mkhedruli</h1>
   <p className="mt-3 max-w-2xl text-muted-foreground">Hear the letters and trace actual Georgian shapes. Your best practice score is saved to your account.</p>
   <div className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-6 lg:grid-cols-11">{LETTERS.map(l=>
     <Link key={l.id} href={`/alphabet/${encodeURIComponent(l.id)}`} className={`flex aspect-square flex-col items-center justify-center rounded-2xl border bg-white transition hover:-translate-y-1 hover:border-primary ${(scores.get(l.id)||0)>=60?"border-green-200 bg-green-50":"border-border"}`}>
       <span className="ka text-3xl font-extrabold text-primary">{l.id}</span><span className="text-xs text-muted-foreground">{scores.has(l.id)?`${scores.get(l.id)}% match`:l.translit}</span>
     </Link>)}
   </div>
   <div className="mt-8 rounded-3xl border border-border bg-white p-6"><h2 className="font-display text-xl font-bold">Start with Georgian ა</h2><p className="mt-2 text-sm text-muted-foreground">Every letter has a real Mkhedruli silhouette. Every letter now has its own blue-arrow writing guide, followed by free drawing practice.</p><Link href="/alphabet/%E1%83%90" className="mt-4 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white">Practice writing ა →</Link></div>
 </StudentShell>;
}
export default function Page(){return <Suspense fallback={<p className="p-7">Loading your alphabet…</p>}><Content/></Suspense>}
