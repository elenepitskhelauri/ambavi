import Lion from "@/components/ambavi/brand/Lion";


const QUOTES = [
  {
    who: "ambavi",
    name: "Ana K.",
    role: "Nursing student, Tbilisi",
    text: "The stroke tracker is the first thing that made Georgian letters stick. I can read patient forms now.",
  },
  {
    who: "giorgi",
    name: "Daniel R.",
    role: "Product manager, relocated 2025",
    text: "I learned the alphabet on the metro. Two weeks in, I ordered lunch without pointing at the menu.",
  },
  {
    who: "mariam",
    name: "Sofia M.",
    role: "Pharmacist, Batumi",
    text: "The medicine module gave me the words I actually use at the counter every single day.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-background py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Learners, not lab rats
          </h2>
          <span className="rounded-full border border-dashed border-border px-3 py-1 text-[0.7rem] font-semibold text-muted-foreground">
            Example testimonials — illustrative, not real reviews
          </span>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {QUOTES.map((q) => (
            <figure key={q.name} className="flex h-full flex-col rounded-[1.25rem] border border-border bg-card p-6">
              <blockquote className="flex-1 text-[0.95rem] leading-relaxed text-foreground/85">“{q.text}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                <Lion who={q.who} size={38} mood="happy" />
                <span>
                  <span className="block text-sm font-semibold text-foreground">{q.name}</span>
                  <span className="block text-xs text-muted-foreground">{q.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}