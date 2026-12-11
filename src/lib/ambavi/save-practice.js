import { createClient } from "@/lib/supabase/client";
/** Save practice attempts to the authenticated user's Supabase record. */
export async function savePractice(key,score){
 const db=createClient();
 const {data:{user},error:authError}=await db.auth.getUser();
 if(authError||!user)throw Error("You need to sign in to save your practice.");
 if(!key||key.length>100)throw Error("Invalid exercise.");
 if(!Number.isInteger(score)||score<0||score>100)throw Error("Invalid score.");
 const {data:before,error:readError}=await db.from("practice_scores").select("best_score,attempts")
  .eq("user_id",user.id).eq("exercise_key",key).maybeSingle();
 if(readError)throw readError;
 const {error}=await db.from("practice_scores").upsert({
  user_id:user.id,exercise_key:key,best_score:Math.max(before?.best_score||0,score),
  attempts:(before?.attempts||0)+1,updated_at:new Date().toISOString(),
 },{onConflict:"user_id,exercise_key"});
 if(error)throw error;
 return true;
}
