// ふじの山, frame 29, right page, second row, second cell from the right.
import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { arcTo, carve, pieceEnd, pieceStart, reversedRun, seg, toPath, vadd, vsub, vunit } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

// Crop pixels: the summit's axis is at x = 178, and the middle of the drawing stands on the page's centre.
const K = 0.536;
const AXIS = 178;
const at = ([x, y]: V): V => [x - 182.5, 155.5 - y];

/** A pen line through measured points: each is reached by the one arc, or the straight line, that leaves the last point along the pen's heading. */
const penLine = (start: V, heading: V, points: V[]): Piece[] => {
  let p = at(start);
  let t: V = [heading[0], -heading[1]];

  return points.map((point) => {
    const q = at(point);
    const d = vsub(q, p);
    const u = vunit(d);
    const off = d[1] * t[0] - d[0] * t[1];
    const r = Math.abs(off) < 1e-9 ? 0 : (d[0] * d[0] + d[1] * d[1]) / (2 * off);
    const piece = r === 0 ? seg(p, q) : arcTo({ c: [p[0] - t[1] * r, p[1] + t[0] * r], r: Math.abs(r) }, p, q, r > 0);
    const along = t[0] * u[0] + t[1] * u[1];
    t = [2 * along * u[0] - t[0], 2 * along * u[1] - t[1]];
    p = q;

    return piece;
  });
};

const beside = (p: Piece, d: number): Piece => {
  if (p.t === "A") return { ...p, r: p.r + (p.a1 > p.a0 ? -d : d) };
  const u = vunit(vsub(p.b, p.a));
  const n: V = [-u[1] * d, u[0] * d];

  return seg(vadd(p.a, n), vadd(p.b, n));
};

/** The pen line inked `w` wide, its ends cut square. */
const inked = (line: Piece[], w: number): Region => {
  const left = line.map((p) => beside(p, w / 2));
  const right = reversedRun(line.map((p) => beside(p, -w / 2)));

  return [...left, seg(pieceEnd(left[left.length - 1]), pieceStart(right[0])), ...right, seg(pieceEnd(right[right.length - 1]), pieceStart(left[0]))];
};

export function fujiNoYamaBuild(c: Builder): void {
  c.precision(3);

  // The middle peak: a half circle over two upright sides that splay at the foot, the same on both sides.
  const peak = (s: number): Piece[] => penLine([AXIS, 37], [s, 0], [[AXIS + 21 * s, 58], [AXIS + 21 * s, 100], [AXIS + 34.5 * s, 145]]);
  // A shoulder leaves the peak's side level, rounds over and runs down the slope; the two are the same down to y = 110.
  const slope = (s: number, down: V[]): Piece[] => penLine([AXIS + 21 * s, 57], [s, 0], [[AXIS + 31.5 * s, 57], [AXIS + 53 * s, 75], [AXIS + 60 * s, 110], ...down]);
  // A wisp of mist: a level line from its open end to a rolled hook, which runs back down onto the next line.
  const wisp = (end: number, level: number, hook: number, next: number): Piece[] => {
    const r = 9;
    const roll = r * Math.SQRT1_2;

    return penLine([end, level], [-1, 0], [[hook, level], [hook - roll, level + r + roll], [hook - roll + (next - level - r - roll), next]]);
  };
  // The lowest wisp runs on as the foot of the mountain: back under itself, round the two lobes of the curl and out to the left.
  const foot = penLine([252, 210.5], [-1, 0], [
    [195.25, 210.5], [195.25, 225], [224.75, 225], [224.75, 242.5], [157.5, 242.5], [157.5, 256.5], [182.75, 256.5],
    [182.75, 274], [95.25, 274], [95.25, 256.5], [121.5, 256.5], [121.5, 242.5], [29, 242.5],
  ]);
  const lines = [
    [...reversedRun(peak(1)), ...peak(-1)],
    slope(-1, [[94, 180], [43.5, 242.5]]),
    slope(1, [[271, 166]]),
    wisp(336, 166, 252, 189.5),
    wisp(281, 189.5, 226, 210.5),
    foot,
  ];
  const w = WEIGHT.thread / K;
  c.fill("mount-fuji", toPath(carve(lines.map((line) => inked(line, w)), []).map(reversedRun), { k: K }), "evenodd");
}
