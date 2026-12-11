"use client";
import { useEffect, useState } from "react";
import { EAR_SETS } from "@/data/ambavi/practice";
import { savePractice } from "@/lib/ambavi/save-practice";
export default function EarTrainer({initial=[]}){
 const [selected,setSelected]=useState(null),[index,setIndex]=useState(0),[score,setScore]=useState(0),
 [feedback,setFeedback]=useState(""),[finished,setFinished]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState("");
 const [hasGeorgianVoice,setHasGeorgianVoice]=useState(false);
 useEffect(()=>{
   if(typeof window==="undefined"||!window.speechSynthesis)return;
   function check(){setHasGeorgianVoice(window.speechSynthesis.getVoices().some(v=>v.lang?.toLowerCase().startsWith("ka")));}
   check();
   window.speechSynthesis.addEventListener?.("voiceschanged",check);
   return ()=>window.speechSynthesis.removeEventListener?.("voiceschanged",check);
 },[]);
 const past=new Map(initial.map(x=>[x.exercise_key,x]));
 const pair=EAR_SETS.find(x=>x.id===selected);
 const voicePresent=hasGeorgianVoice;
 function speak(word){
  if(!voicePresent)return;
  const voices=window.speechSynthesis.getVoices();const voice=voices.find(v=>v.lang?.toLowerCase().startsWith("ka"));
  if(!voice)return;
  const u=new SpeechSynthesisUtterance(word);u.lang="ka-GE";u.voice=voice;u.rate=0.84;
  window.speechSynthesis.cancel();window.speechSynthesis.speak(u);
 }
 function answer(chosen){
  if(!pair)return;
  const correct=chosen===pair.rounds[index];setScore(s=>s+(correct?1:0));
  setFeedback(correct?"Correct!":"Try listening to both sounds; the written words are shown for text practice.");
 }
 async function next(){
  if(!pair)return;
  setError("");
  if(index+1<pair.rounds.length){setIndex(i=>i+1);setFeedback("");return;}
  setBusy(true);
  try{await savePractice("ear:"+pair.id,Math.round(score/pair.rounds.length*100));setFinished(true);}
  catch(e){setError(e instanceof Error?e.message:"Could not save ear practice.");}
  finally{setBusy(false);}
 }
 function start(id){setSelected(id);setIndex(0);setScore(0);setFeedback("");setFinished(false);setError("");}
 return <div>
  <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">Audio requires a Georgian voice installed in your browser/device. If none is available, study the written contrast; AMBAVI does not generate or fake pronunciation.</div>
  {pair?<section className="mt-6 max-w-3xl rounded-3xl border border-border bg-white p-6">
    <button onClick={()=>setSelected(null)} className="text-sm font-semibold text-primary">← All sound pairs</button>
    <h2 className="mt-5 font-display text-3xl font-extrabold">{pair.pair}</h2>
    <p className="mt-3 text-sm leading-6 text-muted-foreground">{pair.explain}</p>
    {!hasGeorgianVoice?<div className="mt-6 rounded-2xl bg-slate-50 p-5">
      <h3 className="font-display text-lg font-bold">Study the written contrast</h3>
      <p className="mt-2 text-sm text-muted-foreground">This device has no Georgian voice. Study the examples below; a scored listening test is unavailable until Georgian audio is installed.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">{pair.words.map(w=><div key={w.ka} className="rounded-xl bg-white p-4"><p className="ka text-2xl font-bold text-primary">{w.ka}</p><p className="mt-1 text-sm text-muted-foreground">{w.tr} · {w.en}</p></div>)}</div>
    </div>:finished?<div className="mt-6 rounded-2xl bg-green-50 p-5"><h3 className="font-display text-xl font-bold">Practice saved!</h3><p className="mt-2 text-sm">Your best score and attempt count were saved to Supabase.</p><button className="mt-4 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white" onClick={()=>start(pair.id)}>Try again</button></div>:<>
      <p className="mt-6 text-xs font-bold uppercase tracking-widest text-primary">Round {index+1} of {pair.rounds.length}</p>
      <p className="mt-3 font-semibold">Select the correct Georgian word {voicePresent?"after hearing the sound.":"from the written pair."}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        {pair.words.map((word,i)=><button key={word.ka} disabled={Boolean(feedback)} onClick={()=>answer(i)} className="rounded-2xl border border-border bg-slate-50 px-6 py-4 text-left disabled:opacity-60"><span className="ka block text-2xl font-bold">{word.ka}</span><span className="text-xs text-muted-foreground">{word.en}</span></button>)}
      </div>
      <button onClick={()=>speak(pair.words[pair.rounds[index]].ka)} className="mt-4 rounded-full border border-border px-5 py-2 text-sm font-semibold">▶ Hear target (if Georgian voice available)</button>
      {feedback&&<div className="mt-5"><p className="text-sm font-semibold">{feedback}</p><button disabled={busy} onClick={next} className="mt-3 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50">{busy?"Saving…":index+1===pair.rounds.length?"Finish and save":"Next round →"}</button></div>}
      {error&&<p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
    </>}
   </section>:<div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">{EAR_SETS.map(p=><button key={p.id} onClick={()=>start(p.id)} className="rounded-3xl border border-border bg-white p-5 text-left transition hover:border-primary">
     <h2 className="ka text-3xl font-extrabold">{p.pair}</h2><p className="mt-2 line-clamp-4 min-h-20 text-sm leading-6 text-muted-foreground">{p.explain}</p>
     <p className="mt-4 text-sm font-bold text-primary">{hasGeorgianVoice?`Start · ${p.rounds.length} listening rounds`:"Study in text mode"}</p><p className="mt-2 text-xs text-muted-foreground">{past.has("ear:"+p.id)?`Saved best: ${past.get("ear:"+p.id).best_score}%`:"Not attempted"}</p>
    </button>)}</div>}
  <p className="mt-5 text-xs text-muted-foreground">These are study exercises, not a clinical test of hearing. Scores measure selection accuracy, not pronunciation quality.</p>
 </div>;
}
