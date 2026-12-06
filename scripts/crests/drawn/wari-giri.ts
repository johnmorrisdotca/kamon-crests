// The split paulownia 割り桐, from its cell in the 1892 crest book (frame 38, left page, first row, third column from the right:
// わりきり): a paulownia split down its middle, the two halves turned to face each other in the round, each with its joint
// against the round's edge, a long leaf up to the top, a broad veined leaf in to the centre, a leaf down to the foot, and two
// narrow leaves and three flower spikes between. Leaves and spikes are black on the paper and every printed line is a white line.
//
// The frame: the centre at (0, 0), x to the right, y up, the round the layout circle. Each printed line of the left half is a run
// of arcs and ruled lines through points read off the middle of the line in the cell, each arc bowed off its chord by the amount
// given; the paper's edge is read the same way. The right half is the left mirrored.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { bowedArc, carveWhere, disc, inside, mirrored, seg, thickArc, thickSeg, toPath, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Piece, Placing, Region, V } from "../../construct/compass.ts";

const PLACING: Placing = { k: 1 };
/** A white line is this wide, the printed line's middle down its middle. */
const GAP = 2;
const H = GAP / 2;
/** Where the line between the two upper leaves' tips leaves the upright and parts in two. */
const NOTCH = 85;

/** A run of arcs through points read from the cell, each bowed off its chord by the amount given (0 a ruled line). */
const run = (points: V[], bows: number[]): Piece[] => bows.map((bow, i) => bowedArc(points[i], points[i + 1], bow));
/** A printed line: how each end stops ("f" free, "j" at another line, "r" at the round), and its run. */
interface Line {
  ends: string;
  pieces: Piece[];
}
const line = (ends: string, points: V[], bows: number[]): Line => ({ ends, pieces: run(points, bows) });

/** The left half's printed lines. */
const LINES: Line[] = [
  line("jj", [[-27.6, 23.4], [-19.1, 44.3], [-19.4, 48.6]], [-1.9, 0]),
  line("jj", [[-27.6, 23.4], [-24.2, 22.2]], [0]),
  line("jj", [[-27.6, 23.4], [-44.6, 25.8]], [0]),
  line("rj", [[-90.2, 18.5], [-85.6, 17.2]], [0]),
  line("jj", [[-18.9, 73.2], [-24.1, 62.2], [-30.2, 54.8], [-39.1, 49.2]], [2.3, 1.7, 2.4]),
  line("fj", [[-68.6, -8], [-70.9, 1.8]], [1.3]),
  line("jf", [[-40.7, -8], [-22.4, -12.6], [-16.6, -14.8]], [1.6, 0]),
  line("ff", [[-28.1, -73.2], [-57.6, -59.3], [-71.8, -54.8]], [0, -1]),
  line("fj", [[-23.6, 12.3], [-45.8, 13.9], [-71.1, 3.4], [-71.5, 2.5]], [0, -2.2, 0]),
  line("jj", [[-26.4, -46.8], [-47.4, -30.5], [-83.4, -7.1], [-84, -6.2]], [-1.2, -1.8, 0]),
  line("jj", [[-44.6, 25.8], [-39, 38.8], [-38.7, 41.8]], [2.3, 0]),
  line("jj", [[-44.6, 25.8], [-53.7, 24.6]], [0]),
  line("fr", [[-29.2, -83.7], [-57.5, -73.2]], [1.6]),
  line("jj", [[-80, 2.5], [-84, -6.2]], [1.5]),
  line("jj", [[-54.3, 25.2], [-49.2, 37.5], [-41.2, 42.9], [-40.4, 43.7]], [2.1, 1.9, 0]),
  line("jj", [[-23.6, 22.2], [-3.7, 40.6]], [3]),
  line("jj", [[-44.1, -7.4], [-56.1, -1.8]], [1.1]),
  line("fj", [[-19.5, -25.8], [-39.9, -9.8], [-40.7, -8.6]], [-1.9, 0]),
  line("jj", [[-43.6, -8], [-41.3, -8]], [0]),
  line("rf", [[-85.2, -35.7], [-37.8, -59.1]], [2]),
  line("jj", [[-66.1, 49.8], [-39.1, 49.2]], [2.6]),
  line("fj", [[-34.3, -27.7], [-44.1, -8]], [2.2]),
  line("jj", [[-40.4, 43.7], [-39.1, 49.2]], [0]),
  line("jj", [[-40.4, 43.7], [-38.7, 41.8]], [0]),
  line("ff", [[-49.9, -40], [-88.9, -22.2]], [-2.4]),
  line("jj", [[-19.4, 49.2], [-7.6, 55.8], [-4.2, 56.6], [-0.6, 54.2], [-2.7, 43.1], [-3.7, 40.6]], [3.2, 0, 0, 1.6, 0]),
  line("jj", [[-80, 3.7], [-82.3, 12.9]], [0]),
  line("jj", [[-18.9, 73.8], [-7.4, 82.5], [-5.5, 84.3], [0, 85]], [-3.7, 0, 0]),
  line("fj", [[-91.4, -8], [-84, -6.2]], [0]),
  line("fj", [[-55.9, -15.4], [-60.1, -2.5]], [1.2]),
  line("jf", [[-56.1, -1.8], [-21.9, 0]], [3.1]),
  line("jj", [[-56.1, -1.8], [-59.5, -1.8]], [0]),
  line("jj", [[-85.6, 17.2], [-70.7, 43.7], [-66.7, 49.8]], [1.3, 0.7]),
  line("jj", [[-85.6, 17.2], [-82.3, 12.9]], [0]),
  line("jj", [[-3.7, 40.6], [-7.1, 19.7], [-9.4, 14.8]], [4.2, 0]),
  line("jj", [[-79.5, 3.1], [-71.5, 2.5]], [0]),
  line("jj", [[-60.1, -1.8], [-70.9, 1.8]], [-0.8]),
  line("jj", [[-25.8, -46.8], [-6.1, -33.2], [-7.1, -21.5], [-6, 8.6], [-9.4, 14.8]], [-5.2, 1.5, -4.2, -1]),
  line("fj", [[-3.5, -90.5], [-11.3, -75.7], [-25, -56], [-26.3, -47.4]], [-1.7, -3, 0]),
  line("jj", [[-23.6, 21.5], [-9.4, 14.8]], [0]),
  line("jj", [[-20, 49.2], [-28.1, 48.6], [-29.6, 45.3], [-38.7, 41.8]], [-1.9, 0, -1]),
  line("jj", [[-19.4, 73.8], [-28.5, 76.9], [-47.5, 72], [-66.6, 50.5]], [0, -3.2, -1.7]),
  line("jj", [[-54.3, 24.6], [-82.3, 12.9]], [-2.7]),
];
/** The paper's edge on the left half: the channel between the halves and the space round the flower spikes. */
const PAPER = run([[0.2, 95], [0.8, 94.4], [0.8, -95.8], [0, -96.9], [0, -96.3], [-3.1, -95.3], [-8.9, -79.2], [-12.6, -70.8], [-24.7, -57.2], [-25.7, -46.5], [-20.1, -45.6], [-7.5, -38.2], [-8.4, -25.8], [-5.8, -18.5], [-3.9, -11.1], [-6.4, 5.5], [-7.3, 11.1], [-21.3, 19.3], [-23.8, 21.5], [-21.5, 27.7], [-8.8, 38.8], [-2.3, 46.8], [-4.8, 55.8], [-8.7, 54.6], [-16, 53.5], [-18.6, 49.4], [-20, 48.5], [-25, 49.6], [-26.5, 49], [-29.2, 44.7], [-35.9, 42.6], [-38.7, 41.8], [-40.1, 42.6], [-34.6, 50.9], [-29.9, 55.8], [-23.9, 63.8], [-19.5, 72.6], [-13.3, 75.4], [-7.7, 82.5], [-3, 88], [-1.6, 93.5], [-0.2, 94.9], [0.2, 95]], [0, 0, 0, 0, 0, -1.3, 1.1, -1.1, 1, 0.5, -1.7, -1.4, 1.2, -0.5, -1.9, 0, -1.5, 0.3, 1.1, 1.1, -1.8, -2.9, -0.3, -0.8, -0.4, 0, 0, 0, 0, 0.5, 0, 0, 2.7, -0.6, -1.1, -1.4, 1, -1.5, 0, 0, 0, 0]);

/** A piece of a printed line as a white band GAP wide, run on by `e0` before its start and `e1` past its end. */
const band = (p: Piece, e0: number, e1: number): Region => {
  if (p.t === "L") {
    const d = vunit(vsub(p.b, p.a));

    return thickSeg(vsub(p.a, vmul(d, e0)), vadd(p.b, vmul(d, e1)), GAP);
  }
  const s = Math.sign(p.a1 - p.a0);

  return thickArc(p.c, p.r, GAP, p.a0 - s * Math.min(e0 / p.r, 0.4), p.a1 + s * Math.min(e1 / p.r, 0.4));
};
const runOn = (end: string): number => (end === "f" ? 0 : end === "r" ? 4 : H);
const bandsOf = (l: Line): Region[] => l.pieces.map((p, i) => band(p, i === 0 ? runOn(l.ends[0]) : H, i === l.pieces.length - 1 ? runOn(l.ends[1]) : H));

const leftBands = LINES.flatMap(bandsOf);
const bands = [...leftBands, ...leftBands.map((b) => b.map(mirrored)), thickSeg([0, NOTCH], [0, R + 4], GAP)];
const round = disc([0, 0], R);
const fold = (p: V): V => [-Math.abs(p[0]), p[1]];
const ink = (p: V): boolean => inside(round, p) && !inside(PAPER, fold(p)) && !bands.some((b) => inside(b, p));
const half = carveWhere([...round, ...bands.flat(), ...PAPER, seg([0, -R], [0, R])], (p) => p[0] < 0 && ink(p));

/** Strikes the round, then inks the left half between its white lines and the paper, and the right half as its mirror. */
export const wariGiriBuild = (c: Builder): void => {
  c.precision(2);
  c.guideCircle(C0, R);
  c.fill("paulownia", toPath(half, PLACING), "evenodd");
  c.fill("paulownia", toPath(half, { ...PLACING, mirror: true }), "evenodd");
};
