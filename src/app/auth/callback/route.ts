import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const nextValue = request.nextUrl.searchParams.get("next") || "/dashboard";
  const next = nextValue.startsWith("/") && !nextValue.startsWith("//") ? nextValue : "/dashboard";
  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) { const base = process.env.NEXT_PUBLIC_SITE_URL || request.nextUrl.origin; return NextResponse.redirect(new URL(next, base)); }
  }
  return NextResponse.redirect(new URL("/login?error=confirmation", request.url));
}
