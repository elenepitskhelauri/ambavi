/**
 * Public-domain handwriting diagram adapted from:
 * Jaqeli (2013) / Carnby (2014), "Mkhedruli.svg", Wikimedia Commons.
 * https://commons.wikimedia.org/wiki/File:Mkhedruli.svg
 *
 * The 33 modern Mkhedruli letters occupy a 3-row x 11-column chart in
 * standard alphabetic order. We crop the ORIGINAL diagrams, rather than
 * inventing geometric arrow coordinates from printed font outlines.
 * Chart is one published handwriting variant; alternatives exist.
 */
export const MKHEDRULI = "აბგდევზთიკლმნოპჟრსტუფქღყშჩცძწჭხჯჰ";
const SOURCE_W = 1500;
const SOURCE_H = 745;
const COLS = 11;
const ROWS = 3;

export function StrokeOrderSprite({ letter, zoom = 1.35 }) {
  const index = MKHEDRULI.indexOf(letter);
  if (index < 0) return null;
  const col = index % COLS;
  const row = Math.floor(index / COLS);
  const tileW = SOURCE_W / COLS;
  const tileH = SOURCE_H / ROWS;
  const width = tileW * zoom;
  const height = tileH * zoom;
  return (
    <span aria-hidden="true" className="relative block shrink-0 overflow-hidden bg-white" style={{ width, height }}>
      <img
        src="/images/mkhedruli-stroke-chart.png"
        alt=""
        draggable={false}
        className="pointer-events-none absolute max-w-none select-none"
        style={{
          width: SOURCE_W * zoom,
          height: SOURCE_H * zoom,
          left: -col * tileW * zoom,
          top: -row * tileH * zoom,
        }}
      />
    </span>
  );
}

export default function StrokeOrderReference({ letter }) {
  return <div className="rounded-2xl border border-border bg-slate-50 p-4">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-primary">Writing direction · {letter}</p>
        <p className="mt-1 text-xs text-muted-foreground">Follow the blue arrows; numbers indicate separate strokes.</p>
      </div>
      <a href="https://commons.wikimedia.org/wiki/File:Mkhedruli.svg" target="_blank" rel="noreferrer" className="text-xs font-semibold text-primary underline">View original 33-letter chart</a>
    </div>
    <div className="mt-4 flex justify-center rounded-xl border border-border bg-white p-2">
      <StrokeOrderSprite letter={letter} zoom={1.1}/>
    </div>
    <p className="mt-3 text-xs leading-5 text-muted-foreground">
      Example handwriting method from a public-domain Georgian alphabet chart.
      Starting positions can differ across handwriting styles.
    </p>
  </div>;
}
