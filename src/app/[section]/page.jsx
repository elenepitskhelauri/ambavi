import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import StudentShell from "@/components/ambavi/StudentShell";
import { getLearner } from "@/lib/ambavi/learner";
const pages={
 "font-challenge":["Font challenge","Practise reading Georgian in real-world fonts.","The real-world font challenge has not yet been connected to Supabase."],
 "shadowing":["Shadowing","Repeat Georgian phrases with a clear model voice.","Recorded Georgian audio and pronunciation feedback are not yet available."],
 "scan-learn":["Scan & Learn","Use your camera to explore Georgian words.","Camera recognition and image-to-text analysis have not yet been integrated."],
 "arena":["Arena","Practice Georgian in competitive challenges.","Live leaderboards and server-validated matches are not yet built."],
 "certificates":["Certificates","Your verified achievements will appear here.","No certificate has been awarded. Full A1–C2 assessment criteria are not yet implemented."],
 "tutors":["Private tutors","Explore future one-to-one Georgian tuition.","Tutor availability, booking and payments aren't connected yet."],
 "bookings":["My lessons","View upcoming tutor sessions.","No booking system is connected. AMBAVI has not charged or scheduled you."],
 "plans":["Plans & pricing","Clear Georgian-learning subscription plans.","Prices are proposals only. There is no live checkout or active subscription yet."],
 "referrals":["Invite friends","Share AMBAVI with other learners.","Referral codes and credits are not live yet; no credits have been issued."],
 "settings":["Settings","Account preferences and controls.","Use your profile to edit your saved information. Notification preferences will arrive later."],
};
async function Content({params}){
 const {section}=await params;const page=pages[section];if(!page)notFound();
 const {profile}=await getLearner();
 return <StudentShell>
  <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">AMBAVI · {section.toUpperCase()}</p>
  <h1 className="mt-3 font-display text-4xl font-extrabold">{page[0]}</h1><p className="mt-3 text-sm text-muted-foreground">{page[1]}</p>
  <div className="mt-7 max-w-3xl rounded-3xl border border-border bg-white p-7">
    <p className="mb-3 inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700">Feature in development</p>
    <h2 className="font-display text-xl font-bold">Current availability</h2><p className="mt-3 leading-7 text-muted-foreground">{page[2]}</p>
    <div className="mt-6 flex flex-wrap gap-3"><Link href="/dashboard" className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white">Back to dashboard</Link><Link href="/learn" className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold">Continue learning</Link>{section==="settings"&&<Link href="/profile" className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold">Edit profile</Link>}</div>
  </div>
 </StudentShell>;
}
export default function Page({params}){return <Suspense fallback={<p className="p-7">Loading AMBAVI…</p>}><Content params={params}/></Suspense>}
