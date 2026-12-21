// つるこうほね, frame 33 R r3c2. Three ribbed leaves a third of a turn apart, a forked vine between the upper pairs and a stalk with two curls below.
import type { Builder } from "../../construct/builder.ts";
import { DEG, disc, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Placing, Region } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { spatterdockLeaf } from "./spatterdock.ts";

const LEAF = .93;
const VINE = 4.6;

// A vine between two leaves, drawn pointing up: at its tip it splits in two, and each half runs on outward, turns over and curls back in. This
// is its right half: the curl, and the wider arc from the tip that touches the curl's circle from outside it.
const vine: Region[] = [
  thickSeg([0, 9], [0, 77], VINE),
  thickArc([15.22, 72.5], 15.88, VINE, -6 * DEG, 163.5 * DEG),
  thickArc([21.6, 72.5], 9.5, VINE, -197 * DEG, 0),
  disc([12.52, 75.28], VINE / 2),
];

// The stalk below the middle and the right one of its two curls, which turn up and inward. The link from the stalk's foot touches the curl's circle.
const stalk = thickSeg([0, -8], [0, -79], 7);
const foot: Region[] = [
  thickSeg([0, -79], [21.71, -85.38], VINE),
  thickArc([25.3, -73.2], 12.7, VINE, -112 * DEG, 170 * DEG),
  disc([12.79, -70.99], VINE / 2),
];

export function tsuruKohoneBuild(c: Builder): void {
  c.guideCircle(C0, R);
  const ink = (loops: Region[], placing: Placing): void => c.fill("spatterdock", toPath(loops, placing), "evenodd");
  for (const turn of [0, 120, 240]) {
    ink([thickSeg([0, 8], [0, 31], 4.6)], { k: LEAF, turn });
    ink(spatterdockLeaf, { k: LEAF, turn });
  }
  for (const turn of [60, 300]) {
    for (const part of vine) {
      ink([part], { k: 1, turn });
      ink([part], { k: 1, turn, mirror: true });
    }
  }
  ink([stalk], { k: 1 });
  for (const part of foot) {
    ink([part], { k: 1 });
    ink([part], { k: 1, mirror: true });
  }
  ink([disc([0, 0], 10)], { k: 1 });
}
