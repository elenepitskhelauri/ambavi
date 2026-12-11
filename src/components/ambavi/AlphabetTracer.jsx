"use client";

import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { WRITING_HINTS } from "@/data/ambavi/writing-hints";
import {
  CANVAS_SIZE,
  drawGeorgianGlyph,
  drawStartArrows,
  scoreGlyphTrace,
} from "@/lib/georgian-glyph-guide";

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
  const [showGuide, setShowGuide] = useState(true);
  const [showArrows, setShowArrows] = useState(true);
  const [fontReady, setFontReady] = useState(false);
  const [result, setResult] = useState(null);
  const [saving, setSaving] = useState("");
  const [authenticated, setAuthenticated] = useState(false);

  const hints = WRITING_HINTS[letter.id] || [];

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
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Exercise-book grid.
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#EDF1F5";
    for (let n = 1; n < 4; n++) {
      const p = n * (CANVAS_SIZE / 4);
      ctx.beginPath();
      ctx.moveTo(p, 0); ctx.lineTo(p, CANVAS_SIZE);
      ctx.moveTo(0, p); ctx.lineTo(CANVAS_SIZE, p);
      ctx.stroke();
    }

    if (showGuide || (showArrows && hints.length)) {
      const font = canvasFont(canvas);
      const bounds = drawGeorgianGlyph(
        ctx, letter.id, font,
        showGuide ? "rgba(217,36,43,0.22)" : "rgba(217,36,43,0.001)",
      );
      if (showArrows && hints.length) drawStartArrows(ctx, bounds, hints);
    }

    ctx.strokeStyle = "#18212F";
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
  }, [letter.id, strokes, draft, showGuide, showArrows, fontReady]);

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

  async function check() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const outcome = scoreGlyphTrace(letter.id, canvasFont(canvas), strokes);
    setResult(outcome);
    setSaving("");

    if (!authenticated || !strokes.length) return;
    try {
      const db = createClient();
      const { data: { user } } = await db.auth.getUser();
      if (!user) return;
      const { data: current } = await db.from("alphabet_progress")
        .select("best_score")
        .eq("user_id", user.id)
        .eq("letter", letter.id)
        .maybeSingle();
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

  const undo = () => { setStrokes((prev) => prev.slice(0, -1)); setResult(null); };
  const clear = () => { setStrokes([]); setDraft([]); setResult(null); setSaving(""); };

  return (
    <div className="mt-5">
      <div className="mb-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-foreground">
        <label className="flex cursor-pointer items-center gap-2">
          <input type="checkbox" checked={showGuide} onChange={(e) => setShowGuide(e.target.checked)} />
          Show Georgian letter
        </label>
        {hints.length > 0 && (
          <label className="flex cursor-pointer items-center gap-2">
            <input type="checkbox" checked={showArrows} onChange={(e) => setShowArrows(e.target.checked)} />
            Example start arrow
          </label>
        )}
      </div>

      <canvas
        ref={canvasRef}
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        onPointerDown={begin}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
        className="ka mx-auto block aspect-square w-full max-w-[360px] touch-none rounded-2xl border border-border bg-white shadow-inner"
        aria-label={`Practise writing the Georgian letter ${letter.id}`}
      />

      <div className="mt-3 min-h-5 text-center text-xs text-muted-foreground">
        {hints.length > 0
          ? <span><span className="font-semibold text-green-700">Green 1</span> = one documented starting-area example. <span className="font-semibold text-primary">Red arrow</span> = initial direction (bottom to top). This is not the only handwriting method.</span>
          : <span>Trace the Georgian letter. We have hidden unverified starting arrows because the writing direction differs between letters and handwriting methods.</span>}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <button type="button" onClick={undo} disabled={!strokes.length} className="rounded-full border border-border px-4 py-2 text-sm font-semibold disabled:opacity-40">Undo</button>
        <button type="button" onClick={clear} disabled={!strokes.length} className="rounded-full border border-border px-4 py-2 text-sm font-semibold disabled:opacity-40">Clear</button>
        <button type="button" onClick={check} disabled={!strokes.length} className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white disabled:opacity-40">Check handwriting</button>
      </div>

      {result && (
        <div role="status" className="mx-auto mt-5 max-w-lg rounded-2xl border border-border bg-accent p-4">
          <p className="font-display text-xl font-extrabold">{result.score}% shape match</p>
          <p className="mt-2 text-sm">{result.message}</p>
          {saving && <p className="mt-1 text-xs text-muted-foreground">{saving}</p>}
        </div>
      )}
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Visual tracing feedback only; this checks letter shape, not stroke order or start direction.
        {" "}{authenticated ? "Your best practice score can be saved to your account." : "Sign in to save your practice."}
      </p>
    </div>
  );
}
