// 茄子唐桐: three broad leaves under a stem with one flower and two buds, laid out like a paulownia. Measured from frame 29 of the 1891 crest book.
import type { Builder } from "../../construct/builder.ts";
import { DEG, carve, mirrored, onCircle, seg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";
import { both, line, pair } from "./heart-tachibana.ts";

// 1.6 print pixels to the unit, x from the middle leaf's axis; the leaves are the mean of the two printed sides.
const WHITE = 2.6;
const STEM = 3;
const SCALE = R / 106.2;

const FRONT: Mark[] = [[0, 10, 1], [11, 15], [24, 18.5], [35.5, 14.5], [41.5, 2], [41.5, -17], [37.5, -35], [28, -49.5, 1], [26, -58], [17, -68.5], [0, -84, 1]];
const FRONT_VEINS: Mark[][] = [
  [[0, -13], [14, -6], [36, 2]],
  [[14, -6], [22, 10]],
  [[14, -6], [33, -13]],
  [[0, -17], [13, -29], [32, -33]],
  [[13, -29], [26, -43]],
  [[13, -29], [19, -41], [21.4, -53.6]],
];
const SIDE: Mark[] = [
  [28, 0, 1], [33, 16], [43, 22], [55, 20, 1], [69, 24], [81, 18.5], [88, 7], [90.5, -16, 1], [96.5, -30], [97.5, -47, 1],
  [87, -49.5], [75, -48.5], [62, -43.5, 1], [49, -47], [36, -44], [28, -30, 1],
];
const SIDE_VEINS: Mark[][] = [
  [[42, -11], [52, -10], [64, -3], [80, 6]],
  [[64, -3], [71.5, 16]],
  [[64, -3], [81, -11]],
  [[42, -11], [60, -14], [72, -21], [91, -41]],
  [[72, -21], [89, -26]],
  [[72, -21], [78, -40]],
  [[52, -12], [53, -26], [50, -39]],
  [[53, -26], [61, -37]],
  [[51.5, -10], [52.5, 3], [59, 14]],
  [[52.5, 3], [49, 15]],
];

/** The five-pointed flower: its points on one circle and its notches on another, a short white line across the middle. */
const flower = (at: V, r: number, notch: number): Region => {
  const marks = Array.from({ length: 10 }, (_, i): V => onCircle(at, i % 2 === 0 ? r : notch, (90 + 36 * i) * DEG));
  return marks.map((mark, i) => seg(mark, marks[(i + 1) % 10]));
};

const TWIGS: Mark[][] = [
  [[0, 8], [-0.5, 25], [0, 42], [4.5, 54], [15, 65.5], [27, 74], [33, 82.5], [34, 93]],
  [[15, 66], [16.3, 76], [9.5, 88]],
  [[2.8, 50.5], [-0.9, 63]],
  [[0, 17], [6, 23], [15.5, 30]],
  [[-0.4, 14], [-12.6, 25.6]],
];
const BUDS: Mark[][] = [
  [[0.5, 58, 1], [1, 70], [-5, 78.5], [-11.5, 72], [-8, 63]],
  [[13, 28, 1], [15, 38], [25, 45], [34, 43], [32, 34], [23, 29]],
];
const TENDRILS: Mark[][] = [
  [[-47, 20], [-51, 29.5], [-64, 32], [-71, 38], [-79, 41.5], [-87, 38], [-86, 29]],
  [[-71, 38], [-62, 47], [-61.5, 58], [-70, 64], [-79, 59], [-79, 50], [-72, 47.5], [-68, 53.5]],
  [[-60.4, 52], [-54, 52], [-48.5, 47.5]],
  [[61, 18], [68, 26], [73, 36], [69, 45], [60, 46.5], [52, 41], [53, 32], [60, 29], [65.5, 34]],
  [[72.4, 32], [79, 34], [85.5, 31], [84, 25.6]],
];

export const nasuToGiriBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const front = both(FRONT);
  const side = smoothRun(SIDE);
  const veins = (runs: Mark[][]): Region[] => runs.flatMap((run) => line(run, WHITE));
  const leaves = stacked([
    { ink: carve([side], veins(SIDE_VEINS)) },
    { ink: carve([side.map(mirrored)], veins(SIDE_VEINS).map((loop) => loop.map(mirrored))) },
    { ink: carve([front], [...pair(veins(FRONT_VEINS)), ...line([[0, 4.5], [0, -72]], WHITE)]), edge: front },
  ], WHITE);
  const placing = { k: SCALE, at: [0, 6 * SCALE] as V };
  for (const leaf of leaves) c.fill("eggplant", toPath(leaf, placing), "evenodd");
  const ink = [...TWIGS, ...TENDRILS].flatMap((run) => line(run, STEM));
  const bloom = flower([-21.5, 38], 18.2, 10.3);
  c.fill("eggplant", toPath(carve([...ink, bloom, ...BUDS.map((bud) => smoothRun(bud))], line([[-26.5, 38], [-16.5, 38]], WHITE)), placing), "evenodd");
};
