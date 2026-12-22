// 花付き五つ葵, measured from its own cell in the 1892 crest book (伊呂波分新撰紋帳, frame 37, right page, third row, first column
// from the right: 花附五ッ葵) and drawn with compass and ruler. Units are the page's: the leaf tips stand 96 from the middle.
import { WEIGHT } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, mirrored, reversedRun, seg, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { R } from "../../construct/geo.ts";
import { bookLeaf, fillBookLeaf, lobeDiscs } from "./aoi-book-leaf.ts";
import type { BookLeaf } from "./aoi-book-leaf.ts";

const PART = "hollyhock";

// The leaf, tip out, about the point between its curls: its tip 40 beyond them, a round lobe of 16.5 about a point 12.5 to the side
// and 7 out, a curl of 4 about a point 6.5 to the side, a bud from 4 to 35 out and 3.75 either side, and five pointed blades a side.
const LEAF: BookLeaf = { tip: 40, lobe: { c: [12.5, 7], r: 16.5 }, curl: { c: [6.5, 0], r: 4 }, bud: { low: 4, high: 35, half: 3.75 }, veins: [22, 45, 68, 92, 120], blade: { share: 0.22, from: 5 } };
/** The point between a leaf's curls stands this far from the middle. */
const OUT = 56;
const K = R / (OUT + LEAF.tip);
const HUB = 14;
/** A leaf's stem, upright from the middle: one edge, from under the round middle to the line across the leaf's curls. */
const STEM: [V, V] = [[4, 12], [5.5, OUT]];

// A flower, pointing up from the middle: a stalk 4.5 wide opens into two wings, with a pointed petal between them and a ringed eye
// that a white line crosses.
const STALK = 2.25;
const OPEN: V = [STALK, 61];
const WING: V = [23, 79.5];
const INSIDE: V = [8.5, 81.5];
const POINT: V = [0, 93];
const EYE: V = [0, 78];
/** The white line inside the wings, from the middle line toward each wing's end. */
const FOLD: [V, V] = [[0, 66.5], [16.5, 76.5]];

const aoiPlace = (turn: number, reach: number): V => [reach * Math.sin(turn * DEG), reach * Math.cos(turn * DEG)];

export function hanatsukiItsutsuAoiBuild(c: Builder): void {
  c.precision(2);
  c.guideSpokes(10, 0, R);
  const hair = WEIGHT.hair;
  const parts = bookLeaf(LEAF, hair / K);
  // One stem runs from the round middle to each leaf, between the cell's two lines, and ends on the leaf's lobes' circles.
  const left = (p: V): V => [-p[0], p[1]];
  const stem = carve([[seg(STEM[0], STEM[1]), seg(STEM[1], left(STEM[1])), seg(left(STEM[1]), left(STEM[0])), seg(left(STEM[0]), STEM[0])]], lobeDiscs(parts, OUT, K, 0));
  const side = [seg([STALK, 12], OPEN), seg(OPEN, WING), seg(WING, INSIDE), seg(INSIDE, POINT)];
  const outline: Region = [...side, ...reversedRun(side.map(mirrored)), seg([-STALK, 12], [STALK, 12])];
  const fold = thickSeg(FOLD[0], FOLD[1], hair);
  const flower = [
    ...carve([outline], [fold, fold.map(mirrored), disc(FOLD[0], hair / 2), disc(FOLD[1], hair / 2), disc([-FOLD[1][0], FOLD[1][1]], hair / 2)]),
    disc(EYE, 4.5 + hair / 2),
    ...carve([disc(EYE, 4.5 - hair / 2)], [thickSeg([-6, EYE[1]], [6, EYE[1]], hair)]),
  ];
  for (const turn of [0, 72, 144, 216, 288]) {
    c.fill(PART, toPath(stem, { k: 1, turn }));
    fillBookLeaf(c, parts, { k: K, at: aoiPlace(turn, OUT * K), turn });
    c.fill(PART, toPath(flower, { k: 1, turn: turn + 36 }), "evenodd");
  }
  c.fill(PART, toPath([disc([0, 0], HUB)], { k: 1 }));
}
