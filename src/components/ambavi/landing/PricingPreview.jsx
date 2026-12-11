import Link from "next/link";
import Icon from "@/components/ambavi/Icon";

export const PLANS = [
  {
    name: "AMBAVI General",
    price: "24.99 GEL",
    period: "/ month",
    blurb: "The whole general curriculum, from your first letter to a B1 conversation.",
    features: [
      "Full A1–C2 general curriculum",
      "Handwriting, listening and dictation",
      "Ear trainer and Shadowing Studio",
      "Progress, XP and Georgian Passport",
      "Two free lessons before you pay",
    ],
    cta: "Start free",
    to: "/signup",
    highlight: true,
  },
  {
    name: "Georgian for Your Major",
    price: "25 GEL",
    period: "/ month, per module",
    blurb: "One profession, one module: vocabulary, dialogues, exams, study guide.",
    features: [
      "27 professional modules",
      "Vocab lists, dialogues and reading",
      "Midterm and final assessment",
      "Downloadable practice worksheets",
      "Start or stop any module monthly",
    ],
    cta: "Browse modules",
    to: "/majors",
  },
  {
    name: "Private Tutor",
    price: "30 GEL",
    period: "/ lesson",
    blurb: "A live online session with a bilingual Georgian–English tutor.",
    features: [
      "45-minute one-to-one lesson",
      "Choose your tutor and time",
      "Reschedule or cancel freely",
      "Notes saved to My Lessons",
      "Pay per lesson, no bundle",
    ],
    cta: "Meet the tutors",
    to: "/tutors",
  },
];

export default function PricingPreview() {
  return (
    <section id="pricing" className="scroll-mt-24 border-y border-border bg-white py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Pricing</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Three products, no bundles, no surprises</h2>
          </div>
          <Link href="/pricing" className="inline-flex items-center justify-center rounded-full border border-border px-5 py-2 text-sm font-semibold transition hover:border-primary">See the full pricing page</Link>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {PLANS.map(p => (
            <div key={p.name} className={`flex flex-col rounded-[1.25rem] border p-7 ${p.highlight ? "border-primary/25 bg-accent/60 shadow-[0_30px_60px_-40px_rgba(217,36,43,0.6)]" : "border-border bg-card"}`}>
              <h3 className="font-display text-lg font-bold text-foreground">{p.name}</h3>
              <p className="mt-3 flex items-baseline gap-1.5"><span className="font-display text-3xl font-extrabold text-foreground">{p.price}</span><span className="text-xs font-medium text-muted-foreground">{p.period}</span></p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.blurb}</p>
              <ul className="mt-5 flex-1 space-y-2.5">{p.features.map(f => <li key={f} className="flex items-start gap-2 text-sm text-foreground/80"><Icon name="Check" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{f}</li>)}</ul>
              <Link href={p.to} className={`mt-6 inline-flex w-full items-center justify-center rounded-full border px-5 py-2.5 text-sm font-semibold transition ${p.highlight ? "border-primary bg-primary text-white hover:bg-[#B81D23]" : "border-border bg-white text-foreground hover:border-primary"}`}>{p.cta}</Link>
            </div>
          ))}
        </div>
        <p className="mt-5 text-xs text-muted-foreground">Prices in Georgian lari. Checkout inside AMBAVI is a demonstration: no card is charged and no real payment is processed.</p>
      </div>
    </section>
  );
}
