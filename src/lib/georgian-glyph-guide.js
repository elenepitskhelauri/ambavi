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

/**
 * Integrate letter-specific starting points with the typeset Mkhedruli glyph.
 * The ink snap keeps numbered dots and arrows aligned with the visible
 * letter even when the font changes its dimensions or has a descender.
 */
export function drawLetterStartGuides(ctx, character, fontFamily, hints) {
  if (!Array.isArray(hints) || hints.length === 0) return;

  const maskCanvas = document.createElement("canvas");
  maskCanvas.width = maskCanvas.height = CANVAS_SIZE;
  const maskCtx = maskCanvas.getContext("2d", { willReadFrequently: true });
  if (!maskCtx) return;
  const bounds = drawGeorgianGlyph(maskCtx, character, fontFamily, "#111111");
  const pixels = maskCtx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE).data;

  function nearestInk(point) {
    const targetX = bounds.x + bounds.w * point[0];
    const targetY = bounds.y + bounds.h * point[1];
    const centreX = Math.max(0, Math.min(CANVAS_SIZE - 1, Math.round(targetX)));
    const centreY = Math.max(0, Math.min(CANVAS_SIZE - 1, Math.round(targetY)));
    let bestX = centreX;
    let bestY = centreY;
    let bestDistance = Infinity;

    // A small local search makes the dot sit on the real glyph rather
    // than arbitrarily on the old prototype coordinate path.
    const radius = Math.max(26, Math.min(85, Math.round(Math.max(bounds.w, bounds.h) * 0.30)));
    for (let y = Math.max(0, centreY - radius); y <= Math.min(CANVAS_SIZE - 1, centreY + radius); y += 2) {
      for (let x = Math.max(0, centreX - radius); x <= Math.min(CANVAS_SIZE - 1, centreX + radius); x += 2) {
        if (pixels[(y * CANVAS_SIZE + x) * 4 + 3] < 60) continue;
        const distance = (x - targetX) ** 2 + (y - targetY) ** 2;
        if (distance < bestDistance) {
          bestX = x;
          bestY = y;
          bestDistance = distance;
        }
      }
    }
    return [bestX, bestY];
  }

  hints.forEach(([sx, sy, tx, ty], index) => {
    const start = nearestInk([sx, sy]);
    const toward = nearestInk([tx, ty]);

    // If the target is indistinguishable after snapping, use the
    // intended movement direction to keep a short arrow visible.
    let dx = toward[0] - start[0];
    let dy = toward[1] - start[1];
    let distance = Math.hypot(dx, dy);
    if (distance < 12) {
      dx = (tx - sx) * bounds.w;
      dy = (ty - sy) * bounds.h;
      distance = Math.hypot(dx, dy);
    }
    if (distance < 1) return;
    const ux = dx / distance, uy = dy / distance;
    const endX = start[0] + ux * Math.min(48, Math.max(26, distance));
    const endY = start[1] + uy * Math.min(48, Math.max(26, distance));
    const angle = Math.atan2(uy, ux);

    ctx.save();
    ctx.strokeStyle = "#D9242B";
    ctx.fillStyle = "#D9242B";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(start[0] + ux * 11, start[1] + uy * 11);
    ctx.lineTo(endX, endY);
    ctx.stroke();

    const arrowHead = 9;
    ctx.beginPath();
    ctx.moveTo(endX, endY);
    ctx.lineTo(endX - Math.cos(angle - Math.PI / 6) * arrowHead,
               endY - Math.sin(angle - Math.PI / 6) * arrowHead);
    ctx.lineTo(endX - Math.cos(angle + Math.PI / 6) * arrowHead,
               endY - Math.sin(angle + Math.PI / 6) * arrowHead);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.fillStyle = "#15803D";
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2.5;
    ctx.arc(start[0], start[1], 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(index + 1), start[0], start[1] + 0.5);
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
