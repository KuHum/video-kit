# Kutosi — the mark and its write-on

The logo for every video that shows it. Placed by a scene with the `img` cue
(see `extras` in `docs/TEMPLATES.md`), it is drawn on by the brush over 3.2 s and
then settles onto the exact artwork.

| file | what it is |
|---|---|
| `logo.svg` | the mark itself — the only copy; all projects point here |
| `logo-data.js` | pen paths in writing order, each point carrying the brush half-width measured from the SVG, plus the six original path strings |
| `logo-write.mp4` | 3.2 s reference render at 1920×1080 |
| `preview.html` | scrub it, and toggle "exact fill only" to compare against the still |

The renderer is `engine/logo.js` (`logoDraw(t, cx, cy, scale, {ctx})`,
`logoDuration()`). It is inlined automatically whenever a project sets `"logo"`
and this folder holds a `logo-data.js`; without the data file the kit falls back
to a still image fade, so pointing a project at some other mark still works.

## How the thickness was recovered
The SVG is filled brush letterforms, not lines. Outlines are rasterised at the
viewBox scale (1 px = 1 unit, 2323.5 × 776), a Euclidean distance transform gives
the half-width at every pixel, and the traced centre-line is sampled against it,
so every segment is stroked at the width the brush actually has there. The brush
pass covers 97.1% of the true fill and overruns it by 9.2% (junction lumps, round
terminals); the exact SVG fills in over the last 0.45 s and trims that away, so
the final frame differs from the artwork by 0 pixels.

## Timing
Writing 0 → 2.75 s, settle 2.75 → 3.2 s. Strokes overlap by 60 ms and ease; the
very first one starts a little slower, like a pen landing. The i-dot is written
last, on purpose — it is the gesture that reads as handwriting.

## Regenerating
If the mark changes, the data has to be rebuilt (raster → distance transform →
sample widths → bake). That was a one-off Python run, not yet a tool in the kit;
the renderer and everything else stay as they are.
