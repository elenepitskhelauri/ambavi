"use client";
import { useState } from "react";
import Link from "next/link";
import { MAJORS, MAJOR_GROUPS, MODULE_PRICE } from "@/data/ambavi/majors";
export default function MajorsBrowser(){
 const [q,setQ]=useState(""),[group,setGroup]=useState("All");
 const list=MAJORS.filter(m=>(group==="All"||m.group===group)&&[m.title,m.ka,m.blurb].join(" ").toLowerCase().includes(q.trim().toLowerCase()));
 return <>
  <div className="mt-7 flex flex-col gap-3 xl:flex-row">
    <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search a profession…" className="h-11 min-w-0 flex-1 rounded-full border border-border bg-white px-5 text-sm outline-none focus:border-primary" />
    <div className="flex flex-wrap gap-1.5">{["All",...MAJOR_GROUPS].map(g=><button key={g} onClick={()=>setGroup(g)} className={`rounded-full border px-3 py-2 text-xs font-semibold ${group===g?"border-primary bg-primary text-white":"border-border bg-white"}`}>{g}</button>)}</div>
  </div>
  <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{list.map(m=><article key={m.slug} className="flex flex-col rounded-3xl border border-border bg-white p-5">
    <div className="flex justify-between gap-3"><div><h2 className="font-display text-lg font-bold">{m.title}</h2><p className="ka mt-1 text-sm text-muted-foreground">{m.ka}</p></div><span className="shrink-0 self-start rounded-full bg-secondary px-3 py-1 text-xs font-semibold">{MODULE_PRICE} GEL / mo</span></div>
    <p className="mt-4 flex-1 text-sm leading-6 text-muted-foreground">{m.blurb}</p>
    <p className="mt-4 text-xs uppercase text-muted-foreground">{m.level}</p>
    <Link href={`/majors/${m.slug}`} className="mt-5 rounded-full border border-border px-5 py-2.5 text-center text-sm font-semibold hover:border-primary">Preview module</Link>
  </article>)}</div>
  {list.length===0&&<p className="mt-6 rounded-3xl border border-dashed border-border p-7 text-sm text-muted-foreground">No matching modules. Try IT, medicine, finance or education.</p>}
  <p className="mt-6 text-xs text-muted-foreground">The original 27-module catalogue is preserved. Checkout, active subscriptions and course access are not yet connected; browsing does not charge you.</p>
 </>;
}
