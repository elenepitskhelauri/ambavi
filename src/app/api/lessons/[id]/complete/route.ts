import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
export async function POST(request:NextRequest, {params}:{params:Promise<{id:string}>}){
 const supabase=await createClient();
 const {data:{user}}=await supabase.auth.getUser();
 if(!user)return NextResponse.json({error:"Please sign in."},{status:401});
 const {id}=await params;
 let payload: { answers?: Record<string, number> };
 try { payload = await request.json(); } catch {
   return NextResponse.json({error:"Invalid JSON."},{status:400});
 }
 if (!payload || typeof payload.answers !== "object" || payload.answers === null || Array.isArray(payload.answers)) {
   return NextResponse.json({error:"Missing quiz answers."},{status:400});
 }
 const {data:lesson}=await supabase.from("lessons").select("id,is_free,content").eq("slug",id).eq("is_free",true).single();
 if(!lesson)return NextResponse.json({error:"Lesson unavailable."},{status:404});
 const steps = Array.isArray(lesson.content?.steps) ? lesson.content.steps : [];
 const questions=steps.map((step: {type?:string;answer?:number;options?:unknown[]},index:number)=>({step,index})).filter(({step}:{step:{type?:string}})=>step.type==="choice");
 if (questions.some(({step,index}:{step:{options?:unknown[]},index:number}) => !Number.isInteger(payload.answers?.[index]) || (payload.answers?.[index] ?? -1)<0 || (payload.answers?.[index] ?? -1)>= (step.options?.length||0))) {
   return NextResponse.json({error:"Please answer every question."},{status:400});
 }
 const correct=questions.filter(({step,index}:{step:{answer?:number},index:number})=>payload.answers?.[index]===step.answer).length;
 const score=questions.length?Math.round(correct/questions.length*100):100;
 const {error}=await supabase.from("lesson_progress").upsert({user_id:user.id,lesson_id:lesson.id,completed_at:new Date().toISOString(),score},{onConflict:"user_id,lesson_id"});
 if(error)return NextResponse.json({error:"Unable to save lesson completion."},{status:500});
 return NextResponse.json({ok:true});
}
