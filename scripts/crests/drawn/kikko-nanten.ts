// 亀甲南天, 1892 crest book, frame 23, left page, third row, fourth column.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, disc, onCircle, seg, thickArc, touch } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { berry } from "../library/berry.ts";
import { fillPart, layerParts } from "../library/layers.ts";
import { leafLens } from "../library/leaf-lens.ts";
import { PAPER } from "../library/part.ts";
import { frameLeaf } from "./nanten-frame-leaf.ts";

const motif = "nanten";
const corner: V = [0, R];
const along: V = [Math.cos(-30 * DEG), Math.sin(-30 * DEG)];
const inward: V = [-.5, -Math.cos(30 * DEG)];
// A point `t` along the side from the clasp's corner and `d` inside it.
const at = (t: number, d: number): V => [corner[0] + t * along[0] + d * inward[0], corner[1] + t * along[1] + d * inward[1]];
const flip = ([x, y]: V): V => [-x, y];

const claspArm = 18;
const claspWidth = 9;
const claspHeel: V = [0, R - claspWidth / Math.cos(30 * DEG)];
const clasp: Region = [
  seg(corner, at(claspArm, 0)), seg(at(claspArm, 0), at(claspArm, claspWidth)), seg(at(claspArm, claspWidth), claspHeel),
  seg(claspHeel, flip(at(claspArm, claspWidth))), seg(flip(at(claspArm, claspWidth)), flip(at(claspArm, 0))), seg(flip(at(claspArm, 0)), corner),
];
const leaf = frameLeaf({
  outer: [seg(at(R, 0), at(13, 0))],
  inner: [at(13, 6), at(56, 22.5), at(R, 0)],
  vein: [at(13, 3), at(55, 10.5), at(R, 0)],
  short: 9,
  paper: PAPER,
});

const sideBerries: V[] = [[19.5, 31], [36, 15]];
const outerBerries: V[] = [[0, 37], [40, 0]];
const innerBerries: V[] = [[0, 19.5], [21, 0]];
const quarters: V[] = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
const leafTurn = 52;
const ovalWide = 12;
const ovalHigh = 9.8;
const ovalEnd = 7;
const ovalFlat = ((ovalWide - ovalEnd) ** 2 + ovalHigh ** 2 - ovalEnd ** 2) / (2 * (ovalHigh - ovalEnd));
const [jx, jy] = touch({ c: [0, ovalHigh - ovalFlat], r: ovalFlat }, { c: [ovalWide - ovalEnd, 0], r: ovalEnd });
const oval: Region = [
  arcTo({ c: [0, ovalHigh - ovalFlat], r: ovalFlat }, [jx, jy], [-jx, jy], true),
  arcTo({ c: [ovalEnd - ovalWide, 0], r: ovalEnd }, [-jx, jy], [-jx, -jy], true),
  arcTo({ c: [0, ovalFlat - ovalHigh], r: ovalFlat }, [-jx, -jy], [jx, -jy], true),
  arcTo({ c: [ovalWide - ovalEnd, 0], r: ovalEnd }, [jx, -jy], [jx, jy], true),
];
const shineCentre: V = [-.5, .4];
const ovalBerry = carve([oval], [
  thickArc(shineCentre, 5, PAPER, 90 * DEG, 174 * DEG),
  disc(onCircle(shineCentre, 5, 90 * DEG), PAPER / 2),
  disc(onCircle(shineCentre, 5, 174 * DEG), PAPER / 2),
]);

/** Six leaves between three clasps make the shell. Four leaves and seventeen berries make the rosette inside it. */
export function kikkoNantenBuild(c: Builder): void {
  c.precision(3);
  c.stepRound(R);
  c.group(() => layerParts(c, () => {
    for (const turn of [60, 180, 300]) {
      fillPart(c, motif, leaf, { k: 1, turn });
      fillPart(c, motif, leaf, { k: 1, turn, mirror: true });
      fillPart(c, motif, [clasp], { k: 1, turn }, PAPER);
    }
  }));
  c.group(() => layerParts(c, () => {
    const berries = (points: V[], size: number, signs: V[]) => {
      for (const [x, y] of points) {
        for (const [sx, sy] of signs) berry.build(c, [sx * x, sy * y], 0, size, { motif, paper: PAPER, keyline: PAPER });
      }
    };
    berries([sideBerries[0]], 11, quarters);
    berries([sideBerries[1]], 11, quarters);
    berries([outerBerries[0]], 11.5, [[1, 1], [1, -1]]);
    berries([outerBerries[1]], 11.5, [[1, 1], [-1, 1]]);
    berries([innerBerries[0]], 12, [[1, 1], [1, -1]]);
    berries([innerBerries[1]], 11.5, [[1, 1], [-1, 1]]);
    for (const turn of [leafTurn, 180 - leafTurn, 180 + leafTurn, 360 - leafTurn]) {
      leafLens.build(c, onCircle([0, 0], 33, (90 - turn) * DEG), turn, 46, { motif, width: .24, paper: PAPER, keyline: PAPER });
    }
    fillPart(c, motif, ovalBerry, { k: 1 }, PAPER);
  }));
}
