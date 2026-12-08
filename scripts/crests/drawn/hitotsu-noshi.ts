// 一つ熨斗 (hitotsu noshi), read from its own cell in the 1892 crest book (frame 26, left page, second row, first column from the
// right). The print is a line drawing of folded strips of noshi paper bound by a tie of three cords; here every strip, flap and cord
// is black, a printed line between two of them is a white line, and a printed line with the paper on one side is the figure's edge.
// The points are the print's, in the cell's pixels (x to the right, y down), each a corner or a point the printed line passes.
import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { arcA, carveWhere, disc, inside, pieceEnd, pieceStart, reversedRun, seg, shortArc, toPath, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

/** The middle of the cell. */
const CX = 176;
const CY = 170;
/** A white line between two black pieces is this wide, the printed line's middle down its middle; at the figure's edge it is half as wide. */
const GAP = 2.4;
const EDGE = 1.2;

/** A point of the print. A point written with a third number is not a corner: the line runs as an arc through it. */
type At = [number, number] | [number, number, 1];

/** The point a part `t` of the way from one point of the print to another. */
const partway = (a: At, b: At, t: number): [number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

const at = (p: At): V => [(p[0] - CX) * K, (CY - p[1]) * K];

/** The circle through three points. */
const through3 = (a: V, b: V, c: V): { c: V; r: number } => {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
  const s = (p: V): number => p[0] * p[0] + p[1] * p[1];
  const centre: V = [(s(a) * (b[1] - c[1]) + s(b) * (c[1] - a[1]) + s(c) * (a[1] - b[1])) / d, (s(a) * (c[0] - b[0]) + s(b) * (a[0] - c[0]) + s(c) * (b[0] - a[0])) / d];

  return { c: centre, r: Math.hypot(a[0] - centre[0], a[1] - centre[1]) };
};

/** A run of the print's points as ruled lines, and arcs through the points marked so. */
const run = (points: At[]): Piece[] => {
  const pieces: Piece[] = [];
  for (let i = 0; i + 1 < points.length; i += 1) {
    const a = at(points[i]);
    const next = points[i + 1];
    if (next.length === 3) {
      const b = at(points[i + 2]);
      const arc = shortArcThrough(a, at(next), b);
      pieces.push(arc);
      i += 1;
    } else pieces.push(seg(a, at(next)));
  }

  return pieces;
};
const shortArcThrough = (a: V, m: V, b: V): Piece => shortArc(through3(a, m, b), a, b);

// The corners and the points the printed lines pass, named once where two lines share them.
const TOP_LEFT: At = [110.5, 51];
const TIP: At = [142.5, 30.5];
const FOLD_TOP: At = [115, 93];
const UPPER_JOIN: At = [160, 160.5];
const C_TOP_LEFT: At = [173, 68.5];
const C_TOP_RIGHT: At = [208.5, 71];
const FLAP_TIP: At = [269, 123];
const FLAP_EDGE: At = [236, 101, 1];
const FLAP_FOOT: At = [222.5, 135.5];
const FLAP_ROOT: At = [193.5, 98];
const LEFT_FOLD: At = [75.5, 104];
const LEFT_FOLD_FOOT: At = [65, 180];
const LEFT_FOLD_KNEE: At = [71, 121];
const LEFT_FOLD_HEEL: At = [100, 186];
const LEFT_FOLD_CREASE: At = [97.5, 131];
/** The tie's top line and its foot, each ruled corner to corner; the lines that meet them on a straight run are set on it. */
const TIE_TOP: At[] = [[134, 183.5], [167.5, 175.5], [189.5, 166]];
const TIE_BOTTOM: At[] = [[148.5, 219.5], [155.5, 221.5], [193, 213], [203.5, 205.5]];
const TIE: At[] = [TIE_TOP[0], partway(TIE_TOP[0], TIE_TOP[1], 14.5 / 33.5), TIE_TOP[1], TIE_TOP[2]];
const TIE_FOOT: At[] = [TIE_BOTTOM[0], TIE_BOTTOM[1], partway(TIE_BOTTOM[1], TIE_BOTTOM[2], 10.5 / 37.5), partway(TIE_BOTTOM[1], TIE_BOTTOM[2], 24.5 / 37.5), TIE_BOTTOM[2], TIE_BOTTOM[3]];
/** The point a part `s` of the way along a ruled run of the print, by its width from its first corner to its last. */
const along = (line: At[], s: number): [number, number] => {
  const x = line[0][0] + (line[line.length - 1][0] - line[0][0]) * s;
  const i = Math.max(0, line.findIndex((p, j) => j > 0 && p[0] >= x) - 1);

  return partway(line[i], line[i + 1], (x - line[i][0]) / (line[i + 1][0] - line[i][0]));
};
/** Where the top line or the foot bends, as parts of the way along the tie. */
const TIE_BENDS = [...new Set([TIE_TOP, TIE_BOTTOM].flatMap((line) => line.map((p) => (p[0] - line[0][0]) / (line[line.length - 1][0] - line[0][0]))))].sort((a, b) => a - b);
/**
 * The tie's three cords are made equal: the two lines between them stand a third and two thirds of the way from the top line to the foot,
 * at every point along the tie, so each cord is as wide as the others wherever it is measured from top to foot, and they bend where the
 * top line or the foot bends.
 */
const cordLine = (k: number): At[] => TIE_BENDS.map((s) => partway(along(TIE_TOP, s), along(TIE_BOTTOM, s), k / 3));
const TIE_LEFT: At[] = [TIE[0], partway(TIE[0], TIE_FOOT[0], 1 / 3), partway(TIE[0], TIE_FOOT[0], 2 / 3), TIE_FOOT[0]];
const TIE_RIGHT: At[] = [TIE[3], partway(TIE[3], TIE_FOOT[5], 1 / 3), partway(TIE[3], TIE_FOOT[5], 2 / 3), TIE_FOOT[5]];
const FOOT_LEFT: At = [163, 300];
const FOOT_STEP: At = [193, 298];
const FOOT_A: At = [201.5, 312.5];
const FOOT_B: At = [229.5, 303.5];
const FOOT_C: At = [240, 313];
const FOOT_D: At = [275.5, 299];
const RIGHT_FOLD: At = [234, 216.5];
const RIGHT_FOLD_TOP: At = [267, 200];
const RIGHT_FOLD_CROSS: At = [282.5, 262];
const RIGHT_FOLD_CORNER: At = [281, 266];
const RIGHT_FOLD_FOOT: At = [250.5, 282];
const RIGHT_FOLD_MEET: At = [255, 257];
const LOW_FOLD: At = [96.5, 242.5];
const LOW_FOLD_FOOT: At = [101, 283];
const LOW_FOLD_BEND: At = [118, 283.5];
const LOW_FOLD_MEET: At = [157, 272];
/** How many of the page's units a pixel is: the figure's farthest corner, the lower right strip's point, stands 94 out. */
const K = 94 / Math.hypot(FOOT_D[0] - CX, FOOT_D[1] - CY);

const L1: At[] = [TOP_LEFT, FOLD_TOP, [126.5, 132, 1], TIE[1]];
const RIGHT_A: At[] = [TIP, [142.5, 98], [150.5, 134, 1], UPPER_JOIN, TIE[2]];
const LEFT_C: At[] = [C_TOP_LEFT, [163, 112, 1], UPPER_JOIN];
const RIGHT_C: At[] = [C_TOP_RIGHT, FLAP_ROOT, [187, 138, 1], TIE[3]];
const DIAGONAL: At[] = [LEFT_FOLD, LEFT_FOLD_CREASE, TIE[0]];
const LEFT_FOLD_EDGE: At[] = [LEFT_FOLD, LEFT_FOLD_KNEE, LEFT_FOLD_FOOT, LEFT_FOLD_HEEL, LEFT_FOLD_CREASE];
const T1: At[] = [TIE_LEFT[1], ...cordLine(1).slice(1, -1), TIE_RIGHT[1]];
const T2: At[] = [TIE_LEFT[2], ...cordLine(2).slice(1, -1), TIE_RIGHT[2]];
const D1: At[] = [TIE_FOOT[1], LOW_FOLD_MEET, FOOT_LEFT];
const D2: At[] = [TIE_FOOT[2], [176.5, 261.5, 1], FOOT_STEP, FOOT_A];
const D3: At[] = [TIE_FOOT[3], [202.5, 265.5, 1], FOOT_B];
const D4: At[] = [TIE_FOOT[4], [216.5, 253, 1], RIGHT_FOLD_FOOT, FOOT_D];
const D5: At[] = [TIE_FOOT[5], [222, 237, 1], RIGHT_FOLD_MEET, RIGHT_FOLD_CROSS];

/** Every printed line. */
const LINES: At[][] = [
  [TOP_LEFT, TIP], L1, RIGHT_A, LEFT_C, [C_TOP_LEFT, C_TOP_RIGHT], RIGHT_C, [C_TOP_RIGHT, FLAP_EDGE, FLAP_TIP, FLAP_FOOT, FLAP_ROOT],
  [LEFT_FOLD, FOLD_TOP], LEFT_FOLD_EDGE, DIAGONAL, [TIE[0], TIE_FOOT[0]], TIE_TOP, [TIE[3], TIE_FOOT[5]], T1, T2, TIE_BOTTOM,
  D1, D2, D3, D4, D5, [RIGHT_FOLD_MEET, RIGHT_FOLD, RIGHT_FOLD_TOP, RIGHT_FOLD_CROSS, RIGHT_FOLD_CORNER, RIGHT_FOLD_FOOT],
  [FOOT_LEFT, FOOT_STEP], [FOOT_A, FOOT_B, FOOT_C, FOOT_D], [LOW_FOLD_MEET, LOW_FOLD, LOW_FOLD_FOOT, LOW_FOLD_BEND, FOOT_LEFT],
];

/** The black pieces: the strips, the flaps and the tie, each closed by the printed lines round it. */
const PIECES: At[][] = [
  [TOP_LEFT, TIP, [142.5, 98], [150.5, 134, 1], UPPER_JOIN, TIE[2], TIE[1], [126.5, 132, 1], FOLD_TOP, TOP_LEFT],
  [LEFT_FOLD, FOLD_TOP, [126.5, 132, 1], TIE[1], TIE[0], LEFT_FOLD_CREASE, LEFT_FOLD],
  [...LEFT_FOLD_EDGE, LEFT_FOLD],
  [C_TOP_LEFT, C_TOP_RIGHT, FLAP_ROOT, [187, 138, 1], TIE[3], TIE[2], UPPER_JOIN, [163, 112, 1], C_TOP_LEFT],
  [C_TOP_RIGHT, FLAP_EDGE, FLAP_TIP, FLAP_FOOT, FLAP_ROOT, C_TOP_RIGHT],
  [...TIE, ...TIE_RIGHT.slice(1), ...[...TIE_FOOT].reverse().slice(1), ...[...TIE_LEFT].reverse().slice(1)],
  [TIE_FOOT[1], TIE_FOOT[2], [176.5, 261.5, 1], FOOT_STEP, FOOT_LEFT, LOW_FOLD_MEET, TIE_FOOT[1]],
  [TIE_FOOT[2], TIE_FOOT[3], [202.5, 265.5, 1], FOOT_B, FOOT_A, FOOT_STEP, [176.5, 261.5, 1], TIE_FOOT[2]],
  [TIE_FOOT[3], TIE_FOOT[4], [216.5, 253, 1], RIGHT_FOLD_FOOT, FOOT_D, FOOT_C, FOOT_B, [202.5, 265.5, 1], TIE_FOOT[3]],
  [TIE_FOOT[4], TIE_FOOT[5], [222, 237, 1], RIGHT_FOLD_MEET, RIGHT_FOLD_CROSS, RIGHT_FOLD_CORNER, RIGHT_FOLD_FOOT, [216.5, 253, 1], TIE_FOOT[4]],
  [RIGHT_FOLD, RIGHT_FOLD_TOP, RIGHT_FOLD_CROSS, RIGHT_FOLD_MEET, RIGHT_FOLD],
  [LOW_FOLD_MEET, FOOT_LEFT, LOW_FOLD_BEND, LOW_FOLD_FOOT, LOW_FOLD, LOW_FOLD_MEET],
];

/** A printed piece as a white band `w` wide, its middle on the piece. */
const bandOf = (p: Piece, w: number): Region => {
  if (p.t === "L") {
    const d = vunit(vsub(p.b, p.a));
    const n: V = [(-d[1] * w) / 2, (d[0] * w) / 2];

    return [seg(vadd(p.a, n), vadd(p.b, n)), seg(vadd(p.b, n), vsub(p.b, n)), seg(vsub(p.b, n), vsub(p.a, n)), seg(vsub(p.a, n), vadd(p.a, n))];
  }
  const outer = arcA(p.c, p.r + w / 2, p.a0, p.a1);
  const inner = arcA(p.c, p.r - w / 2, p.a1, p.a0);

  return [outer, seg(pieceEnd(outer), pieceStart(inner)), inner, seg(pieceEnd(inner), pieceStart(outer))];
};

const regions: Region[] = PIECES.map(run);
const inFigure = (p: V): boolean => regions.some((r) => inside(r, p));
/** Whether a printed piece has black on both sides of it: a white line; otherwise it is the figure's edge. */
const between = (p: Piece): boolean => {
  const a = pieceStart(p);
  const b = pieceEnd(p);
  const m: V = p.t === "L" ? vmul(vadd(a, b), 0.5) : [p.c[0] + p.r * Math.cos((p.a0 + p.a1) / 2), p.c[1] + p.r * Math.sin((p.a0 + p.a1) / 2)];
  const d = vunit(p.t === "L" ? vsub(b, a) : vsub(m, p.c));
  const n: V = p.t === "L" ? [-d[1], d[0]] : d;

  return inFigure(vadd(m, vmul(n, 0.8))) && inFigure(vsub(m, vmul(n, 0.8)));
};
const printed = LINES.flatMap(run).map((p) => ({ p, w: between(p) ? GAP : EDGE }));
/** Where printed pieces meet end to end, a disc as wide as the widest of them rounds the corner, so the white line or the edge turns without a step. */
const keyOf = (e: V): string => `${e[0].toFixed(3)},${e[1].toFixed(3)}`;
const meeting = new Map<string, { e: V; w: number; n: number }>();
for (const { p, w } of printed) {
  for (const e of [pieceStart(p), pieceEnd(p)]) {
    const m = meeting.get(keyOf(e));
    meeting.set(keyOf(e), { e, w: Math.max(w, m?.w ?? 0), n: (m?.n ?? 0) + 1 });
  }
}
const corners = [...meeting.values()].filter((m) => m.n > 1).map((m) => disc(m.e, m.w / 2));
const bands: Region[] = [...printed.map(({ p, w }) => bandOf(p, w)), ...corners];
const ink = (p: V): boolean => inFigure(p) && !bands.some((b) => inside(b, p));
/** A closed outline's area, from points along it: below nought, it runs clockwise. */
const areaOf = (loop: Region): number => {
  const points = loop.flatMap((p) => (p.t === "L" ? [p.a] : [0, 0.25, 0.5, 0.75].map((t): V => [p.c[0] + p.r * Math.cos(p.a0 + (p.a1 - p.a0) * t), p.c[1] + p.r * Math.sin(p.a0 + (p.a1 - p.a0) * t)])));

  return points.reduce((sum, p, i) => sum + (p[0] * points[(i + 1) % points.length][1] - points[(i + 1) % points.length][0] * p[1]) / 2, 0);
};
/** Each outline traced clockwise from its highest corner; an outline with no area, left where two cuts meet, is dropped. */
const figure = carveWhere([...regions.flat(), ...bands.flat()], ink)
  .filter((loop) => Math.abs(areaOf(loop)) > 0.01)
  .map((loop) => (areaOf(loop) < 0 ? loop : reversedRun(loop)))
  .map((loop) => {
    const top = loop.reduce((best, p, i) => (pieceStart(p)[1] > pieceStart(loop[best])[1] ? i : best), 0);

    return [...loop.slice(top), ...loop.slice(0, top)];
  });

export const hitotsuNoshiBuild = (c: Builder): void => {
  c.guideCircle(C0, 96);
  c.fill("noshi", toPath(figure, { k: 1 }), "evenodd");
};
