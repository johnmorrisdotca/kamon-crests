// 飾り熨斗 (kazari noshi), read from its own cell in the 1892 crest book (frame 26, right page, third row, fourth column from the
// right). The print is a line drawing of a noshi folded round an egg-shaped opening, bound at the foot by a tie of three cords, with a
// ribbon running out from the tie to a folded end on each side and two cut tails below. Here every strip, flap and cord is black, a
// printed line between two of them is a white line, and a printed line with the paper on one side is the figure's edge.
// The points are the print's, in the cell's pixels from the middle of the figure (x to the right, y up), each the mean of the left
// half and the mirrored right half, so that the two halves are exactly equal. Only the right half is written; the left is its mirror.
import type { Builder } from "../../construct/builder.ts";
import { C0, R } from "../../construct/geo.ts";
import { arcA, carveWhere, disc, inside, mirrored, pieceEnd, pieceStart, reversedRun, seg, shortArc, toPath, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

/** A white line between two black pieces is this wide, the printed line's middle down its middle; at the figure's edge the black stops half of it inside the line's middle. */
const GAP = 1.6;

/**
 * A point of the print. A point written with a third number is not a corner. With 1 the line runs as an arc through it to the next
 * point; with 2 the line runs on to it smoothly, as the arc that leaves the piece before without a bend.
 */
type At = [number, number] | [number, number, 1 | 2];

/** The point a part `t` of the way from one point of the print to another. */
const partway = (a: At, b: At, t: number): [number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** The circle through three points. */
const through3 = (a: V, b: V, c: V): { c: V; r: number } => {
  const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1]));
  const s = (p: V): number => p[0] * p[0] + p[1] * p[1];
  const centre: V = [(s(a) * (b[1] - c[1]) + s(b) * (c[1] - a[1]) + s(c) * (a[1] - b[1])) / d, (s(a) * (c[0] - b[0]) + s(b) * (a[0] - c[0]) + s(c) * (b[0] - a[0])) / d];

  return { c: centre, r: Math.hypot(a[0] - centre[0], a[1] - centre[1]) };
};

// The outline: the notch at the top, the point of the fold beside it, the shoulder, and down the side to the tie.
const NOTCH: At = [0, 128];
const APEX: At = [32, 143];
const SHOULDER: At = [118, 122];
const SIDE: At = [119.5, 30];
const TAB_ROOT: At = [107, -34];
const PINCH: At = [80, -78];
// The folds inside: where the outer fold's two arcs join, where the two inner lines run into one, the inner strip's corner and tip.
const OUTER_JOIN: At = [102.5, 44];
const MERGE: At = [44, -79.5];
const CORNER: At = [40.5, 70.5];
const INNER_JOIN: At = [50, -69.5];
const TIP: At = [5, 58];
const EGG_JOIN: At = [37, 24.5];
// The tie: 44 across and 32.5 high, with the lines that run into its side.
const TIE_TOP: At = [22, -89];
const TIE_UPPER: At = [22, -98];
const TIE_LOWER: At = [22, -110];
const RIBBON_END: At = [22, -119];
const TIE_FOOT: At = [22, -121.5];
const CORD_TOP: At = [7, -89];
const CORD_FOOT: At = [7, -121.5];
// The ribbon's folded end: its top edge, the flap that hangs from the crease, and the corner of the paper behind it.
const TAB_TOP: At = [138, -34];
const FLAP_FOOT: At = [134.5, -97.5];
const FLAP_HEEL: At = [106.5, -103];
const CREASE_FOOT: At = [111, -78];
const CREASE_TOP: At = partway(TAB_TOP, FLAP_FOOT, 5 / 63.5);
const BEHIND_TOP: At = partway(TAB_TOP, FLAP_FOOT, 29 / 63.5);
const BEHIND_TIP: At = [149, -78];
const BEHIND_FOOT: At = partway(TAB_TOP, FLAP_FOOT, 57.5 / 63.5);
/** The ribbon's lower edge leaves the flap's inner edge a little below the crease, and is one arc to the tie's side. */
const UNDER_START: At = partway(CREASE_FOOT, FLAP_HEEL, 5.5 / 25);
const UNDER: At = [75, -110, 1];
const RIBBON = through3([UNDER_START[0], UNDER_START[1]], [UNDER[0], UNDER[1]], [RIBBON_END[0], RIBBON_END[1]]);
// The two tails: the upper one leaves the ribbon's lower edge 35 out, and both are cut on one slant.
const TAIL_ROOT: At = [35, RIBBON.c[1] - Math.sqrt(RIBBON.r ** 2 - (35 - RIBBON.c[0]) ** 2)];
const TAIL_TIP: At = [80, -132];
const TAIL_FOOT: At = [45.5, -149];
const TAIL_PARTING: At = partway(TAIL_TIP, TAIL_FOOT, 0.5);
const PARTING_ROOT: At = [15, -121.5];

/** How many of the page's units a pixel is: the middle of the printed line at the shoulder, the farthest point of the print, stands on the layout circle. */
const K = R / Math.hypot(SHOULDER[0], SHOULDER[1]);
const at = (p: At): V => [p[0] * K, p[1] * K];

/** The arc that goes on from the end of a piece without a bend and reaches a point. */
const goingOn = (before: Piece, to: V): Piece => {
  const from = pieceEnd(before);
  const way: V = before.t === "L" ? vunit(vsub(before.b, before.a)) : vmul([-Math.sin(before.a1), Math.cos(before.a1)], before.a1 > before.a0 ? 1 : -1);
  const left: V = [-way[1], way[0]];
  const d = vsub(to, from);
  const radius = (d[0] * d[0] + d[1] * d[1]) / (2 * (d[0] * left[0] + d[1] * left[1]));

  return shortArc({ c: vadd(from, vmul(left, radius)), r: Math.abs(radius) }, from, to);
};
/** A run of the print's points as ruled lines and arcs. */
const run = (points: At[]): Piece[] => {
  const pieces: Piece[] = [];
  for (let i = 0; i + 1 < points.length; i += 1) {
    const a = at(points[i]);
    const next = points[i + 1];
    if (next[2] === 1) {
      const b = at(points[i + 2]);
      pieces.push(shortArc(through3(a, at(next), b), a, b));
      i += 1;
    } else if (next[2] === 2) pieces.push(goingOn(pieces[pieces.length - 1], at(next)));
    else pieces.push(seg(a, at(next)));
  }

  return pieces;
};

// The printed lines of the right half, each run from its first point to its last.
const [fromNotch] = run([NOTCH, APEX]);
const [shoulder, side, sideArc, sideFoot, toTie] = run([APEX, [72, 135, 1], SHOULDER, SIDE, [TAB_ROOT[0], TAB_ROOT[1], 2], [PINCH[0], PINCH[1], 2], TIE_LOWER]);
const outerFold = run([APEX, [75, 110, 1], OUTER_JOIN, [PINCH[0], PINCH[1], 2]]);
const [secondFold] = run([NOTCH, [84.8, 11.6, 1], MERGE]);
const [stripTop, stripSide, stripFoot, mergedFoot] = run([TIP, CORNER, [64.7, -8, 1], INNER_JOIN, [MERGE[0], MERGE[1], 2], [TIE_UPPER[0], TIE_UPPER[1], 2]]);
const egg = run([TIP, [22, 48, 1], EGG_JOIN, [TIE_TOP[0], TIE_TOP[1], 2]]);
const [tabTop, tabCorner, flapUpper, flapBehind, flapLower, flapFoot, flapHeel, flapInner] = run([TAB_ROOT, TAB_TOP, CREASE_TOP, BEHIND_TOP, BEHIND_FOOT, FLAP_FOOT, FLAP_HEEL, UNDER_START, CREASE_FOOT]);
const [crease] = run([CREASE_TOP, CREASE_FOOT]);
const [underRibbon, underTail] = run([UNDER_START, UNDER, TAIL_ROOT, [RIBBON_END[0], RIBBON_END[1], 2]]);
const behind = run([BEHIND_TOP, BEHIND_TIP, BEHIND_FOOT]);
const [tailTop, tailCutUpper, tailCutLower, tailUnder] = run([TAIL_ROOT, TAIL_TIP, TAIL_PARTING, TAIL_FOOT, CORD_FOOT]);
const [tailParting] = run([PARTING_ROOT, TAIL_PARTING]);
const [tieBesideStrip, tieBesideFold, tieBesideRibbon, tieBesideTail] = run([TIE_TOP, TIE_UPPER, TIE_LOWER, RIBBON_END, TIE_FOOT]);
const [tieTop] = run([CORD_TOP, TIE_TOP]);
const [tieFootInner, tieFootOuter] = run([CORD_FOOT, PARTING_ROOT, TIE_FOOT]);
const [cord] = run([CORD_TOP, CORD_FOOT]);
const tieSide = [tieBesideStrip, tieBesideFold, tieBesideRibbon, tieBesideTail];

const bothSides = (pieces: Piece[]): Piece[] => [...pieces, ...pieces.map(mirrored)];
/** The lines that cross the upright: the tie's top and foot between its two inner lines, and the opening's top between the two strips' tips. */
const [tieTopMiddle] = run([[-CORD_TOP[0], CORD_TOP[1]], CORD_TOP]);
const [tieFootMiddle] = run([[-CORD_FOOT[0], CORD_FOOT[1]], CORD_FOOT]);
const [betweenTips] = run([[-TIP[0], TIP[1]], TIP]);

/** Every printed line. The opening's top is not one of them: the print leaves it open, and the panel above it ends on it. */
const printed: Piece[] = [
  ...bothSides([
    fromNotch, shoulder, side, sideArc, sideFoot, toTie, ...outerFold, secondFold, stripTop, stripSide, stripFoot, mergedFoot, ...egg,
    tabTop, tabCorner, flapUpper, flapBehind, flapLower, flapFoot, flapHeel, flapInner, crease, underRibbon, underTail, ...behind,
    tailTop, tailCutUpper, tailCutLower, tailUnder, tailParting, ...tieSide, tieTop, tieFootInner, tieFootOuter, cord,
  ]),
  tieTopMiddle, tieFootMiddle,
];

/** The black pieces, each closed by the printed lines round it. */
const regions: Region[] = [
  ...[
    [shoulder, side, sideArc, sideFoot, ...outerFold],
    [fromNotch, secondFold, mergedFoot, tieBesideFold, toTie, ...outerFold],
    [stripTop, stripSide, stripFoot, mergedFoot, ...egg, tieBesideStrip],
    [tabTop, tabCorner, crease, flapInner, underRibbon, underTail, tieBesideRibbon, toTie, sideFoot],
    [flapUpper, flapBehind, flapLower, flapFoot, flapHeel, flapInner, crease],
    [flapBehind, ...behind],
    [underTail, tailTop, tailCutUpper, tailParting, tieFootOuter, tieBesideTail],
    [tieFootInner, tailParting, tailCutLower, tailUnder],
  ].flatMap((piece) => [piece, piece.map(mirrored)]),
  [betweenTips, ...bothSides([secondFold, stripFoot, stripSide, stripTop])],
  [tieTopMiddle, tieFootMiddle, ...bothSides([tieTop, ...tieSide, tieFootInner, tieFootOuter])],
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

const inFigure = (p: V): boolean => regions.some((r) => inside(r, p));
/** Where printed pieces meet end to end, a disc as wide as the line rounds the corner, so the white line or the edge turns without a step. */
const keyOf = (e: V): string => `${e[0].toFixed(3)},${e[1].toFixed(3)}`;
const meeting = new Map<string, { e: V; n: number }>();
for (const p of printed) {
  for (const e of [pieceStart(p), pieceEnd(p)]) meeting.set(keyOf(e), { e, n: (meeting.get(keyOf(e))?.n ?? 0) + 1 });
}
const corners = [...meeting.values()].filter((m) => m.n > 1).map((m) => disc(m.e, GAP / 2));
const bands: Region[] = [...printed.map((p) => bandOf(p, GAP)), ...corners];
const ink = (p: V): boolean => inFigure(p) && !bands.some((b) => inside(b, p));
/** A closed outline's area, from points along it: below nought, it runs clockwise. */
const areaOf = (loop: Region): number => {
  const points = loop.flatMap((p) => (p.t === "L" ? [p.a] : [0, 0.25, 0.5, 0.75].map((t): V => [p.c[0] + p.r * Math.cos(p.a0 + (p.a1 - p.a0) * t), p.c[1] + p.r * Math.sin(p.a0 + (p.a1 - p.a0) * t)])));

  return points.reduce((sum, p, i) => sum + (p[0] * points[(i + 1) % points.length][1] - points[(i + 1) % points.length][0] * p[1]) / 2, 0);
};
const lengthOf = (p: Piece): number => (p.t === "L" ? Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1]) : p.r * Math.abs(p.a1 - p.a0));
/** Each outline traced clockwise. An outline with no area, left where two cuts meet, is dropped, and so is a piece with no length, left where a corner's disc touches a line. */
const figure = carveWhere([betweenTips, ...bands.flat()], ink)
  .filter((loop) => Math.abs(areaOf(loop)) > 0.01)
  .map((loop) => loop.filter((p) => lengthOf(p) > 1e-4))
  .map((loop) => (areaOf(loop) < 0 ? loop : reversedRun(loop)));

export const kazariNoshiBuild = (c: Builder): void => {
  c.guideCircle(C0, R);
  c.fill("noshi", toPath(figure, { k: 1 }), "evenodd");
};
