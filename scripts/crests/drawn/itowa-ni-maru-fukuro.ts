// 糸輪に丸袋 (itowa ni maru fukuro), read from its own cell in the 1892 crest book (frame 32, left page, second row, second column
// from the right). The print is a line drawing of a round drawstring bag in a thin ring: a gathered mouth of folded flaps, a cord
// tied in a bow of two loops a side, and a round pouch with pleats, three scroll patterns and a small landscape. Here the cloth
// and the cords are black, a printed line with cloth on both sides is a white line, and a printed line with the paper on one side
// is the figure's edge. The points are the print's, in units of the page from the bag's upright (x to the right, y up).
import type { Builder } from "../../construct/builder.ts";
import { R } from "../../construct/geo.ts";
import { arcTo, carve, disc, mirrored, onCircle, pieceEnd, reversedRun, seg, thickArc, thickSeg, toPath, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";

const motif = "bag";
/** Every white line of the crest, and the paper left round the cords. */
const WHITE = 1.5;
/** The ring as the cell draws it: the middles of its two printed lines stand 5.7 apart where the outer edge is 96 from the middle. */
const RING = 5.5;

/** The circle through three points. */
const through3 = (a: V, b: V, c: V): Circle => {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
  const s = (p: V): number => p[0] * p[0] + p[1] * p[1];
  const centre: V = [(s(a) * (b[1] - c[1]) + s(b) * (c[1] - a[1]) + s(c) * (a[1] - b[1])) / d, (s(a) * (c[0] - b[0]) + s(b) * (a[0] - c[0]) + s(c) * (b[0] - a[0])) / d];

  return { c: centre, r: Math.hypot(a[0] - centre[0], a[1] - centre[1]) };
};
/** The arc from one point through a second to a third. */
const via = (a: V, m: V, b: V): Piece => arcTo(through3(a, m, b), a, b, (m[0] - a[0]) * (b[1] - m[1]) - (m[1] - a[1]) * (b[0] - m[0]) > 0);
/** The arc that leaves a point in a given direction and reaches another. */
const leaving = (from: V, way: V, to: V): Piece => {
  const left: V = [-way[1], way[0]];
  const d = vsub(to, from);
  const across = d[0] * left[0] + d[1] * left[1];
  if (Math.abs(across) < 1e-6) return seg(from, to);
  const radius = (d[0] * d[0] + d[1] * d[1]) / (2 * across);

  return arcTo({ c: vadd(from, vmul(left, radius)), r: Math.abs(radius) }, from, to, radius > 0);
};
/** The arc that goes on from the end of a piece without a bend and reaches a point. */
const goingOn = (before: Piece, to: V): Piece =>
  leaving(pieceEnd(before), before.t === "L" ? vunit(vsub(before.b, before.a)) : vmul([-Math.sin(before.a1), Math.cos(before.a1)], before.a1 > before.a0 ? 1 : -1), to);
/** A line of the print: its first piece, then an arc to each point after it, each leaving the piece before without a bend. */
const line = (first: Piece, ...ends: V[]): Piece[] => ends.reduce((pieces, end) => [...pieces, goingOn(pieces[pieces.length - 1], end)], [first]);
/** A printed line as a white line: each of its pieces at the white line's width. */
const white = (pieces: Piece[]): Region[] => pieces.map((piece) => (piece.t === "L" ? thickSeg(piece.a, piece.b, WHITE) : thickArc(piece.c, piece.r, WHITE, piece.a0, piece.a1)));
const mirror = (pieces: Piece[]): Piece[] => pieces.map(mirrored);

// The pouch and the neck, the right half from the foot up to the waist under the mouth; the left half is its mirror.
const FOOT: V = [0, -77.5];
const WAIST: V = [41, 39.5];
const side = line(leaving(FOOT, [1, 0], [35, -69]), [50, -49], [53, -30], [49.5, -6], [44.5, 10], WAIST);

// The mouth as the cell has it, its two sides unlike: the right edge up to the corner, and the top from left to right.
const TOP_LEFT: V = [-51, 73];
const TOP_RIGHT: V = [55, 60.8];
const HEM_CORNER: V = [-43.5, 73.3];
const TONGUE_TOP: V = [3, 84];
const ARCH_FOOT: V = [9, 80];
const EAR: V = [28, 78];
const rightEdge = line(via(WAIST, [45.8, 44], [47.3, 49.5]), [51.2, 55.2], TOP_RIGHT);
const leftEdge = line(seg(TOP_LEFT, [-51.5, 63]), [-49.8, 57.5], [-41, 39.5]);
const top = [
  seg(TOP_LEFT, HEM_CORNER),
  ...line(via(HEM_CORNER, [-32, 80], [-17, 84.6]), [-4, 85.2], TONGUE_TOP),
  seg(TONGUE_TOP, ARCH_FOOT),
  ...line(via(ARCH_FOOT, [12.5, 82], [17, 82.2]), EAR),
  ...line(via(EAR, [33, 77.3], [40, 75]), [48, 69], [53.8, 64.6], TOP_RIGHT),
];
const bag: Region = [...side, ...rightEdge, ...reversedRun(top), ...leftEdge, ...reversedRun(mirror(side))];

// The folds of the mouth.
const FOLD_NODE: V = [23.8, 72.8];
const STEM_NODE: V = [10.5, 66.3];
const folds: Piece[][] = [
  [via([-51.5, 67.5], [-43, 56], [-31.2, 38.2])],
  [seg([-52, 68.3], [-44.2, 72.6])],
  line(via(HEM_CORNER, [-41, 70.8], [-37, 68.6]), [-31, 65.5], [-25, 58], [-21.8, 48], [-18.2, 36.1]),
  [via([-34.5, 58.5], [-30.5, 52], [-27.5, 43.5])],
  [via([-23.5, 80], [-17.5, 66], [-9.7, 34.9])],
  line(via([-25.5, 76.8], [-27.6, 74.5], [-28.2, 70.5]), [-24.8, 64.6], [-19, 58], [-18, 52.8], [-12.8, 47.6]),
  [via([-28.2, 70.2], [-24, 68.6], [-18.6, 67.6])],
  [via([-18.2, 67], [-21.5, 63], [-15.6, 58])],
  line(via([-10.3, 86], [-9.7, 82], [-10.5, 78.8]), [-14, 76.5], [-18.8, 78.6]),
  [seg([-9.9, 80.2], [-1, 71.8])],
  line(via([-0.8, 72.4], [-5.5, 73.3], [-9.5, 71.2]), [-10.5, 67.8], [-7.5, 65], [-4.3, 66.3]),
  line(via([3.4, 85], [2.2, 79], [0.4, 73]), [-1.5, 60], [-1.5, 34.8]),
  line(via([9.4, 81], [7, 76], [5.6, 70.5]), [4.3, 58], [3.6, 33.9]),
  [seg([21.8, 81.5], FOLD_NODE)],
  [seg([28.5, 78.6], FOLD_NODE)],
  [seg([4.6, 68], STEM_NODE)],
  [via(STEM_NODE, [16, 69.3], FOLD_NODE)],
  line(via(STEM_NODE, [12.8, 61.5], [14.3, 56]), [14.6, 48], [14.5, 35.6]),
  [via(FOLD_NODE, [19.5, 66], [15, 57.2])],
  line(via([18.7, 36.2], [18.8, 47], [19.4, 54]), [22.5, 62], [27, 68.5], [30.5, 72], [35, 74.2], [40, 72.8], [44, 69.5], [52, 63], [55, 60]),
  line(via([48.5, 49.6], [43.5, 51.2], [40, 53.5]), [38.4, 57.5], [40.5, 60.8], [43.8, 60.3], [44.2, 57.2]),
  line(via([38.7, 56], [35, 56.7], [31.5, 55.8]), [29.4, 52], [31.5, 48], [34.5, 47.5]),
];

// The pouch: its pleats, the scrolls on the cloth and the landscape at its foot.
const pleats: Piece[][] = [
  [via([-29, 12], [-33.2, 3.5], [-37, -6])],
  [via([-13.5, 18], [-22, 4], [-29, -13])],
  [via([-5.5, 17], [-9.5, 4], [-12, -11])],
  [via([-1, 18], [1, 5], [1.5, -9])],
  [via([12, 18], [18.5, 1], [22.5, -17])],
  [via([22.5, 10], [26, 2], [28, -6])],
  [via([33.5, 8], [36, 1], [37.2, -6.5])],
];
const scrolls: Piece[][] = [
  line(via([-53.5, -12.4], [-46, -15], [-42, -19]), [-39.6, -25.5], [-41.5, -32.3], [-46.5, -33.8], [-50.3, -29.5], [-48.3, -24.8], [-45.2, -26.5]),
  line(via([-39.8, -25], [-35, -25.6], [-31, -23]), [-29.3, -18.5], [-32.5, -14.6], [-36.2, -17], [-35.2, -19.8]),
  line(via([46.5, -24.3], [41, -21], [35, -19.2]), [29.5, -22], [29, -28.5], [33.5, -31.6], [38.3, -28], [36.3, -23.6]),
];
const landscape: Piece[][] = [
  line(via([38.8, -35], [39.3, -41], [35, -46.5]), [28, -49], [5.5, -50.5]),
  line(via([37.5, -48.3], [40, -51.5], [38.5, -55.5]), [30, -59.5], [8, -62.5]),
  line(via([-50.5, -51.5], [-36, -52.3], [-22, -55]), [-17.5, -57.5]),
  line(via([-17.5, -57.5], [-8, -60.5], [3, -65.5])),
  [seg([3, -65.5], [8, -62.5])],
  // The cloud: from the first wave up round its two lobes and down to the ground.
  line(via([28, -49], [27.5, -45], [25, -41.5]), [21, -39], [13, -39.2], [9.2, -39.2], [7.2, -37.2], [9.2, -35.2], [12.5, -34.4], [14.6, -31.5], [12, -26.5], [5, -25.2]),
  line(via([5, -25.2], [-2, -23], [-10, -23.5]), [-12.5, -25.5]),
  line(via([-12.5, -25.5], [-9, -28.5], [-6.3, -31]), [-8, -34], [-11, -34]),
  line(via([-11, -34], [-13.5, -31.5], [-16.5, -29.8]), [-26, -30.5], [-31, -31.5], [-33.5, -34.5], [-28, -38.8], [-24, -39.2]),
  line(via([-24, -39.2], [-21, -40.5], [-19.5, -43.5]), [-17.5, -50.5], [-17.5, -57.5]),
  // The tuft and the rock under the cloud.
  [seg([-16.5, -44.5], [2, -44.5])],
  ...[-13, -9.5, -6, -2.5].map((x): Piece[] => [seg([x, -44.5], [x, -40.5])]),
  [seg([2, -44.5], [8.5, -42.5])],
  [seg([-3, -45], [-1.5, -51])],
  [via([-17.5, -57.5], [-8, -53.5], [1.5, -51.5])],
  line(via([1.5, -51.5], [4.5, -53.5], [5.5, -57]), [8, -62.5]),
  [via([-12, -57.2], [-4, -55.4], [4.5, -55.6])],
];

// The bow over the neck: a knot, and on each side a small loop above a larger loop of cord with an eye in it.
const KNOT: V = [0, 28.5];
const KNOT_R = 6.5;
/** Where the ruled line from `p` to `q` leaves the knot's circle. */
const fromKnot = (p: V, q: V): V => {
  const d = vsub(q, p);
  const f = vsub(p, KNOT);
  const a = d[0] * d[0] + d[1] * d[1];
  const b = f[0] * d[0] + f[1] * d[1];

  return vadd(p, vmul(d, (-b + Math.sqrt(b * b - a * (f[0] * f[0] + f[1] * f[1] - KNOT_R * KNOT_R))) / a));
};
/** The two ruled lines that touch a circle about `root` and a circle about `tip` on the same side of both, each from root to tip. */
const touching = (root: V, rootR: number, tip: V, tipR: number): [V, V][] => {
  const out = vsub(tip, root);
  const along = Math.atan2(out[1], out[0]);
  const spread = Math.asin((tipR - rootR) / Math.hypot(out[0], out[1]));

  return [1, -1].map((s): [V, V] => [onCircle(root, rootR, along + s * (Math.PI / 2 + spread)), onCircle(tip, tipR, along + s * (Math.PI / 2 + spread))]);
};
const UPPER_ROOT: V = [0, 32];
const LOWER_ROOT: V = [0, 25.5];
const LOWER_R = 2.8;
const LOOP_R = 6.5;
const bow: Piece[][] = [-1, 1].flatMap((sideOf): Piece[][] => {
  const upperTip: V = [sideOf * 35.5, 35.5];
  const lowerTip: V = [sideOf * 40.5, 20.25];
  const eyeEnd: V = [sideOf * 11.9, 23.95];
  const [upperA, upperB] = touching(UPPER_ROOT, 1.35, upperTip, 3.3);
  const [lowerA, lowerB] = touching(LOWER_ROOT, LOWER_R, lowerTip, LOOP_R);
  const [eyeA, eyeB] = touching(eyeEnd, 1.25, lowerTip, 3.1);
  const [top, bottom] = sideOf > 0 ? [lowerA, lowerB] : [lowerB, lowerA];

  return [
    [seg(fromKnot(...upperA), upperA[1]), arcTo({ c: upperTip, r: 3.3 }, upperA[1], upperB[1], false), seg(upperB[1], fromKnot(...upperB))],
    [seg(fromKnot(...top), top[1]), arcTo({ c: lowerTip, r: LOOP_R }, top[1], bottom[1], sideOf < 0), seg(bottom[1], fromKnot(...bottom))],
    [seg(eyeA[0], eyeA[1]), arcTo({ c: lowerTip, r: 3.1 }, eyeA[1], eyeB[1], false), seg(eyeB[1], eyeB[0]), arcTo({ c: eyeEnd, r: 1.25 }, eyeB[0], eyeA[0], false)],
  ];
});
const knot: Piece[][] = [
  [arcTo({ c: KNOT, r: KNOT_R }, onCircle(KNOT, KNOT_R, 0), onCircle(KNOT, KNOT_R, Math.PI), true), arcTo({ c: KNOT, r: KNOT_R }, onCircle(KNOT, KNOT_R, Math.PI), onCircle(KNOT, KNOT_R, 0), true)],
  ...[-1, 1].map((s): Piece[] => [seg(onCircle(KNOT, KNOT_R, Math.PI - s * (Math.PI / 6)), onCircle(KNOT, KNOT_R, -s * (Math.PI / 6)))]),
];

export const itowaNiMaruFukuroBuild = (c: Builder): void => {
  c.precision(3);
  c.ring("ring-thread", R, RING);
  c.fill(motif, toPath(carve([bag, disc([-40.5, 20.25], LOOP_R), disc([40.5, 20.25], LOOP_R)], [...folds, ...pleats, ...scrolls, ...landscape, ...bow, ...knot].flatMap(white)), { k: 1 }), "evenodd");
};
