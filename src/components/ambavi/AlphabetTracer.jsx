"use client";

import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { WRITING_HINTS } from "@/data/ambavi/writing-hints";
import {
  CANVAS_SIZE,
  drawGeorgianGlyph,
  drawLetterStartGuides,
  scoreGlyphTrace,
} from "@/lib/georgian-glyph-guide";

function canvasFont(canvas) {
  return window.getComputedStyle(canvas).fontFamily ||
    '"Noto Sans Georgian", sans-serif';
}

export default function AlphabetTracer({ letter }) {
  const canvasRef = useRef(null);
  const drawing = useRef(false);
  const activeStroke = useRef([]);
  const [strokes, setStrokes] = useState([]);
  const [draft, setDraft] = useState([]);
  const [showGuide, setShowGuide] = useState(true);
  const [showArrows, setShowArrows] = useState(true);
  const [fontReady, setFontReady] = useState(false);
  const [result, setResult] = useState(null);
  const [saving, setSaving] = useState("");
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    let active = true;
    document.fonts.ready.then(() => {
      if (active) setFontReady(true);
    }).catch(() => { if (active) setFontReady(true); });
    createClient().auth.getUser().then(({ data: { user } }) => {
      if (active) setAuthenticated(Boolean(user));
    }).catch(() => {});
    return () => { active = false; };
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

    const pixelRatio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(CANVAS_SIZE * pixelRatio);
    canvas.height = Math.round(CANVAS_SIZE * pixelRatio);
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Subtle notebook grid, like the earlier AMBAVI tracing canvas.
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#EDF1F5";
    for (let n = 1; n < 4; n++) {
      const at = n * CANVAS_SIZE / 4;
      ctx.beginPath();
      ctx.moveTo(at, 0);
      ctx.lineTo(at, CANVAS_SIZE);
      ctx.moveTo(0, at);
      ctx.lineTo(CANVAS_SIZE, at);
      ctx.stroke();
    }

    const fontFamily = canvasFont(canvas);
    if (showGuide) {
      drawGeorgianGlyph(ctx, letter.id, fontFamily, "rgba(217,36,43,0.26)");
    }
    if (showArrows) {
      drawLetterStartGuides(ctx, letter.id, fontFamily, WRITING_HINTS[letter.id]);
    }

    ctx.strokeStyle = "#18212F";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    [...strokes, draft].forEach((line) => {
      if (!line || line.length < 2) return;
      ctx.beginPath();
      line.forEach(([x, y], i) => {
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    });
  }, [letter.id, strokes, draft, showGuide, showArrows, fontReady]);

  function position(event) {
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
    activeStroke.current = [position(event)];
    setDraft(activeStroke.current);
    setResult(null);
    setSaving("");
  }

  function move(event) {
    if (!drawing.current) return;
    activeStroke.current = [...activeStroke.current, position(event)];
    setDraft(activeStroke.current);
  }

  function finish(event) {
    if (!drawing.current) return;
    drawing.current = false;
    const finished = [...activeStroke.current, position(event)];
    if (finished.length > 1) setStrokes((prev) => [...prev, finished]);
    activeStroke.current = [];
    setDraft([]);
  }

  function undo() {
    setStrokes((prev) => prev.slice(0, -1));
    setResult(null);
    setSaving("");
  }

  function clear() {
    setStrokes([]);
    setDraft([]);
    setResult(null);
    setSaving("");
  }

  async function check() {
    const canvas = canvasRef.current;
    if (!canvas || !strokes.length) return;
    const outcome = scoreGlyphTrace(letter.id, canvasFont(canvas), strokes);
    setResult(outcome);
    setSaving("");

    if (!authenticated) return;
    try {
      const db = createClient();
      const { data: { user }, error: authError } = await db.auth.getUser();
      if (authError || !user) throw Error("Please sign in again.");
      const { data: previous, error: readError } = await db.from("alphabet_progress")
        .select("best_score").eq("user_id", user.id).eq("letter", letter.id).maybeSingle();
      if (readError) throw readError;
      const best = Math.max(previous?.best_score || 0, outcome.score);
      const { error } = await db.from("alphabet_progress").upsert({
        user_id: user.id,
        letter: letter.id,
        best_score: best,
        updated_at: new Date().toISOString(),
      }, { onConflict: "user_id,letter" });
      if (error) throw error;
      setSaving("Saved to your AMBAVI account.");
    } catch {
      setSaving("Could not save your score. Please try again.");
    }
  }

  return (
    <div className="mt-5">
      <div className="mb-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-foreground">
        <label className="flex cursor-pointer items-center gap-2">
          <input type="checkbox" checked={showGuide} onChange={(event) => setShowGuide(event.target.checked)} />
          Show Georgian letter
        </label>
        <label className="flex cursor-pointer items-center gap-2">
          <input type="checkbox" checked={showArrows} onChange={(event) => setShowArrows(event.target.checked)} />
          Show writing arrows
        </label>
      </div>
      <canvas
        ref={canvasRef}
        width={CANVAS_SIZE}
        height={CANVAS_SIZE}
        onPointerDown={begin}
        onPointerMove={move}
        onPointerUp={finish}
        onPointerCancel={finish}
        className="ka mx-auto block aspect-square w-full max-w-[360px] touch-none rounded-2xl border border-border bg-white shadow-inner"
        aria-label={`Draw the Georgian letter ${letter.id}`}
      />
      <p className="mt-3 text-center text-xs text-muted-foreground">
        <span className="font-semibold text-green-700">Green numbered dot</span> = start here.
        {" "}<span className="font-semibold text-primary">Red arrow</span> = direction.
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <button type="button" onClick={undo} disabled={!strokes.length}
          className="rounded-full border border-border px-4 py-2 text-sm font-semibold disabled:opacity-40">Undo</button>
        <button type="button" onClick={clear} disabled={!strokes.length}
          className="rounded-full border border-border px-4 py-2 text-sm font-semibold disabled:opacity-40">Clear</button>
        <button type="button" onClick={check} disabled={!strokes.length}
          className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white disabled:opacity-40">Check handwriting</button>
      </div>
      {result && (
        <div role="status" className="mx-auto mt-5 max-w-lg rounded-2xl border border-border bg-accent p-4">
          <p className="font-display text-xl font-extrabold">{result.score}% shape match</p>
          <p className="mt-2 text-sm">{result.message}</p>
          {saving && <p className="mt-1 text-xs text-muted-foreground">{saving}</p>}
        </div>
      )}
      <p className="mt-3 text-center text-xs text-muted-foreground">
        {authenticated
          ? "Your best handwriting score is saved to your account."
          : "Sign in to save your handwriting score."}
      </p>
    </div>
  );
}
