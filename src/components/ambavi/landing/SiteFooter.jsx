import Link from "next/link";
import Logo from "@/components/ambavi/brand/Logo";
import GeorgianFlag from "@/components/ambavi/brand/GeorgianFlag";

const COLUMNS = [
  {
    title: "Learn",
    links: [
      { label: "Learning path", to: "/learn" },
      { label: "Alphabet", to: "/alphabet" },
      { label: "Survival Kit", to: "/survival-kit" },
      { label: "Georgian for Your Major", to: "/majors" },
    ],
  },
  {
    title: "Practice",
    links: [
      { label: "Ear trainer", to: "/ear-trainer" },
      { label: "Dictation", to: "/dictation" },
      { label: "Shadowing Studio", to: "/shadowing" },
      { label: "My mistakes", to: "/mistakes" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Pricing", to: "/pricing" },
      { label: "Passport", to: "/passport" },
      { label: "Invite friends", to: "/referrals" },
      { label: "Settings", to: "/settings" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="bg-[#0F172A] py-14 text-slate-300">
      <div className="mx-auto w-full max-w-7xl px-5">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <div className="[&_span]:!text-white">
              <Logo />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Georgian language that opens new opportunities. Built for everyone learning Georgian — wherever you
              come from and whatever you do here.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <GeorgianFlag className="h-8 w-12" rounded={false} />
              <span className="ka text-sm text-slate-300">საქართველო · Georgia</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">{c.title}</h3>
                <ul className="mt-3 space-y-2">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <Link href={l.to} className="text-sm text-slate-400 transition-colors hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AMBAVI. A learning prototype.</p>
          <p>
            Payments, leaderboards and tutor bookings in this build are demonstrations. AMBAVI certificates are not
            an accredited qualification.
          </p>
        </div>
      </div>
    </footer>
  );
}