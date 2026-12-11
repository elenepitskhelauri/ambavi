import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import OnboardingWizard from "@/components/ambavi/OnboardingWizard";
export const metadata = { title: "Your learning path — AMBAVI" };
export default async function Page() {
  const supabase=await createClient();
  const {data:{user}}=await supabase.auth.getUser();
  if(!user)redirect("/login");
  const {data:profile}=await supabase.from("profiles").select("display_name,proficiency,onboarding_completed").eq("id",user.id).single();
  if(profile?.onboarding_completed)redirect("/dashboard");
  return <OnboardingWizard firstName={profile?.display_name?.split(" ")[0] || "friend"} currentLevel={profile?.proficiency||"Complete beginner"} />;
}
