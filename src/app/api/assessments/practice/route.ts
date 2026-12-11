import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/** A1 free sample quiz only. Checks answers on the server before saving progress. */
export async function POST(request:NextRequest) {
 const db=await createClient();
 const {data:{user},error:authError}=await db.auth.getUser();
 if(authError||!user)return NextResponse.json({error:"Please sign in."},{status:401});
 let input:{answers?:unknown};
 try{input=await request.json();}catch{return NextResponse.json({error:"Invalid request."},{status:400});}
 if(!input||!Array.isArray(input.answers))return NextResponse.json({error:"Answers are required."},{status:400});
 const {data:lessons,error:lessonError}=await db.from("lessons").select("slug,content").eq("is_free",true).order("position");
 if(lessonError)return NextResponse.json({error:"Unable to load assessment questions."},{status:503});
 const questions=(lessons||[]).flatMap(lesson=>(lesson.content?.steps||[])
  .map((step:{type?:string;options?:string[];answer?:number;prompt?:string;explain?:string},index:number)=>({...step,key:lesson.slug+":"+index}))
  .filter((step:{type?:string})=>step.type==="choice"));
 if(!questions.length)return NextResponse.json({error:"No assessment questions are available."},{status:503});
 if(input.answers.length!==questions.length||
  questions.some((q,i)=>!Number.isInteger(input.answers?.[i])||
   (input.answers?.[i] as number)<0 || (input.answers?.[i] as number)>=(q.options?.length||0)))
  return NextResponse.json({error:"Answer every question."},{status:400});
 const wrong=questions.filter((q,i)=>input.answers?.[i]!==q.answer);
 const correct=questions.length-wrong.length;
 const score=Math.round(100*correct/questions.length);
 const {error:saveError}=await db.from("assessment_attempts").insert({
  user_id:user.id,kind:"a1-free-practice",score,correct_count:correct,question_count:questions.length
 });
 if(saveError)return NextResponse.json({error:"Unable to save your assessment."},{status:500});
 let savedMistakes=true;
 if(wrong.length){
  const {error:missedError}=await db.from("learning_mistakes").insert(wrong.map(q=>{
    const i=questions.indexOf(q);return {
      user_id:user.id,question_key:q.key,question:q.prompt||"Question",
      selected_answer:q.options?.[input.answers?.[i] as number]||"",
      correct_answer:q.options?.[q.answer||0]||"",
      explanation:q.explain||""
    };
  }));
  savedMistakes=!missedError;
 }
 return NextResponse.json({score,correct,questionCount:questions.length,savedMistakes});
}
