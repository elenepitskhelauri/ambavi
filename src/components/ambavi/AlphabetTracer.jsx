"use client";
import { useEffect, useRef, useState } from "react";
import { evaluateStrokes } from "@/lib/strokes";
import { createClient } from "@/lib/supabase/client";

export default function AlphabetTracer({letter}) {
 const canvasRef=useRef(null);
 const drawing=useRef(false),current=useRef([]);
 const [strokes,setStrokes]=useState([]);
 const [result,setResult]=useState(null);
 const [saving,setSaving]=useState("");
 const [authenticated,setAuthenticated]=useState(false);
 useEffect(()=>{let alive=true;createClient().auth.getUser().then(({data:{user}})=>{if(alive)setAuthenticated(Boolean(user));}).catch(()=>{});return()=>{alive=false};},[]);
 useEffect(()=>{
  const c=canvasRef.current;if(!c)return;
  const ctx=c.getContext("2d"); if(!ctx)return;
  const size=360,scale=size/100;ctx.clearRect(0,0,size,size);
  ctx.fillStyle="#ffffff";ctx.fillRect(0,0,size,size);
  ctx.strokeStyle="#f0f2f5";ctx.lineWidth=1;
  for(let n=1;n<4;n++){ctx.beginPath();ctx.moveTo(n*90,0);ctx.lineTo(n*90,360);ctx.moveTo(0,n*90);ctx.lineTo(360,n*90);ctx.stroke();}
  for(const path of letter.s){ctx.beginPath();path.forEach(([x,y],i)=>i?ctx.lineTo(x*scale,y*scale):ctx.moveTo(x*scale,y*scale));ctx.strokeStyle="#F3B4B7";ctx.lineWidth=5;ctx.setLineDash([8,5]);ctx.stroke();ctx.setLineDash([]);}
  for(const path of strokes){ctx.beginPath();path.forEach(([x,y],i)=>i?ctx.lineTo(x*scale,y*scale):ctx.moveTo(x*scale,y*scale));ctx.strokeStyle="#18212F";ctx.lineWidth=6;ctx.lineCap="round";ctx.lineJoin="round";ctx.stroke();}
 },[strokes,letter]);
 function point(e){const b=e.currentTarget.getBoundingClientRect();return [Math.max(0,Math.min(100,(e.clientX-b.left)/b.width*100)),Math.max(0,Math.min(100,(e.clientY-b.top)/b.height*100))];}
 function down(e){e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);drawing.current=true;current.current=[point(e)];setResult(null);}
 function move(e){if(drawing.current)current.current.push(point(e));}
 function up(){if(!drawing.current)return;drawing.current=false;if(current.current.length>1)setStrokes(p=>[...p,current.current]);current.current=[];}
 async function check(){
  const res=evaluateStrokes(letter.s,strokes);setResult(res);setSaving("");
  if(!authenticated||res.score===undefined)return;
  try {
    const db=createClient();const {data:{user}}=await db.auth.getUser();
    if(!user)return;
    const {data:existing}=await db.from("alphabet_progress").select("best_score").eq("user_id",user.id).eq("letter",letter.id).maybeSingle();
    const best=Math.max(existing?.best_score||0,Math.round(Math.max(0,Math.min(100,res.score))));
    const {error}=await db.from("alphabet_progress").upsert({user_id:user.id,letter:letter.id,best_score:best,updated_at:new Date().toISOString()},{onConflict:"user_id,letter"});
    if(error)throw error;
    setSaving("Saved to your account");
  }catch{setSaving("Could not save. Try again.");}
 }
 return <div className="mt-5">
 <canvas ref={canvasRef} width={360} height={360} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} className="mx-auto block aspect-square w-full max-w-[360px] touch-none rounded-2xl border border-border bg-white shadow-inner" aria-label={`Draw Georgian letter ${letter.id}`}/>
 <div className="mt-4 flex flex-wrap items-center justify-center gap-2"><button onClick={()=>{setStrokes(p=>p.slice(0,-1));setResult(null);}} className="rounded-full border border-border px-4 py-2 text-sm font-semibold">Undo</button><button onClick={()=>{setStrokes([]);setResult(null);}} className="rounded-full border border-border px-4 py-2 text-sm font-semibold">Clear</button><button disabled={!strokes.length} onClick={check} className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white disabled:opacity-40">Check handwriting</button></div>
 {result&&<div role="status" className="mx-auto mt-5 max-w-lg rounded-2xl border border-border bg-accent p-4"><p className="font-display text-xl font-extrabold">{result.score}% match</p><p className="mt-2 text-sm">{result.message}</p><p className="mt-1 text-xs text-muted-foreground">{saving}</p></div>}
 <p className="mt-3 text-center text-xs text-muted-foreground">Practice tool, not a certified handwriting-recognition system. {authenticated?"Your score can be saved to your account.":"Sign in to save your practice."}</p>
 </div>;
}
