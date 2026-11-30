/* logo.js - stateless "Kutosi" write-on for the Ink Explainer Kit.
 *
 * Load order:  logo-data.js  ->  logo.js   (no dependency on core.js)
 * Exposes:     logoDraw(t, cx, cy, scale, opt)   logoDuration()
 *
 * The mark is drawn as a BRUSH, not a pen: every pen path carries its own
 * half-width (sampled from the distance transform of the real SVG), so each
 * segment is laid down at the thickness the brush actually has there. The
 * untouched SVG fills are then settled on top over the last 0.45 s, so the
 * final frame is pixel-exact however the brush approximation drifted.
 */
(function () {
var INK = '#1E1E1E', PAPER = '#F4EFE4';
var WS = 1.0;            // global brush width multiplier
var SETTLE = 0.45;       // seconds of exact-fill settle at the end
var _paths = null, _pen = null;

function _ease(u) { return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }

function _build() {
  var L = window.LOGO, i, s, dx, dy, cum;
  _paths = L.paths.map(function (p) { var P = new Path2D(p.d); P._eo = !!p.eo; return P; });
  _pen = L.strokes.map(function (s) {
    cum = [0];
    for (i = 1; i < s.d.length; i++) {
      dx = s.d[i][0] - s.d[i - 1][0]; dy = s.d[i][1] - s.d[i - 1][1];
      cum.push(cum[i - 1] + Math.hypot(dx, dy));
    }
    return { d: s.d, w: s.w, cum: cum, L: cum[cum.length - 1], t0: s.t0, t1: s.t1 };
  });
}

/* Lay the brush down along one path up to fraction p of its length. */
function _stroke(c, S, p) {
  var target = S.L * p, i, a, b, u, span, w;
  c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = INK;
  for (i = 1; i < S.d.length; i++) {
    if (S.cum[i - 1] >= target) break;
    span = S.cum[i] - S.cum[i - 1];
    u = span > 0 ? Math.min(1, (target - S.cum[i - 1]) / span) : 1;
    a = S.d[i - 1]; b = S.d[i];
    w = S.w[i - 1] + (S.w[i] - S.w[i - 1]) * u;
    c.beginPath();
    c.moveTo(a[0], a[1]);
    c.lineTo(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u);
    c.lineWidth = Math.max(1.2, 2 * w * WS);
    c.stroke();
  }
}

function logoDuration() { return window.LOGO.duration; }

function logoDraw(t, cx, cy, scale, opt) {
  opt = opt || {};
  var c = opt.ctx || (typeof ctx !== 'undefined' && ctx) || null;
  if (!c) return;
  var L = window.LOGO, i, s, u, p, f, k;
  if (!_pen) _build();

  if (opt.paper) {
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
    c.fillStyle = PAPER; c.fillRect(0, 0, c.canvas.width, c.canvas.height);
    c.restore();
  }
  c.save();
  c.translate(cx, cy); c.scale(scale, scale); c.translate(-L.box.w / 2, -L.box.h / 2);

  f = Math.max(0, Math.min(1, (t - (L.duration - SETTLE)) / SETTLE));
  if (f < 1) {
  c.globalAlpha = 1 - _ease(f);          // the exact fill takes over; the brush trims away
  for (i = 0; i < _pen.length; i++) {
    s = _pen[i];
    if (t <= s.t0) continue;
    u = Math.min(1, (t - s.t0) / Math.max(1e-6, s.t1 - s.t0));
    if (i === 0) u = Math.pow(u, 1.35);          // the pen landing is a little slower
    p = _ease(u);
    if (p > 0) _stroke(c, s, p);
  }
  }
  c.globalAlpha = 1;
  if (f > 0) {
    c.globalAlpha = _ease(f); c.fillStyle = INK;
    c.save(); c.translate(-L.origin.x, -L.origin.y);
    for (k = 0; k < _paths.length; k++) c.fill(_paths[k], _paths[k]._eo ? 'evenodd' : 'nonzero');
    c.restore();
    c.globalAlpha = 1;
  }
  c.restore();
}

window.logoDraw = logoDraw;
window.logoDuration = logoDuration;
})();
