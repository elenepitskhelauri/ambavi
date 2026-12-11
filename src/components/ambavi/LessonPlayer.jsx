"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Lion from "@/components/ambavi/brand/Lion";
import { createClient } from "@/lib/supabase/client";
export default function LessonPlayer({lesson,userId}){
 const router=useRouter();const [step,setStep]=useState(0);const [answers,setAnswers]=useState({});
 const [busy,setBusy]=useState(false);const [error,setError]=useState("");const [done,setDone]=useState(false);
 const steps=Array.isArray(lesson.content?.steps)?lesson.content.steps:[];
 const current=steps[step];
 const questions=steps.map((s,i)=>({...s,i})).filter(s=>s.type==="choice");
 const canContinue=current?.type!=="choice" || answers[step]!==undefined;
 const correct=questions.filter(q=>answers[q.i]===q.answer).length;
 const score=questions.length?Math.round(correct/questions.length*100):100;
 async function finish(){
   setBusy(true);setError("");
   try{
     const res=await fetch(`/api/lessons/${encodeURIComponent(lesson.slug)}/complete`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({score})});
     const data=await res.json();
     if(!res.ok)throw Error(data.error||"Unable to save lesson progress.");
     setDone(true);router.refresh();
   }catch(e){setError(e instanceof Error?e.message:"Unable to save progress.");}
   finally{setBusy(false);}
 }
 if(done)return <div className="rounded-3xl border border-border bg-white p-8 text-center"><Lion who="giorgi" mood="cheer" size={95}/><h2 className="mt-4 font-display text-3xl font-extrabold">Lesson completed!</h2><p className="mt-2 text-muted-foreground">Your score: {score}% · Progress saved in your account.</p><Link href="/learn" className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-white">Continue learning →</Link></div>;
 if(!steps.length)return <p className="text-sm text-muted-foreground">This lesson does not have content yet.</p>;
 return <div className="rounded-3xl border border-border bg-white p-6 sm:p-8">
   <div className="flex items-center justify-between gap-3"><span className="text-xs font-bold uppercase tracking-widest text-primary">Lesson · {lesson.title}</span><span className="text-sm text-muted-foreground">{step+1} / {steps.length}</span></div>
   <div className="mt-4 h-2 overflow-hidden rounded-full bg-secondary"><div className="h-full bg-primary" style={{width:`${((step+1)/steps.length)*100}%`}}/></div>
   <div className="mt-8 flex items-start gap-4"><Lion who={current.type==="info"?"giorgi":"mariam"} mood="happy" size={64}/><div className="min-w-0"><h2 className="font-display text-2xl font-extrabold">{current.title||current.prompt}</h2>{current.ka&&<p className="ka mt-3 text-3xl font-bold text-primary">{current.ka}</p>}{current.tr&&<p className="mt-2 text-sm text-muted-foreground">{current.tr} · {current.en||""}</p>}{current.note&&<p className="mt-4 text-base leading-7 text-foreground/80">{current.note}</p>}</div></div>
   {current.type==="choice"&&<div className="mt-7 grid gap-3">{current.options.map((o,i)=><button key={i} onClick={()=>setAnswers(a=>({...a,[step]:i}))} className={`rounded-xl border px-4 py-3 text-left text-base transition ${answers[step]===i?"border-primary bg-accent text-primary":"border-border hover:border-primary/40"}`}>{o}</button>)}{answers[step]!==undefined&&<p className="rounded-xl bg-secondary/60 p-4 text-sm">{current.explain}</p>}</div>}
   {error&&<p role="alert" className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
   <div className="mt-8 flex justify-between gap-3"><button disabled={step===0} onClick={()=>setStep(s=>s-1)} className="rounded-full border border-border px-5 py-2 text-sm font-semibold disabled:opacity-30">← Back</button><button disabled={!canContinue||busy} onClick={step===steps.length-1?finish:()=>setStep(s=>s+1)} className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white disabled:opacity-40">{busy?"Saving…":step===steps.length-1?"Finish lesson":"Continue →"}</button></div>
 </div>;
}
