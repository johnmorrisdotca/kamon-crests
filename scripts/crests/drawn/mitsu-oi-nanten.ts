// 三つ追い南天, 1892 crest book, frame 23, left page, second row, fourth column.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, arcTo, circleCircle, onCircle } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { berry } from "../library/berry.ts";
import { branchTaper } from "../library/branch-taper.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { leafLens } from "../library/leaf-lens.ts";
import { PAPER } from "../library/part.ts";
import { arcThrough, frameLeaf } from "./nanten-frame-leaf.ts";

const motif = "nanten";
const turns = [0, 120, 240];
// A point `r` from the centre, `deg` clockwise from the top.
const polar = (r: number, deg: number): V => [r * Math.sin(deg * DEG), r * Math.cos(deg * DEG)];
const turned = ([x, y]: V, deg: number): V => {
  const cos = Math.cos(deg * DEG);
  const sin = Math.sin(deg * DEG);
  return [x * cos + y * sin, y * cos - x * sin];
};
function axis(from: V, to: V) {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const length = Math.hypot(dx, dy);
  return { centre: [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2] as V, turn: Math.atan2(dx, dy) / DEG, length, unit: [dx / length, dy / length] as V };
}

const nodeRadius = 16;
const [nodeLeft, nodeRight] = circleCircle([0, 0], R, [0, R], nodeRadius).sort((p, q) => p[0] - q[0]);
const node: Region = [arcTo({ c: [0, 0], r: R }, nodeRight, nodeLeft, true), arcTo({ c: [0, R], r: nodeRadius }, nodeLeft, nodeRight, true)];
const rimLeaf = frameLeaf({
  outer: [arcA([0, 0], R, 30 * DEG, 85 * DEG)],
  inner: [[9, 84], polar(72.4, 35), polar(R, 60)],
  vein: [[10, 90], polar(84, 35), polar(R, 60)],
  short: 9,
  paper: PAPER,
});
const leafRoot: V = [6, 93];
const leafTip: V = [64, 8.5];

const stemFoot: V = [-6, 82];
const lastBerry: V = [-4.5, 18];
const stemAxis = arcThrough([stemFoot, [-10, 50], lastBerry]);
const onStem = (share: number): V => onCircle(stemAxis.c, stemAxis.r, stemAxis.a0 + share * (stemAxis.a1 - stemAxis.a0));
const stemTip = onStem(.93);
const stemBend = (stemAxis.r - Math.sqrt(stemAxis.r ** 2 - Math.hypot(stemTip[0] - stemFoot[0], stemTip[1] - stemFoot[1]) ** 2 / 4)) / Math.hypot(stemTip[0] - stemFoot[0], stemTip[1] - stemFoot[1]);
const berrySize = 5;
const berries: readonly (readonly [at: V, share: number])[] = [
  [[3.7, 56.2], .30], [[4, 44.5], .48], [[3.1, 31.2], .68],
  [[-25.2, 54], .33], [[-23.2, 38.2], .58], [[-20.7, 23], .81],
];

/** Each of three nodes on the rim holds two rim leaves, one long leaf that points at the next node and a spray of seven berries. */
export function mitsuOiNantenBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.group(() => layerParts(c, () => {
    for (const turn of turns) {
      const { centre, turn: lean, length } = axis(turned(leafRoot, turn), turned(leafTip, turn));
      leafLens.build(c, centre, lean, length, { motif, width: .28, paper: PAPER });
    }
    for (const turn of turns) fillPart(c, motif, rimLeaf, { k: 1, turn }, PAPER);
    for (const turn of turns) fillPart(c, motif, rimLeaf, { k: 1, turn, mirror: true });
    for (const turn of turns) fillPart(c, motif, [node], { k: 1, turn }, PAPER);
  }));
  c.group(() => {
    for (const turn of turns) {
      const stem = axis(turned(stemFoot, turn), turned(stemTip, turn));
      branchTaper.build(c, stem.centre, stem.turn, stem.length, { motif, width: 2.6 / stem.length, tipWidth: 1.5 / stem.length, bend: stemBend });
      for (const [at, share] of berries) {
        const twig = axis(turned(onStem(share), turn), turned(at, turn));
        const reach = twig.length - berrySize + 1;
        const end: V = [twig.centre[0] + (reach - twig.length / 2) * twig.unit[0], twig.centre[1] + (reach - twig.length / 2) * twig.unit[1]];
        const run = axis(turned(onStem(share), turn), end);
        branchTaper.build(c, run.centre, run.turn, run.length, { motif, width: 1.9 / run.length, tipWidth: 1.4 / run.length, bend: .03 });
      }
    }
  });
  c.group(() => layerParts(c, () => {
    for (const turn of turns) {
      for (const [at] of berries) berry.build(c, turned(at, turn), 0, berrySize, { motif, paper: PAPER, keyline: PAPER });
      berry.build(c, turned(lastBerry, turn), 0, berrySize, { motif, paper: PAPER, keyline: PAPER });
    }
  }));
}
