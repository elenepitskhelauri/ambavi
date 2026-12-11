import { Suspense } from "react";
import { getLearner } from "@/lib/ambavi/learner";
import StudentShell from "@/components/ambavi/StudentShell";
import SurvivalKit from "@/components/ambavi/SurvivalKit";
export const metadata={title:"Survival Kit — AMBAVI"};
async function Content(){await getLearner();return <StudentShell><SurvivalKit/></StudentShell>}
export default function Page(){return <Suspense fallback={<p className="p-7">Loading Survival Kit…</p>}><Content/></Suspense>}
