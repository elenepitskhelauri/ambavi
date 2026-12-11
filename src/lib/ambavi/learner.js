import { cache } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const dayInGeorgia = (date) => {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Tbilisi", year:"numeric", month:"2-digit", day:"2-digit",
  }).formatToParts(date);
  const dict=Object.fromEntries(parts.map(p=>[p.type,p.value]));
  return dict.year+"-"+dict.month+"-"+dict.day;
};
const dayBefore = (date) => dayInGeorgia(new Date(date.getTime()-86400000));

/** Get the authenticated user's real Supabase data, cached within this server render. */
export const getLearner = cache(async () => {
  const db=await createClient();
  const {data:{user},error:authError}=await db.auth.getUser();
  if(authError||!user)redirect("/login");

  const [profileResult, lessonResult, completionsResult, alphabetResult, attemptResult, mistakeResult]=await Promise.all([
    db.from("profiles").select("display_name,country_of_origin,native_language,proficiency,learning_goal,practice_schedule,onboarding_completed").eq("id",user.id).maybeSingle(),
    db.from("lessons").select("id,slug,title,position,is_free,content").eq("is_free",true).order("position"),
    db.from("lesson_progress").select("lesson_id,score,completed_at").eq("user_id",user.id),
    db.from("alphabet_progress").select("letter,best_score,updated_at").eq("user_id",user.id),
    db.from("assessment_attempts").select("id,kind,score,correct_count,question_count,completed_at").eq("user_id",user.id).order("completed_at",{ascending:false}).limit(20),
    db.from("learning_mistakes").select("id,question_key,question,selected_answer,correct_answer,explanation,reviewed_at,created_at").eq("user_id",user.id).order("created_at",{ascending:false}).limit(100),
  ]);
  // A missing optional feature table must not erase the actual account or its lessons.
  if(profileResult.error)throw Error("Could not load your learner profile.");
  if(completionsResult.error)throw Error("Could not load your saved lessons.");
  if(alphabetResult.error)throw Error("Could not load your saved handwriting.");
  const profile=profileResult.data||{};
  const lessons=lessonResult.data||[];
  const progress=(completionsResult.data||[]).filter(row=>Boolean(row.completed_at));
  const alphabet=alphabetResult.data||[];
  const attempts=attemptResult.data||[];
  const mistakes=mistakeResult.data||[];

  const lessonIds=new Set(progress.map(row=>row.lesson_id));
  const traced=alphabet.filter(row=>row.best_score>=60).length;
  const completedLessons=lessonIds.size;
  const xp=completedLessons*20+traced*10;
  const dates=new Map();
  progress.forEach(row=>{if(row.completed_at){const day=dayInGeorgia(new Date(row.completed_at));dates.set(day,(dates.get(day)||0)+20);}});
  alphabet.filter(row=>row.best_score>=60).forEach(row=>{const day=dayInGeorgia(new Date(row.updated_at));dates.set(day,(dates.get(day)||0)+10);});
  const today=dayInGeorgia(new Date());
  let walk=dates.has(today)?today:dayBefore(new Date());
  let streak=0;
  while(dates.has(walk) && streak<365){streak++;walk=dayBefore(new Date(walk+"T12:00:00+04:00"));}
  const levelLabel = profile.proficiency === "Intermediate" ? "B1 · Intermediate" :
    profile.proficiency === "I can have a simple conversation" ? "A2 · Elementary" : "A1 · Beginner";

  return { db,user,profile,lessons,progress,alphabet,attempts,mistakes,
    stats:{completedLessons,traced,xp,todayXp:dates.get(today)||0,streak,goal:50,
      levelLabel,availableLessons:lessons.length,unreviewed:mistakes.filter(m=>!m.reviewed_at).length},
  };
});
