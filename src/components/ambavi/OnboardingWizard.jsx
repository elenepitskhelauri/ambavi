"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Lion from "@/components/ambavi/brand/Lion";
const paths=[{id:"Complete beginner",title:"Beginner from zero",desc:"Start at ა and learn every letter, sound and first phrase.",who:"giorgi"},{id:"I know some words",title:"I know some Georgian",desc:"Start with greetings, daily life and alphabet review.",who:"mariam"},{id:"Intermediate",title:"Take a placement assessment",desc:"We'll recommend a level based on what you already know.",who:"ambavi"}];
const goals=["Everyday communication","University and academic life","Professional development","Healthcare","Business","Relocation","Travel","Personal interest"];
const schedules=["Mornings","Lunchtime","Evenings","Weekends","Every day, short bursts"];
export default function OnboardingWizard({firstName,currentLevel}) {
  const router=useRouter();
  const [step,setStep]=useState(0);
  const [level,setLevel]=useState(currentLevel);
  const [goal,setGoal]=useState("Everyday communication");
  const [schedule,setSchedule]=useState("Evenings");
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const stages=["Start point","Your goals","Your rhythm","Your path"];
  async function finish(){
    setBusy(true);setError("");
    try {
      const supabase=createClient();
      const {data:{user},error:authError}=await supabase.auth.getUser();
      if(authError||!user)throw Error("Session expired. Please sign in again.");
      const {error:dbError}=await supabase.from("profiles").update({
        proficiency:level, learning_goal:goal, practice_schedule:schedule, onboarding_completed:true
      }).eq("id",user.id);
      if(dbError)throw dbError;
      router.replace("/dashboard");router.refresh();
    }catch(e){setError(e instanceof Error?e.message:"Unable to save your learning path.");}
    finally{setBusy(false);}
  }
  const option=(active)=>active?"border-primary bg-accent":"border-border bg-white hover:border-primary/40";
  return <main className="min-h-screen bg-background px-5 py-8">
    <div className="mx-auto w-full max-w-2xl">
      <header className="flex items-center justify-between"><span className="font-display text-xl font-extrabold text-primary">AMBAVI</span><span className="text-xs font-semibold text-muted-foreground">Step {step+1} of {stages.length}</span></header>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-primary transition-all" style={{width:`${((step+1)/stages.length)*100}%`}}/></div>
      <section className="mt-6 rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8">
        {step===0&&<><h1 className="font-display text-2xl font-extrabold">გამარჯობა, {firstName}!</h1><p className="mt-2 text-sm text-muted-foreground">Where would you like to start?</p><div className="mt-5 space-y-3">{paths.map(p=><button key={p.id} type="button" onClick={()=>setLevel(p.id)} className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left ${option(level===p.id)}`}><Lion who={p.who} size={44}/><span><strong className="block text-sm">{p.title}</strong><span className="text-xs text-muted-foreground">{p.desc}</span></span></button>)}</div></>}
        {step===1&&<><h2 className="font-display text-2xl font-extrabold">What do you want Georgian for?</h2><p className="mt-2 text-sm text-muted-foreground">Your goal helps us recommend lessons.</p><div className="mt-5 flex flex-wrap gap-2">{goals.map(g=><button key={g} onClick={()=>setGoal(g)} className={`rounded-full border px-4 py-2 text-sm ${option(goal===g)}`}>{g}</button>)}</div></>}
        {step===2&&<><h2 className="font-display text-2xl font-extrabold">When will you practise?</h2><p className="mt-2 text-sm text-muted-foreground">Choose the schedule that suits you.</p><div className="mt-5 space-y-2">{schedules.map(s=><button key={s} onClick={()=>setSchedule(s)} className={`block w-full rounded-xl border px-4 py-3 text-left text-sm ${option(schedule===s)}`}>{s}</button>)}</div></>}
        {step===3&&<><div className="flex items-center gap-3"><Lion who="giorgi" size={62} mood="cheer"/><div><h2 className="font-display text-2xl font-extrabold">Your path is ready</h2><p className="text-sm text-muted-foreground">Your choices will be saved to your account.</p></div></div><div className="mt-6 rounded-2xl bg-secondary/60 p-5 text-sm"><p className="font-semibold text-primary">Recommended</p><p className="mt-2 font-bold">{level}</p><p className="mt-2 text-muted-foreground">Goal: {goal}</p><p className="text-muted-foreground">Practice: {schedule}</p><p className="mt-2 font-medium">The first two lessons are free.</p></div></>}
        {error&&<p className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</p>}
        <div className="mt-8 flex justify-between gap-3">
          <button disabled={step===0} onClick={()=>setStep(s=>s-1)} className="rounded-full px-5 py-2 text-sm font-semibold disabled:opacity-30">← Back</button>
          <button disabled={busy} onClick={step===3?finish:()=>setStep(s=>s+1)} className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-50">{busy?"Saving…":step===3?"Start learning":"Continue →"}</button>
        </div>
      </section>
    </div>
  </main>;
}
