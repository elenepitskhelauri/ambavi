import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getLearner } from "@/lib/ambavi/learner";
import StudentShell from "@/components/ambavi/StudentShell";
import { MAJORS,MODULE_PRICE } from "@/data/ambavi/majors";
async function Content({params}){
 await getLearner();const {slug}=await params;const m=MAJORS.find(x=>x.slug===slug);if(!m)notFound();
 return <StudentShell><Link href="/majors" className="text-sm font-semibold text-primary">← All career modules</Link>
  <div className="mt-5 rounded-3xl border border-border bg-white p-6 sm:p-8">
    <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">{m.group} · {m.level}</p>
    <h1 className="mt-3 font-display text-4xl font-extrabold">{m.title} <span className="ka text-muted-foreground">{m.ka}</span></h1>
    <p className="mt-3 max-w-3xl text-sm leading-6 text-muted-foreground">{m.blurb}</p>
    <p className="mt-4 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-primary">Module preview only · Planned subscription: {MODULE_PRICE} GEL/month · No checkout connected</p>
  </div>
  <div className="mt-5 grid gap-5 md:grid-cols-2">
    <section className="rounded-3xl border border-border bg-white p-6"><h2 className="font-display text-xl font-bold">What you’ll learn</h2><ul className="mt-4 space-y-3 text-sm text-muted-foreground">{(m.objectives||[]).map(x=><li key={x}>✓ {x}</li>)}</ul></section>
    <section className="rounded-3xl border border-border bg-white p-6"><h2 className="font-display text-xl font-bold">Sample vocabulary</h2><div className="mt-4 space-y-3">{(m.vocab||[]).slice(0,4).map(v=><div key={v.ka} className="rounded-xl bg-slate-50 p-3"><p className="ka text-xl font-bold">{v.ka}</p><p className="text-sm text-primary">{v.tr}</p><p className="text-sm text-muted-foreground">{v.en}</p></div>)}</div></section>
  </div>
  <p className="mt-5 text-xs text-muted-foreground">This is an educational module preview, not an active paid enrolment.</p>
 </StudentShell>;
}
export default function Page({params}){return <Suspense fallback={<p className="p-7">Loading module…</p>}><Content params={params}/></Suspense>}
