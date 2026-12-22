// 結び南天, 1892 crest book, frame 23, left page, fourth row, third column.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, arcTo, circleCircle } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { leafLens } from "../library/leaf-lens.ts";
import { PAPER } from "../library/part.ts";
import { frameLeaf } from "./nanten-frame-leaf.ts";
import { sprayBerries, sprayStems } from "./nanten-spray.ts";
import type { Spray } from "./nanten-spray.ts";

const motif = "nanten";
// A point `r` from the centre, `deg` clockwise from the top.
const polar = (r: number, deg: number): V => [r * Math.sin(deg * DEG), r * Math.cos(deg * DEG)];
const same = (p: V): V => p;
const mirrored = ([x, y]: V): V => [-x, y];

const nodeCentre: V = [0, 97.5];
const nodeRadius = 19;
const [nodeLeft, nodeRight] = circleCircle([0, 0], R, nodeCentre, nodeRadius).sort((p, q) => p[0] - q[0]);
const node: Region = [arcTo({ c: [0, 0], r: R }, nodeRight, nodeLeft, true), arcTo({ c: nodeCentre, r: nodeRadius }, nodeLeft, nodeRight, true)];
const rimLeaf = frameLeaf({
  outer: [arcA([0, 0], R, 0, 83 * DEG)],
  inner: [polar(86, 8), polar(62, 54), polar(R, 90)],
  vein: [polar(94.5, 8), polar(79, 51), polar(R, 90)],
  short: 8,
  paper: PAPER,
});
const hanging: Spray = {
  foot: [0, 81],
  last: [0, 13],
  berries: [
    [[-15, 59], .09], [[15, 59], .09],
    [[-15.5, 40], .41], [[15.5, 40], .41],
    [[-14, 24], .69], [[14, 24], .69],
  ],
  size: 6,
  lastSize: 6.5,
};
const rising: Spray = {
  foot: [9.5, -84],
  through: [30, -27],
  last: [42.5, 21],
  berries: [
    [[19.5, -14], .53], [[51, -21], .53],
    [[24, -2], .67], [[55, -6], .67],
    [[27.5, 11], .84], [[56, 7.5], .84],
  ],
  size: 5.5,
  lastSize: 8.5,
};

/** Four leaves round the rim, tied at the top and the bottom. A spray hangs from the top tie; a leaf and two sprays rise from the bottom one. */
export function musubiNantenBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => layerParts(c, () => {
    for (const turn of [0, 180]) {
      fillPart(c, motif, rimLeaf, { k: 1, turn });
      fillPart(c, motif, rimLeaf, { k: 1, turn, mirror: true });
    }
    leafLens.build(c, [0, -40], 0, 80, { motif, width: .34, paper: PAPER });
    for (const turn of [0, 180]) fillPart(c, motif, [node], { k: 1, turn }, PAPER);
  }));
  c.group(() => {
    sprayStems(c, motif, hanging, same);
    sprayStems(c, motif, rising, same);
    sprayStems(c, motif, rising, mirrored);
  });
  c.group(() => layerParts(c, () => {
    sprayBerries(c, motif, hanging, same);
    sprayBerries(c, motif, rising, same);
    sprayBerries(c, motif, rising, mirrored);
  }));
}
