// Geometry for the About section's "cumin leaf" image shape: a leaf silhouette
// split into three flowing bands by two tapered S-shaped cuts, with thin
// slivers floating around it. Everything is traced as smooth curves through the
// points below (in a 680 x 785 box) and turned into a CSS mask, so it works
// with any photo chosen in the admin panel and on any background colour.

type Pt = [number, number];

/** Smooth Catmull-Rom curve through the points, returned as a dense list of points. */
function smooth(pts: Pt[], closed: boolean, seg = 12): Pt[] {
  const n = pts.length;
  const get = (i: number) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  const out: Pt[] = [];
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    for (let k = 0; k < seg; k++) {
      const t = k / seg, t2 = t * t, t3 = t2 * t;
      const c = (j: 0 | 1) =>
        0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3);
      out.push([c(0), c(1)]);
    }
  }
  if (!closed) out.push(pts[n - 1]);
  return out;
}

const r = (v: number) => Math.round(v * 10) / 10;
const toPath = (pts: Pt[]) => "M" + pts.map((p) => `${r(p[0])},${r(p[1])}`).join(" L") + " Z";

/** A tapered sliver around a centre line, widest at `peak` (0-1 along its length). */
function sliver(center: Pt[], maxHalf: number, peak = 0.5, pow = 0.8) {
  const c = smooth(center, false, 16);
  const n = c.length;
  const left: Pt[] = [], right: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = c[Math.max(0, i - 1)], b = c[Math.min(n - 1, i + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len;
    const t = i / (n - 1);
    const u = t < peak ? (t / peak) * 0.5 : 0.5 + ((t - peak) / (1 - peak)) * 0.5;
    const w = maxHalf * Math.pow(Math.sin(Math.PI * u), pow);
    left.push([c[i][0] + nx * w, c[i][1] + ny * w]);
    right.push([c[i][0] - nx * w, c[i][1] - ny * w]);
  }
  return toPath([...left, ...right.reverse()]);
}

const VIEWBOX = "165 10 680 785";

const LEAF = toPath(smooth([
  [228, 782], [200, 700], [187, 590], [190, 470], [215, 370], [262, 290], [330, 225], [420, 170], [520, 130],
  [620, 102], [710, 70], [780, 38], [828, 24], [818, 60], [806, 130], [801, 220], [797, 310], [780, 390],
  [745, 460], [690, 525], [610, 590], [520, 650], [420, 705], [330, 748], [262, 775],
], true, 10));

// White S-shaped cuts running from the lower left up to the leaf tip
const CUTS = [
  sliver([[196, 585], [250, 500], [320, 440], [420, 385], [530, 340], [630, 280], [710, 200], [765, 115], [812, 30]], 11, 0.4, 0.7),
  sliver([[236, 782], [248, 690], [278, 600], [340, 540], [430, 505], [530, 480], [620, 440], [690, 360], [738, 255], [768, 150], [800, 45]], 10, 0.55, 0.7),
];

// Loose slivers outside the leaf (left, bottom, right)
const SLIVERS = [
  sliver([[183, 358], [215, 290], [262, 230], [330, 185], [432, 148]], 10, 0.45, 0.9),
  sliver([[358, 748], [420, 728], [490, 705], [556, 682]], 7, 0.5, 0.9),
  sliver([[735, 565], [768, 520], [795, 480], [808, 448]], 6, 0.5, 0.9),
];

const svg =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEWBOX}" preserveAspectRatio="none">` +
  `<defs><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000">` +
  `<path d="${LEAF}" fill="white"/>${CUTS.map((d) => `<path d="${d}" fill="black"/>`).join("")}</mask></defs>` +
  `<rect x="0" y="0" width="1000" height="1000" fill="black" mask="url(#m)"/>` +
  SLIVERS.map((d) => `<path d="${d}" fill="black"/>`).join("") +
  `</svg>`;

/** CSS mask-image value for the cumin leaf shape (box aspect ratio 680 / 785). */
export const LEAF_MASK = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
