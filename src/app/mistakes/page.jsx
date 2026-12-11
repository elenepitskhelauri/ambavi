import { Suspense } from "react";
import { getLearner } from "@/lib/ambavi/learner";
import StudentShell from "@/components/ambavi/StudentShell";
import MistakeList from "@/components/ambavi/MistakeList";
export const metadata={title:"My mistakes — AMBAVI"};
async function Content(){const {mistakes,stats}=await getLearner();
 return <StudentShell><p className="text-xs font-bold uppercase tracking-widest text-primary">PRACTICE</p><h1 className="mt-2 font-display text-3xl font-extrabold">My mistakes</h1><p className="mt-2 text-sm text-muted-foreground">{stats.unreviewed} questions are due. Your practice mistakes are saved in Supabase.</p><MistakeList items={mistakes}/></StudentShell>;
}
export default function Page(){return <Suspense fallback={<p className="p-7">Loading mistakes…</p>}><Content/></Suspense>}
