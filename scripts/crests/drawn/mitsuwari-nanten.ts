// 三つ割り南天, 1892 crest book, frame 23, left page, first row, fourth column.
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
const turns = [0, 120, 240];
// A point `r` from the centre, `deg` clockwise from the top.
const polar = (r: number, deg: number): V => [r * Math.sin(deg * DEG), r * Math.cos(deg * DEG)];
const turned = (deg: number) => ([x, y]: V): V => {
  const cos = Math.cos(deg * DEG);
  const sin = Math.sin(deg * DEG);
  return [x * cos + y * sin, y * cos - x * sin];
};

const nodeCentre: V = [0, 100];
const nodeRadius = 18.5;
const [nodeLeft, nodeRight] = circleCircle([0, 0], R, nodeCentre, nodeRadius).sort((p, q) => p[0] - q[0]);
const node: Region = [arcTo({ c: [0, 0], r: R }, nodeRight, nodeLeft, true), arcTo({ c: nodeCentre, r: nodeRadius }, nodeLeft, nodeRight, true)];
const rimLeaf = frameLeaf({
  outer: [arcA([0, 0], R, 30 * DEG, 83 * DEG)],
  inner: [polar(90, 8), polar(74.6, 35), polar(R, 60)],
  vein: [polar(94, 7), polar(91.2, 35), polar(R, 60)],
  short: 10,
  paper: PAPER,
});
const spray: Spray = {
  foot: [-25, 78],
  through: [-38, 36],
  last: [-61.2, 5.2],
  berries: [
    [[-23.7, 36.7], .30], [[-33.3, 19.2], .52], [[-44.7, 7.9], .72],
    [[-46.7, 48.6], .22], [[-53.6, 35], .44], [[-62.5, 22.2], .66],
  ],
  size: 5.5,
};

/** Three leaves from three nodes meet at the centre. Between them, a spray of seven berries hangs from a leaf on the rim. */
export function mitsuwariNantenBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => layerParts(c, () => {
    for (const turn of turns) {
      fillPart(c, motif, rimLeaf, { k: 1, turn });
      fillPart(c, motif, rimLeaf, { k: 1, turn, mirror: true });
    }
    for (const turn of turns) leafLens.build(c, turned(turn)([0, R / 2]), turn + 180, R, { motif, width: .28, paper: PAPER });
    for (const turn of turns) fillPart(c, motif, [node], { k: 1, turn }, PAPER);
  }));
  c.group(() => {
    for (const turn of turns) sprayStems(c, motif, spray, turned(turn));
  });
  c.group(() => layerParts(c, () => {
    for (const turn of turns) sprayBerries(c, motif, spray, turned(turn));
  }));
}
