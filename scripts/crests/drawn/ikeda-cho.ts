// 池田蝶 from frame 34 R r1c1. Marks are quarter pixels of the frame from the crest's middle, for the lower butterfly.
import type { Builder } from "../../construct/builder.ts";
import { DEG, arcTo, carve, disc, mirrored, rotated, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked, stripRun } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";
import { PAPER } from "../library/part.ts";

const motif = "butterfly";
const k = 0.149;
const p = (x: number, y: number): V => [x * k, -y * k];
const place = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]) => [...p(x, y), corner]);
const shape = (marks: readonly Mark[]): Region => smoothRun(place(marks));
const line = (marks: readonly Mark[]): Region[] => stripRun(place(marks), PAPER);
const both = (half: readonly Mark[]): Region => shape([
  ...half,
  ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse(),
]);
/** A point at a distance from the crest's middle, turned from the butterfly's axis by some degrees. */
const about = (r: number, turn: number, corner?: 1): Mark => [r * Math.sin(turn * DEG), r * Math.cos(turn * DEG), corner];

const opening = { c: [0, 0] as V, r: 350 * k };
const tip = about(350, 63, 1);
const outer = smoothRun(place([
  tip, [324, 236], [364, 318, 1], [348, 378], [358, 440, 1], [320, 498], [313, 562, 1],
]), false);
const foot: V = [0, -opening.r];
const forewing: Region = [
  ...outer,
  ...smoothRun(place([[313, 562, 1], [165, 498], [0, 492, 1]]), false),
  { t: "L", a: p(0, 492), b: foot },
  arcTo(opening, foot, p(tip[0], tip[1]), true),
];
const foreInk = carve([forewing], [
  ...line([[186, 280, 1], [184, 372], [212, 438, 1], [198, 474], [196, 530, 1]]),
  ...line([[0, 424, 1], [100, 394], [186, 388, 1]]),
  ...line([[0, 478, 1], [110, 452], [204, 450, 1]]),
  ...[[284, 322], [284, 396], [272, 470]].map(([x, y]) => disc(p(x, y), 2.4)),
]);
const hindwing = shape([[313, 562, 1], [262, 574], [225, 604, 1], [174, 606], [128, 643, 1], [60, 632], [0, 646, 1], [0, 440, 1], [200, 440, 1]]);
const hindInk = carve([hindwing], line([[0, 594, 1], [62, 576], [116, 582, 1], [150, 550], [194, 554, 1], [220, 532], [250, 520, 1]]));
const abdomen = both([[0, 480, 1], [38, 480, 1], [42, 540], [0, 650, 1]]);
const thorax = both([[0, 388, 1], [40, 388, 1], [38, 440], [0, 520, 1]]);
const head = both([[0, 298], [30, 304], [35, 340], [42, 388, 1], [0, 394]]);
const eye = p(58, 346);
const feeler = carve([
  ...stripRun(place([about(332, 8, 1), about(331, 24), about(328, 36), about(323, 43.5), about(316.6, 47), about(301, 48.2), about(285.4, 47), about(279, 44), about(285, 41, 1)]), 2.6),
  disc(p(about(285, 41)[0], about(285, 41)[1]), 1.7),
], []);

const flipped = (loops: Region[]): Region[] => loops.map((loop) => loop.map(mirrored));
const flip = (part: Part): Part => ({ ink: flipped(part.ink), edge: part.edge?.map(mirrored) });
const wings: Part[] = [
  { ink: hindInk, edge: hindwing },
  { ink: foreInk, edge: forewing },
  { ink: feeler, edge: feeler[0] },
  { ink: [disc(eye, 3.2), disc(eye, 1.7)], edge: disc(eye, 3.2) },
];
const inks = stacked([
  ...wings.flatMap((part) => [part, flip(part)]),
  { ink: [abdomen], edge: abdomen },
  { ink: [thorax], edge: thorax },
  { ink: [head], edge: head },
], PAPER);

export function ikedaChoBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [240, 0, 120]) {
    c.group(() => {
      for (const ink of inks) c.fill(motif, toPath(ink.map((loop) => loop.map((piece) => rotated(piece, -turn * DEG))), { k: 1 }), "evenodd");
    });
  }
}
