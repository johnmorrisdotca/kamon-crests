import type { Builder } from "../../construct/builder.ts";
import { C0 } from "../../construct/geo.ts";
import { bowedArc, carve, mirrored, reversedRun, rotated, seg, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";

const WHITE = 2.4;

/** The points below are read with y running down the page, as on the cell; this turns a region the right way up. */
const upright = (region: Region): Region => region.map((piece) => rotated(mirrored(piece), Math.PI));

/** A white fold from `from` to `to`, bent by `bow`, as a band of one width. */
const fold = (from: V, to: V, bow: number): Region => {
  const arc = bowedArc(from, to, bow);
  if (arc.t !== "A") throw new Error("A fold needs a compass arc.");
  return thickArc(arc.c, arc.r, WHITE, arc.a0, arc.a1);
};

/** A run of points joined by shallow arcs, each bulging the same way. */
const scallops = (points: V[], bow: number): Region => points.slice(1).map((to, i) => bowedArc(points[i] as V, to, bow));

/**
 * The paper-mulberry flower of the 1891 book, frame 20: three broad petals spread behind, two hang in front, and a stalk comes
 * out between them. The right half is read from the cell and the left half is its mirror image.
 */
export const hanaKajiStalkedBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, 96);

  const crown = scallops([[-13, -68], [13, -68]], -3);
  const half: Region = [
    ...scallops([[13, -68], [27, -62], [39, -54], [44, -42]], -2.5),
    ...scallops([[44, -42], [63, -37], [79, -29], [89, -16], [91, -2], [85, 11], [74, 22]], -3),
    ...scallops([[74, 22], [70, 35], [63, 45], [52, 53], [37, 57], [23, 54], [12, 47]], -2.5),
    seg([12, 47], [0, 40]),
  ];
  const body: Region = [...crown, ...half, ...reversedRun(half.map(mirrored))];
  const stalk: Region = [seg([-6, 38], [6, 38]), bowedArc([6, 38], [12, 69], -2), seg([12, 69], [-12, 69]), bowedArc([-12, 69], [-6, 38], -2)];

  const right: Region[] = [
    ...([
      [[5, 14], [7.5, -53]], [[10, 12], [15.5, -44]], [[14, 11], [24, -40]], [[19, 10], [31, -32]], [[24, 10], [39, -32]],
      [[30, 10], [47, -27]], [[37, 9], [55, -23]], [[43, 9], [63, -18]], [[50, 9], [71, -13]], [[56, 10], [77, -5]], [[62, 12], [80, 4]],
    ] as [V, V][]).map(([from, to]) => fold(from, to, -1.6)),
    fold([0, 16], [30, 10.5], 1.5),
    fold([30, 10.5], [57, 9.5], 1),
    fold([57, 9.5], [75, 22], 3),
    ...([
      [[9, 19], [24, 46]], [[17, 16], [33, 47]], [[25, 15], [41, 46]], [[33, 14], [49, 42]], [[41, 13], [56, 36]], [[50, 13], [62, 29]],
    ] as [V, V][]).map(([from, to]) => fold(from, to, 1.6)),
    fold([3.6, 18], [9.6, 48], -0.8),
  ];
  const left = right.map((region) => region.map(mirrored));
  const axis = [thickSeg([0, 14], [0, -61], WHITE), thickSeg([0, 21], [0, 64], WHITE)];

  c.fill("paper-mulberry", toPath(carve([body, stalk].map(upright), [...right, ...left, ...axis].map(upright)), { k: 1 }), "evenodd");
};
