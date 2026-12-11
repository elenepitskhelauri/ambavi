"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import AuthSplit from "@/components/ambavi/AuthSplit";
export default function ForgotPasswordForm({reset=false}) {
  const router=useRouter();
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const [message,setMessage]=useState("");const [error,setError]=useState("");const [busy,setBusy]=useState(false);const [ready,setReady]=useState(!reset);
  useEffect(()=>{if(!reset)return;const code=new URLSearchParams(window.location.search).get("code");if(!code){createClient().auth.getUser().then(({data:{user}})=>{setReady(Boolean(user));if(!user)setError("Reset link has expired or is missing. Request another reset email.");}).catch(()=>setError("Unable to verify reset session."));return;}createClient().auth.exchangeCodeForSession(code).then(({error})=>{if(error)setError("Invalid or expired reset link. Please request another.");else{setReady(true);window.history.replaceState(null,"",window.location.pathname);}}).catch(()=>setError("Unable to verify reset link."));},[reset]);
  async function submit(e) {
    e.preventDefault();if(reset&&!ready)return;setError("");setMessage("");setBusy(true);
    try {
      const supabase=createClient();
      if(reset){
        if(password.length<8)throw Error("Password must have at least 8 characters.");
        const {error:e}=await supabase.auth.updateUser({password});
        if(e)throw e;
        await supabase.auth.signOut();
        setMessage("Password updated. You can now sign in with your new password.");
      } else {
        const {error:e}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:window.location.origin+"/auth/reset-password"});
        if(e)throw e;
        setMessage("If this address has an AMBAVI account, you'll receive a reset link shortly.");
      }
    } catch(e){setError(e instanceof Error?e.message:"Unable to complete request.");}
    finally{setBusy(false);}
  }
  return <AuthSplit eyebrow="Account security" title={reset?"Choose a new password":"Reset your password"} subtitle={reset?"Use at least 8 characters.":"We'll send a password-reset link to your email."} footer={<Link href="/login" className="font-semibold text-primary hover:underline">Back to sign in</Link>}>
    <form onSubmit={submit} className="space-y-4">
      {reset?<div><label htmlFor="newpassword" className="mb-2 block text-sm font-semibold">New password</label><input id="newpassword" className="h-11 w-full rounded-xl border border-border px-3" type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)}/></div>:<div><label htmlFor="email" className="mb-2 block text-sm font-semibold">Email address</label><input id="email" className="h-11 w-full rounded-xl border border-border px-3" type="email" required autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)}/></div>}
      {error&&<p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}{message&&<p role="status" className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">{message}</p>}
      <button disabled={busy||(reset&&!ready)} className="h-11 w-full rounded-full bg-primary font-semibold text-white disabled:opacity-60">{busy?"Please wait…":reset?"Update password":"Send reset email"}</button>
    </form>
  </AuthSplit>;
}
