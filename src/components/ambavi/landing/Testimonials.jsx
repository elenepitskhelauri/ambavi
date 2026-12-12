"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {createClient} from "@/lib/supabase/client";
import Lion from "@/components/ambavi/brand/Lion";

export default function Testimonials(){
  const [quotes,setQuotes]=useState(null);
  const [limit,setLimit]=useState(3);
  useEffect(()=>{
    let active=true;
    async function refresh(){
      const {data,error}=await createClient().rpc("published_reviews");
      if(active) setQuotes(error?false:data);
    }
    refresh();
    window.addEventListener("focus",refresh);
    return ()=>{active=false;window.removeEventListener("focus",refresh)};
  },[]);
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Built around learners
          </h2>
          <span className="rounded-full border border-dashed border-border px-3 py-1 text-[0.7rem] font-semibold text-muted-foreground">
            Hear From Our Lovely Learners 
          </span>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {(quotes||[]).slice(0,limit).map((q,i) => (
            <figure key={q.id} className="[overflow-wrap:anywhere] flex h-full flex-col rounded-[1.25rem] border border-border bg-card p-6">
              <blockquote className="flex-1 text-[0.95rem] leading-relaxed text-foreground/85">“{q.text}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                <Lion who={["ambavi","giorgi","mariam"][i%3]} size={38} mood="happy" />
                <span>
                  <span className="block text-sm font-semibold text-foreground">{q.name}</span>
                  <span className="block text-xs text-muted-foreground">{q.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        {quotes===false && <p>Reviews are temporarily unavailable.</p>}
        {quotes?.length===0 && <p>Be the first to share your experience learning Georgian with AMBAVI.</p>}
        <div className="mt-6 flex flex-wrap gap-6 text-sm font-semibold text-primary">
          <Link href="/reviews">Write a review</Link>
          {quotes?.length>limit && <button onClick={()=>setLimit(limit+3)}>Show more reviews</button>}
        </div>
      </div>
    </section>
  );
}