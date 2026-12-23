import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, bowedArc, carve, disc, lineLine, mirrored, onCircle, pieceEnd, pieceStart, reversedRun, seg, thickArc, thickSeg, toPath, vadd } from "../../construct/compass.ts";
import type { Circle, Piece, Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const motif = "shuttlecock";
const paper = 2;
const band = 2.4;
const bead = 12;
const quill = { upright: 9.7, level: 7 };
const rim: Circle = { c: [0, 0], r: R };

const through = (a: V, b: V, c: V): Circle => {
  const mid = (p: V, q: V): V => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const normal = (p: V, q: V): V => [p[1] - q[1], q[0] - p[0]];
  const centre = lineLine(mid(a, b), vadd(mid(a, b), normal(a, b)), mid(b, c), vadd(mid(b, c), normal(b, c)));

  return { c: centre, r: Math.hypot(a[0] - centre[0], a[1] - centre[1]) };
};
const arc3 = (a: V, b: V, c: V): Piece => arcTo(through(a, b, c), a, c, (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0);
const line = (piece: Piece): Region => (piece.t === "A" ? thickArc(piece.c, piece.r, paper, piece.a0, piece.a1) : thickSeg(piece.a, piece.b, paper));
const vein = (piece: Piece): Region[] => [line(piece), disc(pieceStart(piece), paper / 2), disc(pieceEnd(piece), paper / 2)];
const atRim = (deg: number): V => onCircle([0, 0], R, deg * DEG);
const rimArc = (from: number, to: number): Piece => arcTo(rim, atRim(from), atRim(to), to > from);

const long = carve(
  [[arc3(atRim(85), [41, 70], [70, 0]), seg([70, 0], atRim(-13)), rimArc(-13, 85)]],
  [line(arc3([25.5, 91.6], [65, 57], [82, -4]))],
);
const short = carve(
  [[arc3([68, -18], [42, -64], atRim(-85)), rimArc(-85, -22), seg(atRim(-22), [68, -18])]],
  [line(arc3([78, -28], [54, -66], [25.5, -91.6]))],
);
const feather = carve(
  [[arc3([35.5, 33.5], [66, 15], atRim(-13.5)), rimArc(-13.5, -23), seg(atRim(-23), [63.5, -29]), arc3([63.5, -29], [49, -2], [35.5, 33.5])]],
  vein(arc3(atRim(-21.5), [65, -8.5], [43, 21])),
);

const crown: V = [0, 72];
/** What lies past the middle of a spray, half a white line in. */
const beyond: Region = [seg([1, 0], [1, 100]), seg([1, 100], [-20, 100]), seg([-20, 100], [-20, 0]), seg([-20, 0], [1, 0])];
const leaflet = (tip: V, upper: number, lower: number, reach: number): Region[] => {
  const share = (t: number): V => [crown[0] + (tip[0] - crown[0]) * t, crown[1] + (tip[1] - crown[1]) * t];

  return carve([[bowedArc(crown, tip, upper), bowedArc(tip, crown, lower)]], [beyond, ...vein(bowedArc(share(0.2), share(reach), (upper - lower) / 2))]);
};
const outerLeaf = leaflet([54, 32], 10.5, 4.5, 0.86);
const innerLeaf = leaflet([28, 20.5], 7.5, 6.5, 0.84);
const other = (region: Region[]): Region[] => region.map((loop) => reversedRun(loop.map(mirrored)));

const stem = (end: V, width: number): Region[] => carve([thickSeg([0, 0], end, width)], [disc([0, 0], bead + paper)]);
const upright = stem([0, 60], quill.upright);
const level = stem([56, 0], quill.level);

export const yotsuHaneBuild = (c: Builder): void => {
  c.precision(2);
  c.guideCircle(C0, R);
  c.guideCircle(C0, R - band);
  c.guideSpokes(4);
  c.fill(motif, toPath([disc([0, 0], R), disc([0, 0], R - band)], { k: 1 }), "evenodd");
  c.fill(motif, toPath([disc([0, 0], bead)], { k: 1 }));
  for (const turn of [0, 180]) {
    c.group(() => layerParts(c, () => {
      const placing = { k: 1, turn };
      fillPart(c, motif, upright, placing);
      fillPart(c, motif, level, placing);
      for (const leaf of [outerLeaf, innerLeaf]) for (const side of [leaf, other(leaf)]) fillPart(c, motif, side, placing, paper);
      fillPart(c, motif, long, placing);
      fillPart(c, motif, short, placing);
      fillPart(c, motif, feather, placing, paper);
    }));
  }
};
