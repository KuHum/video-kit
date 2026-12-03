# One prompt — line-art faces for the real people

Copy everything below the line into the vision/code AI. Attach these files:

- `hitler.png`
- `Idi_Amin_Caricature.svg`
- `john-bunyan.webp` — this is the portrait labelled **John Bunyan**, not Bonhoeffer
- a photo of **Bonhoeffer**, if you have one
- a photo of **Kazimba Mugalu**, if you have one

If you do not have the last two, the prompt tells the AI how to draw a clearly
generic stand-in rather than inventing a likeness.

---

You are converting reference portraits into hand-inked **line-art face icons** for
a 1920×1080 stick-figure video. The video is drawn on warm paper with black ink;
the faces must look like they belong in that same hand-drawn world. You are not
making a poster, a photorealistic illustration, or a cruel caricature. You are
making a small, readable portrait medallion that still looks like the person.

## What to produce

Five SVG files:

| File | Person | Reference |
|---|---|---|
| `face-bonhoeffer.svg` | Dietrich Bonhoeffer | photo if attached, otherwise the description below |
| `face-hitler.svg` | Adolf Hitler | `hitler.png` |
| `face-amin.svg` | Idi Amin | `Idi_Amin_Caricature.svg` |
| `face-kazimba.svg` | Archbishop Kazimba Mugalu | photo if attached, otherwise the description below |
| `face-bunyan.svg` | John Bunyan (optional) | `john-bunyan.webp` |

One file per person. If you can, also return a `preview.png` contact sheet showing
all the faces at 200 px on `#F4EFE4` paper, so the style can be checked at a glance.

## Format

- `viewBox="0 0 512 512"`, `width="512"`, `height="512"`.
- Transparent background. No paper rectangle, no white box, no border other than
  the optional portrait frame.
- One ink colour: `#1E1E1E`. No other colours, no gradients, no filters.
- `fill="none"` for the drawing. You may use a small solid black fill for the
  darkest hair mass only if the line version would otherwise disappear; keep it
  minimal. No grey, no halftone, no cross-hatching, no shading.
- Stroke width 7–9 units at 512; round caps and joins. Bold enough to read at
  160 px.
- 20–50 paths per face. Simplify; do not trace every wrinkle.
- Head-and-shoulders bust, centred, inside a simple oval or circular frame with
  about 36 px of margin. The frame should be a single clean ink line, not ornate.
- No text, no name, no signature, no watermark, no drop shadow, no background
  scenery, no body below the shoulders.
- Pure vector paths only. No `<image>`, no embedded raster, no external fonts.

## Style

- Hand-inked, calm, literal. The kit draws with simple confident lines and almost
  no shading.
- Recognisable at a glance from the reference: hairline, glasses, beard, nose,
  mouth, collar. Simplify features; do not exaggerate ethnicity or disability.
- Respectful. No cruelty, no grotesque distortion, no blood, no weapons.
- **No hate symbols.** Hitler must have no swastika, no Nazi armband, no salute,
  no uniform insignia — just the face and a plain collar. Amin must have no
  weapons, no medals and no violence — just the face and a plain collar.
- No text or labels in the SVG; the video adds the name underneath.

## The people

### Bonhoeffer
German pastor and theologian of the 1930s–40s. Short dark hair, strong jaw,
round wire glasses, plain clerical collar. Serious, clear-eyed expression. If a
photo is attached, follow it; if not, use this description and keep the result
generic rather than inventing a precise likeness.

### Hitler
Use `hitler.png`. The recognisable features are the side-parted dark hair, the
small square moustache, the narrow eyes and the plain collar. Keep it a face
portrait, not a propaganda image. No uniform, no armband, no swastika, no salute.

### Idi Amin
Use `Idi_Amin_Caricature.svg`. Simplify the caricature into a calm line bust:
broad face, moustache, close-cropped hair, strong jaw, plain military-style
collar. No medals, no weapons, no violence, no exaggerated racial features.

### Kazimba Mugalu
Anglican archbishop. If a photo is attached, follow it. If not, draw a respectful
generic African Anglican archbishop: a bishop's mitre, glasses, short beard,
clerical collar. The video already labels him; the face should read as a
dignified church leader, not a cartoon villain.

### Bunyan (optional)
Use `john-bunyan.webp`. Long wavy hair, moustache, 17th-century collar. Simplify
the engraved portrait into clean ink lines. This one is optional; the video can
use a stickman with chains instead.

## Output rules

1. Return one code block per SVG, with the filename directly above it, or a ZIP
   containing the five files and the preview.
2. No explanation, no commentary, no extra files.
3. The SVGs must render correctly on their own in a browser at 200 px and at
   512 px.
4. If a reference is missing and you cannot see the person, say so in one line
   and use the generic description; do not invent a precise likeness.
5. Do not add names, captions, borders with text, or background paper.

Now produce the files.
