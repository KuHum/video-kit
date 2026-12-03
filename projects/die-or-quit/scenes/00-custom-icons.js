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

  // elliptical arc, angles in degrees (0 = right, 90 = down)
  const A = (x, y, rx, ry, from, to, c = INK, ww = w) =>
    Pl(Array.from({ length: 13 }, (_, i) => {
      const a = (from + (to - from) * i / 12) * Math.PI / 180;
      return [x + rx * Math.cos(a), y + ry * Math.sin(a)];
    }), c, ww);

  switch (n) {
    case 'lips': return [
      Pl([[-85, -2], [-62, -22], [-42, -34], [-30, -32], [-20, -23]]), // upper lip, left bow
      Pl([[-20, -23], [-10, -32], [2, -34], [22, -22], [45, -2]]),     // upper lip, right bow
      Pl([[-85, -2], [-55, -11], [-20, -7], [15, -11], [45, -2]]),     // top of opening
      Pl([[-85, -2], [-55, 12], [-20, 16], [15, 12], [45, -2]]),       // bottom of opening
      Pl([[-85, -2], [-65, 27], [-38, 43], [-5, 43], [25, 27], [45, -2]]), // lower lip
      A(50, 0, 14, 18, -50, 50, INK, w * .7),
      A(50, 0, 27, 33, -50, 50, INK, w * .7),
      A(50, 0, 40, 48, -48, 48, INK, w * .7)
    ];

    case 'belly': return [
      // a pot-bellied figure, so the belly reads as a body and an idol
      C(0, -86, 15),                                                   // head
      L(0, -71, 0, -62),                                               // neck
      Pl([[-34, -58], [0, -64], [34, -58]]),                           // shoulders
      Pl([[-34, -58], [-58, -44], [-70, -10], [-68, 24], [-52, 52], [-26, 66], [0, 70],
          [26, 66], [52, 52], [68, 24], [70, -10], [58, -44], [34, -58]]), // torso and belly
      Pl([[-34, -56], [-52, -24], [-40, 4], [-8, 10]]),                // left arm on belly
      Pl([[34, -56], [52, -24], [40, 4], [8, 10]]),                    // right arm on belly
      C(0, 28, 6),                                                     // navel
      Pl([[-26, 66], [-34, 95]]),                                      // left leg
      Pl([[26, 66], [34, 95]]),                                        // right leg
      L(-34, 95, -46, 95), L(34, 95, 46, 95)                           // feet
    ];

    case 'sword': return [
      ...poly([[-19, -30], [-14, 52], [0, 95], [14, 52], [19, -30]], INK, w + 1, false), // blade
      L(0, -22, 0, 50, GR, w * .7),                                    // ridge
      ...poly([[-56, -44], [56, -44], [56, -28], [-56, -28]]),         // crossguard
      L(-13, -44, -13, -80),
      L(13, -44, 13, -80),
      L(-13, -53, 13, -58, INK, w * .7),
      L(-13, -63, 13, -68, INK, w * .7),
      L(-13, -73, 13, -78, INK, w * .7),
      C(0, -89, 11, INK, w + 2)                                        // pommel
    ];

    case 'throne': return [
      Pl([[-52, -66], [-30, -86], [0, -94], [30, -86], [52, -66]], INK, w + 1), // arch
      L(-52, -66, -52, 22, INK, w + 1),
      L(52, -66, 52, 22, INK, w + 1),
      Pl([[-34, -58], [0, -74], [34, -58]], INK, w * .7),              // inner arch
      L(-34, -58, -34, 12, INK, w * .7),
      L(34, -58, 34, 12, INK, w * .7),
      ...poly([[-62, 22], [62, 22], [62, 44], [-62, 44]]),             // seat
      ...poly([[-52, -8], [-82, -8], [-82, 22]], INK, w, false),       // left armrest
      ...poly([[52, -8], [82, -8], [82, 22]], INK, w, false),          // right armrest
      L(-82, 22, -62, 22),
      L(62, 22, 82, 22),
      L(-58, 44, -64, 95),
      L(58, 44, 64, 95),
      L(-34, 44, -34, 82, INK, w * .7),
      L(34, 44, 34, 82, INK, w * .7)
    ];

    case 'chains': return [
      A(-62, 0, 27, 32, 22, 338, INK, w + 1),                          // left cuff
      A(62, 0, 27, 32, 202, 518, INK, w + 1),                          // right cuff
      ...poly([[-37, -14], [-29, -14], [-29, 14], [-37, 14]]),         // left clasp
      ...poly([[37, -14], [29, -14], [29, 14], [37, 14]]),             // right clasp
      E(-18, 0, 13, 8, INK, w * .7),
      E(0, 0, 10, 12, INK, w * .7),
      E(18, 0, 13, 8, INK, w * .7)
    ];

    case 'frog': return [
      E(0, 18, 55, 36),
      C(-32, -26, 16, INK, w + 1),
      C(32, -26, 16, INK, w + 1),
      C(-32, -26, 5, INK, w * .7),
      C(32, -26, 5, INK, w * .7),
      Pl([[-34, 10], [-18, 22], [0, 25], [18, 22], [34, 10]]),         // mouth
      Pl([[-48, 6], [-78, 24], [-60, 40], [-76, 56], [-48, 60]]),      // left hind leg
      Pl([[48, 6], [78, 24], [60, 40], [76, 56], [48, 60]]),           // right hind leg
      Pl([[-24, 50], [-30, 66]]),
      ...poly([[-42, 70], [-30, 66], [-20, 72]], INK, w * .7, false),
      Pl([[24, 50], [30, 66]]),
      ...poly([[42, 70], [30, 66], [20, 72]], INK, w * .7, false)
    ];

    case 'gun': return [
      ...poly([[-68, -48], [70, -48], [70, -18], [-68, -18]], INK, w + 1), // slide
      ...poly([[-58, -18], [-75, 50], [-40, 56], [-22, -2], [14, -2], [18, -18]], INK, w, false), // grip and frame
      Pl([[-25, -2], [-22, 18], [-4, 24], [10, 16], [14, -2]]),        // trigger guard
      Pl([[-11, -2], [-12, 7], [-6, 13]], INK, w * .7),                // trigger
      L(76, -42, 76, -24),                                             // muzzle
      L(-52, -42, -52, -25, INK, w * .7),
      L(-42, -42, -42, -25, INK, w * .7),
      L(60, -48, 60, -57, INK, w * .7)                                 // front sight
    ];

    case 'phone': return [
      Pl([[-23, -85], [23, -85]]),
      Pl([[23, -85], [32, -82], [35, -73]]),
      L(35, -73, 35, 73),
      Pl([[35, 73], [32, 82], [23, 85]]),
      L(23, 85, -23, 85),
      Pl([[-23, 85], [-32, 82], [-35, 73]]),
      L(-35, 73, -35, -73),
      Pl([[-35, -73], [-32, -82], [-23, -85]]),
      ...poly([[-25, -62], [25, -62], [25, 56], [-25, 56]], INK, w * .7), // screen
      L(-10, -74, 10, -74, INK, w * .7),                               // speaker
      C(0, 71, 7, INK, w * .7)                                         // home button
    ];

    case 'whisper': return [
      // left head, facing right, mouth open
      Pl([[-72, 54], [-70, 34], [-88, 10], [-90, -22], [-72, -45], [-46, -45], [-30, -28], [-28, -12]]),
      ...poly([[-28, -12], [-18, 2], [-29, 6], [-37, 12], [-28, 19]], INK, w, false),
      Pl([[-28, 19], [-34, 30], [-48, 32], [-48, 54]]),
      C(-45, -14, 3, INK, w * .7),
      // right head, facing left
      Pl([[72, 54], [70, 34], [88, 10], [90, -22], [72, -45], [46, -45], [30, -28], [28, -12]]),
      ...poly([[28, -12], [18, 3], [29, 7], [28, 14]], INK, w, false),
      Pl([[28, 14], [31, 28], [48, 32], [48, 54]]),
      C(44, -14, 3, INK, w * .7),
      // ear and the hand cupped behind it
      A(63, -3, 7, 11, -140, 140, INK, w * .7),
      A(66, 0, 15, 22, -75, 85),
      L(77, -13, 85, -20, INK, w * .7),
      L(81, 1, 91, -1, INK, w * .7),
      L(75, 15, 85, 20, INK, w * .7),
      // sound travelling to the ear
      A(-17, 9, 11, 13, -50, 40, BLUE, w * .7),
      A(-17, 9, 22, 23, -50, 30, BLUE, w * .7)
    ];

    case 'cross-carry': return [
      // upright beam, trailing down behind the walker
      ...poly([[28, -90], [42, -80], [-72, 82], [-86, 72]], INK, w),
      // crossbeam, resting over the shoulder
      ...poly([[-27, -66], [-19, -78], [47, -32], [39, -20]], INK, w),
      C(49, 1, 16, INK, w + 1),                                        // head, bowed forward
      L(22, -18, 36, -9, INK, w + 1),                                  // neck
      L(22, -18, 0, 32, INK, w + 2),                                   // bent torso
      ...poly([[22, -18], [-2, -25], [-12, -64]], INK, w + 1, false),  // arm reaching back to crossbeam
      ...poly([[22, -18], [20, 12], [35, -31]], INK, w + 1, false),    // arm gripping near shoulder
      ...poly([[0, 32], [30, 55], [34, 90]], INK, w + 2, false),       // front leg
      ...poly([[0, 32], [-16, 64], [-45, 88]], INK, w + 2, false),     // rear leg
      L(34, 90, 50, 90),
      L(-45, 88, -37, 94)
    ];

    case 'heart-crack': return [
      Pl([[0, -43], [18, -68], [46, -73], [68, -57], [75, -28], [62, 6], [34, 42], [0, 78],
          [-34, 42], [-62, 6], [-75, -28], [-68, -57], [-46, -73], [-18, -68], [0, -43]], RED, w + 1),
      ...poly([[0, -43], [-15, -17], [12, 5], [-12, 30], [8, 50], [0, 78]], INK, w, false)
    ];

    case 'bishop-mitre': return [
      // tall cleft mitre
      Pl([[-42, 42], [-32, -10], [-10, -88], [0, -72], [10, -88], [32, -10], [42, 42]]),
      Pl([[-42, 42], [-20, 54], [0, 56], [20, 54], [42, 42]]),          // brim
      L(0, -72, 0, 42),                                                 // front seam
      Pl([[-38, 50], [-50, 82], [-44, 96]]),                            // left lappet
      Pl([[38, 50], [50, 82], [44, 96]]),                               // right lappet
      L(0, -30, 0, -8), L(-8, -20, 8, -20)                              // small cross
    ];

    case 'king-throne': return [
      // throne back and seat
      Pl([[-60, -70], [-38, -92], [0, -98], [38, -92], [60, -70]]),
      L(-60, -70, -60, 30), L(60, -70, 60, 30),
      Pl([[-60, 30], [60, 30], [60, 50], [-60, 50]]),
      L(-60, 50, -70, 95), L(60, 50, 70, 95),
      L(-60, -15, -82, -15), L(-82, -15, -82, 30),
      L(60, -15, 82, -15), L(82, -15, 82, 30),
      // seated king
      C(0, -52, 15),
      ...poly([[-18, -70], [-18, -82], [-6, -74], [0, -88], [6, -74], [18, -82], [18, -70]], '#C9A227', w - 1),
      L(-18, -70, 18, -70, '#C9A227', w - 1),
      L(0, -37, 0, 8),
      Pl([[-18, -28], [-38, -12], [-40, 8]]),
      Pl([[18, -28], [38, -12], [40, 8]]),
      Pl([[0, 8], [-22, 26], [-30, 50]]),
      Pl([[0, 8], [22, 26], [30, 50]])
    ];

    case 'cross-red': return [
      L(0, -76, 0, 76, RED, w + 1),
      L(-42, -34, 42, -34, RED, w + 1)
    ];

    case 'crown-gold': return [
      ...poly([[-64, 46], [-64, -18], [-32, 10], [0, -40], [32, 10], [64, -18], [64, 46]], '#C9A227', w),
      L(-64, 46, 64, 46, '#C9A227', w),
      C(-64, -24, 7, '#C9A227', w - 1),
      C(0, -46, 7, '#C9A227', w - 1),
      C(64, -24, 7, '#C9A227', w - 1)
    ];
  }
  return __origIconStrokes(n, cx, cy, s, col);
};
