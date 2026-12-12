"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {createClient} from "@/lib/supabase/client";

const field="mt-2 block w-full rounded-xl border border-border bg-white p-3 font-normal";
const action="rounded-full bg-primary px-5 py-3 text-sm font-bold text-white disabled:opacity-50";

export default function ReviewPanel({moderate}){
 const [rows,setRows]=useState(null);
 const [admin,setAdmin]=useState(false);
 const [message,setMessage]=useState("Loading…");
 const [busy,setBusy]=useState(false);
 const [filter,setFilter]=useState("pending");
 useEffect(()=>{
   let active=true;
   async function load(){
     const db=createClient();
     const {data:{user}}=await db.auth.getUser();
     if(!active)return;
     if(!user){window.location.replace("/login?next="+window.location.pathname);return;}
     const {data:allowed,error}=await db.rpc("review_admin");
     if(!active)return;
     if(error || (moderate&&!allowed)){
       setMessage(error?"Unable to load reviews. Please refresh.":"Only AMBAVI moderators can access this page.");
       return;
     }
     setAdmin(allowed);
     const result=await db.rpc("review_list",{moderate});
     if(active){setRows(result.data);setMessage(result.error?"Unable to load reviews. Please refresh.":"");}
   }
   load();
   return ()=>{active=false};
 },[moderate]);

 async function save(method,args,success){
   setBusy(true);
   setMessage("");
   try{
     const db=createClient();
     const {data,error}=await db.rpc(method,args);
     if(error)throw error;
     const result=await db.rpc("review_list",{moderate});
     setRows(result.data);
     setMessage(result.error?"Please refresh to check the latest status.":data===false?"This review changed. Check the latest version.":success);
   }catch{setMessage("Could not save. Check your connection and try again.")}
   finally{setBusy(false)}
 }
 function submit(event){
   event.preventDefault();
   const form=new FormData(event.currentTarget);
   const display_name=form.get("name").trim(),content=form.get("body").trim();
   if(!display_name||!content){setMessage("Please enter a display name and review.");return}
   save("submit_review",{display_name,content,subtitle:form.get("role").trim(),stars:Number(form.get("rating")),consent:form.has("consent")},"Thank you. Your review is awaiting approval.");
 }
 const own=rows?.[0];
 const visible=rows?.filter(r=>r.status===filter);
 return <main className="mx-auto max-w-2xl space-y-6 px-5 py-14 text-foreground">
   <nav className="flex flex-wrap gap-5 text-sm font-semibold text-primary">
     <Link href="/">AMBAVI</Link><Link href="/dashboard">Dashboard</Link>
     {admin&&!moderate&&<Link href="/admin/reviews">Manage reviews</Link>}
   </nav>
   <h1 className="font-display text-3xl font-extrabold">{moderate?"Manage reviews":"Your AMBAVI review"}</h1>
   <p role="status">{message}</p>
   {rows&&(moderate?<section className="space-y-5">
     <label>Review status<select className={field} value={filter} onChange={e=>setFilter(e.target.value)}>
       {["pending","approved","rejected"].map(s=><option key={s} value={s}>{s} ({rows.filter(r=>r.status===s).length})</option>)}
     </select></label>
     {!visible.length&&<p>No {filter} reviews.</p>}
     {visible.map(r=><article key={r.revision} className="space-y-4 rounded-3xl border border-border p-6 [overflow-wrap:anywhere]">
       <strong>{r.name}</strong><p>{r.role}</p><p>{r.rating}/5 · {new Date(r.submitted).toLocaleDateString()}</p><blockquote>“{r.body}”</blockquote>
       <div className="flex flex-wrap gap-3">
         {Object.entries({approved:"Approve",rejected:"Reject",pending:"Unpublish"}).filter(([s])=>s!==filter&&(s!=="pending"||filter==="approved")).map(([decision,label])=>
           <button key={decision} disabled={busy} className={action} onClick={()=>save("decide_review",{version_id:r.revision,decision},"Review status updated.")}>{label}</button>)}
       </div>
     </article>)}
   </section>:
   <form key={own?.revision||"new"} className="grid gap-5 rounded-3xl border border-border bg-card p-6" onSubmit={submit}>
     {own&&<p>Current status: {own.status}. Saving changes sends your review back for approval and hides it until approved.</p>}
     <label>Public display name<input className={field} name="name" required maxLength={48} defaultValue={own?.name}/></label>
     <label>Occupation or city (optional)<input className={field} name="role" maxLength={72} defaultValue={own?.role}/></label>
     <label>Rating (for the AMBAVI team)<select className={field} name="rating" required defaultValue={own?.rating||""}>
       <option value="">Choose a rating</option>{[1,2,3,4,5].map(n=><option key={n} value={n}>{n} out of 5</option>)}
     </select></label>
     <label>Your experience learning Georgian<textarea className={field} rows={5} name="body" required maxLength={600} defaultValue={own?.body}/></label>
     <label><input name="consent" type="checkbox" required/> I agree to publish my display name, optional details and review on AMBAVI after approval.</label>
     <button disabled={busy} className={action}>Submit for approval</button>
     {own&&<button type="button" disabled={busy} onClick={()=>{if(window.confirm("Delete your review permanently?"))save("withdraw_review",{},"Review removed.")}}>Delete my review</button>}
   </form>)}
 </main>
}
