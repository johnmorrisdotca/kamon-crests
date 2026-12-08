import type { Builder } from "../../construct/builder.ts";
import { arcA, bowedArc, carve, DEG, disc, onCircle, pieceEnd, pieceStart, reversedRun, rotated, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";

const CENTRE: V = [0, 0];
const fifths = [0, 72, 144, 216, 288];

const gapAlong = (piece: Piece, width: number): Region =>
  piece.t === "A" ? thickArc(piece.c, piece.r, width, piece.a0, piece.a1) : thickSeg(piece.a, piece.b, width);

/** Frame 28 R r1c3: a five-step whirl of broad lobes, curled bands and split petals. */
export const nejiMokkoBuild = (c: Builder): void => {
  c.precision(3);
  const k = 0.62;
  const joint = onCircle(CENTRE, 119, 126 * DEG);
  const side: Region = [bowedArc(joint, [-64, 72], 2), bowedArc([-64, 72], [-46, 53], 2)];
  const nextSide = side.map((piece) => rotated(piece, -72 * DEG));
  const lobe: Region = [
    bowedArc(joint, pieceStart(nextSide[0]), 58),
    ...nextSide,
    seg(pieceEnd(nextSide[1]), [-46, 53]),
    ...reversedRun(side),
  ];
  const lobeGaps = [...side, ...nextSide].map((piece) => gapAlong(piece, 3.2));
  const lobes = carve([lobe], [disc(CENTRE, 97), ...lobeGaps]).map(reversedRun);
  for (const turn of fifths) c.fill("quince-lobes", toPath(lobes, { k, turn }));

  const outer = { c: CENTRE, r: 93 };
  const inner = { c: CENTRE, r: 84 };
  const tail = 131 * DEG;
  const curl = 69 * DEG;
  const band: Region = [
    arcA(CENTRE, outer.r, tail, curl),
    bowedArc(onCircle(outer.c, outer.r, curl), [36, 77], 4),
    bowedArc([36, 77], [22, 74], 4),
    bowedArc([22, 74], onCircle(inner.c, inner.r, curl), 3.5),
    arcA(CENTRE, inner.r, curl, tail),
    bowedArc(onCircle(inner.c, inner.r, tail), onCircle(outer.c, outer.r, tail), -2),
  ];
  for (const turn of fifths) c.fill("quince-lobes", toPath([band], { k, turn }));

  const points: [V, number][] = [
    [[-8, 12], 2], [[-33, 29], 4], [[-45, 40], 5], [[-39, 54], 3], [[-25, 57], 1],
    [[-17, 72], 4], [[-5, 79], 4], [[12, 74], 4], [[17, 61], 1.5],
    [[13, 46], -1], [[12, 30], 1], [[12, 17], 0],
  ];
  const petal = points.map(([point, bow], i) => bowedArc(point, points[(i + 1) % points.length][0], bow));
  const rib = gapAlong(bowedArc([-8, 20], [-11, 49], 5), 4);
  const petals = carve([petal], [rib, disc(CENTRE, 23)]).map(reversedRun);
  for (const turn of fifths) c.fill("karahana", toPath(petals, { k, turn }), "evenodd");
  c.fill("karahana", toPath([reversedRun(disc(CENTRE, 20))], { k }));
};
