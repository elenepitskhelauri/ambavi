import { Suspense } from "react";
import Link from "next/link";
import { getLearner } from "@/lib/ambavi/learner";
import StudentShell from "@/components/ambavi/StudentShell";
import Lion from "@/components/ambavi/brand/Lion";
import GeorgianFlag from "@/components/ambavi/brand/GeorgianFlag";
export const metadata={title:"Georgian Passport — AMBAVI"};
async function Content(){
 const {profile,stats,alphabet,progress,attempts}=await getLearner();
 const stamps=[
   {title:"First words",desc:"Complete your first free lesson",earned:stats.completedLessons>=1},
   {title:"Alphabet explorer",desc:"Complete both free introduction lessons",earned:stats.completedLessons>=2},
   {title:"First handwritten letter",desc:"Get at least 60% shape match",earned:stats.traced>=1},
   {title:"Writer",desc:"Trace five letters above 60%",earned:stats.traced>=5},
   {title:"Practice explorer",desc:"Complete the A1 free practice quiz",earned:attempts.length>0},
   {title:"Alphabet master",desc:"Trace all 33 letters above 60%",earned:stats.traced===33}
 ];
 const achieved=stamps.filter(s=>s.earned).length;
 return <StudentShell>
   <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[0.17em] text-primary">GAMIFICATION</p><h1 className="mt-2 font-display text-3xl font-extrabold">Georgian Passport</h1><p className="mt-2 text-sm text-muted-foreground">Your actual lessons, handwriting and milestones — saved to your account.</p></div><Link href="/certificates" className="rounded-full border border-border bg-white px-5 py-2 text-sm font-semibold">Certificates</Link></div>
   <section className="relative overflow-hidden rounded-3xl bg-[#B81D23] p-6 text-white sm:p-8">
     <span aria-hidden="true" className="pointer-events-none absolute -right-14 -top-16 h-56 w-56 rounded-full bg-white/10"/>
     <div className="relative flex flex-wrap items-start justify-between gap-4">
       <div><p className="text-[0.7rem] font-bold uppercase tracking-[0.22em] text-white/70">Republic of AMBAVI · Learner Passport</p>
         <h2 className="mt-3 font-display text-3xl font-extrabold">{profile.display_name||"Learner"}</h2>
         <p className="mt-2 text-sm text-white/80">{profile.country_of_origin||"Country not set"} · {profile.native_language||"Language not set"}</p>
         <span className="mt-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">{stats.levelLabel}</span>
       </div><div className="flex items-center gap-3"><GeorgianFlag className="h-16 w-24"/><Lion who="ambavi" size={75} mood="cheer"/></div>
     </div>
     <div className="relative mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">{[
       ["XP",stats.xp],["Streak",`${stats.streak}d`],["Lessons",`${stats.completedLessons}/35`],["Stamps",`${achieved}/${stamps.length}`]
     ].map(([title,value])=><div key={title} className="rounded-2xl bg-white/15 p-4"><p className="font-display text-2xl font-extrabold">{value}</p><p className="mt-1 text-xs uppercase tracking-wide text-white/70">{title}</p></div>)}</div>
   </section>
   <div className="mt-5 grid gap-5 lg:grid-cols-[1.55fr_1fr]">
     <section className="rounded-3xl border border-border bg-white p-6"><h2 className="font-display text-xl font-bold">Stamps & achievements</h2><p className="mt-2 text-sm text-muted-foreground">Earned through saved learning activity, not merely visiting a page.</p><div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{stamps.map(stamp=><div key={stamp.title} className={`rounded-xl border p-4 ${stamp.earned?"border-amber-200 bg-amber-50":"border-dashed border-border text-muted-foreground"}`}><p className="text-2xl">{stamp.earned?"🏅":"◇"}</p><h3 className="mt-2 text-sm font-bold">{stamp.title}</h3><p className="mt-1 text-xs">{stamp.desc}</p></div>)}</div></section>
     <section className="rounded-3xl border border-border bg-white p-6"><h2 className="font-display text-xl font-bold">Milestones</h2><div className="mt-4 space-y-3 text-sm">{[
       ["Lessons completed",stats.completedLessons],["Letters traced above 60%",stats.traced],["Practice attempts",attempts.length],["Unlocked modules","0 (payments not connected)"]
     ].map(([name,value])=><div key={name} className="flex justify-between gap-3 border-b border-border pb-3"><span className="text-muted-foreground">{name}</span><strong>{value}</strong></div>)}</div>
       <Link href="/learn" className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white">Continue learning</Link>
     </section>
   </div>
   <p className="mt-5 text-xs text-muted-foreground">AMBAVI does not import Base44 browser-local XP automatically. Here, XP is calculated from Supabase-saved completed free lessons (20 each) and letters traced at 60%+ (10 each).</p>
 </StudentShell>;
}
export default function Page(){return <Suspense fallback={<p className="p-7">Loading your Georgian Passport…</p>}><Content/></Suspense>}
