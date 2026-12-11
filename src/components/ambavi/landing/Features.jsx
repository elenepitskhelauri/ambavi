import Link from "next/link";
import Icon from "@/components/ambavi/Icon";

const FEATURES = [
  {
    title: "Learn the Georgian Alphabet",
    desc: "All 33 Mkhedruli letters with names, sounds, example words and stroke order.",
    icon: "Type",
    to: "/alphabet",
    tag: "Free start",
    wide: true,
  },
  {
    title: "Canvas Stroke Tracker",
    desc: "Trace each letter on a real canvas and get feedback on start point, direction and shape.",
    icon: "PenTool",
    to: "/alphabet",
  },
  {
    title: "Survival Kit",
    desc: "The Georgian you need in your first 48 hours: airport, taxi, pharmacy, market.",
    icon: "LifeBuoy",
    to: "/survival-kit",
    tag: "Free",
  },
  {
    title: "Minimal Pairs Ear Trainer",
    desc: "კ or ქ? პ or ფ? Train the ejective consonants English never taught you.",
    icon: "Ear",
    to: "/ear-trainer",
  },
  {
    title: "Real-World Font Challenge",
    desc: "Read street signs, menus and metro boards in the wild, in unfamiliar fonts.",
    icon: "ScanEye",
    to: "/font-challenge",
  },
  {
    title: "Shadowing Studio",
    desc: "Record yourself, replay the model line, compare timing and rhythm side by side.",
    icon: "Mic",
    to: "/shadowing",
  },
  {
    title: "Georgian for Your Major",
    desc: "27 career modules — medicine, law, IT, hospitality — 25 GEL per month each.",
    icon: "GraduationCap",
    to: "/majors",
    tag: "25 GEL",
    wide: true,
  },
  {
    title: "Private Tutors",
    desc: "Bilingual tutors, 30 GEL a lesson, booking in a couple of taps.",
    icon: "Users",
    to: "/tutors",
  },
  {
    title: "Georgian Passport",
    desc: "XP, streaks, stamps and milestones collected in one digital passport.",
    icon: "Stamp",
    to: "/passport",
  },
  {
    title: "Community Challenges",
    desc: "Daily quizzes and weekly leagues in the AMBAVI Arena.",
    icon: "Trophy",
    to: "/arena",
  },
];

export default function Features() {
  return (
    <section id="features" className="scroll-mt-24 bg-background py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-5">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Learning tools</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Everything you need to actually speak Georgian
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Ten connected tools, one progress record. Start with the alphabet, then take it to the street, the
            clinic, the office or the lecture hall.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ title, desc, icon: iconName, to, tag, wide }) => (
            <Link
              key={title}
              href={to}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-[1.25rem] border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_24px_50px_-30px_rgba(24,33,47,0.45)] ${
                wide ? "sm:col-span-2" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-primary/[0.04]"
              />
              <div>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary">
                  <Icon name={iconName} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-foreground">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  Open <Icon name="ArrowRight" className="h-3.5 w-3.5" />
                </span>
                {tag && (
                  <span className="rounded-full bg-gold-soft px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-amber-700">
                    {tag}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}