const FAQS = [
  {
    q: "Is AMBAVI only for international students?",
    a: "No. AMBAVI is for anyone learning Georgian: students, healthcare professionals, business owners, expats, families, travellers and people relocating. Your learning goal changes the recommended path, never what you are allowed to study.",
  },
  {
    q: "Do I need to pay to start?",
    a: "The first two general lessons and the Survival Kit are free. The monthly subscription (24.99 GEL) unlocks the rest of the general curriculum. Professional modules are 25 GEL each, one-time, and are not included in the subscription.",
  },
  {
    q: "Does the handwriting checker really recognise my writing?",
    a: "It is a rule-based tracing check: it compares your start point, stroke direction, shape and completion against a reference path for each letter. It is a teaching aid, not a certified handwriting-recognition system, and it tells you exactly what to fix.",
  },
  {
    q: "Can I use AMBAVI offline or on a phone?",
    a: "Every screen is built mobile-first, and your progress is stored in this browser so it survives a refresh. Voice recording, camera capture and audio playback need your permission and a modern browser.",
  },
  {
    q: "Is the certificate an official qualification?",
    a: "No. An AMBAVI certificate records what you completed inside this platform. It is not government-recognised or internationally accredited, and we will only say otherwise if real accreditation is obtained.",
  },
  {
    q: "Is any of this using paid AI services?",
    a: "No. Lessons, quizzes, listening exercises and feedback run on predefined content and deterministic rules in your browser. Nothing is sent to a paid AI or speech-recognition provider.",
  },
];

export default function Faq(){return <section id="faq" className="scroll-mt-24 border-t border-border bg-white py-20 sm:py-24"><div className="mx-auto grid w-full max-w-7xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">FAQ</p><h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">Straight answers</h2><p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">What AMBAVI is, what it costs, and what it honestly does not do yet.</p></div><div>{FAQS.map((f,i)=><details key={f.q} className="group border-b border-border py-4"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-display text-base font-bold text-foreground marker:content-none">{f.q}<span aria-hidden="true" className="text-xl font-normal text-primary group-open:rotate-45">+</span></summary><p className="mt-4 pb-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p></details>)}</div></div></section>}
