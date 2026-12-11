"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
const field="mt-1.5 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary";
export default function ProfileEditor({initial,email}){
 const router=useRouter();
 const [values,setValues]=useState({
  display_name:initial.display_name||"",country_of_origin:initial.country_of_origin||"",
  native_language:initial.native_language||"",proficiency:initial.proficiency||"Complete beginner",
  learning_goal:initial.learning_goal||"",practice_schedule:initial.practice_schedule||""
 });
 const [saving,setSaving]=useState(false),[error,setError]=useState(""),[success,setSuccess]=useState("");
 const update=(key,v)=>setValues(x=>({...x,[key]:v}));
 async function submit(e){e.preventDefault();setError("");setSuccess("");setSaving(true);
  try{
   const supabase=createClient();const {data:{user},error:auth}=await supabase.auth.getUser();
   if(auth||!user)throw Error("Session expired. Please sign in.");
   if(values.display_name.trim().length<2)throw Error("Name must be at least two characters.");
   const {data,error:dbError}=await supabase.from("profiles").update({...values,display_name:values.display_name.trim()}).eq("id",user.id).select("id").single();
   if(dbError||!data)throw dbError||Error("Profile was not saved.");
   setSuccess("Saved to your AMBAVI account. Changes will remain after you log in again.");
   router.refresh();
  }catch(e){setError(e instanceof Error?e.message:"Unable to save.");}
  finally{setSaving(false);}
 }
 return <form onSubmit={submit} className="mt-6 max-w-2xl space-y-5 rounded-3xl border border-border bg-white p-6">
 {[
  ["display_name","Full name"],["country_of_origin","Country of origin"],["native_language","Native language"],["learning_goal","Your Georgian learning goal"],["practice_schedule","Preferred study schedule"]
 ].map(([key,title])=><label key={key} className="block text-sm font-semibold">{title}<input className={field} name={key} value={values[key]} onChange={e=>update(key,e.target.value)} placeholder={title}/></label>)}
 <label className="block text-sm font-semibold">Email address<input className={field+" bg-slate-50"} value={email} readOnly/><span className="mt-1 block text-xs font-normal text-muted-foreground">Email changes are managed separately in authentication settings.</span></label>
 <label className="block text-sm font-semibold">Georgian proficiency
 <select className={field} value={values.proficiency} onChange={e=>update("proficiency",e.target.value)}>{["Complete beginner","I know some words","I can have a simple conversation","Intermediate"].map(x=><option key={x}>{x}</option>)}</select>
 </label>
 {error&&<p className="rounded-xl bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</p>}
 {success&&<p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700" role="status">{success}</p>}
 <button disabled={saving} type="submit" className="rounded-full bg-primary px-7 py-3 text-sm font-bold text-white disabled:opacity-50">{saving?"Saving…":"Save profile"}</button>
 </form>;
}
