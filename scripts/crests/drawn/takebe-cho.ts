// 建部蝶 from frame 34 R r4c1. Marks are quarter pixels of the frame from the crest's middle: across from the bodies' line, and up from the line between the two butterflies, each the mean of the four printed quarters.
import type { Builder } from "../../construct/builder.ts";
import { carve, disc, mirrored, rotated, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked, stripRun } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";
import { PAPER } from "../library/part.ts";

const motif = "butterfly";
const k = 0.155;
const p = (x: number, y: number): V => [x * k, y * k];
const place = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]) => [...p(x, y), corner]);
const shape = (marks: readonly Mark[]): Region => smoothRun(place(marks));
const line = (marks: readonly Mark[], width = PAPER): Region[] => stripRun(place(marks), width);
const both = (half: readonly Mark[]): Region => shape([
  ...half,
  ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse(),
]);

const hindwing = shape([
  [292, 305, 1], [258, 350], [206, 369, 1], [176, 415], [118, 442, 1], [72, 492], [0, 512, 1], [0, 280, 1], [280, 280, 1],
]);
const hindInk = carve([hindwing], [
  ...line([[20, 333, 1], [100, 328], [172, 334, 1]]),
  ...line([[20, 354, 1], [80, 360], [138, 374, 1]]),
  ...line([[20, 374, 1], [64, 386], [106, 406, 1]]),
  ...line([[16, 392, 1], [50, 410], [82, 434, 1]]),
  ...line([[10, 412, 1], [38, 434], [58, 464, 1]]),
]);
const forewing = shape([
  [608, 4, 1], [574, 64], [521, 98, 1], [492, 165], [422, 204, 1], [382, 252], [292, 305, 1], [200, 293], [60, 292], [0, 292, 1],
  [0, 112, 1], [110, 108], [206, 72], [330, 32], [440, 9], [520, 4, 1],
]);
const rings = [[446, 107], [338, 216]] as const;
const foreInk = [
  ...carve([forewing], [
    ...line([[300, 36, 1], [274, 106], [248, 136, 1], [216, 190], [198, 232, 1], [180, 300, 1]]),
    ...line([[336, 24, 1], [308, 104], [280, 136, 1], [246, 192], [228, 232, 1], [208, 300, 1]]),
    ...line([[30, 268, 1], [160, 252, 1]]),
    ...line([[30, 242, 1], [176, 214, 1]]),
    ...line([[30, 211, 1], [196, 176, 1]]),
    ...line([[30, 181, 1], [218, 143, 1]]),
    ...line([[30, 153, 1], [242, 106, 1]]),
    ...rings.flatMap(([x, y]) => [
      disc(p(x, y), 3.7),
      ...line([[x - 54, y + 26, 1], [x - 47, y - 2], [x - 34, y - 28, 1]]),
      ...line([[x - 84, y + 22, 1], [x - 77, y - 2], [x - 65, y - 25, 1]]),
    ]),
  ]),
  ...rings.map(([x, y]) => disc(p(x, y), 3.7 - PAPER)),
];
const eye = p(84, 77);
const feeler = carve([
  disc(eye, 4.5),
  ...line([[96, 62, 1], [144, 32], [188, 4], [226, -26], [262, -62, 1]], 2.7),
], [disc(eye, 3.1)]);
const abdomen = both([[0, 280, 1], [32, 280, 1], [38, 350], [26, 440], [0, 512, 1]]);
const thorax = both([[0, 144, 1], [48, 144, 1], [50, 200], [36, 260], [0, 322, 1]]);
const collar = both([[0, 94, 1], [42, 94, 1], [42, 126], [0, 138]]);
const head = disc(p(0, 67), 7.1);

const flip = (part: Part): Part => ({ ink: part.ink.map((loop) => loop.map(mirrored)), edge: part.edge?.map(mirrored) });
const side: Part[] = [
  { ink: hindInk, edge: hindwing },
  { ink: foreInk, edge: forewing },
  { ink: [...feeler, disc(eye, 1.6)], edge: disc(eye, 4.5) },
];
const inks = stacked([
  ...side.flatMap((part) => [part, flip(part)]),
  { ink: carve([abdomen], line([[-17, 300, 1], [-16, 380], [0, 470, 1], [16, 380], [17, 300, 1]])), edge: abdomen },
  { ink: carve([thorax], line([[-24, 130, 1], [-20, 220], [0, 290, 1], [20, 220], [24, 130, 1]])), edge: thorax },
  { ink: [collar], edge: collar },
  { ink: [head], edge: head },
], PAPER);

export function takebeChoBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  for (const turn of [0, Math.PI]) {
    c.group(() => {
      for (const ink of inks) c.fill(motif, toPath(ink.map((loop) => loop.map((piece) => rotated(piece, turn))), { k: 1 }), "evenodd");
    });
  }
}
