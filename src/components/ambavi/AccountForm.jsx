"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import AuthSplit from "@/components/ambavi/AuthSplit";

const input = "h-11 w-full rounded-xl border border-border bg-white px-3.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10";
const label = "mb-1.5 block text-sm font-semibold text-foreground";

export default function AccountForm({ mode }) {
  const signup = mode === "signup";
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [country, setCountry] = useState("Georgia");
  const [language, setLanguage] = useState("English");
  const [level, setLevel] = useState("Complete beginner");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError(""); setMessage("");
    if (signup && fullName.trim().length < 2) return setError("Please enter your full name.");
    if (password.length < 8) return setError("Use a password with at least 8 characters.");
    setBusy(true);
    try {
      const supabase = createClient();
      if (signup) {
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim(), password,
          options: {
            emailRedirectTo: window.location.origin + "/auth/callback?next=/onboarding",
            data: { display_name: fullName.trim(), country_of_origin: country, native_language: language, proficiency: level },
          },
        });
        if (authError) throw authError;
        if (!data.session) {
          setMessage("Check your inbox to confirm your email, then sign in. If you already have an account, use Sign in below.");
        } else {
          const { error: profileError } = await supabase.from("profiles").update({
            display_name: fullName.trim(), country_of_origin: country,
            native_language: language, proficiency: level,
          }).eq("id", data.user.id);
          if (profileError) throw profileError;
          router.replace("/onboarding"); router.refresh();
        }
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (authError) throw authError;
        const requested = new URLSearchParams(window.location.search).get("next") || "/dashboard";
        const destination = requested.startsWith("/") && !requested.startsWith("//") && !requested.includes("\\\\") ? requested : "/dashboard";
        router.replace(destination); router.refresh();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  return (
    <AuthSplit
      eyebrow={signup ? "Free to start" : "Welcome back"}
      title={signup ? "Create your AMBAVI account" : "Sign in to AMBAVI"}
      subtitle={signup
        ? "Two lessons are free, no card needed. Everyone is welcome: students, professionals, families and travellers."
        : "Pick up where you left off. Your account and progress are stored securely with Supabase."}
      footer={signup
        ? <span>Already learning with us? <Link className="font-semibold text-primary hover:underline" href="/login">Sign in</Link></span>
        : <span>New here? <Link className="font-semibold text-primary hover:underline" href="/signup">Create a free account</Link></span>}
    >
      <form onSubmit={submit} className="space-y-4">
        {signup && <div><label htmlFor="fullName" className={label}>Full name</label><input id="fullName" className={input} required autoComplete="name" placeholder="Ana Beridze" value={fullName} onChange={e=>setFullName(e.target.value)} /></div>}
        <div><label htmlFor="email" className={label}>Email address</label><input id="email" className={input} required type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div><label htmlFor="password" className={label}>Password</label><input id="password" className={input} required type="password" autoComplete={signup ? "new-password" : "current-password"} placeholder="At least 8 characters" minLength={8} value={password} onChange={e=>setPassword(e.target.value)} /></div>
        {signup && <>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label htmlFor="country" className={label}>Country of origin</label><select id="country" value={country} onChange={e=>setCountry(e.target.value)} className={input}>{["Georgia","United States","United Kingdom","Germany","France","Italy","Spain","Turkey","Armenia","Azerbaijan","India","Iran","Ukraine","Other"].map(v=><option key={v}>{v}</option>)}</select></div>
            <div><label htmlFor="language" className={label}>Native language</label><select id="language" value={language} onChange={e=>setLanguage(e.target.value)} className={input}>{["English","Georgian","German","French","Spanish","Turkish","Arabic","Persian","Russian","Armenian","Azerbaijani","Hindi","Other"].map(v=><option key={v}>{v}</option>)}</select></div>
          </div>
          <div><label htmlFor="level" className={label}>Your Georgian today</label><select id="level" value={level} onChange={e=>setLevel(e.target.value)} className={input}>{["Complete beginner","I know some words","I can have a simple conversation","Intermediate"].map(v=><option key={v}>{v}</option>)}</select></div>
        </>}
        {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {message && <p role="status" className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">{message}</p>}
        <button type="submit" disabled={busy} className="h-11 w-full rounded-full bg-primary font-semibold text-white transition hover:bg-[#B81D23] disabled:opacity-60">{busy ? "Please wait…" : signup ? "Create account and continue" : "Sign in"}</button>
      </form>
      {!signup && <p className="mt-4 text-center text-sm"><Link href="/forgot-password" className="font-semibold text-primary hover:underline">Forgot your password?</Link></p>}
    </AuthSplit>
  );
}
