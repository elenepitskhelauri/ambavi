import { Suspense } from "react";
import { getLearner } from "@/lib/ambavi/learner";
import StudentShell from "@/components/ambavi/StudentShell";
import EarTrainer from "@/components/ambavi/EarTrainer";
export const metadata={title:"Ear trainer — AMBAVI"};
async function Content(){
 const {db,user}=await getLearner();const {data:scores}=await db.from("practice_scores").select("exercise_key,best_score,attempts").eq("user_id",user.id).like("exercise_key","ear:%");
 return <StudentShell><p className="text-xs font-bold uppercase tracking-widest text-primary">LISTENING</p><h1 className="mt-2 font-display text-4xl font-extrabold">Minimal pairs ear trainer</h1><p className="mt-3 max-w-3xl text-sm text-muted-foreground">Compare Georgian ejective and aspirated consonants. Your completed practice scores are saved to your account.</p><EarTrainer initial={scores||[]}/></StudentShell>;
}
export default function Page(){return <Suspense fallback={<p className="p-7">Loading ear trainer…</p>}><Content/></Suspense>}
