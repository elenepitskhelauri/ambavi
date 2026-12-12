import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

const protectedRoutes=new Set(["reviews","dashboard","onboarding","learn","lesson","profile","alphabet","survival-kit","assessments","passport","majors","ear-trainer","dictation","mistakes","font-challenge","shadowing","scan-learn","arena","certificates","tutors","bookings","plans","referrals","settings"]);
export async function proxy(request: NextRequest){
 let response=NextResponse.next({request});
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
 if(!url||!key)return response;
 const db=createServerClient(url,key,{
  cookies:{getAll(){return request.cookies.getAll();},
  setAll(items){items.forEach(({name,value})=>request.cookies.set(name,value));response=NextResponse.next({request});items.forEach(({name,value,options})=>response.cookies.set(name,value,options));}},
 });
 const {data:{user}}=await db.auth.getUser();
 const part=request.nextUrl.pathname.split("/").filter(Boolean)[0]||"";
 if(protectedRoutes.has(part)&&!user){
  const dest=request.nextUrl.clone();dest.pathname="/login";dest.search="";
  dest.searchParams.set("next",request.nextUrl.pathname);
  return NextResponse.redirect(dest);
 }
 return response;
}
export const config={matcher:["/((?!_next/static|_next/image|favicon.ico|api/).*)"]};
