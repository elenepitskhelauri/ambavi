"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
export default function MistakeList({items}){
 const router=useRouter();const [busy,setBusy]=useState(null),[error,setError]=useState("");
 const [reviewed,setReviewed]=useState([]);
 async function mark(item){
  setBusy(item.id);setError("");
  try{
   const supabase=createClient();const {data:{user}}=await supabase.auth.getUser();
   if(!user)throw Error("Please sign in again.");
   const {data,error:err}=await supabase.from("learning_mistakes").update({reviewed_at:new Date().toISOString()}).eq("id",item.id).eq("user_id",user.id).select("id").single();
   if(err||!data)throw err||Error("Could not save review.");
   setReviewed(p=>[...p,item.id]);router.refresh();
  }catch(e){setError(e instanceof Error?e.message:"Review failed.");}
  finally{setBusy(null);}
 }
 const due=items.filter(x=>!x.reviewed_at&&!reviewed.includes(x.id));
 return <>{due.length===0?<section className="mt-6 rounded-3xl border border-border bg-white p-8"><p className="font-display text-xl font-bold">Nothing due!</p><p className="mt-2 text-sm text-muted-foreground">Wrong answers from the A1 practice quiz will be saved here for review.</p></section>:
 <div className="mt-6 grid gap-4 md:grid-cols-2">{due.map(m=><article key={m.id} className="rounded-3xl border border-border bg-white p-5"><h2 className="font-display text-base font-bold">{m.question}</h2><p className="mt-3 text-sm text-red-700">Your answer: {m.selected_answer||"No answer"}</p><p className="mt-1 text-sm text-green-700">Correct: {m.correct_answer}</p><p className="mt-3 text-sm text-muted-foreground">{m.explanation}</p><button disabled={busy===m.id} onClick={()=>mark(m)} className="mt-5 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white disabled:opacity-50">{busy===m.id?"Saving…":"Mark as reviewed"}</button></article>)}</div>}
 {error&&<p className="mt-4 text-sm text-red-700" role="alert">{error}</p>}
 <p className="mt-5 text-xs text-muted-foreground">Reviewed items remain in your account history, but are no longer shown as due.</p>
 </>;
}
