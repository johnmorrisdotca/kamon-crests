// 三つ花守り (mitsu hana mamori), read from its own cell in the 1892 crest book (frame 31, left page, fourth row, third column
// from the right): two flat scrolls crossed on a ring, a hooked band over the top with a thin crescent under it, a ribbon down
// the right side from the upper scroll's end, a band with a round head on the left and a wide leaf below. The cell is drawn by
// hand and in outline; the ring and the scrolls are set about the middle, and the points are in units of the page from it.
import type { Builder } from "../../construct/builder.ts";
import { arcTo, carve, disc, onCircle, pieceEnd, reversedRun, seg, thickArc, thickSeg, vadd, vmul, vsub, vunit } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const motif = "gion-amulet";
const O: V = [0, 0];
const DEG = Math.PI / 180;
/** Every white line: round a piece that lies beside or over another, and inside the leaf, as the Gion amulet has it. */
const GAP = 2.5;
const RING_OUT = 63;
const RING_IN = 45;
/** A scroll: a flat bar through the middle at half a right angle, so wide and so long either way. */
const BAR = 20;
const BAR_END = 67.5;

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
const vein = (pieces: Piece[]): Region[] => pieces.map((piece) => (piece.t === "L" ? thickSeg(piece.a, piece.b, GAP) : thickArc(piece.c, piece.r, GAP, piece.a0, piece.a1)));
const on = (degrees: number, far = R): V => onCircle(O, far, degrees * DEG);
/** The point so far along the scroll that rises to the right, and so far across it to the upper left. */
const rising = (along: number, across = 0): V => [(along - across) / Math.SQRT2, (along + across) / Math.SQRT2];
/** The same on the scroll that falls to the right, across it to the upper right. */
const falling = (along: number, across = 0): V => [(along + across) / Math.SQRT2, (across - along) / Math.SQRT2];

// The hooked band over the top: a pointed tail on the left with a short second point under it, and the band round to the
// upper scroll's end.
const hookOuter = line(arcTo({ c: O, r: R }, on(143), on(72), false), [43, 81], [48.5, 66], rising(66.5, 7.5));
const hookInner = line(via(rising(58, 8.5), [37, 63], [5, 84]), [-45, 62]);
const hook: Region = [...hookOuter, seg(rising(66.5, 7.5), rising(58, 8.5)), ...hookInner, seg([-45, 62], on(143))];
const spur: Region = [seg([-45, 62], [-53, 57]), seg([-53, 57], [-36, 58]), seg([-36, 58], [-35, 66]), seg([-35, 66], [-45, 62])];

// The thin crescent between the band and the ring.
const crescent: Region = [via([-30, 57], [3, 71.5], [34, 54.5]), via([34, 54.5], [2, 61], [-30, 57])];

// The ribbon from the upper scroll's end down the right side, to a point against the leaf.
const ribbonOuter = line(arcTo({ c: O, r: R }, on(-40), on(12), true), [84.5, 52], [70, 62], [58, 62], rising(65, 8));
const ribbonInner = line(via(rising(65, -8), [62, 41.5], [69, 35]), [74, 5], [72, -16], [66, -27], [60, -33]);
const ribbon: Region = [...ribbonOuter, seg(rising(65, 8), rising(65, -8)), ...ribbonInner, seg([60, -33], [70, -40]), seg([70, -40], on(-40))];

// The band on the left: from the lower scroll end's corner up the side to a round head that stands against the ring.
const HEAD: Circle = { c: [-75, 17.5], r: 12.5 };
const bandOuter = line(via([-76, 30], [-87, 23.5], [-93.5, 10]), [-95.5, -8], [-88, -22.5], [-76, -29.5], [-63, -33.5], [-56, -36.5], rising(-65, 5.7));
const bandInner = line(via([-80, 10], [-83.5, -2], [-80.5, -10]), [-72, -16.5], [-62, -20], [-56, -25]);
const band: Region = [...bandOuter, seg(rising(-65, 5.7), [-56, -25]), ...reversedRun(bandInner), seg([-80, 10], [-76, 30])];

// The leaf below: its point under the crossing, a wing to the left and one that rises to a tip on the right.
const LEAF_LEFT = on(219.5);
const LEAF_RIGHT = on(-38);
const LEAF_TIP: V = [80.5, -25];
const foot = (degrees: number, far = R): V => on(-90 + degrees, far);
const leafEdge: Piece[] = [
  via(LEAF_RIGHT, foot(47, R + 0.5), foot(42, R - 3)),
  via(foot(42, R - 3), foot(37, R + 0.5), foot(32, R - 3)),
  arcTo({ c: O, r: R }, foot(31, R), foot(-31, R), false),
  via(foot(-32, R - 3), foot(-36.5, R + 0.5), foot(-41, R - 3)),
  via(foot(-41, R - 3), foot(-46, R + 0.5), LEAF_LEFT),
];
const leaf: Region = [
  via(LEAF_LEFT, [-48, -68.6], [-20, -70.5]), seg([-20, -70.5], rising(-64, -8)), seg(rising(-64, -8), O), seg(O, falling(66, 8)),
  ...line(leaving(falling(66, 8), vunit([1, 0.3]), [62, -35.5]), [72, -31], LEAF_TIP), via(LEAF_TIP, [76.3, -40], LEAF_RIGHT),
  leafEdge[0], leafEdge[1], seg(foot(32, R - 3), foot(31, R)), leafEdge[2], seg(foot(-31, R), foot(-32, R - 3)), leafEdge[3], leafEdge[4],
];
const veins: Piece[][] = [
  line(via([-20, -70.5], [-5, -80], [3, -85]), [15, -90], [26, -93.5]),
  [via([3, -85], [-12, -90.5], [-31, -92.5])],
  line(via([-27, -40.5], [0, -60], [30, -69]), [60, -67], [76.5, -59.3]),
  [seg([31, -44], [8.5, -62.8])],
  [seg([41, -54.5], [28.5, -68.8])],
];
const bites = [disc(foot(28, R - 2), 3.2), disc(foot(-28, R - 2), 3.2)];
// The paper under the two lobes of the leaf at the foot, between their edges and the cell's border.
const under: Region = [via([-31, -92.5], [-12, -90.5], [3, -85]), ...line(via([-20, -70.5], [-5, -80], [3, -85]), [15, -90], [26, -93.5]).slice(1), seg([26, -93.5], [26, -100]), seg([26, -100], [-31, -100]), seg([-31, -100], [-31, -92.5])];

export const mitsuHanaMamoriBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => layerParts(c, () => {
    fillPart(c, motif, carve([hook, spur], []), { k: 1 });
    fillPart(c, motif, [crescent], { k: 1 });
    fillPart(c, motif, [ribbon], { k: 1 });
    fillPart(c, motif, carve([band, disc(HEAD.c, HEAD.r)], []), { k: 1 });
    fillPart(c, motif, [disc(O, RING_OUT), disc(O, RING_IN)], { k: 1 }, GAP);
    fillPart(c, motif, carve([leaf], [...veins.flatMap(vein), ...bites, under]), { k: 1 }, GAP);
    fillPart(c, motif, [thickSeg(falling(-BAR_END), falling(BAR_END), BAR)], { k: 1 }, GAP);
    fillPart(c, motif, [thickSeg(rising(-BAR_END), rising(BAR_END), BAR)], { k: 1 }, GAP);
  }));
};
