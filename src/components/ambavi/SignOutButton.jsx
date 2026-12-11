"use client";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
export default function SignOutButton(){const router=useRouter();async function signOut(){await createClient().auth.signOut();router.replace("/login");router.refresh();}
 return <button type="button" onClick={signOut} className="rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground hover:border-primary">Sign out</button>;
}
