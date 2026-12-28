import type { Builder } from "../../construct/builder.ts";
import { arcTo, lineCircle, onPage, seg } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { berry } from "../library/berry.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { PAPER } from "../library/part.ts";
import { arcThrough, frameLeaf } from "./nanten-frame-leaf.ts";

const motif = "nanten";
const height = 79;
const side = Math.hypot(R, height);
const top: V = [0, height];
const at = (along: number, deep: number): V => [
  (along * R - deep * height) / side,
  height - (along * height + deep * R) / side,
];

const centre: V = [0, 77];
const radius = 15;
const [right] = lineCircle(top, [R, 0], centre, radius).sort((p, q) => q[0] - p[0]);
const left: V = [-right[0], right[1]];
const node: Region = [seg(right, top), seg(top, left), arcTo({ c: centre, r: radius }, left, right, true)];
const meet: V = [R - 8, 0];
const leaf = frameLeaf({
  outer: [seg(meet, [R, 0]), seg([R, 0], at(11, 0))],
  inner: [at(12, 6), at(58, 20), meet],
  vein: [at(11, 3.6), at(58, 4), at(108, 3.5)],
  short: 0,
  paper: PAPER,
});
const stalk: Region = [
  arcThrough([[3, 65], [6, 50], [16, 36]]),
  seg([16, 36], [-16, 36]),
  arcThrough([[-16, 36], [-6, 50], [-3, 65]]),
  seg([-3, 65], [3, 65]),
];

export function nantenBishiHanareFusaBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  c.guideCircle(C0, height);
  c.guideLine(onPage([-100, 0], { k: 1 }), onPage([100, 0], { k: 1 }));
  c.guideLine(onPage([0, -100], { k: 1 }), onPage([0, 100], { k: 1 }));
  c.group(() => layerParts(c, () => {
    for (const turn of [0, 180]) {
      fillPart(c, motif, leaf, { k: 1, turn });
      fillPart(c, motif, leaf, { k: 1, turn, mirror: true });
      fillPart(c, motif, [stalk], { k: 1, turn });
      fillPart(c, motif, [node], { k: 1, turn }, PAPER);
    }
    const options = { motif, paper: PAPER, keyline: PAPER };
    for (const up of [1, -1]) {
      for (const y of up > 0 ? [32, 21.5] : [21.5, 32]) {
        for (const x of [-10.8, 10.8]) berry.build(c, [x, up * y], 0, 5.5, options);
      }
      for (const y of up > 0 ? [39.5, 29, 18.5] : [18.5, 29, 39.5]) {
        berry.build(c, [0, up * y], 0, 5.6, options);
      }
    }
  }, true));
}
