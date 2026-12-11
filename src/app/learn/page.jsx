import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import StudentShell from "@/components/ambavi/StudentShell";
export const metadata={title:"Learn Georgian — AMBAVI"};
async function LearnContent(){
 const supabase=await createClient();
 const {data:{user}}=await supabase.auth.getUser();
 if(!user)redirect("/login");
 const [{data:lessons},{data:progress}] = await Promise.all([
  supabase.from("lessons").select("id,slug,title,position,content").eq("is_free",true).order("position"),
  supabase.from("lesson_progress").select("lesson_id,score,completed_at").eq("user_id",user.id).not("completed_at","is",null)
 ]);
 const completions=new Map((progress||[]).map(p=>[p.lesson_id,p]));
 return <StudentShell><div className="mb-8"><p className="text-xs font-bold uppercase tracking-widest text-primary">Learn Georgian</p><h1 className="mt-2 font-display text-3xl font-extrabold">Your learning path</h1><p className="mt-2 text-muted-foreground">Start with the Georgian alphabet. Your lesson progress is stored in Supabase.</p></div><div className="grid gap-4 md:grid-cols-2">{(lessons||[]).map((l,i)=>{const done=completions.get(l.id);return <Link key={l.id} href={`/lesson/${l.slug}`} className="rounded-3xl border border-border bg-white p-6 transition hover:border-primary hover:shadow-lg"><span className="text-xs font-bold uppercase tracking-widest text-primary">Lesson {i+1} · Free</span><h2 className="mt-3 font-display text-xl font-extrabold">{l.title}</h2><p className="mt-2 text-sm text-muted-foreground">{l.content?.ka||"ქართული ენა"} · {l.content?.minutes||6} min</p><span className="mt-5 inline-flex text-sm font-semibold text-primary">{done?`Completed · Score ${done.score}%`:"Start lesson →"}</span></Link>})}</div><p className="mt-6 text-sm text-muted-foreground">The first two lessons are available. The rest of the curriculum is being migrated.</p></StudentShell>;
}

export default function Page() {
 return <Suspense fallback={<main className="min-h-screen bg-background px-6 py-14 text-sm text-muted-foreground">Loading your AMBAVI learning experience…</main>}><LearnContent/></Suspense>;
}
