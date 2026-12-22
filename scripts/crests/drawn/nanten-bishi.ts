// 南天菱, 1892 crest book, frame 23, left page, third row, third column.
import type { Builder } from "../../construct/builder.ts";
import { arcTo, lineCircle, onPage, seg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { berry } from "../library/berry.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { PAPER } from "../library/part.ts";
import { arcThrough, frameLeaf } from "./nanten-frame-leaf.ts";

const motif = "nanten";
const HIGH = 76;
const SIDE = Math.hypot(R, HIGH);
const top: V = [0, HIGH];
// A point `along` the upper right side from the top corner and `deep` inside it.
const at = (along: number, deep: number): V => [(along * R - deep * HIGH) / SIDE, HIGH - (along * HIGH + deep * R) / SIDE];

const nodeCentre: V = [0, 74];
const nodeRadius = 13.5;
const [nodeRight] = lineCircle(top, [R, 0], nodeCentre, nodeRadius).sort((p, q) => q[0] - p[0]);
const nodeLeft: V = [-nodeRight[0], nodeRight[1]];
const node: Region = [seg(nodeRight, top), seg(top, nodeLeft), arcTo({ c: nodeCentre, r: nodeRadius }, nodeLeft, nodeRight, true)];
const meet: V = [R - 8, 0];
const sideLeaf = frameLeaf({
  outer: [seg(meet, [R, 0]), seg([R, 0], at(10, 0))],
  inner: [at(11, 5), at(58, 19.3), meet],
  vein: [at(10, 3.6), at(60, 4), at(108, 3.2)],
  short: 0,
  paper: PAPER,
});
const stalk: Region = [arcThrough([[4.2, 63], [5.6, 50], [14, 33]]), seg([14, 33], [-14, 33]), arcThrough([[-14, 33], [-5.6, 50], [-4.2, 63]]), seg([-4.2, 63], [4.2, 63])];
const sideBerry = 5.4;
const sideOut = 10.8;
const sideRows = [31.5, 21];
const middle: readonly (readonly [at: V, size: number])[] = [[[0, 33.9], 5.5], [[0, 21.9], 5.3], [[0, 8.8], 6.6]];

/** Four leaves along the sides of a lozenge, tied at the top and the bottom corner. From each tie a bunch of seven berries hangs on a flared stalk towards the centre. */
export function nantenBishiBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, HIGH);
  c.guideLine(onPage([-100, 0], { k: 1 }), onPage([100, 0], { k: 1 }));
  c.guideLine(onPage([0, -100], { k: 1 }), onPage([0, 100], { k: 1 }));
  c.group(() => layerParts(c, () => {
    for (const turn of [0, 180]) {
      fillPart(c, motif, sideLeaf, { k: 1, turn });
      fillPart(c, motif, sideLeaf, { k: 1, turn, mirror: true });
    }
    for (const turn of [0, 180]) fillPart(c, motif, [stalk], { k: 1, turn });
    for (const turn of [0, 180]) fillPart(c, motif, [node], { k: 1, turn }, PAPER);
    for (const up of [1, -1]) {
      for (const y of up > 0 ? sideRows : [...sideRows].reverse()) {
        for (const x of [-sideOut, sideOut]) berry.build(c, [x, up * y], 0, sideBerry, { motif, paper: PAPER, keyline: PAPER });
      }
      for (const [[x, y], size] of middle) berry.build(c, [x, up * y], 0, size, { motif, paper: PAPER, keyline: PAPER });
    }
  }));
}
