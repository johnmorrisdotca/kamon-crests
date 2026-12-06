import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { arcA, bowedArc, carveWhere, circleCircle, disc, inside, lineCircle, lineLine, pieceEnd, pieceStart, reversedRun, seg, thickSeg, toPath, vadd, vdist, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

/** A white line is this wide, the printed line's middle down its middle. */
const GAP = 2;
const H = GAP / 2;
/** The white of a line between the figure and the paper. */
const EDGE = 1.2;
/** The joint of the upper paulownia, on the upright, and the radius of the middle of its printed ring. */
const NODE: V = [0, 53.5];
const NODE_R = 3.5;
/** The white lines on the upright: the spike's middle, from its tip to the joint, and the middle leaf's midrib, from the joint to where its top veins part. */
const UPRIGHT: [number, number][] = [[4, NODE[1] - NODE_R], [NODE[1] + NODE_R, 86.7]];
/** The sixth that is drawn: from the upright to 60 degrees clockwise. */
const SIXTH = 60;

/** A run of arcs through points read from the cell, each bowed off its chord by the amount given (0 a ruled line). */
const run = (points: V[], bows: number[]): Piece[] => bows.map((bow, i) => bowedArc(points[i], points[i + 1], bow));
/** A printed line: how each end stops ("f" free, "j" at another line), "o" if it is the figure's edge, and its run. */
interface Line {
  ends: string;
  pieces: Piece[];
}
const line = (ends: string, points: V[], bows: number[]): Line => ({ ends, pieces: run(points, bows) });

const LINES: Line[] = [
  line("jj", [[2.6, 92.5], [5.5, 93.4], [9, 91.9]], [0, 0]),
  line("jf", [[2.6, 92.5], [0, 89.6], [-1.4, 88.4], [-8.4, 91.9]], [0, 0, 0.9]),
  line("jf", [[2.6, 92.5], [-1.4, 94.2]], [0]),
  line("jj", [[22.8, 61.3], [25.6, 66.2], [25.1, 67.1]], [-0.6, 0]),
  line("fj", [[13.6, 76.9], [2.6, 71.7]], [1.2]),
  line("jj", [[20.5, 63.6], [22.3, 61.3]], [0]),
  line("jj", [[0, 63], [1, 64.5], [1.4, 65.3]], [0, 0]),
  line("jj", [[0, 63], [0, 57.8]], [0]),
  line("jf", [[0, 63], [-6.1, 65.9]], [0.7]),
  line("jj", [[4.9, 54.9], [7.2, 54.9]], [0]),
  line("jf", [[40.2, 60.1], [44.2, 70.5]], [0]),
  line("jf", [[2, 65.9], [18.2, 73.4]], [-1.3]),
  line("jf", [[32.7, 54.9], [54.6, 52.6]], [-1.5]),
  line("jj", [[15.3, 52.6], [7.8, 54.9]], [0]),
  line("fj", [[-7.2, 74], [0, 68.8]], [-0.9]),
  line("jj", [[0, 31.8], [0, 29.5]], [0]),
  line("fjo", [[59.8, 27.7], [61, 28.9], [73.1, 45.1]], [0, 1.3]),
  line("jfo", [[73.1, 45.1], [74.3, 36.4], [75.4, 34.9], [78.3, 35.8]], [1, 0, 0]),
  line("jjo", [[73.1, 45.1], [71.4, 47.8], [70.8, 48]], [0, 0]),
  line("jjo", [[70.2, 48], [62.7, 45.3], [54, 44.3], [52.9, 43.4]], [1.2, 0.6, 0]),
  line("jj", [[30.9, 46.2], [40.8, 43.4]], [1]),
  line("jj", [[0, 28.9], [-1.7, 26], [0, 23.7]], [0, 0]),
  line("jj", [[40.2, 59.5], [33.2, 56.4], [32.7, 55.5]], [0, 0]),
  line("jj", [[40.8, 43.4], [52.9, 43.4]], [1.2]),
  line("jj", [[2, 71.7], [1.3, 75.4], [0, 76.3]], [0, 0]),
  line("jj", [[22.3, 60.7], [19.4, 54.9]], [0]),
  line("jj", [[19.4, 54.9], [26.9, 55.5]], [-0.8]),
  line("jj", [[19.4, 54.9], [15.9, 52.6]], [0]),
  line("jj", [[7.8, 55.5], [19.1, 63.2], [19.9, 63.6]], [1.3, 0]),
  line("jj", [[-3.2, 53.8], [0, 47.4]], [-0.9]),
  line("jj", [[18.2, 49.1], [15.9, 52]], [0]),
  line("fjo", [[0, 6.4], [0, 9.8], [6.1, 11.2], [6.1, 15]], [0, 0.8, 0]),
  line("jjo", [[16.5, 22.5], [14.2, 26.6]], [-0.4]),
  line("fjo", [[13, 93.1], [10.1, 92.9], [9, 91.9]], [0, 0]),
  line("jjo", [[14.2, 27.2], [15.3, 28.9], [18.8, 29.1], [18.4, 34.7], [19.9, 37], [19.6, 41], [20.5, 43.4], [18.2, 48.6]], [0, 0, -0.9, 0, 0, 0, 0]),
  line("jjo", [[37.3, 80.9], [44.8, 81.5], [51, 81.5], [50.8, 75.7], [58.1, 75.1], [59.6, 74], [58.7, 65.9], [59.2, 63.6], [64.5, 62.8], [66.8, 61.8], [65, 51.4], [66.2, 49.9], [69.1, 49.5], [70.2, 48.6]], [-0.9, 0.8, 0, -0.6, 0, 0.6, 0, -0.6, 0, 1.2, 0, 0, 0]),
  line("fj", [[52.9, 59], [46.5, 59.5]], [0]),
  line("jj", [[0, 76.3], [2.2, 78.3], [2.6, 79.2]], [0, 0]),
  line("jf", [[0, 76.3], [0, 77.6], [-4.9, 83.2]], [0, 0.9]),
  line("jj", [[20.5, 64.2], [24.3, 67.1], [25.1, 67.1]], [0.6, 0]),
  line("jf", [[46.5, 60.1], [51.2, 64.7]], [0]),
  line("jj", [[32.1, 54.9], [26.9, 55.5]], [0]),
  line("jj", [[0, 23.7], [1.4, 25.4], [1, 28], [0, 28.9]], [0, 0, 0]),
  line("jj", [[0, 32.4], [0, 47.4]], [0]),
  line("jj", [[6.1, 15], [10.7, 15.8], [13.6, 17.3]], [0.6, 0]),
  line("jj", [[6.1, 15], [1.3, 22.3], [0, 23.1]], [0.6, 0]),
  line("jj", [[0, 68.8], [2, 71.1]], [0]),
  line("fj", [[2, 84.4], [2.6, 79.2]], [0]),
  line("jj", [[36.7, 80.9], [25.1, 67.1]], [-0.9]),
  line("fj", [[37.3, 67.6], [26.9, 55.5]], [-2.2]),
  line("jj", [[1.4, 65.9], [0, 67.3], [0, 68.2]], [0, 0]),
  line("jjo", [[9, 91.9], [12.4, 86.1]], [0]),
  line("jj", [[30.3, 46.2], [25.1, 47.8], [18.8, 49.1]], [-0.6, -0.5]),
  line("jj", [[0, 48.3], [0, 47.4]], [0]),
  line("jj", [[0, 31.8], [12.4, 27.2], [13.6, 27.2]], [1.3, 0]),
  line("jjo", [[12.4, 86.1], [19.9, 90.6], [24.6, 85.7], [36.1, 86.1], [37.7, 85], [37.7, 82.1], [37.3, 81.5]], [0, 1, 0, 0, 0, 0]),
  line("jj", [[12.4, 86.1], [2.6, 79.2]], [2.5]),
  line("jj", [[40.8, 59.5], [46, 59.5]], [0]),
  line("jjo", [[16.5, 22], [13.2, 20.8], [13.6, 17.3]], [0, 0]),
];
const PAPER: Region = [
  ...run([[-2.5, 98.6], [-3.2, 98.1], [-3, 96.6], [-2.5, 96.2], [-2.4, 94], [-1.3, 94.6], [3.6, 93.2], [5.8, 93.8], [9.6, 92.2], [9.5, 91.1], [12.8, 86.4], [20.1, 90.5], [21.3, 89.9], [24.2, 86.3], [24.8, 85.8], [31.5, 85.8], [36.7, 85.6], [37.7, 84.8], [37.5, 81], [38.8, 80.3], [45.3, 81.6], [48.7, 82.1], [50.5, 81.5], [51.1, 80.9], [51.4, 75.4], [58.2, 75], [59.8, 73.7], [59.5, 68.4], [59.4, 67.4], [58.8, 65.6], [59.5, 63.4], [61.4, 62.5], [64.8, 62.7], [66.9, 61.7], [65.2, 51.3], [66.4, 49.8], [69.3, 49.3], [70.6, 48.1], [68.5, 46.6], [66.1, 45.4], [61.9, 45.1], [54.1, 44.3], [53.4, 43.7], [53.1, 42.1], [53.4, 40.9], [54.4, 40], [54.8, 39.3], [53.3, 38.8], [52, 37.1], [52.2, 35.1], [53.3, 34.1], [52.2, 33.2], [50.4, 32.4], [49.4, 31.5], [47.4, 30.6], [46.5, 31], [45.2, 30.8], [44.5, 29.5], [44.4, 28.7], [42.3, 27.8], [41.5, 26.9], [39.4, 26.1], [38.8, 25.4], [38.3, 25.8], [37.9, 26.7], [37.1, 27.4], [35.1, 28.1], [34, 28.2], [34.7, 29.3], [34.6, 30.7], [33.3, 31.5], [30.9, 31.3], [30.3, 30.8], [30.2, 31.4], [30.6, 32.6], [30.5, 34.6], [29.6, 35.6], [27.5, 35.5], [27.1, 35.2], [27.6, 36.5], [29.4, 38.6], [29.4, 39.9], [28.3, 40.7], [27.6, 41], [27.2, 42], [27.6, 42.5], [29.4, 43.4], [30.3, 44.3], [31.5, 43.6], [34.1, 43.5], [34.8, 43], [37.7, 42.8], [38.8, 41.9], [40.5, 42], [40.8, 42.7], [40.2, 43.4], [30.1, 45.8], [28.9, 46.9], [27.1, 47.5], [25.6, 47.6], [24.8, 47.5], [23.3, 48.9], [22.2, 48.6], [21.1, 49.4], [20, 48.9], [18.7, 48.6], [18.6, 47.6], [20.3, 42.7], [19.6, 40.2], [19.9, 36.9], [18.6, 34.6], [18.6, 29], [15, 28.6], [14.3, 27], [15.5, 24.5], [16.1, 24], [16.5, 22.2], [15.8, 21.7], [13.4, 20.7], [13.9, 17.1], [10.5, 15.4], [6.4, 14.7], [6, 13.8], [6, 11.3], [5.2, 11.5], [0.7, 10.3], [0.4, 9.4], [0, 4.4], [0.3, 0.1], [89.5, 35.9], [90, 35.7], [91.3, 36.4], [91.3, 37.3], [-2.5, 98.6]], [0, 0, 0, 0, 0, -0.6, 0, -0.3, 0, -0.4, -0.2, 0, 0.6, 0, -0.3, 0.4, 0, 0.3, 0, -0.7, 0.3, 0, 0, -0.5, -0.5, 0, 0.5, 0, 0, 0, 0, -0.3, 0, 1.2, 0, 0, 0, 0, 0.2, 0, 0.5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -0.1, 0, 0, 0, 0, 0, 0, 0, 0, -0.2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.2, 0, 0, 0, 0, -1.1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.5, -0.2, 0, -0.2, 0.7, -0.3, 0, 0, 0, 0, 0, -0.2, -0.3, 0, -0.5, 0, 0, 0, -0.6, 0, 0.4, -0.3, 0, 0, 0, 0, -17.5]),
  ...run([[45, 44.2], [41.1, 42.6], [41.4, 42], [52.6, 42.2], [52.5, 43], [45, 44.2]], [-0.4, 0, -0.3, 0, -0.6]),
];

/** A piece run on by `e0` before its start and `e1` past its end, along its own line or circle. */
const runOnPiece = (p: Piece, e0: number, e1: number): Piece => {
  if (p.t === "L") {
    const d = vunit(vsub(p.b, p.a));

    return seg(vsub(p.a, vmul(d, e0)), vadd(p.b, vmul(d, e1)));
  }
  const s = Math.sign(p.a1 - p.a0);

  return arcA(p.c, p.r, p.a0 - (s * e0) / p.r, p.a1 + (s * e1) / p.r);
};
/** The same piece moved `d` to its left: a parallel line, or an arc of the circle with the same centre. */
const beside = (p: Piece, d: number): Piece => {
  if (p.t === "L") {
    const u = vunit(vsub(p.b, p.a));
    const n: V = [-u[1] * d, u[0] * d];

    return seg(vadd(p.a, n), vadd(p.b, n));
  }

  return arcA(p.c, p.a1 > p.a0 ? p.r - d : p.r + d, p.a0, p.a1);
};
/** Where two pieces' lines or circles cross, nearest `near`; `near` itself when they do not cross close by. */
const meet = (p: Piece, q: Piece, near: V): V => {
  let points: V[];
  if (p.t === "L" && q.t === "L") {
    const u = vunit(vsub(p.b, p.a));
    const w = vunit(vsub(q.b, q.a));
    points = Math.abs(u[0] * w[1] - u[1] * w[0]) < 1e-3 ? [] : [lineLine(p.a, p.b, q.a, q.b)];
  } else if (p.t === "L" && q.t === "A") points = lineCircle(p.a, p.b, q.c, q.r);
  else if (p.t === "A" && q.t === "L") points = lineCircle(q.a, q.b, p.c, p.r);
  else if (p.t === "A" && q.t === "A") points = circleCircle(p.c, p.r, q.c, q.r);
  else points = [];
  const best = points.sort((a, b) => vdist(a, near) - vdist(b, near))[0];

  return best !== undefined && vdist(best, near) < 3 * GAP ? best : near;
};
const angleNear = (c: V, p: V, near: number): number => {
  const a = Math.atan2(p[1] - c[1], p[0] - c[0]);

  return a + 2 * Math.PI * Math.round((near - a) / (2 * Math.PI));
};
/** The part of a piece's line or circle from one point on it to another. */
const between = (p: Piece, from: V, to: V): Piece => (p.t === "L" ? seg(from, to) : arcA(p.c, p.r, angleNear(p.c, from, p.a0), angleNear(p.c, to, p.a1)));
/** One side of a run, `d` to its left, its pieces cut where they meet. */
const side = (pieces: Piece[], d: number): Piece[] => {
  const moved = pieces.map((p) => beside(p, d));
  const joints = moved.slice(1).map((q, i) => meet(moved[i], q, vmul(vadd(pieceEnd(moved[i]), pieceStart(q)), 0.5)));

  return moved.map((p, i) => between(p, i === 0 ? pieceStart(p) : joints[i - 1], i === moved.length - 1 ? pieceEnd(p) : joints[i]));
};
const runOn = (end: string): number => (end === "f" ? 0 : H);
/** A line with the paper on one side is the figure's edge: its white is narrower, and the paper takes its outer half. */
const halfOf = (l: Line): number => (l.ends[2] === "o" ? EDGE / 2 : H);
/** A printed line as one white band GAP wide, its middle on the line. */
const bandOf = (l: Line): Region => {
  const n = l.pieces.length;
  const pieces = l.pieces.map((p, i) => runOnPiece(p, i === 0 ? runOn(l.ends[0]) : 0, i === n - 1 ? runOn(l.ends[1]) : 0));
  const h = halfOf(l);
  const left = side(pieces, h);
  const right = reversedRun(side(pieces, -h));

  return [...left, seg(pieceEnd(left[n - 1]), pieceStart(right[0])), ...right, seg(pieceEnd(right[n - 1]), pieceStart(left[0]))];
};

const bands = [...LINES.map(bandOf), ...UPRIGHT.map(([a, b]) => thickSeg([0, a], [0, b], GAP))];
const ring = [...disc(NODE, NODE_R + H), ...disc(NODE, NODE_R - H)];
const dist = (p: V, q: V): number => Math.hypot(p[0] - q[0], p[1] - q[1]);
const onRing = (p: V): boolean => Math.abs(dist(p, NODE) - NODE_R) < H;
const inSixth = (p: V): boolean => {
  const a = (Math.atan2(p[0], p[1]) * 180) / Math.PI;

  return a > 0 && a < SIXTH && Math.hypot(p[0], p[1]) < R;
};
/** The side florets' stalk, black, from between the two florets up across the white of the leaf's edge into the leaf, a thin white parting either side of it below the leaf. */
const STALK = thickSeg([40.8, 31], [40.8, 45.6], 1.4);
const PARTINGS = [thickSeg([39.7, 31], [39.7, 43], 0.8), thickSeg([41.9, 31], [41.9, 43], 0.8)];
const ink = (p: V): boolean =>
  inSixth(p) && (inside(STALK, p) || (!inside(PAPER, p) && !onRing(p) && !PARTINGS.some((b) => inside(b, p)) && !bands.some((b) => inside(b, p))));
const edge: V = [R * Math.sin((SIXTH * Math.PI) / 180), R * Math.cos((SIXTH * Math.PI) / 180)];
/** The area a closed outline holds, counterclockwise positive: each piece's chord, and an arc's bulge past its chord. */
const area = (loop: Region): number =>
  loop.reduce((sum, p) => {
    const a = pieceStart(p);
    const b = pieceEnd(p);
    const bulge = p.t === "A" ? ((p.r * p.r) / 2) * (p.a1 - p.a0 - Math.sin(p.a1 - p.a0)) : 0;

    return sum + (a[0] * b[1] - b[0] * a[1]) / 2 + bulge;
  }, 0);
/** Specks left where several white lines meet are not the print's: a piece smaller than this is dropped. */
const SPECK = 1.5;
const sixth = carveWhere([...bands.flat(), ...STALK, ...PARTINGS.flat(), ...PAPER, ...ring, ...disc([0, 0], R), seg([0, 0], [0, R]), seg([0, 0], edge)], ink).filter((loop) => Math.abs(area(loop)) > SPECK);

export const mitsuOniKiriBuild = (c: Builder): void => {
  c.precision(2);
  c.guideCircle(C0, R);
  for (const turn of [0, 120, 240]) {
    for (const mirror of [false, true]) c.fill("paulownia", toPath(sixth, { k: 1, turn, mirror }), "evenodd");
  }
};
