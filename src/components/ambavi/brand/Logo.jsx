import Link from "next/link";
import Lion from "@/components/ambavi/brand/Lion";

export default function Logo({ size = 34, withText = true, to = "/", className = "" }) {
  const inner = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Lion who="ambavi" size={size} />
      {withText && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.35rem] font-extrabold tracking-tight text-foreground">AMBAVI</span>
          <span className="mt-0.5 text-[0.6rem] font-medium uppercase tracking-[0.18em] text-muted-foreground">learn georgian</span>
        </span>
      )}
    </span>
  );
  if (!to) return inner;
  return (
    <Link href={to} aria-label="AMBAVI home">
      {inner}
    </Link>
  );
}