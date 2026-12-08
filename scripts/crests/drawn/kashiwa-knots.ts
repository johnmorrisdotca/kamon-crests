import type { Builder } from "../../construct/builder.ts";
import { bowedArc, carveWhere, DEG, disc, inside, pieceStart, reversedRun, rotated, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

const lowerTip = (reach: number): V => [reach * Math.sqrt(3) / 2, -reach / 2];

const contour = (stations: [V, number][], reach: number): Region =>
  stations.map(([start, bow], index) => bowedArc(start, stations[index + 1]?.[0] ?? lowerTip(reach), bow));

function drawKnot(c: Builder, outer: Region, inner: Region, scale: number, crossing: V): void {
  const a = pieceStart(outer[0]);
  const b = pieceStart(inner[0]);
  const strand = [...outer, seg(lowerTip(a[1]), lowerTip(b[1])), ...reversedRun(inner), seg(b, a)];
  const above = strand.map((piece) => rotated(piece, 120 * DEG));
  const near = disc(crossing, 35);
  const slits = above.map((piece) => piece.t === "A"
    ? thickArc(piece.c, piece.r, 3.8, piece.a0, piece.a1)
    : thickSeg(piece.a, piece.b, 3.8));
  const ink = carveWhere([...strand, ...above, ...near, ...slits.flat()], (p) =>
    inside(strand, p) && !(inside(near, p) && (inside(above, p) || slits.some((slit) => inside(slit, p)))));
  c.precision(3);
  for (const turn of [0, 120, 240]) c.fill("oak", toPath(ink.map(reversedRun), { k: scale, turn }), "evenodd");
}

/** The scalloped oak knot in frame 17 R r4c1, repeated in exact thirds. */
export function musubiGashiwaBuild(c: Builder): void {
  drawKnot(c,
    contour([[[0, 168], -8], [[-22, 137], -6], [[-43, 105], -5], [[-48, 74], -6], [[-57, 51], -5], [[-50, 31], -5], [[-45, 4], -5], [[-32, -30], -6], [[5, -62], -7], [[31, -78], -7], [[64, -81], -7], [[106, -87], -6]], 168),
    contour([[[0, 146], -6], [[-12, 116], -8], [[-33, 84], -6], [[-37, 57], -5], [[-43, 32], -4], [[-39, 4], -6], [[-26, -23], -6], [[0, -43], -6], [[24, -56], -6], [[54, -61], -7], [[90, -64], -4]], 146),
    .55, [-24, -38]);
}

/** The smooth oak knot in frame 17 R r3c1 keeps the same order at the three crossings. */
export function itowaNiMusubiGashiwaBuild(c: Builder): void {
  drawKnot(c,
    contour([[[0, 151], -111]], 151),
    contour([[[0, 134], -94]], 134),
    .62, [-22, -40]);
}
