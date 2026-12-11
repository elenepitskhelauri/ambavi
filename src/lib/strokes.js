/** Geometry helpers for the stroke tracker. All coordinates are in a 0–100 box. */

export function dist(a, b) {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}

export function pointSegDist(p, a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const l2 = dx * dx + dy * dy;
  if (!l2) return dist(p, a);
  let t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
}

export function polyDist(p, poly) {
  if (!poly || !poly.length) return Infinity;
  if (poly.length === 1) return dist(p, poly[0]);
  let min = Infinity;
  for (let i = 0; i < poly.length - 1; i += 1) min = Math.min(min, pointSegDist(p, poly[i], poly[i + 1]));
  return min;
}

export function resample(poly, step = 2) {
  if (!poly || poly.length < 2) return poly || [];
  const out = [poly[0]];
  let acc = 0;
  for (let i = 1; i < poly.length; i += 1) {
    const a = poly[i - 1];
    const b = poly[i];
    const d = dist(a, b);
    if (acc + d >= step) {
      const t = (step - acc) / d;
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      acc = 0;
    } else {
      acc += d;
    }
  }
  out.push(poly[poly.length - 1]);
  return out;
}

function direction(poly, span = 0.25) {
  if (!poly || poly.length < 2) return [0, 0];
  const n = Math.max(1, Math.floor(poly.length * span));
  const a = poly[0];
  const b = poly[Math.min(poly.length - 1, n)];
  const v = [b[0] - a[0], b[1] - a[1]];
  const len = Math.hypot(v[0], v[1]) || 1;
  return [v[0] / len, v[1] / len];
}

/**
 * Rule-based comparison of a learner's drawing against the reference strokes.
 * It checks start point, direction, shape, coverage and stroke count — a teaching
 * aid, not handwriting recognition.
 */
export function evaluateStrokes(reference, drawn) {
  const ref = reference.map((s) => resample(s, 2));
  const user = drawn.map((s) => resample(s, 2)).filter((s) => s.length > 1);

  if (!user.length) {
    return { score: 0, verdict: "empty", message: "Draw the letter on the canvas first.", details: {} };
  }

  const countScore = Math.max(0, 1 - Math.abs(user.length - ref.length) / Math.max(ref.length, 1));

  let startSum = 0;
  let dirSum = 0;
  let shapeSum = 0;
  let coverSum = 0;
  const notes = [];

  ref.forEach((r, i) => {
    const target = user[Math.min(i, user.length - 1)];
    const startD = dist(r[0], target[0]);
    startSum += Math.max(0, 1 - startD / 45);

    const rd = direction(r);
    const ud = direction(target);
    dirSum += Math.max(0, (rd[0] * ud[0] + rd[1] * ud[1] + 1) / 2);

    const meanDist = user.reduce((acc, s) => Math.min(acc, polyDist(s[0], r)), Infinity);
    shapeSum += Math.max(0, 1 - meanDist / 20);

    const covered = r.filter((p) => user.some((s) => polyDist(p, s) < 9)).length / Math.max(1, r.length);
    coverSum += covered;

    if (startD > 22) notes.push("start");
    else if (rd[0] * ud[0] + rd[1] * ud[1] < 0.35) notes.push("direction");
    else if (covered < 0.55) notes.push("shape");
  });

  const n = ref.length;
  const score = Math.round(
    (countScore * 20 + (startSum / n) * 25 + (dirSum / n) * 25 + (shapeSum / n) * 15 + (coverSum / n) * 15),
  );

  const top = notes[0];
  let message;
  if (score >= 85) message = "Excellent! Start point, direction and shape all match the model.";
  else if (top === "start") message = "Your shape is close, but start this stroke from the marked green point.";
  else if (top === "direction") message = "Right shape — follow the arrow. This stroke is drawn the other way round.";
  else if (top === "shape") message = "Good start and direction. Now follow the whole guide, not just part of it.";
  else if (user.length < ref.length) message = `This letter has ${ref.length} strokes — you drew ${user.length}.`;
  else if (user.length > ref.length) message = `Try to lift the pen: this letter is drawn in ${ref.length} stroke${ref.length > 1 ? "s" : ""}.`;
  else message = "Close. Replay the demonstration and trace it once more.";

  return {
    score,
    verdict: score >= 85 ? "great" : score >= 60 ? "close" : "retry",
    message,
    details: {
      strokes: `${user.length}/${ref.length}`,
      start: Math.round((startSum / n) * 100),
      direction: Math.round((dirSum / n) * 100),
      shape: Math.round((shapeSum / n) * 100),
      coverage: Math.round((coverSum / n) * 100),
    },
  };
}

export function pathFromPoints(points) {
  if (!points || !points.length) return "";
  if (points.length === 1) return `M${points[0][0]},${points[0][1]} l0.1,0.1`;
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const mx = (points[i][0] + points[i + 1][0]) / 2;
    const my = (points[i][1] + points[i + 1][1]) / 2;
    d += ` Q${points[i][0]},${points[i][1]} ${mx},${my}`;
  }
  const last = points[points.length - 1];
  d += ` L${last[0]},${last[1]}`;
  return d;
}