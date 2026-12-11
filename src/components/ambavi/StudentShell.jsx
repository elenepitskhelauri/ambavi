import Link from "next/link";
import Logo from "@/components/ambavi/brand/Logo";
import Lion from "@/components/ambavi/brand/Lion";
import SignOutButton from "@/components/ambavi/SignOutButton";
import { NavGroups } from "@/components/ambavi/StudentNav";
import { getLearner } from "@/lib/ambavi/learner";

export default async function StudentShell({children}){
 const {profile,stats}=await getLearner();
 return <div className="min-h-screen bg-[#F8FAFC] lg:pl-[256px]">
   <aside className="fixed inset-y-0 left-0 z-30 hidden w-[256px] flex-col border-r border-border bg-white lg:flex">
     <div className="shrink-0 px-5 pb-4 pt-5"><Logo to="/dashboard" size={38}/></div>
     <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-4"><NavGroups/></div>
     <div className="shrink-0 border-t border-border p-3">
       <Link href="/profile" className="flex items-center gap-2 rounded-xl bg-slate-50 p-2.5">
         <Lion who="ambavi" size={38}/>
         <div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold text-foreground">{profile.display_name||"AMBAVI learner"}</p><p className="text-[0.66rem] text-muted-foreground">{stats.todayXp}/{stats.goal} XP today</p></div>
         <span className="text-[0.65rem] font-bold text-orange-600">🔥{stats.streak}</span>
       </Link>
       <div className="mt-2"><SignOutButton/></div>
     </div>
   </aside>
   <header className="sticky top-0 z-20 flex min-h-16 items-center justify-between gap-3 border-b border-border bg-white/95 px-4 backdrop-blur sm:px-7">
     <div className="flex min-w-0 items-center gap-3">
       <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-primary">{stats.levelLabel}</span>
       <span className="hidden truncate text-sm text-muted-foreground md:block">Georgian language that opens new opportunities</span>
     </div>
     <div className="flex shrink-0 items-center gap-3 text-xs font-bold">
       <span className="rounded-full bg-orange-50 px-2.5 py-1 text-orange-600">🔥 {stats.streak} day streak</span>
       <Link href="/passport" className="rounded-full bg-amber-50 px-2.5 py-1 text-amber-600">✦ {stats.xp} XP</Link>
       <details className="relative lg:hidden">
         <summary className="cursor-pointer rounded-full border border-border p-2 text-lg text-foreground" aria-label="Open menu">☰</summary>
         <div className="absolute right-0 top-11 z-50 max-h-[75vh] w-[280px] overflow-auto rounded-2xl border border-border bg-white p-4 shadow-xl">
           <Logo to="/dashboard" size={28}/>
           <div className="mt-4"><NavGroups/></div><div className="mt-3"><SignOutButton/></div>
         </div>
       </details>
     </div>
   </header>
   <main className="mx-auto w-full max-w-[1600px] px-4 pb-28 pt-6 sm:px-7 lg:pb-12">{children}</main>
   <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-border bg-white/95 p-2 text-center text-xs font-semibold text-foreground backdrop-blur lg:hidden" aria-label="Quick navigation">
     {[["⌂","Dashboard","/dashboard"],["⌁","Learn","/learn"],["T","Alphabet","/alphabet"],["♙","Passport","/passport"]].map(([icon,name,href])=>
      <Link key={href} href={href} className="flex flex-col items-center gap-1 rounded-xl px-2 py-2 hover:bg-accent"><span className="text-xl text-primary">{icon}</span>{name}</Link>)}
   </nav>
 </div>;
}
