import { Suspense } from "react";
import StudentShell from "@/components/ambavi/StudentShell";
import { getLearner } from "@/lib/ambavi/learner";
import DictationPractice from "@/components/ambavi/DictationPractice";
export const metadata={title:"Dictation — AMBAVI"};
async function Content(){
 const {db,user}=await getLearner();const {data:scores}=await db.from("practice_scores").select("exercise_key,best_score,attempts").eq("user_id",user.id).like("exercise_key","dictation:%");
 return <StudentShell><p className="text-xs font-bold uppercase tracking-widest text-primary">WRITING PRACTICE</p><h1 className="mt-2 font-display text-4xl font-extrabold">Georgian dictation</h1><p className="mt-3 text-sm text-muted-foreground">Practise letters, words and short phrases. Your completed sets are saved.</p><DictationPractice initial={scores||[]}/></StudentShell>;
}
export default function Page(){return <Suspense fallback={<p className="p-7">Loading dictation…</p>}><Content/></Suspense>}
