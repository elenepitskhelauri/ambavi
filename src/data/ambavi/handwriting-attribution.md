# Georgian handwriting chart used in AMBAVI

**Source:** [Mkhedruli.svg](https://commons.wikimedia.org/wiki/File:Mkhedruli.svg)
- Original Georgian handwriting-direction chart by Jaqeli (2013).
- Vectorization by Carnby (2014), contributors include Kwamikagami.
- Wikimedia Commons license: **public domain**.
- The rendered PNG included at `public/images/mkhedruli-stroke-chart.png`
  is sourced from the public [GeoType](https://github.com/alex-ketch/GeoType)
  project, a rendition of the same public-domain Mkhedruli chart.
- The chart shows one handwriting convention. Some individual
  letter directions and stylistic variants are contested; notably,
  Wikimedia Commons file history contains disputes concerning
  the formation of გ, ლ, უ. Neither this reference nor the
  shape-matching challenge establishes a single universal standard.

**Implementation:** The original complete chart is 1500 × 745 pixels;
the current 33-letter Mkhedruli alphabet is in three rows of eleven.
The per-letter reference is a viewport crop of the source diagram,
not algorithmically inferred font-outline arrows. The guided-writing
canvas is unscored. The separate shape challenge scores overlap
against the local Noto Sans Georgian glyph.

Future: replace the published chart with professionally reviewed
handwritten centreline paths if strict pen-direction grading is required.
