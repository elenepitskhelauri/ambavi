import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
export async function POST(request:NextRequest, {params}:{params:Promise<{id:string}>}){
 const supabase=await createClient();
 const {data:{user}}=await supabase.auth.getUser();
 if(!user)return NextResponse.json({error:"Please sign in."},{status:401});
 const {id}=await params;
 let payload:{score?:number};
 try{payload=await request.json();}catch{return NextResponse.json({error:"Invalid JSON."},{status:400});}
 const score=payload.score;
 if(typeof score!=="number"||!Number.isInteger(score)||score<0||score>100)return NextResponse.json({error:"Score must be an integer between 0 and 100."},{status:400});
 const {data:lesson}=await supabase.from("lessons").select("id,is_free").eq("slug",id).eq("is_free",true).single();
 if(!lesson)return NextResponse.json({error:"Lesson unavailable."},{status:404});
 const {error}=await supabase.from("lesson_progress").upsert({user_id:user.id,lesson_id:lesson.id,completed_at:new Date().toISOString(),score},{onConflict:"user_id,lesson_id"});
 if(error)return NextResponse.json({error:"Unable to save lesson completion."},{status:500});
 return NextResponse.json({ok:true});
}
