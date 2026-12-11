import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import StudentShell from "@/components/ambavi/StudentShell";
import LessonPlayer from "@/components/ambavi/LessonPlayer";
async function LessonContent({params}){
 const {id}=await params;
 const supabase=await createClient();
 const {data:{user}}=await supabase.auth.getUser();
 if(!user)redirect("/login");
 const {data:lesson}=await supabase.from("lessons").select("id,slug,title,is_free,content").eq("slug",id).eq("is_free",true).single();
 if(!lesson)notFound();
 return <StudentShell><Link href="/learn" className="mb-5 inline-flex text-sm font-semibold text-primary">← Back to lessons</Link><LessonPlayer lesson={lesson} userId={user.id}/></StudentShell>;
}

export default function Page({params}) {
 return <Suspense fallback={<main className="min-h-screen bg-background px-6 py-14 text-sm text-muted-foreground">Loading your AMBAVI learning experience…</main>}><LessonContent params={params}/></Suspense>;
}
