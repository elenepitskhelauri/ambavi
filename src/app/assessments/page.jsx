import { Suspense } from "react";
import StudentShell from "@/components/ambavi/StudentShell";
import { getLearner } from "@/lib/ambavi/learner";
import AssessmentQuiz from "@/components/ambavi/AssessmentQuiz";
export const metadata={title:"Assessments — AMBAVI"};
async function Content(){
 const {lessons,stats,attempts}=await getLearner();
 const questions=lessons.flatMap(lesson=>(lesson.content?.steps||[]).map((s,i)=>({...s,key:lesson.slug+":"+i})).filter(s=>s.type==="choice"));
 return <StudentShell>
  <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">ASSESSMENTS</p><h1 className="mt-2 font-display text-4xl font-extrabold">Georgian assessments</h1>
  <p className="mt-3 mb-7 text-sm text-muted-foreground">Test what you've learned, save your practice results and review mistakes. Full CEFR level exams are not yet implemented.</p>
  <AssessmentQuiz questions={questions} completed={stats.completedLessons} traced={stats.traced} attempts={attempts}/>
 </StudentShell>;
}
export default function Page(){return <Suspense fallback={<p className="p-7">Loading assessments…</p>}><Content/></Suspense>}
