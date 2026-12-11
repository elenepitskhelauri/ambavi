import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LETTERS } from "@/data/ambavi/letters";
import { getLearner } from "@/lib/ambavi/learner";
import StudentShell from "@/components/ambavi/StudentShell";
import AlphabetTracer from "@/components/ambavi/AlphabetTracer";
import StrokeOrderReference from "@/components/ambavi/StrokeOrderReference";
async function Content({params}) {
 await getLearner();
 const {letter:id}=await params;
 const letter=LETTERS.find(l=>l.id===decodeURIComponent(id));
 if(!letter)notFound();
 return <StudentShell>
   <Link href="/alphabet" className="text-sm font-semibold text-primary">← All 33 letters</Link>
   <div className="mt-6 grid gap-6 lg:grid-cols-2">
     <section className="rounded-3xl border border-border bg-white p-6 sm:p-8">
       <p className="text-xs font-bold uppercase tracking-widest text-primary">GEORGIAN ALPHABET · MKHEDRULI</p>
       <div className="ka mt-7 text-9xl font-extrabold text-primary">{letter.id}</div>
       <h1 className="ka mt-8 text-3xl font-extrabold">{letter.name}</h1>
       <p className="mt-2 text-sm font-semibold text-primary">Pronunciation: {letter.translit}</p>
       <p className="mt-3 text-sm text-muted-foreground">{letter.hint}</p>
       <div className="mt-7 rounded-2xl bg-secondary/50 p-6"><p className="ka text-4xl font-bold">{letter.word}</p><p className="mt-1 text-sm text-muted-foreground">{letter.wordEn}</p></div>
       <Link href="/learn" className="mt-6 inline-flex rounded-full border border-border px-5 py-2.5 text-sm font-semibold">Back to learning path</Link>
     </section>
     <section className="rounded-3xl border border-border bg-white p-6">
       <h2 className="font-display text-2xl font-bold">Practice handwriting</h2>
       <p className="mt-2 text-sm text-muted-foreground">All 33 letters now have their own handwriting-direction diagram with arrows. Follow the blue arrows first, then practise the shape without arrows.</p>
       <StrokeOrderReference letter={letter.id}/><AlphabetTracer letter={letter}/>
       <p className="mt-4 text-xs text-muted-foreground">Source: Jaqeli/Carnby, Wikimedia Commons public-domain Mkhedruli stroke-direction chart. This is one documented writing style; alternatives exist.</p>
     </section>
   </div>
 </StudentShell>;
}
export default function Page({params}){return <Suspense fallback={<p className="p-7">Loading Georgian handwriting…</p>}><Content params={params}/></Suspense>}
