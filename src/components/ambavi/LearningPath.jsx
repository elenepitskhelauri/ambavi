"use client";
import { useState } from "react";
import Link from "next/link";
import { LESSONS,STAGES } from "@/data/ambavi/lessons";
const LEVELS=[["A1","Beginner"],["A2","Elementary"],["B1","Intermediate"],["B2","Upper intermediate"],["C1","Advanced"],["C2","Proficiency"]];
export default function LearningPath({available,completed}){
 const [level,setLevel]=useState("A1");
 const avail=new Map(available.map(l=>[l.slug,l]));
 const done=new Map(completed.map(l=>[l.lesson_id,l]));
 return <>
   <div className="flex flex-wrap gap-2">{LEVELS.map(([code,label])=><button key={code} onClick={()=>setLevel(code)} aria-pressed={level===code} className={`rounded-full border px-4 py-2 text-sm font-bold ${level===code?"border-primary bg-primary text-white":"border-border bg-white text-foreground"}`} title={label}>{code}</button>)}</div>
   {level==="A1"?<div className="mt-6 space-y-5">{STAGES.map(stage=><section key={stage.id} className="rounded-3xl border border-border bg-white p-5 sm:p-6">
      <p className="text-xs font-bold uppercase tracking-widest text-primary">STAGE {stage.id}</p><h2 className="mt-2 font-display text-xl font-bold">{stage.title}</h2><p className="mt-1 text-sm text-muted-foreground">{stage.blurb}</p>
      <div className="mt-5 grid gap-3 md:grid-cols-2">{LESSONS.filter(l=>l.stage===stage.id).map((l,i)=>{
       const real=avail.get(l.id);const rec=real&&done.get(real.id);return <div key={l.id} className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-slate-50/50 p-4">
         <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white font-bold text-primary">{l.icon==="Type"?"ა":i+1}</span>
         <div className="min-w-[140px] flex-1"><h3 className="font-display text-sm font-bold">{l.title}</h3><p className="mt-1 text-xs text-muted-foreground">{l.ka} · {l.minutes} min</p></div>
         {real?<Link className="rounded-full bg-primary px-4 py-2 text-xs font-bold text-white" href={`/lesson/${real.slug}`}>{rec?"Review ✓":"Start"}</Link>:<span className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold text-muted-foreground">Not released</span>}
       </div>;
      })}</div>
   </section>)}</div>:<section className="mt-6 rounded-3xl border border-border bg-white p-8"><h2 className="font-display text-2xl font-extrabold">{level} learning path</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">The original Base44 prototype contains curriculum material for this level. It has not yet been migrated into your Supabase lesson system, so no paid or locked lessons are being presented as available.</p><button onClick={()=>setLevel("A1")} className="mt-5 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white">Return to A1 learning</button></section>}
 </>;
}
