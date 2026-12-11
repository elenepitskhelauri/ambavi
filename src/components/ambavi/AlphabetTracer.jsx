"use client";

import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { CANVAS_SIZE, drawGeorgianGlyph, scoreGlyphTrace } from "@/lib/georgian-glyph-guide";
import { StrokeOrderSprite } from "@/components/ambavi/StrokeOrderReference";

function canvasFont(canvas) {
  return window.getComputedStyle(canvas).fontFamily ||
    '"Noto Sans Georgian", sans-serif';
}

export default function AlphabetTracer({ letter }) {
  const canvasRef = useRef(null);
  const activeStroke = useRef([]);
  const drawing = useRef(false);
  const [strokes, setStrokes] = useState([]);
  const [draft, setDraft] = useState([]);
  const [mode, setMode] = useState("guided");
  const [fontReady, setFontReady] = useState(false);
  const [result, setResult] = useState(null);
  const [saving, setSaving] = useState("");
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    let mounted = true;
    document.fonts.ready.then(() => {
      if (mounted) setFontReady(true);
    }).catch(() => {
      if (mounted) setFontReady(true);
    });
    createClient().auth.getUser().then(({ data: { user } }) => {
      if (mounted) setAuthenticated(Boolean(user));
    }).catch(() => {});
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    setStrokes([]);
    setDraft([]);
    setMode("guided");
    setResult(null);
    setSaving("");
    activeStroke.current = [];
    drawing.current = false;
  }, [letter.id]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const scale = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(CANVAS_SIZE * scale);
    canvas.height = Math.round(CANVAS_SIZE * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Do not paint opaque white in guided mode: the original stroke-order
    // diagram is positioned directly underneath the transparent drawing pad.
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#EDF1F5";
    for (let n = 1; n < 4; n++) {
      const p = n * (CANVAS_SIZE / 4);
      ctx.beginPath();
      ctx.moveTo(p, 0); ctx.lineTo(p, CANVAS_SIZE);
      ctx.moveTo(0, p); ctx.lineTo(CANVAS_SIZE, p);
      ctx.stroke();
    }

    if (mode === "challenge") {
      drawGeorgianGlyph(ctx, letter.id, canvasFont(canvas), "rgba(217,36,43,0.22)");
    }

    ctx.strokeStyle = mode === "guided" ? "#D9242B" : "#18212F";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    [...strokes, draft].forEach((stroke) => {
      if (!stroke || stroke.length < 2) return;
      ctx.beginPath();
      stroke.forEach(([x, y], index) => {
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    });
  }, [letter.id, strokes, draft, mode, fontReady]);

  function point(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    return [
      Math.max(0, Math.min(CANVAS_SIZE, (event.clientX - rect.left) / rect.width * CANVAS_SIZE)),
      Math.max(0, Math.min(CANVAS_SIZE, (event.clientY - rect.top) / rect.height * CANVAS_SIZE)),
    ];
  }

  function begin(event) {
    event.preventDefault();
    event.currentTarget.setPointerCapture?.(event.pointerId);
    drawing.current = true;
    activeStroke.current = [point(event)];
    setDraft(activeStroke.current);
    setResult(null);
    setSaving("");
  }

  function move(event) {
    if (!drawing.current) return;
    activeStroke.current = [...activeStroke.current, point(event)];
    setDraft(activeStroke.current);
  }

  function end(event) {
    if (!drawing.current) return;
    drawing.current = false;
    const finished = [...activeStroke.current, point(event)];
    if (finished.length > 1) setStrokes((prev) => [...prev, finished]);
    activeStroke.current = [];
    setDraft([]);
  }

  const clear = () => {setStrokes([]);setDraft([]);setResult(null);setSaving("");};
  function changeMode(next) {
    if (next === mode) return;
    clear();
    setMode(next);
  }

  async function check() {
    const canvas = canvasRef.current;
    if (!canvas || mode !== "challenge" || !strokes.length) return;
    const outcome = scoreGlyphTrace(letter.id, canvasFont(canvas), strokes);
    setResult(outcome);
    setSaving("");
    if (!authenticated) return;
    try {
      const db = createClient();
      const { data: { user } } = await db.auth.getUser();
      if (!user) return;
      const { data: current, error: readError } = await db.from("alphabet_progress")
        .select("best_score").eq("user_id", user.id).eq("letter", letter.id).maybeSingle();
      if (readError) throw readError;
      const best = Math.max(current?.best_score || 0, outcome.score);
      const { error } = await db.from("alphabet_progress").upsert({
        user_id: user.id,
        letter: letter.id,
        best_score: best,
        updated_at: new Date().toISOString(),
      }, { onConflict: "user_id,letter" });
      if (error) throw error;
      setSaving("Saved to your AMBAVI account.");
    } catch {
      setSaving("Score could not be saved. Please try again.");
    }
  }

  return (
    <div className="mt-5">
      <div className="mb-4 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1">
        <button type="button" onClick={() => changeMode("guided")}
          aria-pressed={mode === "guided"}
          className={`rounded-xl px-3 py-3 text-xs font-bold sm:text-sm ${mode === "guided" ? "bg-white text-primary shadow-sm" : "text-muted-foreground"}`}>
          1. Guided writing · arrows
        </button>
        <button type="button" onClick={() => changeMode("challenge")}
          aria-pressed={mode === "challenge"}
          className={`rounded-xl px-3 py-3 text-xs font-bold sm:text-sm ${mode === "challenge" ? "bg-white text-primary shadow-sm" : "text-muted-foreground"}`}>
          2. Shape challenge · save
        </button>
      </div>

      <p className="mb-3 text-center text-xs leading-5 text-muted-foreground">
        {mode === "guided"
          ? "Follow the blue arrows and stroke numbers for this Georgian letter. Trace in red with your finger, mouse or stylus."
          : "Now write over the pale red letter without arrows. Shape similarity—not stroke direction—is scored."}
      </p>

      <div className="relative mx-auto aspect-square w-full max-w-[360px] overflow-hidden rounded-2xl border border-border bg-white shadow-inner">
        {mode === "guided" && <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-75">
          <StrokeOrderSprite letter={letter.id} zoom={1.36}/>
        </div>}
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          onPointerDown={begin}
          onPointerMove={move}
          onPointerUp={end}
          onPointerCancel={end}
          className="ka absolute inset-0 h-full w-full touch-none"
          aria-label={`Practise writing the Georgian letter ${letter.id}`}
        />
      </div>

      <div className="mt-3 min-h-6 text-center text-xs text-muted-foreground">
        {mode === "guided"
          ? "Blue arrows = drawing direction. Numbers = stroke sequence. This is one documented handwriting style."
          : "The shape score compares your trace with a typeset Georgian letter, not a handwriting stroke model."}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <button type="button" onClick={() => {setStrokes(p=>p.slice(0,-1));setResult(null);}}
          disabled={!strokes.length} className="rounded-full border border-border px-4 py-2 text-sm font-semibold disabled:opacity-40">Undo</button>
        <button type="button" onClick={clear} disabled={!strokes.length}
          className="rounded-full border border-border px-4 py-2 text-sm font-semibold disabled:opacity-40">Clear</button>
        {mode === "guided"
          ? <button type="button" onClick={() => changeMode("challenge")}
              className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white">Next: practice without arrows →</button>
          : <button type="button" onClick={check} disabled={!strokes.length}
              className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white disabled:opacity-40">Check handwriting & save</button>}
      </div>

      {result && (
        <div role="status" className="mx-auto mt-5 max-w-lg rounded-2xl border border-border bg-accent p-4">
          <p className="font-display text-xl font-extrabold">{result.score}% shape match</p>
          <p className="mt-2 text-sm">{result.message}</p>
          {saving && <p className="mt-1 text-xs text-muted-foreground">{saving}</p>}
        </div>
      )}
      <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">
        The guides show one published handwriting convention; alternative forms exist.
        Shape scores do not verify starting points or stroke order.
        {" "}{authenticated ? "Shape-challenge scores can be saved to your account." : "Sign in to save practice."}
      </p>
    </div>
  );
}
