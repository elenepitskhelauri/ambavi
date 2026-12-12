import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getLearner } from "@/lib/ambavi/learner";
import StudentShell from "@/components/ambavi/StudentShell";
import Lion from "@/components/ambavi/brand/Lion";

export const metadata={title:"Dashboard — AMBAVI"};
const Card=({children,className=""})=><section className={`rounded-[1.4rem] border border-border bg-white p-5 sm:p-6 ${className}`}>{children}</section>;

async function Content(){
 const {profile,lessons,progress,alphabet,stats}=await getLearner();
 if(!profile.onboarding_completed) redirect("/onboarding");
 const done=new Set(progress.map(p=>p.lesson_id));
 const next=lessons.find(l=>!done.has(l.id));
 const first=profile.display_name?.split(" ")[0]||"friend";
 return <StudentShell>
 <Card className="relative overflow-hidden">
   <span className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent"/>
   <div className="relative flex flex-wrap items-center justify-between gap-5">
     <div className="flex min-w-0 items-start gap-4"><Lion who={stats.completedLessons?"mariam":"giorgi"} size={75} mood="cheer" className="hidden shrink-0 sm:block"/>
       <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Welcome back, {first}</p>
       <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight">{stats.completedLessons?"Continue your Georgian learning journey.":"Let's read your first Georgian letter."}</h1>
       <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">Your lessons and handwriting practice are saved to your AMBAVI account in Supabase.</p></div>
     </div>
     <div className="flex items-center gap-4">
       <div className="flex h-[98px] w-[98px] flex-col items-center justify-center rounded-full border-[9px] border-slate-100 text-center shadow-[inset_0_0_0_6px_#FCE7EA]"><strong className="font-display text-2xl">{Math.min(100,Math.round(stats.todayXp/stats.goal*100))}%</strong><span className="text-[0.65rem] text-muted-foreground">DAILY GOAL</span></div>
       <div className="space-y-1 text-xs font-semibold"><p className="rounded-full bg-orange-50 px-3 py-1 text-orange-600">🔥 {stats.streak} day streak</p><p className="rounded-full bg-amber-50 px-3 py-1 text-amber-600">✦ {stats.xp} XP</p><p className="px-3 py-1 text-muted-foreground">{stats.todayXp}/{stats.goal} today</p></div>
     </div>
   </div>
 </Card>
 <div className="mt-5 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
   <Card>
     <div className="flex items-center justify-between"><h2 className="font-display text-xl font-bold">Continue learning</h2><span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-primary">{stats.levelLabel}</span></div>
     <div className="mt-5 flex flex-wrap items-center gap-4 rounded-2xl bg-slate-50 p-4">
       <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl font-bold text-primary shadow-sm">ა</div>
       <div className="min-w-[160px] flex-1"><p className="font-display font-bold">{next?.title||"You've completed the free lessons!"}</p><p className="mt-1 text-xs text-muted-foreground">{next?.content?.ka||"ქართული ანბანი"} · {next?.content?.minutes||6} min · 20 XP</p></div>
       <Link className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white" href={next?`/lesson/${next.slug}`:"/learn"}>{next?"Start":"Review"}</Link>
     </div>
     <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">{[
       ["Lessons",`${stats.completedLessons}/35`],["Letters traced",`${stats.traced}/33`],["Vocabulary","Not tracked yet"],["Modules owned","0"]
     ].map(([title,value])=><div key={title} className="rounded-2xl border border-border p-4"><p className="font-display text-xl font-extrabold">{value}</p><p className="mt-1 text-[0.66rem] uppercase tracking-wide text-muted-foreground">{title}</p></div>)}</div>
     <p className="mt-4 text-xs text-muted-foreground">The Base44 curriculum outlines 35 A1 lessons; {stats.availableLessons} are currently available in this Supabase version. Progress comes from your saved account.</p>
     <div className="mt-5 h-2 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-primary" style={{width:`${stats.completedLessons/35*100}%`}}/></div>
   </Card>
   <div className="space-y-5">
     <Card><div className="flex items-center justify-between"><h2 className="font-display text-xl font-bold">↶ My mistakes</h2><span className="rounded-full bg-secondary px-2 py-1 text-xs text-muted-foreground">{stats.unreviewed} due</span></div>
       <p className="mt-4 text-sm leading-6 text-muted-foreground">{stats.unreviewed===0?"Nothing waiting. Missed answers from practice assessments will appear here.":"Review questions that need another try."}</p>
       <Link href="/mistakes" className="mt-4 block rounded-full border border-border px-5 py-2.5 text-center text-sm font-semibold hover:border-primary">Practice my mistakes</Link>
     </Card>
     <Card><h2 className="font-display text-xl font-bold">▣ Next lesson with a tutor</h2><p className="mt-4 text-sm text-muted-foreground">Tutor booking is not connected yet. No lesson has been booked.</p><Link href="/tutors" className="mt-4 block rounded-full border border-border px-5 py-2.5 text-center text-sm font-semibold hover:border-primary">Explore tutors</Link></Card>
   </div>
 </div>
 <div className="mt-5 grid gap-5 md:grid-cols-3">
   {[["The Georgian alphabet","Discover and trace all 33 letters","/alphabet","ა"],
     ["Your learning path","View saved lesson progress","/learn","⌁"],
     ["Georgian Passport","See your achievements and real XP","/passport","♙"]].map(([title,sub,href,glyph])=>
     <Link key={href} href={href} className="rounded-[1.4rem] border border-border bg-white p-5 transition hover:border-primary hover:shadow-md"><span className="text-3xl font-bold text-primary">{glyph}</span><h3 className="mt-3 font-display font-bold">{title}</h3><p className="mt-2 text-sm text-muted-foreground">{sub}</p></Link>)}
 </div>
 <Link className="mt-6 inline-block font-semibold text-primary" href="/reviews">Write or edit your review</Link>
 </StudentShell>;
}
export default function Page(){return <Suspense fallback={<p className="p-7 text-muted-foreground">Loading your dashboard…</p>}><Content/></Suspense>}
