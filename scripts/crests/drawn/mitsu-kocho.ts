// 三つ小蝶 from frame 34 R r4c4. Marks are quarter pixels of the frame from the crest's middle, for the lower butterfly.
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, disc, mirrored, rotated, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked, stripRun } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";
import { PAPER } from "../library/part.ts";

const motif = "butterfly";
const k = 0.155;
const p = (x: number, y: number): V => [x * k, -y * k];
const place = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]) => [...p(x, y), corner]);
const shape = (marks: readonly Mark[]): Region => smoothRun(place(marks));
const both = (half: readonly Mark[]): Region => shape([
  ...half,
  ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse(),
]);

const hindwing = shape([
  [0, 478, 1], [60, 488], [150, 505], [246, 541, 1], [186, 562], [137, 597, 1], [90, 566], [30, 548, 1], [0, 548, 1],
]);
const forewing = shape([
  [0, 352, 1], [110, 350], [250, 334], [380, 322], [506, 314, 1], [418, 400], [345, 503, 1], [260, 483], [160, 472], [50, 470], [0, 470, 1],
]);
const eye = p(66, 342);
const feeler = carve([
  disc(eye, 4.3),
  ...stripRun(place([[66, 330, 1], [146, 304], [220, 252], [252, 196], [230, 164], [204, 170], [196, 196, 1]]), 2.7),
  disc(p(196, 196), 1.35),
], [disc(eye, 2)]);
const abdomen = both([[0, 388, 1], [30, 388, 1], [50, 424], [50, 478], [36, 532], [0, 582, 1]]);
const head = both([[0, 288], [32, 300], [38, 340], [34, 392, 1], [0, 398]]);

const flip = (part: Part): Part => ({ ink: part.ink.map((loop) => loop.map(mirrored)), edge: part.edge?.map(mirrored) });
const wings: Part[] = [
  { ink: [hindwing], edge: hindwing },
  { ink: [forewing], edge: forewing },
  { ink: feeler, edge: disc(eye, 4.3) },
];
const inks = stacked([
  ...wings.flatMap((part) => [part, flip(part)]),
  { ink: carve([abdomen], stripRun(place([[0, 380, 1], [0, 526, 1]]), PAPER)), edge: abdomen },
  { ink: [head], edge: head },
], PAPER);

export function mitsuKochoBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [240, 0, 120]) {
    c.group(() => {
      for (const ink of inks) c.fill(motif, toPath(ink.map((loop) => loop.map((piece) => rotated(piece, -turn * DEG))), { k: 1 }), "evenodd");
    });
  }
}
