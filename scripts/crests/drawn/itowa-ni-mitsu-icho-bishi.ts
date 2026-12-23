import type { Builder } from "../../construct/builder.ts";
import { arcTo, bowedArc, carve, disc, lineLine, mirrored, pieceEnd, pieceStart, reversed, reversedRun, seg, thickArc, thickSeg, toPath, vadd } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";

const motif = "ginkgo";
const white = 2;

const through = (a: V, b: V, c: V): Circle => {
  const mid = (p: V, q: V): V => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const normal = (p: V, q: V): V => [p[1] - q[1], q[0] - p[0]];
  const centre = lineLine(mid(a, b), vadd(mid(a, b), normal(a, b)), mid(b, c), vadd(mid(b, c), normal(b, c)));

  return { c: centre, r: Math.hypot(a[0] - centre[0], a[1] - centre[1]) };
};
const arc3 = (a: V, b: V, c: V): Piece => arcTo(through(a, b, c), a, c, (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0);
const band = (piece: Piece, w = white): Region => (piece.t === "A" ? thickArc(piece.c, piece.r, w, piece.a0, piece.a1) : thickSeg(piece.a, piece.b, w));
const vein = (piece: Piece): Region[] => [band(piece), disc(pieceStart(piece), white / 2), disc(pieceEnd(piece), white / 2)];
const other = (region: Region): Region => reversedRun(region.map(mirrored));
const both = (regions: Region[]): Region[] => [...regions, ...regions.map(other)];
const curl = (hole: V, out: V): Region[] => [disc(hole, 3.7), thickSeg(hole, out, white)];

const seam = arc3([82, -1], [46, 5.5], [12, -5]);

const tip: Circle = { c: [0, 63.7 - (8.5 ** 2 + 5.7 ** 2) / 11.4], r: (8.5 ** 2 + 5.7 ** 2) / 11.4 };
const shoulder: Piece[] = [
  arcTo(tip, [0, 63.7], [8.5, 58], false), seg([8.5, 58], [15, 50.5]), bowedArc([15, 50.5], [34, 36.5], 3.4),
  bowedArc([34, 36.5], [53, 27], 3.2), bowedArc([53, 27], [69, 14.5], 3.2), bowedArc([69, 14.5], [82, -1], 2.8),
];
const upperEdge: Region = [...shoulder, seam, seg([12, -5], [-12, -5])];
const upper: Region = [...upperEdge, reversed(mirrored(seam)), ...reversedRun(shoulder.map(mirrored))];

const lowerEdge: Region = [
  bowedArc([82, -1], [69, -17], 2.6), bowedArc([69, -17], [57.5, -27], 2.6), bowedArc([57.5, -27], [45.5, -39], 3),
  bowedArc([45.5, -39], [34.5, -46.5], 2.4), bowedArc([34.5, -46.5], [23.5, -52], 1.8), bowedArc([23.5, -52], [16, -56], 1), bowedArc([16, -56], [8, -60], 1),
  seg([8, -60], [0, -60]), seg([0, -60], [0, -5]), seg([0, -5], [12, -5]), reversed(seam),
];

const side = [arc3([14, -3.5], [6.6, -14], [4.3, -28]), arc3([4.3, -28], [4.4, -47], [6.8, -62])];
const stalk: Region = [...side, arc3([6.8, -62], [0, -65.5], [-6.8, -62]), ...reversedRun(side.map(mirrored)), arc3([-14, -3.5], [0, 1.2], [14, -3.5])];
const round = [stalk, ...stalk.flatMap((piece) => [band(piece, 2 * white), disc(pieceEnd(piece), white)])];

const upperVeins = [seg([0, 8], [0, 55]), ...[arc3([6.5, 8], [14, 24], [23, 37])].flatMap((piece) => [piece, mirrored(piece)]), ...[arc3([15.5, 6], [30, 12.8], [51, 16])].flatMap((piece) => [piece, mirrored(piece)])];
const neck = arc3([13, -6], [21, -16.5], [6, -27.5]);
const lowerVeins = [
  arc3([25.5, -15.5], [39.5, -10.7], [57, -8.5]), arc3([24, -25], [31, -27], [37, -32]),
  arc3([8, -28], [22.5, -35], [26.5, -52]), arc3([12.5, -34], [16.5, -42.5], [18.5, -58]),
];

const upperInk = carve([upper], [...round, band(seam), band(mirrored(seam)), ...upperVeins.flatMap(vein), ...both(curl([34, 31.5], [36, 42]))]);
const lowerInk = carve([lowerEdge], [...round, band(seam), band(neck), ...lowerVeins.flatMap(vein), ...curl([53.5, -22.5], [62, -31])]);

export function itowaNiMitsuIchoBishiBuild(c: Builder): void {
  c.precision(2);
  c.ring("ring-thin", R, 7.2);
  c.guideCircle(C0, 82);
  c.guideSpokes(4);
  c.fill(motif, toPath(upperInk, { k: 1 }), "evenodd");
  for (const mirror of [false, true]) c.fill(motif, toPath(lowerInk, { k: 1, mirror }), "evenodd");
  c.fill(motif, toPath([stalk], { k: 1 }));
}
