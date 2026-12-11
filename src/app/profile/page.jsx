import { Suspense } from "react";
import StudentShell from "@/components/ambavi/StudentShell";
import ProfileEditor from "@/components/ambavi/ProfileEditor";
import { getLearner } from "@/lib/ambavi/learner";
export const metadata={title:"My profile — AMBAVI"};
async function Content(){
 const {user,profile}=await getLearner();
 return <StudentShell><p className="text-xs font-bold uppercase tracking-widest text-primary">ACCOUNT</p><h1 className="mt-2 font-display text-3xl font-extrabold">My profile</h1><p className="mt-2 text-sm text-muted-foreground">Your details are saved in Supabase and stay with you across pages, devices and sign-ins.</p><ProfileEditor initial={profile} email={user.email||""}/></StudentShell>;
}
export default function Page(){return <Suspense fallback={<p className="p-7">Loading profile…</p>}><Content/></Suspense>}
