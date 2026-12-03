/* 01-more-icons.js — project icons for the second pass.
   Loaded after 00-custom-icons.js, before the scene files. */
var __prevIconStrokes = _iconStrokes;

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
    case 'tv': return [
      ...poly([[-70, -48], [70, -48], [70, 32], [-70, 32]]),
      L(-28, 32, -28, 58), L(28, 32, 28, 58),
      L(-46, 58, 46, 58),
      L(-52, -34, 52, -34, GR, w * .6),
      L(-52, 20, 52, 20, GR, w * .6)
    ];

    case 'sofa': return [
      ...poly([[-78, -18], [-78, -56], [-58, -66], [58, -66], [78, -56], [78, -18]]),
      ...poly([[-84, -18], [84, -18], [84, 28], [-84, 28]]),
      ...poly([[-84, -18], [-96, -8], [-96, 24], [-74, 24], [-74, 0]]),
      ...poly([[84, -18], [96, -8], [96, 24], [74, 24], [74, 0]]),
      L(-68, 28, -74, 62), L(68, 28, 74, 62),
      L(-74, 62, -86, 62), L(74, 62, 86, 62)
    ];

    case 'lion': {
      const mane = [];
      for (let i = 0; i < 14; i++) {
        const a = i / 14 * Math.PI * 2, r1 = 42, r2 = 72;
        mane.push(L(Math.cos(a) * r1, Math.sin(a) * r1 - 2, Math.cos(a) * r2, Math.sin(a) * r2 - 2));
      }
      return [
        ...mane,
        C(0, -2, 38),
        C(-34, -46, 12), C(34, -46, 12),
        C(-14, -8, 4, INK, w * .7), C(14, -8, 4, INK, w * .7),
        L(0, -4, 0, 16),
        Pl([[-12, 24], [0, 30], [12, 24]]),
        Pl([[-30, -20], [-16, -26]]), Pl([[30, -20], [16, -26]])
      ];
    }

    case 'cell': return [
      C(0, 0, 68),
      C(0, 0, 60, GR, w * .7, 1.03),
      C(-8, -4, 22),
      C(-8, -4, 7, GR, w * .7),
      C(18, 20, 5, INK, w * .6), C(-26, 22, 4, INK, w * .6),
      C(24, -24, 4, INK, w * .6), C(-28, -22, 5, INK, w * .6)
    ];

    case 'hand-distance': {
      const hand = __prevIconStrokes('handstop', cx, cy, s, col);
      return hand.concat([
        L(64, -24, 94, -24, GR, w * .7),
        L(64, 0, 94, 0, GR, w * .7),
        L(64, 24, 94, 24, GR, w * .7)
      ]);
    }

    case 'rwanda': return [
      ...poly([[-85, -45], [-45, -58], [0, -45], [45, -58], [85, -45],
               [85, 45], [45, 58], [0, 45], [-45, 58], [-85, 45]]),
      L(-45, -58, -45, 58, GR, w * .7),
      L(45, -58, 45, 58, GR, w * .7),
      C(0, -10, 13, RED, w + 1),
      C(0, -10, 4, RED, w * .7),
      L(0, 3, 0, 28, RED, w + 1)
    ];

    case 'city': return [
      ...poly([[-95, 92], [-95, 12], [-60, 12], [-60, 92]]),
      ...poly([[-52, 92], [-52, -38], [-12, -38], [-12, 92]]),
      ...poly([[-4, 92], [-4, 4], [30, 4], [30, 92]]),
      ...poly([[38, 92], [38, -62], [76, -62], [76, 92]]),
      L(-86, 34, -70, 34, GR, w * .6), L(-86, 54, -70, 54, GR, w * .6),
      L(-42, -10, -22, -10, GR, w * .6), L(-42, 14, -22, 14, GR, w * .6), L(-42, 38, -22, 38, GR, w * .6),
      L(8, 28, 18, 28, GR, w * .6), L(8, 52, 18, 52, GR, w * .6),
      L(48, -38, 64, -38, GR, w * .6), L(48, -14, 64, -14, GR, w * .6), L(48, 10, 64, 10, GR, w * .6),
      L(57, -62, 57, -88)
    ];

    case 'paul-basket': return [
      ...poly([[-48, 18], [48, 18], [36, 82], [-36, 82]]),
      L(-40, 34, 40, 34, GR, w * .6), L(-36, 52, 36, 52, GR, w * .6),
      L(-30, 68, 30, 68, GR, w * .6),
      C(0, -12, 15),
      L(-12, 4, -26, 18), L(12, 4, 26, 18),
      L(-42, 18, -42, -92), L(42, 18, 42, -92),
      L(-58, -92, 58, -92),
      L(-42, -92, -28, -72), L(42, -92, 28, -72)
    ];

    case 'zip-lips': return [
      Pl([[-65, -2], [-42, -22], [-22, -34], [-10, -32], [0, -23]]),
      Pl([[0, -23], [10, -32], [22, -34], [42, -22], [65, -2]]),
      Pl([[-65, -2], [-35, -11], [0, -7], [35, -11], [65, -2]]),
      Pl([[-65, -2], [-35, 12], [0, 16], [35, 12], [65, -2]]),
      Pl([[-65, -2], [-45, 27], [-18, 43], [15, 43], [45, 27], [65, -2]]),
      L(0, -36, 0, 44),
      L(-22, -26, 22, -26, INK, w * .7), L(-22, -16, 22, -16, INK, w * .7),
      L(-22, -6, 22, -6, INK, w * .7), L(-22, 4, 22, 4, INK, w * .7),
      L(-22, 14, 22, 14, INK, w * .7), L(-22, 24, 22, 24, INK, w * .7),
      C(0, 50, 6, INK, w * .7),
      L(0, 44, 0, 56, INK, w * .7)
    ];

    case 'red-line': return [
      Pl([[-94, 0], [-40, 3], [18, -2], [94, 1]], RED, w + 3)
    ];
  }
  return __prevIconStrokes(n, cx, cy, s, col);
};
