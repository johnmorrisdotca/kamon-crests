// 左右の対い蝶 from frame 34 L r1c3. Marks are quarter pixels of the frame from the crest's middle: across to the right, and up from the bodies' line, each the mean of the four printed quarters.
import type { Builder } from "../../construct/builder.ts";
import { carve, disc, mirrored, rotated, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked, stripRun } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";
import { PAPER } from "../library/part.ts";

const motif = "butterfly";
const k = 0.15;
const p = (x: number, y: number): V => [x * k, y * k];
const place = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]) => [...p(x, y), corner]);
const shape = (marks: readonly Mark[]): Region => smoothRun(place(marks));
const line = (marks: readonly Mark[], width = PAPER): Region[] => stripRun(place(marks), width);
const both = (half: readonly Mark[]): Region => shape([
  ...half,
  ...half.filter(([, y]) => y !== 0).map(([x, y, corner]): Mark => [x, -y, corner]).reverse(),
]);
const ticks = (x: number, y: number): Region[] => [
  ...line([[x - 36, y - 46, 1], [x, y - 56], [x + 36, y - 46, 1]]),
  ...line([[x - 40, y - 82, 1], [x, y - 94], [x + 40, y - 82, 1]]),
];

const hindwing = shape([
  [435, 452, 1], [492, 420], [520, 345, 1], [575, 285], [593, 165, 1], [622, 95], [628, 0, 1], [380, 0, 1], [380, 300, 1],
]);
const hindInk = carve([hindwing], [
  ...line([[394, 174, 1], [450, 130], [488, 40, 1]]),
  ...line([[484, 352, 1], [446, 268], [424, 156, 1]]),
  ...line([[527, 262, 1], [484, 200], [455, 124, 1]]),
  ...line([[562, 200, 1], [518, 158], [477, 82, 1]]),
  ...line([[592, 126, 1], [550, 102], [516, 40, 1]]),
]);
const forewing = shape([
  [66, 618, 1], [140, 615], [205, 588, 1], [270, 580], [325, 535, 1], [385, 512], [435, 452, 1],
  [410, 370], [394, 280], [393, 180], [402, 0, 1], [262, 0, 1], [216, 100], [172, 182], [127, 290], [104, 380], [82, 460], [74, 540],
]);
const rings = [[183, 510, 4.7], [319, 455, 4.2]] as const;
const foreInk = [
  ...carve([forewing], [
    ...line([[100, 352, 1], [160, 352], [208, 334, 1], [255, 330], [300, 310, 1], [345, 300], [396, 282, 1]]),
    ...line([[112, 318, 1], [168, 318], [212, 300, 1], [258, 296], [302, 276, 1], [346, 266], [396, 248, 1]]),
    ...line([[188, 272, 1], [222, 180], [270, 40, 1]]),
    ...line([[250, 252, 1], [275, 160], [308, 40, 1]]),
    ...line([[301, 236, 1], [318, 150], [338, 40, 1]]),
    ...line([[352, 220, 1], [359, 140], [369, 40, 1]]),
    ...rings.flatMap(([x, y, r]) => [disc(p(x, y), r), ...ticks(x, y)]),
  ]),
  ...rings.map(([x, y, r]) => disc(p(x, y), r - PAPER)),
];
const eye = p(180, 86);
const feeler = carve([
  disc(eye, 4.6),
  ...line([[176, 100, 1], [118, 235], [80, 390], [66, 455], [60, 505], [32, 533], [3, 506], [14, 478], [36, 474, 1]], 3),
  disc(p(36, 474), 1.5),
], [disc(eye, 3.2)]);
const abdomen = both([[380, 0, 1], [380, 46, 1], [470, 53], [560, 34], [630, 0, 1]]);
const thorax = both([[256, 0, 1], [256, 34, 1], [312, 53], [380, 38], [447, 0, 1]]);
const head = both([[117, 0], [128, 38], [182, 46], [236, 38], [250, 0]]);

const down = (loop: Region): Region => loop.map((piece) => rotated(mirrored(piece), Math.PI));
const flip = (part: Part): Part => ({ ink: part.ink.map(down), edge: part.edge === undefined ? undefined : down(part.edge) });
const hind: Part = { ink: hindInk, edge: hindwing };
const front: Part[] = [
  { ink: foreInk, edge: forewing },
  { ink: [...feeler, disc(eye, 1.6)], edge: feeler[0] },
];
const inks = stacked([
  hind, flip(hind),
  { ink: [abdomen], edge: abdomen },
  ...front.flatMap((part) => [part, flip(part)]),
  { ink: [thorax], edge: thorax },
  { ink: [head], edge: head },
], PAPER);

export function sayuNoMukaiChoBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  for (const place of [inks, inks.map((ink) => ink.map((loop) => loop.map(mirrored)))]) {
    c.group(() => {
      for (const ink of place) c.fill(motif, toPath(ink, { k: 1 }), "evenodd");
    });
  }
}
