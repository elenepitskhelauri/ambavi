import Link from "next/link";
import GeorgianFlag from "@/components/ambavi/brand/GeorgianFlag";
import Lion from "@/components/ambavi/brand/Lion";
import Logo from "@/components/ambavi/brand/Logo";

export default function AuthSplit({ eyebrow, title, subtitle, children, footer, who = "giorgi" }) {
  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-[#B81D23] p-10 lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10" aria-hidden="true" />
        <div className="absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-white/5" aria-hidden="true" />
        <div className="relative">
          <div className="[&_span]:!text-white">
            <Logo />
          </div>
          <div className="mt-14 max-w-md">
            <GeorgianFlag className="h-24 w-36 rounded-lg shadow-2xl" />
            <h2 className="mt-8 font-display text-3xl font-extrabold leading-tight text-white">
              Georgian language that opens new opportunities.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              Interactive lessons, real handwriting practice and the vocabulary of your own profession — for
              students, professionals, families and travellers.
            </p>
          </div>
        </div>
        <div className="relative flex items-center gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur">
          <Lion who={who} size={52} mood="cheer" />
          <p className="text-sm leading-snug text-white/90">
            <span className="ka block font-semibold text-white">გამარჯობა!</span>
            Two lessons are free. No card needed.
          </p>
        </div>
      </aside>

      <main className="flex min-h-screen flex-col justify-center px-5 py-10 sm:px-10">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          {eyebrow && <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>}
          <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">{title}</h1>
          {subtitle && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{subtitle}</p>}
          <div className="mt-7">{children}</div>
          {footer && <div className="mt-6 text-sm text-muted-foreground">{footer}</div>}
          <p className="mt-8 text-center text-xs text-muted-foreground">
            <Link href="/" className="font-medium text-foreground underline-offset-4 hover:underline">
              ← Back to ambavi.ge
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}