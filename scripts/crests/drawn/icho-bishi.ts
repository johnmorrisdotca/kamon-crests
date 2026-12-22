import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carve, disc, pieceEnd, reversedRun, rotated, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";

const motif = "ginkgo";
const paper = 2;

function band(piece: Piece): Region {
  return piece.t === "A"
    ? thickArc(piece.c, piece.r, paper, piece.a0, piece.a1)
    : thickSeg(piece.a, piece.b, paper);
}

const leftSeam: Piece[] = [
  seg([-96, 0], [-79, 0]),
  bowedArc([-79, 0], [-62, -4], 1.8),
  bowedArc([-62, -4], [-43, -7], 1.4),
  bowedArc([-43, -7], [-24, -8], 1.5),
  bowedArc([-24, -8], [0, 0], 2.6),
];
const seam = [...leftSeam, ...reversedRun(leftSeam.map((part) => rotated(part, Math.PI)))];
const upper = [...reversedRun(seam), seg([-96, 0], [0, 69]), seg([0, 69], [96, 0])];
const veins: Piece[] = [
  bowedArc([-31, 49], [-4, 44], -1.9),
  bowedArc([-4, 44], [68, 0], 13),
  bowedArc([-24, 47], [-60, 12], 3),
  bowedArc([-17, 45], [-25, 12], 1.2),
  bowedArc([-11, 45], [-2, 12], -1.9),
  bowedArc([-3, 44], [27, 5], -9),
];
const cuts = [...veins.map(band), disc([-57, -2], 4), disc([-6, 0.8], 3.7)];
const top = carve([upper], [
  ...seam.map(band),
  ...seam.slice(0, -1).map((piece) => disc(pieceEnd(piece), paper / 2)),
  ...cuts,
]);

export function ichoBishiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, 96);
  c.guideCircle(C0, 69);
  c.guideSpokes(4);
  c.fill(motif, toPath(top, { k: 1 }), "evenodd");
  c.fill(motif, toPath(top.map((loop) => loop.map((piece) => rotated(piece, Math.PI))), { k: 1 }), "evenodd");
}
