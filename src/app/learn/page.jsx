import { Suspense } from "react";
import { getLearner } from "@/lib/ambavi/learner";
import StudentShell from "@/components/ambavi/StudentShell";
import LearningPath from "@/components/ambavi/LearningPath";
export const metadata={title:"Learning path — AMBAVI"};
async function Content(){
 const {lessons,progress,stats}=await getLearner();
 return <StudentShell>
   <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">YOUR LEARNING PATH</p><h1 className="mt-2 font-display text-3xl font-extrabold">Learn Georgian, step by step</h1>
   <p className="mt-2 mb-7 max-w-3xl text-sm text-muted-foreground">{stats.completedLessons} lessons completed · {stats.availableLessons} free lessons currently in Supabase · Full A1–C2 material is being connected progressively.</p>
   <LearningPath available={lessons} completed={progress}/>
 </StudentShell>;
}
export default function Page(){return <Suspense fallback={<p className="p-7">Loading learning path…</p>}><Content/></Suspense>}
