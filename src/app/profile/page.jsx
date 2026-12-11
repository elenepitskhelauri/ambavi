import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import StudentShell from "@/components/ambavi/StudentShell";
export const metadata={title:"My profile — AMBAVI"};
async function ProfileContent(){
 const supabase=await createClient();
 const {data:{user}}=await supabase.auth.getUser();
 if(!user)redirect("/login");
 const {data:p}=await supabase.from("profiles").select("display_name,country_of_origin,native_language,proficiency,learning_goal,practice_schedule").eq("id",user.id).single();
 return <StudentShell><h1 className="font-display text-3xl font-extrabold">My profile</h1><div className="mt-6 max-w-xl rounded-3xl border border-border bg-white p-6"><dl className="space-y-4">{[["Full name",p?.display_name||"Not set"],["Email",user.email||""],["Country of origin",p?.country_of_origin||"Not set"],["Native language",p?.native_language||"Not set"],["Georgian level",p?.proficiency||"Not set"],["Learning goal",p?.learning_goal||"Not set"],["Practice schedule",p?.practice_schedule||"Not set"]].map(([title,value])=><div key={title} className="border-b border-border pb-3"><dt className="text-xs uppercase tracking-widest text-muted-foreground">{title}</dt><dd className="mt-1 font-semibold">{value}</dd></div>)}</dl><Link href="/learn" className="mt-5 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white">Continue learning</Link></div></StudentShell>;
}

export default function Page() {
 return <Suspense fallback={<main className="min-h-screen bg-background px-6 py-14 text-sm text-muted-foreground">Loading your AMBAVI learning experience…</main>}><ProfileContent/></Suspense>;
}
