import { Suspense } from "react";
import StudentShell from "@/components/ambavi/StudentShell";
import MajorsBrowser from "@/components/ambavi/MajorsBrowser";
import { getLearner } from "@/lib/ambavi/learner";
export const metadata={title:"Georgian for Your Major — AMBAVI"};
async function Content(){await getLearner();return <StudentShell>
  <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">PROFESSIONAL COURSES</p><h1 className="mt-2 font-display text-4xl font-extrabold">Georgian for Your Major</h1>
  <p className="mt-3 max-w-4xl text-muted-foreground">27 career modules for anyone learning Georgian for work — not just students. Originally planned at 25 GEL per month per module, separate from the General plan.</p>
  <MajorsBrowser/>
 </StudentShell>}
export default function Page(){return <Suspense fallback={<p className="p-7">Loading professional modules…</p>}><Content/></Suspense>}
