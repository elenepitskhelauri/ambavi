/**
 * Draws a REAL Mkhedruli font glyph, not the rough hand-drawn prototype paths.
 * Both the visible guide and its practice feedback use exactly the same glyph.
 */
export const CANVAS_SIZE = 360;

export function drawGeorgianGlyph(ctx, character, fontFamily, fillStyle = "#F3B4B7") {
  const size = CANVAS_SIZE;
  ctx.save();
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  let fontSize = 280;
  function measure() {
    ctx.font = `500 ${fontSize}px ${fontFamily}`;
    const m = ctx.measureText(character);
    return {
      metrics: m,
      w: Math.max(1, m.actualBoundingBoxLeft + m.actualBoundingBoxRight || m.width),
      h: Math.max(1, m.actualBoundingBoxAscent + m.actualBoundingBoxDescent || fontSize),
    };
  }

  let box = measure();
  const fit = Math.min(1, 274 / box.w, 270 / box.h);
  if (fit < 1) {
    fontSize = Math.round(fontSize * fit);
    box = measure();
  }

  // Centre the actual ink, including ascenders and descenders.
  const x = (size - box.w) / 2 + box.metrics.actualBoundingBoxLeft;
  const baseline = (size - box.h) / 2 + box.metrics.actualBoundingBoxAscent;

  ctx.fillStyle = fillStyle;
  ctx.fillText(character, x, baseline);
  ctx.restore();

  return {
    x: x - box.metrics.actualBoundingBoxLeft,
    y: baseline - box.metrics.actualBoundingBoxAscent,
    w: box.w,
    h: box.h,
  };
}

export function drawStartArrows(ctx, bounds, hints) {
  if (!Array.isArray(hints)) return;
  hints.forEach((hint, index) => {
    const a = [
      bounds.x + bounds.w * hint.start[0],
      bounds.y + bounds.h * hint.start[1],
    ];
    const b = [
      bounds.x + bounds.w * hint.toward[0],
      bounds.y + bounds.h * hint.toward[1],
    ];
    const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const distance = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (distance < 7) return;

    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#D9242B";
    ctx.fillStyle = "#D9242B";
    ctx.lineWidth = 3.2;

    const sx = a[0] + Math.cos(angle) * 12;
    const sy = a[1] + Math.sin(angle) * 12;

    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(b[0], b[1]);
    ctx.stroke();

    const head = 11;
    ctx.beginPath();
    ctx.moveTo(b[0], b[1]);
    ctx.lineTo(b[0] - Math.cos(angle - Math.PI / 6) * head,
      b[1] - Math.sin(angle - Math.PI / 6) * head);
    ctx.lineTo(b[0] - Math.cos(angle + Math.PI / 6) * head,
      b[1] - Math.sin(angle + Math.PI / 6) * head);
    ctx.closePath();
    ctx.fill();

    // Green circle identifies where to place the pen, with its step number.
    ctx.beginPath();
    ctx.fillStyle = "#15803D";
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2.5;
    ctx.arc(a[0], a[1], 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.fillText(String(index + 1), a[0], a[1] + 0.5);
    ctx.restore();
  });
}

/**
 * Compare the user's drawing against the actual letter silhouette.
 * This is geometric similarity only. It does not certify stroke order,
 * and does not use the inaccurate prototype letter.s data.
 */
export function scoreGlyphTrace(character, fontFamily, drawn) {
  if (!drawn?.some((line) => line.length > 1)) {
    return { score: 0, message: "Draw the Georgian letter on the guide first." };
  }

  const guide = document.createElement("canvas");
  const user = document.createElement("canvas");
  guide.width = user.width = CANVAS_SIZE;
  guide.height = user.height = CANVAS_SIZE;

  const g = guide.getContext("2d", { willReadFrequently: true });
  const u = user.getContext("2d", { willReadFrequently: true });
  if (!g || !u) {
    return { score: 0, message: "Your browser could not evaluate this drawing." };
  }

  drawGeorgianGlyph(g, character, fontFamily, "#000000");
  u.strokeStyle = "#000000";
  u.lineWidth = 18;
  u.lineCap = "round";
  u.lineJoin = "round";

  drawn.forEach((stroke) => {
    if (stroke.length < 2) return;
    u.beginPath();
    stroke.forEach(([x, y], index) => {
      if (index === 0) u.moveTo(x, y);
      else u.lineTo(x, y);
    });
    u.stroke();
  });

  const glyphPixels = g.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE).data;
  const userPixels = u.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE).data;

  let glyphArea = 0;
  let tracedArea = 0;
  let matchingArea = 0;
  // Sample every other pixel to keep interactions responsive on mobile.
  for (let y = 0; y < CANVAS_SIZE; y += 2) {
    for (let x = 0; x < CANVAS_SIZE; x += 2) {
      const alpha = (y * CANVAS_SIZE + x) * 4 + 3;
      const glyph = glyphPixels[alpha] > 45;
      const trace = userPixels[alpha] > 45;
      if (glyph) glyphArea++;
      if (trace) tracedArea++;
      if (glyph && trace) matchingArea++;
    }
  }

  if (!glyphArea || !tracedArea) {
    return { score: 0, message: "Draw the letter to check its shape." };
  }

  const precision = matchingArea / tracedArea;
  const coverage = matchingArea / glyphArea;
  const match = precision + coverage
    ? (2 * precision * coverage) / (precision + coverage)
    : 0;
  const score = Math.round(Math.max(0, Math.min(100, match * 100)));

  return {
    score,
    message: score >= 78
      ? "Great shape! Your handwriting follows the Georgian letter."
      : score >= 48
        ? "Good attempt. Follow the pink Georgian shape more closely."
        : "Try drawing over the pink Georgian letter from start to finish.",
  };
}
