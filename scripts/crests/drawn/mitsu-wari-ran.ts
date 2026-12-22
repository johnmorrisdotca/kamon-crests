// 三ッワリ蘭, frame 24, right page.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, disc, lineLine, mirrored, onCircle, pieceEnd, pieceStart, reversedRun, rotated, seg, thickArc, thickSeg, toPath, vdist } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";

/** The circle through three points. */
const through = (a: V, m: V, b: V): Circle => {
  const normal = (p: V, q: V): [V, V] => [[(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], [(p[0] + q[0]) / 2 + p[1] - q[1], (p[1] + q[1]) / 2 + q[0] - p[0]]];
  const c = lineLine(...normal(a, m), ...normal(m, b));

  return { c, r: vdist(c, a) };
};

/** The arc from `a` to `b` that passes through `m`. */
const curve = (a: V, m: V, b: V): Piece => arcTo(through(a, m, b), a, b, (m[0] - a[0]) * (b[1] - a[1]) - (m[1] - a[1]) * (b[0] - a[0]) > 0);

/** The arc that leaves the end of `from` in the direction it arrives there and reaches `to`. */
const flow = (from: Piece, to: V): Piece => {
  const a = pieceEnd(from);
  const t: V = from.t === "L" ? [from.b[0] - from.a[0], from.b[1] - from.a[1]] : [Math.sign(from.a0 - from.a1) * Math.sin(from.a1), Math.sign(from.a1 - from.a0) * Math.cos(from.a1)];
  const n: V = [-t[1] / Math.hypot(...t), t[0] / Math.hypot(...t)];
  const chord: V = [to[0] - a[0], to[1] - a[1]];
  const r = (chord[0] ** 2 + chord[1] ** 2) / (2 * (chord[0] * n[0] + chord[1] * n[1]));

  return arcTo({ c: [a[0] + n[0] * r, a[1] + n[1] * r], r: Math.abs(r) }, a, to, r > 0);
};
const run = (first: Piece, ...points: V[]): Piece[] => points.reduce((pieces, point) => [...pieces, flow(pieces[pieces.length - 1], point)], [first]);

/** A white line ruled along `pieces`, `w` wide, round where it turns and where it ends. */
const pen = (pieces: Piece[], w: number): Region[] => [
  ...pieces.map((p) => (p.t === "L" ? thickSeg(p.a, p.b, w) : thickArc(p.c, p.r, w, Math.min(p.a0, p.a1), Math.max(p.a0, p.a1)))),
  ...pieces.map((p) => disc(pieceStart(p), w / 2)),
  disc(pieceEnd(pieces[pieces.length - 1]), w / 2),
];

const LINE = 2;
const OUTER = 96;
const INNER = 88;
const ROOT = 13.4;

export function mitsuWariRanBuild(c: Builder): void {
  c.precision(3);
  const rim = (x: number, r: number): V => [x, Math.sqrt(r * r - x * x)];

  // The leaf that follows the circle from the root to the next fan.
  const shoulder = onCircle([0, 0], INNER, 121 * DEG);
  const point = onCircle([0, 0], OUTER, 150 * DEG);
  const wall = seg(rim(-ROOT, OUTER), rim(-ROOT, INNER));
  const lens: Region = [
    arcTo({ c: [0, 0], r: OUTER }, point, rim(-ROOT, OUTER), false),
    wall,
    arcTo({ c: [0, 0], r: INNER }, rim(-ROOT, INNER), shoulder, true),
    curve(shoulder, [-59, 55.5], point),
  ];

  // The first leaf, in front, swung to the left.
  const neck = curve([-6.3, 82.5], [-10.5, 77], [-15, 71.5]);
  const first: Region = [
    arcTo({ c: [0, 0], r: OUTER }, rim(-5.8, OUTER), rim(-ROOT, OUTER), true),
    seg(rim(-ROOT, OUTER), [-ROOT, 82]),
    curve([-ROOT, 82], [-24, 69.5], [-35, 58]),
    curve([-35, 58], [-42, 45], [-39.5, 24.5]),
    ...reversedRun([seg(rim(-5.8, OUTER), [-6.3, 82.5]), ...run(neck, [-21, 64.5], [-27.5, 48], [-39.5, 24.5])]),
  ];
  const behindFirst = [seg(rim(-5.8, OUTER), [-6.3, 82.5]), neck];

  // The fifth leaf, in front, under the right rim leaf and then down.
  const knot: V = [3.2, 89];
  const third: V = [12.1, 84.9];
  const fourth: V = [21.5, 80.3];
  const underCircle = through(knot, third, fourth);
  const under = arcTo(underCircle, knot, fourth, false);
  const stem = seg(rim(-1.3, OUTER), knot);
  const lower = run(under, [31.5, 68.5], [35.3, 52], [41, 27.5]);
  const leave = onCircle([0, 0], INNER, 62.5 * DEG);
  const fifthWall = [seg(rim(ROOT, OUTER), rim(ROOT, INNER)), arcTo({ c: [0, 0], r: INNER }, rim(ROOT, INNER), leave, false)];
  const fifth: Region = [
    arcTo({ c: [0, 0], r: OUTER }, rim(-1.3, OUTER), rim(ROOT, OUTER), false),
    ...fifthWall,
    curve(leave, [47, 63.5], [50.2, 48]),
    curve([50.2, 48], [47.8, 38.5], [41, 27.5]),
    ...reversedRun([stem, ...lower]),
  ];

  // The third leaf, in front, its tip curled to the left.
  const thirdLeft = run(curve(knot, [4.3, 78], [6.9, 64]), [1.7, 44.3], [-5.4, 32], [-7.5, 19.8]);
  const thirdRight = run(curve([-7.5, 19.8], [2.8, 26.9], [12.5, 37.6]), [17, 53], [15.1, 68], third);
  const thirdLeaf: Region = [...thirdLeft, ...thirdRight, arcTo(underCircle, third, knot, true)];

  // The second leaf, behind the first.
  const secondRight = run(curve(knot, [-0.6, 79.6], [-3.9, 66]), [-2, 52], [-7.6, 35.6]);
  const second: Region = [
    arcTo({ c: [0, 0], r: OUTER }, rim(-1.3, OUTER), rim(-5.8, OUTER), true),
    ...behindFirst,
    curve([-15, 71.5], [-15.8, 60], [-14, 51]),
    curve([-14, 51], [-10.8, 45.4], [-7.6, 35.6]),
    ...reversedRun([stem, ...secondRight]),
  ];

  // The fourth leaf, behind the third, a sickle to the centre.
  const fourthInner = run(curve([17, 53], [21.6, 47.5], [22.8, 38]), [19.5, 29.5], [11, 21], [-1.5, 6]);
  const fourthLeaf: Region = [
    curve(fourth, [26, 63.9], [31.8, 43.8]),
    curve([31.8, 43.8], [31, 27], [22, 15.5]),
    curve([22, 15.5], [9, 8], [-1.5, 6]),
    ...reversedRun(fourthInner),
    ...thirdRight.slice(2),
    arcTo(underCircle, third, fourth, false),
  ];

  const mirror = (loop: Region): Region => reversedRun(loop.map(mirrored));
  const gap = thickSeg([0, 0], [0, OUTER + 2], LINE);
  const turnedGap = (deg: number): Region => gap.map((piece) => rotated(piece, deg * DEG));
  const seams = [
    ...pen([wall], LINE),
    ...pen(fifthWall, LINE),
    ...pen(behindFirst, LINE),
    ...pen([stem, arcTo(underCircle, knot, fourth, false)], LINE),
    ...pen(thirdRight.slice(2), LINE),
    turnedGap(60),
    turnedGap(-60),
  ];
  const leaves = [lens, mirror(lens), first, second, thirdLeaf, fourthLeaf, fifth];

  c.guideCircle([100, 100], OUTER);
  c.guideCircle([100, 100], INNER);
  for (const turn of [0, 120, 240]) {
    for (const leaf of leaves) c.fill("orchid", toPath(carve([leaf], seams), { k: 1, turn }), "evenodd");
  }
}
