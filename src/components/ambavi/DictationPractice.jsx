"use client";
import { useState } from "react";
import { DICTATION_LEVELS } from "@/data/ambavi/practice";
import { savePractice } from "@/lib/ambavi/save-practice";
export default function DictationPractice({initial=[]}){
 const [level,setLevel]=useState(DICTATION_LEVELS[0].id),[index,setIndex]=useState(0),[value,setValue]=useState(""),
 [correct,setCorrect]=useState(0),[feedback,setFeedback]=useState(null),[done,setDone]=useState(false),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 const set=DICTATION_LEVELS.find(x=>x.id===level)||DICTATION_LEVELS[0],item=set.items[index];
 const past=new Map(initial.map(x=>[x.exercise_key,x]));
 function choose(id){setLevel(id);setIndex(0);setValue("");setCorrect(0);setFeedback(null);setDone(false);setError("");}
 function speak(){
  if(typeof window==="undefined"||!window.speechSynthesis)return;
  const v=window.speechSynthesis.getVoices().find(x=>x.lang?.toLowerCase().startsWith("ka"));if(!v)return;
  const utterance=new SpeechSynthesisUtterance(item.ka);utterance.voice=v;utterance.lang="ka-GE";utterance.rate=.8;
  window.speechSynthesis.cancel();window.speechSynthesis.speak(utterance);
 }
 function check(){const ok=value.trim().replace(/\s+/g," ")===item.ka.trim().replace(/\s+/g," ");setFeedback(ok);if(ok)setCorrect(n=>n+1);}
 async function next(){
  if(index+1<set.items.length){setIndex(i=>i+1);setValue("");setFeedback(null);return;}
  setBusy(true);try{await savePractice("dictation:"+set.id,Math.round(correct/set.items.length*100));setDone(true);}
  catch(e){setError(e instanceof Error?e.message:"Could not save practice.");}
  finally{setBusy(false);}
 }
 return <div>
   <div className="mt-6 flex flex-wrap gap-2">{DICTATION_LEVELS.map(s=><button key={s.id} onClick={()=>choose(s.id)} className={`rounded-full border px-4 py-2 text-sm font-semibold ${level===s.id?"border-primary bg-primary text-white":"border-border bg-white"}`}>{s.label}</button>)}</div>
   <section className="mt-6 max-w-2xl rounded-3xl border border-border bg-white p-6">
     <h2 className="font-display text-xl font-bold">{set.label} practice</h2><p className="mt-2 text-sm text-muted-foreground">Task {index+1}/{set.items.length} · Translating from English is the fallback when Georgian speech isn't installed.</p>
     {done?<div className="mt-5 rounded-xl bg-green-50 p-5"><p className="font-bold">Saved to your account!</p><p className="mt-2 text-sm">{correct}/{set.items.length} correct</p><button onClick={()=>choose(level)} className="mt-4 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white">Try again</button></div>:<>
      <p className="mt-6 text-xs font-bold uppercase tracking-widest text-primary">Write in Georgian</p><p className="mt-3 text-xl font-bold">{item.en}</p>
      <button onClick={speak} className="mt-3 rounded-full border border-border px-4 py-2 text-sm font-semibold">▶ Listen if Georgian voice is installed</button>
      <label className="mt-5 block text-sm font-semibold">Your Georgian answer<input value={value} onChange={e=>setValue(e.target.value)} disabled={feedback!==null} className="mt-2 w-full rounded-xl border border-border px-4 py-3 outline-none focus:border-primary" placeholder="Type in Georgian…"/></label>
      {feedback!==null&&<div className="mt-4 rounded-xl bg-secondary p-4 text-sm"><p className="font-bold">{feedback?"Correct!":"Not quite."}</p><p className="ka mt-2 text-lg font-bold">{item.ka}</p><p className="mt-1 text-muted-foreground">{item.tr}</p></div>}
      {feedback===null?<button onClick={check} disabled={!value.trim()} className="mt-5 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white disabled:opacity-40">Check answer</button>:<button disabled={busy} onClick={next} className="mt-5 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white disabled:opacity-40">{busy?"Saving…":index+1===set.items.length?"Finish & save":"Next →"}</button>}
      {error&&<p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
     </>}
   </section>
   <p className="mt-4 text-sm text-muted-foreground">{past.has("dictation:"+level)?`Saved best: ${past.get("dictation:"+level).best_score}%`:"No previous saved attempt for this level."}</p>
 </div>;
}
