// 中三つ蔓蔦, frame 22, left page, fourth row, second column. Three ivy leaves grow from the thin rim towards open paper.
import type { Builder } from "../../construct/builder.ts";
import { DEG, angleOf, arcTo, bowedArc, carve, disc, onCircle, pieceEnd, pieceStart, seg, thickArc, thickSeg, vdist } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";

const RIM = R - 6.4;
const EDGE = RIM - 1.5;
const HUB: V = [0, 47];
const circ = (degrees: number): V => [EDGE * Math.sin(degrees * DEG), EDGE * Math.cos(degrees * DEG)];
const band = (piece: Piece, width: number): Region => piece.t === "A"
  ? thickArc(piece.c, piece.r, width, piece.a0, piece.a1)
  : thickSeg(piece.a, piece.b, width);
const vein = (a: V, b: V, rise: number, width = 2): Region => band(bowedArc(a, b, rise), width);

const axis: V = [1, Math.sqrt(EDGE * EDGE - 1)];
const shoulder = circ(39);
const end = circ(59);
const upper = [
  arcTo({ c: [0, 0], r: EDGE }, axis, shoulder, false),
  bowedArc(shoulder, [28, 58], 4),
  bowedArc([28, 58], [1, 48], 2.5),
  seg([1, 48], axis),
];
const side = [
  arcTo({ c: [0, 0], r: EDGE }, circ(41), end, false),
  bowedArc(end, [42, 35], 2.7),
  bowedArc([42, 35], [3, 44], 3),
  bowedArc([3, 44], circ(41), 6),
];
const upperVeins = [
  vein([0, 54], [44, 66], 5), vein([0, 60], [36, 72], 5),
  vein([0, 66], [28, 77], 4.5), vein([0, 72], [22, 81], 3.5),
  vein([0, 78], [15, 84], 2), vein([0, 83], [8, 86], 1),
];
const sideRib = bowedArc([4, 46], [69, 42], 4.5);
const branch = (near: V, to: V, rise: number): Region => {
  if (sideRib.t !== "A") throw new Error("The ivy side rib must be an arc.");
  const root = onCircle(sideRib.c, sideRib.r, angleOf(sideRib.c, near));
  return vein(root, to, rise);
};
const sideVeins = [
  band(sideRib, 2),
  branch([27, 49], [33, 61], 2.5), branch([33, 49], [43, 63], 2.3),
  branch([39, 48], [52, 64], 2.4), branch([45, 48], [58, 57], 2),
  branch([11, 48], [23, 40], 2), branch([21, 49], [33, 41], 2),
  branch([31, 49], [44, 42], 1.8),
];
const keyline = disc(HUB, 9);
const upperInk = carve([upper], [keyline, ...upperVeins]);
const sideInk = carve([side], [keyline, ...sideVeins]);

const curlMarks: [V, V, number][] = [
  [[5, 42], [15, 34], 2], [[15, 34], [23, 24], 3],
  [[23, 24], [17, 17], 3], [[17, 17], [5, 19], 3],
  [[5, 19], [8, 24], 2],
];
const curl = carve([
  ...curlMarks.map(([a, b, rise]) => vein(a, b, rise, 4)),
  ...curlMarks.map(([, b]) => disc(b, 2)),
], [keyline]).map((loop) => loop.filter((piece) => vdist(pieceStart(piece), pieceEnd(piece)) > .0001));

export function chuMitsuTsuruTsutaBuild(c: Builder): void {
  c.precision(3);
  c.ring("ring-thin", R, 6.4);
  for (const turn of [0, 120, 240]) {
    c.group(() => layerParts(c, () => {
      for (const mirror of [false, true]) fillPart(c, "ivy", upperInk, { k: 1, turn, mirror });
      for (const mirror of [false, true]) fillPart(c, "ivy", sideInk, { k: 1, turn, mirror }, 1.7);
      for (const mirror of [false, true]) fillPart(c, "ivy", curl, { k: 1, turn, mirror });
      fillPart(c, "ivy", [disc(HUB, 7)], { k: 1, turn });
    }, true));
  }
}
