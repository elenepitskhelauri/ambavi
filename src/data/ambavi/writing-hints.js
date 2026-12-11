/**
 * Historical research note:
 * Georgian Mkhedruli handwriting does not follow one universal start direction.
 * R. Filia's Georgian handwriting research describes a bottom-up variation for ა
 * and discusses alternative starts; other letters have distinct trajectories.
 * Source: https://old.atsu.ge/images/pdf/disertaciebi/R.FiliasDisertacia.pdf
 *
 * These coordinates are an APPROXIMATE teaching overlay on the app's typeset
 * glyph, not the verified centreline of a handwritten exemplar.
 *
 * Do NOT infer arrows for other letters from the printed font silhouette.
 * Those require per-letter pedagogical review and preferably a handwritten
 * vector model. Avoid teaching a fabricated universal stroke order.
 */
export const WRITING_HINTS = {
  // A documented bottom-up method: start near the lower portion and rise.
  "ა": [{ start: [0.35, 0.91], toward: [0.22, 0.74] }],
};
