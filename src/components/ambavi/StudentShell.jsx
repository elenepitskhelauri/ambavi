import Link from "next/link";
import Logo from "@/components/ambavi/brand/Logo";
import SignOutButton from "@/components/ambavi/SignOutButton";
const nav=[["Dashboard","/dashboard"],["Learning path","/learn"],["Alphabet","/alphabet"],["Survival Kit","/survival-kit"],["Pricing","/pricing"],["My profile","/profile"]];
export default function StudentShell({children}){
 return <div className="min-h-screen bg-background lg:grid lg:grid-cols-[242px_minmax(0,1fr)]">
   <aside className="border-b border-border bg-white px-5 py-5 lg:min-h-screen lg:border-b-0 lg:border-r">
    <Logo/>
    <nav className="mt-6 flex flex-wrap gap-2 lg:flex-col" aria-label="Student navigation">{nav.map(([name,href])=><Link key={href} href={href} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-foreground transition hover:bg-accent hover:text-primary">{name}</Link>)}</nav>
    <div className="mt-5 lg:mt-8"><SignOutButton/></div>
   </aside>
   <main className="min-w-0 px-5 py-8 sm:px-8"><div className="mx-auto max-w-6xl">{children}</div></main>
 </div>;
}
