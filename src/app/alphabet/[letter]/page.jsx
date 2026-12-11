import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LETTERS } from "@/data/ambavi/letters";
import AlphabetTracer from "@/components/ambavi/AlphabetTracer";
async function LetterContent({params}) {
 const {letter:id}=await params;
 const letter=LETTERS.find(l=>l.id===decodeURIComponent(id));
 if(!letter)notFound();
 return <main className="mx-auto min-h-screen max-w-5xl px-5 py-10">
   <Link href="/alphabet" className="text-sm font-semibold text-primary">← All 33 letters</Link>
   <div className="mt-6 grid gap-8 lg:grid-cols-2">
     <section className="rounded-3xl border border-border bg-white p-8"><p className="text-xs font-bold uppercase tracking-widest text-primary">Georgian alphabet · Mkhedruli</p><div className="ka mt-4 text-9xl font-extrabold text-primary">{letter.id}</div><h1 className="ka mt-4 text-3xl font-extrabold">{letter.name}</h1><p className="mt-2 text-sm font-semibold text-primary">Pronunciation: {letter.translit}</p><p className="mt-3 text-sm text-muted-foreground">{letter.hint}</p><div className="mt-8 rounded-2xl bg-secondary/60 p-4"><p className="ka text-3xl font-bold">{letter.word}</p><p className="mt-1 text-sm text-muted-foreground">{letter.wordEn}</p></div><Link href="/signup" className="mt-8 inline-flex rounded-full border border-primary px-5 py-2.5 font-semibold text-primary">Create a free account</Link></section>
     <section className="rounded-3xl border border-border bg-white p-6"><h2 className="font-display text-xl font-extrabold">Practice handwriting</h2><p className="mt-2 text-sm text-muted-foreground">Trace the Georgian letter using your mouse, finger or stylus. Where shown, starting arrows illustrate a documented handwriting variation, not a universal rule.</p><AlphabetTracer letter={letter}/>
<p className="mt-5 text-xs leading-relaxed text-muted-foreground">Georgian handwritten letters can use different starting points and stroke sequences. For the referenced letter-by-letter examples, see <a href="https://www.georgian-alphabet.com/en/handwriting.php" target="_blank" rel="noreferrer" className="font-semibold text-primary underline">Georgian handwriting reference</a>. The arrows in AMBAVI are not official standards.</p>
</section>
   </div>
 </main>;
}

export default function Page({params}){return <Suspense fallback={<main className="min-h-screen p-8 text-muted-foreground">Loading the Georgian alphabet…</main>}><LetterContent params={params}/></Suspense>}
