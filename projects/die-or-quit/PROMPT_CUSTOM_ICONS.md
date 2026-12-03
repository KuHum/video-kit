# One prompt — generate the missing ink icons

Copy everything below the line into your code AI (Claude, GPT, Gemini, etc.).
Do not give it the rest of the repo. It must return **one JavaScript file**.

---

You are adding ten required hand-inked icons (plus one optional) to an existing
stick-figure video engine. The engine already draws the figures, paper,
lettering, timing and everything else. You are writing **one file only**,
`00-custom-icons.js`, that registers the icons the project is missing. Save it as
`projects/die-or-quit/scenes/00-custom-icons.js`. Do not write scenes, HTML,
CSS, SVG, React, or a demo. Do not use any library. Do not edit any existing
engine file.

## The engine contract

Icons are drawn on a 1920×1080 canvas. Each icon is a small ink drawing inside a
conceptual box of **±100 units**, centred on `(cx, cy)` and scaled by `s/100`.
The engine calls:

```js
drawIcon(name, cx, cy, s, progress, {col})
```

and caches the stroke list. Your file runs after the engine’s `icons.js` and
before the scene files, so it can wrap the existing `_iconStrokes` function:

```js
/* 00-custom-icons.js — extra ink icons for the Die or Quit project.
   Loaded after engine/icons.js and before the scene files. */
var __origIconStrokes = _iconStrokes;

_iconStrokes = function (n, cx, cy, s, col) {
  const k = s / 100;
  const w = Math.max(4, 6.5 * k);

  const L = (x1, y1, x2, y2, c = INK, ww = w) =>
    lnS(cx + x1 * k, cy + y1 * k, cx + x2 * k, cy + y2 * k, c, ww, 7 + Math.abs(x1 + y2) | 0);

  const C = (x, y, r, c = INK, ww = w, t = 1.07) =>
    circS(cx + x * k, cy + y * k, r * k, 3 + (x * 3 + y) | 0, c, ww, t);

  const E = (x, y, rx, ry, c = INK, ww = w) =>
    ellS(cx + x * k, cy + y * k, rx * k, ry * k, 3 + (x + y) | 0, c, ww);

  const Pl = (pts, c = INK, ww = w, sd = 5) =>
    mkStroke(pts.map(p => [cx + p[0] * k, cy + p[1] * k]), ww, c, sd);

  const poly = (pts, c = INK, ww = w, closed = true) =>
    pts.map((p, i) => {
      const q = pts[(i + 1) % pts.length];
      if (!closed && i === pts.length - 1) return null;
      return L(p[0], p[1], q[0], q[1], c, ww);
    }).filter(Boolean);

  switch (n) {
    // ── your cases go here ───────────────────────────────────────────────

  }
  return __origIconStrokes(n, cx, cy, s, col);
};
```

The existing engine already provides these globals; assume they exist:

- `INK = '#1E1E1E'` (ink black)
- `RED = '#C8452E'` (danger / wrong)
- `BLUE = '#2F5D8A'` (right / settled)
- `GR = '#6B6B6B'` (soft graphite)
- `PAPER = '#F4EFE4'` (warm paper; do not paint backgrounds)
- `lnS(x1,y1,x2,y2,col,w,seed)` → one straight ink stroke
- `circS(cx,cy,r,seed,col,w,turns,a0)` → one hand-drawn circle
- `ellS(cx,cy,rx,ry,seed,col,w)` → one ellipse
- `mkStroke(points,w,col,seed,amp)` → one smooth stroke through points
- `mkGroup(strokes)` → a group

Every `case` must **return an array of stroke objects** made with `L`, `C`, `E`,
`Pl` or `poly`. Do not draw with `ctx`, `fill`, `stroke`, `beginPath`,
`drawImage`, `Math.random`, `Date`, or `NOW`. The icons must be deterministic.

## The house style

Look at how small the existing icons are. This is the whole `cross`:

```js
case'cross':return[L(0,-76,0,76),L(-42,-34,42,-34)];
```

This is the whole `crown`:

```js
case'crown':return[...poly([[-64,46],[-64,-18],[-32,10],[0,-40],[32,10],[64,-18],[64,46]]),L(-64,46,64,46),C(-64,-24,7),C(0,-46,7),C(64,-24,7)];
```

That is the economy to match: **bold simple outlines, 2–5 strokes per shape, a
few details**. These icons are seen at 80–240 px on a 1920×1080 frame, so clarity
beats detail. Use `w` for main outlines, `w * .7` for small details, `w + 1` or
`w + 2` only when a line must dominate. Keep every stroke inside about ±95.
Use ink for structure. Use `RED` or `BLUE` only as a small accent if it helps
the meaning; do not fill large areas. No text, no letters, no numbers.

## The ten icons

Names must match exactly (the scene code calls these strings).

### 1. `lips`
A pair of human lips, front view, as if talking. Centred, about 150 wide and
80 tall. Draw:
- the upper lip with a cupid’s bow (two small arcs meeting in the middle),
- the lower lip as one broad curve,
- a short open gap between them (a second line, or a small dark ellipse) so the
  mouth reads as **open / speaking**,
- two or three short sound arcs to the right of the mouth, like speech waves.
No face, no teeth, no tongue. It should read at 100–140 px.

### 2. `belly`
A large bare belly, front view, centred. About 140 wide and 160 tall. Draw:
- a big rounded belly outline (use `E` or a `Pl` loop),
- a small navel circle near the centre,
- a waistband / belt line across the top,
- two short side lines going up to the waist so it reads as a torso, not a ball.
No head, arms or legs. It is the idol in “the preacher serves his belly” and
“their god was their belly”. It should read at 120–200 px.

### 3. `sword`
A simple sword, point down, vertical. About 80 wide and 190 tall. Draw:
- a long tapered blade (two lines meeting at the point),
- a crossguard,
- a grip with three or four short cross-lines,
- a round pommel.
No hand. It is the “other side bears a sword” image. It should read at 90–140 px.

### 4. `throne`
An empty high-backed throne, front view. About 170 wide and 190 tall, base at
`y = 95`. Draw:
- a tall back with a slightly arched top,
- a seat,
- two armrests,
- four short legs (or two side panels).
No king, no crown, no text. A separate figure and crown will be placed on it.
It should read at 200–260 px.

### 5. `chains`
Two handcuffs joined by a short chain. About 170 wide and 70 tall. Draw:
- two wrist cuffs (two circles, each with a small gap or clasp),
- three oval chain links between them.
No hands, no arms. It will be laid over a figure’s wrists. It should read at
70–100 px.

### 6. `frog`
A simple frog, front view. About 160 wide and 120 tall. Draw:
- a rounded body,
- two bulging eyes on top (circles with pupils),
- a wide mouth line,
- two folded hind legs at the sides,
- two small front feet.
No pond, no pot, no water. It will sit beside a boiling-water card. It should
read at 80–120 px.

### 7. `gun`
A simple handgun (pistol), pointing right. About 150 wide and 110 tall. Draw:
- the slide / barrel as a long horizontal shape,
- the grip angled down and back,
- a trigger guard arc,
- a short muzzle line.
No hand, no bullet, no smoke. It will be held by the General and by Idi Amin.
It should read at 50–80 px.

### 8. `phone`
A smartphone, upright, front view. About 70 wide and 170 tall. Draw:
- a rounded rectangle body,
- an inset screen rectangle,
- a speaker slit at the top,
- a small home-button circle at the bottom.
No apps, no text, no logo. It will be held in the General’s other hand. It
should read at 50–70 px.

### 9. `whisper`
Two heads in profile, very close, facing each other. About 180 wide and 110
tall. Draw:
- the left head in profile, mouth slightly open,
- the right head in profile, turned toward the left,
- one hand cupped near the right head’s ear (a small arc / three short lines),
- two short sound arcs travelling from the left mouth to the right ear.
No bodies, no speech bubble. It is “does he keep preaching … or learn to
whisper?” It should read at 80–120 px.

### 10. `cross-carry`
A stick figure walking left-to-right, carrying a large cross on his back. About
200 wide and 190 tall. Draw:
- a round head, a straight torso, two arms and two legs in a walking stride
  (the engine’s stick-figure language, but drawn as an icon),
- a large cross behind/over one shoulder: a long upright beam and a crossbeam,
  clearly resting on the shoulder,
- one arm reaching up/back to hold the crossbeam.
The cross must not float; it must look carried. This is the main image for
Tozer’s Roman cross. It should read at 160–240 px.

### 11. `heart-crack` (optional but wanted)
A heart outline with a jagged crack down the middle. About 150 wide and 160
tall. Draw the heart in one continuous loop and a zig-zag crack from top to
bottom. It is Bunyan’s “break my heart to pieces”. Use `RED` for the heart if
you like; otherwise ink. It should read at 80–120 px.

## Output rules

1. Return **one JavaScript file** in one code block. No explanation before or
   after, no markdown prose.
2. The file must start with `var __origIconStrokes = _iconStrokes;`, then assign
   the wrapper, then the `switch`, then the fallback `return __origIconStrokes(...)`.
3. Do not define `INK`, `RED`, `BLUE`, `GR`, `PAPER`, `lnS`, `circS`, `ellS`,
   `mkStroke`, `mkGroup` or `_iconStrokes` again. They exist.
4. Do not add a `SCENES.push(...)`, a `drawIcon` override, or any scene code.
5. Keep every case independent; no shared mutable state.
6. Finish with a `node --check 00-custom-icons.js` pass. If you cannot run it,
   at least check the brackets and the `switch` cases by eye.
7. If an icon is hard, still provide a simple line version. **Do not omit a
   case** — a missing icon renders as nothing in the video.

## Reference example (use this exact style)

```js
case 'frog': return [
  E(0, 18, 55, 36),                    // body
  C(-32, -26, 16, INK, w + 1),         // left eye bump
  C(32, -26, 16, INK, w + 1),          // right eye bump
  C(-32, -26, 5, INK, w * .7),         // left pupil
  C(32, -26, 5, INK, w * .7),          // right pupil
  Pl([[-50, 28], [-72, 52], [-48, 60]]), // left folded leg
  Pl([[50, 28], [72, 52], [48, 60]]),    // right folded leg
  Pl([[-28, 44], [-40, 70]]),            // left front foot
  Pl([[28, 44], [40, 70]])               // right front foot
];
```

Now write the file.
