// 三つ袋 (mitsu fukuro), read from its own cell in the 1892 crest book (frame 32, left page, third row, first column from the
// right): three drawstring bags, their pouches to the middle and their mouths round the outside. One bag is drawn upright from
// the means of the three printed bags and turned to the other two places. The points are in units of the page from its middle.
import type { Builder } from "../../construct/builder.ts";
import { arcTo, carve, disc, mirrored, pieceEnd, reversedRun, seg, thickArc, thickSeg, toPath, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const motif = "bag";
/** The pleats and the lips of the mouth, at the width the two-bag crest of the same page uses. */
const WHITE = 1.8;
/** How far the middle of the cord stands from the middle of the crest: the mean of the three printed bags. */
const CORD = 62.4;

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
/** A curve of the print: its first piece, then an arc to each point after it, each leaving the piece before without a bend. */
const line = (first: Piece, ...ends: V[]): Piece[] => ends.reduce((pieces, end) => [...pieces, goingOn(pieces[pieces.length - 1], end)], [first]);
const white = (pieces: Piece[]): Region[] => pieces.map((piece) => (piece.t === "L" ? thickSeg(piece.a, piece.b, WHITE) : thickArc(piece.c, piece.r, WHITE, piece.a0, piece.a1)));
const bothSides = (pieces: Piece[]): Piece[][] => [pieces, pieces.map(mirrored)];
/** A point of the rim: so many degrees round from the bag's upright, so far from the middle of the crest. */
const round = (degrees: number, far: number): V => [far * Math.sin((degrees * Math.PI) / 180), far * Math.cos((degrees * Math.PI) / 180)];

// The mouth, its right half: the under edge from the cord out to the tip, then the scalloped rim back to the top.
const TIP = round(58, 93.6);
const under = line(via([19.5, CORD + 1], [21.5, CORD + 5.2], [27.5, CORD + 6.6]), [47, CORD - 4.4], [66, CORD - 12], TIP);
const rim = [via(TIP, round(51, 96), round(44, 92.5)), via(round(44, 92.5), round(35, 95.8), round(26, 91.5)), via(round(26, 91.5), round(16.5, 95), round(7, 91.5))];
const mouth: Region = [...under, ...rim, via(round(7, 91.5), [0, 96], round(-7, 91.5)), ...reversedRun([...under, ...rim].map(mirrored)), seg([-19.5, CORD + 1], [19.5, CORD + 1])];
const lip = line(via([59, CORD - 1], [40, CORD + 8.5], [26, CORD + 13.5]), [15, CORD + 13.8], [9.5, CORD + 10], [8, CORD + 2]);

// The pouch, its right half from the foot up to the cord.
const side = line(leaving([0, CORD - 54.5], [1, 0], [18, CORD - 50.8]), [32, CORD - 42], [40, CORD - 29.4], [38.2, CORD - 18], [30.5, CORD - 8.5], [19.5, CORD - 1]);
const pouch: Region = [...side, seg([19.5, CORD - 1], [-19.5, CORD - 1]), ...reversedRun(side.map(mirrored))];
const pleat = [via([11, CORD - 5.5], [18, CORD - 17], [15.5, CORD - 31])];

const bag = (c: Builder, turn: number): void => {
  c.group(() => {
    c.fill(motif, toPath(carve([mouth], [...bothSides(lip).flatMap(white), thickSeg([0, CORD + 3.1], [0, CORD + 24], WHITE), disc(round(26, 90.2), 2.25), disc(round(-26, 90.2), 2.25)]), { k: 1, turn }), "evenodd");
    c.fill(motif, toPath(carve([pouch], [...bothSides(pleat).flatMap(white), thickSeg([0, CORD - 3.4], [0, CORD - 32], WHITE)]), { k: 1, turn }), "evenodd");
    c.fill(motif, toPath([thickSeg([-20.5, CORD], [20.5, CORD], 5.6), thickSeg([-17, CORD], [17, CORD], WHITE)], { k: 1, turn }), "evenodd");
  });
};

export const mitsuFukuroBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideSpokes(3, 0, R);
  for (const turn of [0, 120, 240]) bag(c, turn);
};
