import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import StudentShell from "@/components/ambavi/StudentShell";
import Lion from "@/components/ambavi/brand/Lion";
export const metadata={title:"Dashboard — AMBAVI"};
async function DashboardContent(){
 const supabase=await createClient();
 const {data:{user}}=await supabase.auth.getUser();
 if(!user)redirect("/login");
 const [{data:profile},{data:lessons},{data:doneRows}] = await Promise.all([
   supabase.from("profiles").select("display_name,xp,streak_days,proficiency,learning_goal,onboarding_completed").eq("id",user.id).single(),
   supabase.from("lessons").select("id,slug,title,position,course_id").eq("is_free",true).order("position"),
   supabase.from("lesson_progress").select("lesson_id,score,completed_at").eq("user_id",user.id).not("completed_at","is",null),
 ]);
 if(!profile?.onboarding_completed)redirect("/onboarding");
 const done=new Set((doneRows||[]).map(r=>r.lesson_id));
 const next=(lessons||[]).find(l=>!done.has(l.id));
 const first=profile?.display_name?.split(" ")[0]||"friend";
 const earned=done.size*20;
 return <StudentShell>
  <section className="relative overflow-hidden rounded-3xl border border-border bg-white p-6 sm:p-8">
   <div className="flex flex-wrap items-center justify-between gap-5"><div><p className="text-xs font-bold uppercase tracking-widest text-primary">Welcome to AMBAVI, {first}</p><h1 className="mt-2 font-display text-3xl font-extrabold">{done.size===0?"Let's read your first Georgian letter.":"Continue your Georgian learning journey."}</h1><p className="mt-3 max-w-xl text-sm text-muted-foreground">Giorgi and Mariam are ready to help you learn Georgian. Your completed lessons are stored with your account.</p></div><Lion who="giorgi" mood="cheer" size={84}/></div>
  </section>
  <div className="mt-5 grid gap-4 sm:grid-cols-3">
   {[[ "Completed lessons",`${done.size}/${lessons?.length||0} free lessons`],["Earned XP",`${earned} XP`],["Your learning level",profile?.proficiency||"Beginner"]].map(([title,value])=><div key={title} className="rounded-2xl border border-border bg-white p-5"><p className="text-xs uppercase tracking-widest text-muted-foreground">{title}</p><p className="mt-2 font-display text-xl font-extrabold">{value}</p></div>)}
  </div>
  <div className="mt-5 grid gap-4 md:grid-cols-2">
   <section className="rounded-3xl border border-border bg-white p-6"><h2 className="font-display text-xl font-extrabold">Continue learning</h2>{next?<><p className="mt-3 text-muted-foreground">{next.title}</p><Link className="mt-5 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white" href={`/lesson/${next.slug}`}>Start lesson →</Link></>:<><p className="mt-3 text-sm text-muted-foreground">You completed both free lessons!</p><Link className="mt-5 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white" href="/learn">View learning path</Link></>}</section>
   <section className="rounded-3xl border border-border bg-white p-6"><h2 className="font-display text-xl font-extrabold">Explore learning tools</h2><p className="mt-3 text-sm text-muted-foreground">Learn 33 letters and practical phrases for life in Georgia.</p><div className="mt-5 flex flex-wrap gap-2"><Link href="/alphabet" className="rounded-full border border-border px-4 py-2 text-sm font-semibold">Alphabet</Link><Link href="/survival-kit" className="rounded-full border border-border px-4 py-2 text-sm font-semibold">Survival Kit</Link></div></section>
  </div>
  <p className="mt-6 text-xs text-muted-foreground">XP reflects completed free lessons. Paid plans, booking, and advanced awards are not yet connected.</p>
 </StudentShell>;
}

export default function Page() {
 return <Suspense fallback={<main className="min-h-screen bg-background px-6 py-14 text-sm text-muted-foreground">Loading your AMBAVI learning experience…</main>}><DashboardContent/></Suspense>;
}
