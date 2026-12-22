import type { Builder } from "../../construct/builder.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { bowedArc, carve, disc, pieceEnd, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import { C0 } from "../../construct/geo.ts";

const motif = "ginkgo";
const paper = 2;

function band(piece: Piece): Region {
  return piece.t === "A"
    ? thickArc(piece.c, piece.r, paper, piece.a0, piece.a1)
    : thickSeg(piece.a, piece.b, paper);
}

const upperEdge: Piece[] = [
  seg([-96, 0], [-78, 1]),
  bowedArc([-78, 1], [-64, -2], -1),
  bowedArc([-64, -2], [-43, -3], -1),
  bowedArc([-43, -3], [-25, -5], -2),
  bowedArc([-25, -5], [-7, -4.5], -1.8),
  bowedArc([-7, -4.5], [10, -2], -1),
  bowedArc([10, -2], [29, 3], -1.4),
  bowedArc([29, 3], [14, 11], 0.6),
];
const lowerEdge: Piece[] = [
  bowedArc([14, 11], [31, 9], 3),
  bowedArc([31, 9], [48, 5], 4),
  bowedArc([48, 5], [64, 2.5], 1.4),
  bowedArc([64, 2.5], [82, 0], 1.6),
  seg([82, 0], [96, 0]),
];
const seam = [...upperEdge, ...lowerEdge];
const lozenge: Region = [seg([-96, 0], [0, -69]), seg([0, -69], [96, 0]), seg([96, 0], [0, 69]), seg([0, 69], [-96, 0])];
const veins: Piece[] = [
  bowedArc([-31, 49], [-4, 44], -1.9),
  bowedArc([-4, 44], [66, 3], 13),
  bowedArc([-24, 47], [-60, 12], 3),
  bowedArc([-17, 45], [-25, 12], 1.2),
  bowedArc([-11, 45], [-2, 12], -1.9),
  bowedArc([-3, 40], [14, 11], -3.4),
  bowedArc([-70, -3], [-3, -46], -7),
  bowedArc([-3, -46], [11, -39], 1.6),
  bowedArc([11, -39], [30.5, -47], 3),
  bowedArc([3.5, -41], [-11, -11], -3.4),
  bowedArc([12.4, -38], [9.6, -7], -0.8),
  bowedArc([22, -40], [35.6, 1], -2.4),
  bowedArc([29, -43], [77, -6.5], 2),
];
const curls: V[] = [[-56.5, 2.6], [-4.5, 0.6], [64, -2.4]];
const leaves = carve([lozenge], [
  ...[...seam, ...veins].map(band),
  ...seam.slice(0, -1).map((piece) => disc(pieceEnd(piece), 1.1)),
  ...([[-4, 44], [-3, -46], [11, -39]] as V[]).map((joint) => disc(joint, 1.05)),
  ...curls.map((centre) => disc(centre, 5.2)),
]);

export function ichoBishiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, 96);
  c.guideCircle(C0, 69);
  c.guideSpokes(4);
  c.fill(motif, toPath([...leaves, ...curls.map((centre) => disc(centre, 3.2))], { k: 1 }), "evenodd");
}
