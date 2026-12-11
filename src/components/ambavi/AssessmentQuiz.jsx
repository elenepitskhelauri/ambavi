"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
const levels=["A1","A2","B1","B2","C1","C2"];
export default function AssessmentQuiz({questions,completed,traced,attempts}){
 const router=useRouter();
 const [level,setLevel]=useState("A1"),[running,setRunning]=useState(false);
 const [answers,setAnswers]=useState({}),[busy,setBusy]=useState(false);
 const [error,setError]=useState(""),[result,setResult]=useState(null);
 const ready=level==="A1";
 const previous=attempts.filter(a=>a.kind==="a1-free-practice");
 async function finish(){
  setBusy(true);setError("");
  try {
    const response=await fetch("/api/assessments/practice",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({answers:questions.map((q,i)=>answers[i])})});
    const data=await response.json();if(!response.ok)throw Error(data.error||"Could not save assessment.");
    setResult(data);setRunning(false);router.refresh();
  }catch(e){setError(e instanceof Error?e.message:"Try again.");}
  finally{setBusy(false);}
 }
 return <div>
  <div className="flex flex-wrap gap-2">{levels.map(code=><button key={code} onClick={()=>{setLevel(code);setRunning(false);setResult(null);setError("");}} className={`rounded-full border px-4 py-2 text-sm font-bold ${code===level?"border-primary bg-primary text-white":"border-border bg-white"}`}>{code}</button>)}</div>
  {!ready?<section className="mt-7 rounded-3xl border border-border bg-white p-7"><h2 className="font-display text-xl font-bold">{level} assessments</h2><p className="mt-3 text-sm text-muted-foreground">This level's complete assessment bank is not yet connected to Supabase. Nothing is charged and no certificate is awarded.</p></section>:
  running?<section className="mt-7 max-w-3xl rounded-3xl border border-border bg-white p-6">
    <div className="flex items-center justify-between"><h2 className="font-display text-xl font-bold">A1 free practice quiz</h2><button className="text-sm font-semibold text-primary" onClick={()=>setRunning(false)}>Leave quiz</button></div>
    <p className="mt-2 text-sm text-muted-foreground">Answer all {questions.length} questions. Your score and mistakes are saved when you finish.</p>
    <div className="mt-5 space-y-6">{questions.map((q,i)=><fieldset key={q.key} className="rounded-2xl border border-border p-4"><legend className="px-2 text-sm font-bold">{i+1}. {q.prompt}</legend><div className="mt-2 space-y-2">{q.options.map((value,oi)=><label key={oi} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm ${answers[i]===oi?"border-primary bg-accent":"border-border hover:bg-slate-50"}`}><input type="radio" name={`q-${i}`} checked={answers[i]===oi} onChange={()=>setAnswers(p=>({...p,[i]:oi}))}/>{value}</label>)}</div></fieldset>)}</div>
    {error&&<p className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-700" role="alert">{error}</p>}
    <button disabled={busy||questions.some((_,i)=>answers[i]===undefined)} onClick={finish} className="mt-5 rounded-full bg-primary px-7 py-3 text-sm font-bold text-white disabled:opacity-40">{busy?"Saving answers…":"Finish & save practice"}</button>
  </section>:<>
   <section className="mt-7 rounded-3xl border border-border bg-white p-6">
     <div className="flex flex-wrap justify-between gap-3"><div><h2 className="font-display text-xl font-bold">A1 readiness</h2><p className="mt-2 text-sm text-muted-foreground">Progress toward the original A1 curriculum, not an official readiness certification.</p></div><button disabled={!questions.length} onClick={()=>{setRunning(true);setAnswers({});setError("");setResult(null);}} className="h-11 rounded-full bg-primary px-6 text-sm font-bold text-white disabled:opacity-40">Start A1 practice</button></div>
     <div className="mt-5 grid gap-3 md:grid-cols-2">{[
       ["Complete 9 of 15 early A1 lessons",`${Math.min(completed,9)}/9`],
       ["Trace 15 letters above 60%",`${Math.min(traced,15)}/15`],
       ["Build lesson accuracy above 60%","Tracked per lesson"],
       ["Review missed questions","See My mistakes"]
     ].map(([title,value])=><div key={title} className="flex items-center justify-between gap-3 rounded-xl border border-border p-4 text-sm"><span className="text-muted-foreground">{title}</span><strong>{value}</strong></div>)}</div>
   </section>
   {result&&<section className="mt-5 rounded-3xl border border-green-200 bg-green-50 p-6"><h2 className="font-display text-xl font-bold">Practice saved!</h2><p className="mt-2 text-sm">Score: {result.score}% · {result.correct}/{result.questionCount} correct.</p>{!result.savedMistakes&&<p className="mt-2 text-sm text-orange-700">Score saved, but some mistakes couldn't be recorded.</p>}</section>}
   <div className="mt-5 grid gap-4 md:grid-cols-3">{[
     ["Practice quiz",`${questions.length} real questions from free lessons`,true],
     ["A1 midterm","Requires the rest of the lesson bank",false],
     ["A1 final exam","Full A1 assessment not available",false]
   ].map(([title,description,enabled])=><div key={title} className="rounded-3xl border border-border bg-white p-6"><p className="text-2xl text-primary">☑</p><h3 className="mt-3 font-display text-lg font-bold">{title}</h3><p className="mt-2 min-h-12 text-sm text-muted-foreground">{description}</p><button disabled={!enabled||!questions.length} onClick={()=>{setRunning(true);setAnswers({});setError("");setResult(null);}} className="mt-4 w-full rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white disabled:bg-slate-200 disabled:text-slate-500">{enabled?"Start practice":"Not yet available"}</button></div>)}</div>
   {previous.length>0&&<section className="mt-5 rounded-3xl border border-border bg-white p-6"><h2 className="font-display text-lg font-bold">Saved assessment attempts</h2><div className="mt-4 space-y-2">{previous.slice(0,5).map(a=><p key={a.id} className="flex justify-between rounded-xl bg-slate-50 p-3 text-sm"><span>{new Date(a.completed_at).toLocaleDateString()}</span><strong>{a.score}% ({a.correct_count}/{a.question_count})</strong></p>)}</div></section>}
  </>}
 </div>;
}
