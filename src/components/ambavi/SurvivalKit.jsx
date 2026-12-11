"use client";
import { useState } from "react";
import { PHRASE_CATEGORIES } from "@/data/ambavi/phrases";
export default function SurvivalKit() {
 const [category,setCategory]=useState(PHRASE_CATEGORIES[0].id);
 const [reveal,setReveal]=useState({});
 const chosen=PHRASE_CATEGORIES.find(c=>c.id===category)||PHRASE_CATEGORIES[0];
 const speak=(value)=>{if(typeof window==="undefined"||!("speechSynthesis" in window))return;const u=new SpeechSynthesisUtterance(value);u.lang="ka-GE";u.rate=.85;window.speechSynthesis.cancel();window.speechSynthesis.speak(u);};
 return <main className="mx-auto min-h-screen max-w-7xl px-5 py-12"><p className="text-xs font-bold uppercase tracking-widest text-primary">Free · No subscription</p><h1 className="mt-3 font-display text-4xl font-extrabold">Survival Kit: your first 48 hours</h1><p className="mt-3 max-w-2xl text-muted-foreground">Practical Georgian phrases you need at the airport, in a taxi, at the pharmacy and around the city.</p><nav aria-label="Phrase categories" className="mt-8 flex flex-wrap gap-2">{PHRASE_CATEGORIES.map(c=><button key={c.id} onClick={()=>setCategory(c.id)} className={`rounded-full border px-4 py-2 text-sm font-semibold ${category===c.id?"border-primary bg-primary text-white":"border-border bg-white hover:border-primary"}`}>{c.title}</button>)}</nav>
 <h2 className="ka mt-8 text-2xl font-bold">{chosen.title} · {chosen.ka}</h2><div className="mt-5 grid gap-4 sm:grid-cols-2">{chosen.phrases.map(p=><article key={p.id} className="rounded-3xl border border-border bg-white p-5"><p className="ka text-2xl font-bold">{p.ka}</p><p className="mt-2 text-sm font-semibold text-primary">{p.tr}</p><p className="mt-1 text-sm text-muted-foreground">{p.en}</p><div className="mt-5 flex flex-wrap gap-2"><button onClick={()=>speak(p.ka)} className="rounded-full border border-border px-4 py-2 text-xs font-semibold hover:border-primary">▶ Hear Georgian</button><button onClick={()=>setReveal(v=>({...v,[p.id]:!v[p.id]}))} className="rounded-full bg-secondary px-4 py-2 text-xs font-semibold">Practice meaning</button></div>{reveal[p.id]&&<p className="mt-4 rounded-xl bg-accent p-3 text-sm">English: {p.en}</p>}</article>)}</div>
 <p className="mt-6 text-xs text-muted-foreground">Audio uses your device's Georgian voice when available. Voice quality depends on installed system voices.</p>
 </main>;
}
