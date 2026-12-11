"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const GROUPS=[
  {title:"LEARN",items:[["Dashboard","/dashboard","▦"],["Learning path","/learn","⌁"],["Alphabet","/alphabet","T"],["Assessments","/assessments","☑"]]},
  {title:"PRACTICE",items:[["Survival Kit","/survival-kit","◎"],["Ear trainer","/ear-trainer","◖"],["Dictation","/dictation","✎"],["Font challenge","/font-challenge","⊡"],["Shadowing","/shadowing","◉"],["Scan & Learn","/scan-learn","▣"],["My mistakes","/mistakes","↶"]]},
  {title:"PROGRESS",items:[["Passport","/passport","♙"],["Arena","/arena","♜"],["Certificates","/certificates","♢"]]},
  {title:"MARKETPLACE",items:[["Georgian for Your Major","/majors","♧"],["Private tutors","/tutors","♙"],["My lessons","/bookings","▤"],["Plans & pricing","/plans","▭"]]},
  {title:"ACCOUNT",items:[["Profile","/profile","♙"],["Invite friends","/referrals","✦"],["Settings","/settings","⚙"]]},
];

export function NavGroups({onNavigate=()=>{}}){
 const pathname=usePathname();
 return <nav className="space-y-5" aria-label="Student navigation">
  {GROUPS.map(group=><div key={group.title}>
   <p className="mb-1.5 px-3 text-[0.65rem] font-bold tracking-[0.15em] text-slate-400">{group.title}</p>
   <div className="space-y-0.5">{group.items.map(([name,href,icon])=>{
     const active=pathname===href||pathname.startsWith(href+"/");
     return <Link key={href} href={href} onClick={onNavigate}
       aria-current={active?"page":undefined}
       className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.85rem] font-medium transition-colors ${active?"bg-[#FFF1F2] text-primary":"text-slate-500 hover:bg-slate-100 hover:text-foreground"}`}>
       <span className="w-5 shrink-0 text-center text-lg leading-none" aria-hidden="true">{icon}</span>
       <span>{name}</span>
     </Link>;
   })}</div>
  </div>)}
 </nav>;
}
