import type { Builder } from "../../construct/builder.ts";
import { carve, mirrored, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";

const band = "curled-band";
const flowers = "paulownia";
const white = 2;
const k = 0.985;

const both = (half: readonly Mark[]): Mark[] => [...half, ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse()];
/** Marks scaled by `size`, turned clockwise by `turn` degrees about their origin and moved to `to`. */
const placed = (marks: readonly Mark[], to: V, turn = 0, size = 1): Mark[] => {
  const [s, c] = [Math.sin((turn * Math.PI) / 180) * size, Math.cos((turn * Math.PI) / 180) * size];
  return marks.map(([x, y, corner]) => [to[0] + x * c + y * s, to[1] - x * s + y * c, corner]);
};

// The middle handle: its outer outline, and its opening with a round curl on either side of the top.
const outer = both([
  [0, 0, 1], [11, 9], [25, 12], [41.4, 6.4], [51, -10], [48.6, -31], [27.4, -46.6, 1], [22.6, -58.6], [13.4, -73], [0, -83.4],
]);
const opening = both([
  [0, -67.4], [6.8, -62], [13.4, -48.6], [17.2, -34.6, 1], [31.6, -29.6], [38, -17], [32.4, -3], [23, 0.8], [14.4, -3, 1], [20.6, -11.4], [12, -20.2], [1, -12.4, 1], [1, 6, 1],
]);
// A side handle, seen behind it on the right.
const sideOuter: Mark[] = [
  [42, -4, 1], [51, 9.4], [65.6, 14], [80.6, 6], [86.8, -14], [83, -33.4, 1], [89.6, -46], [91, -59], [80, -72.6], [59, -69], [20, -54, 1],
];
const sideOpening: Mark[] = [
  [63.6, 0.6, 1], [71.6, -6], [74.4, -18], [69.4, -33, 1], [75.6, -45], [76.4, -54], [68, -57.4], [48, -50.6], [28, -46.8, 1], [40, -8, 1], [51, -8.4], [59.6, -6],
];

// A flower with three pointed lobes: the broad one at the head of a stalk and the slimmer one at its sides.
const stem = 2.6;
const broad = both([[0, 25.4, 1], [6.8, 17, 1], [13.6, 18.2, 1], [11.6, 8.6], [stem, 0, 1]]);
const slim = both([[0, 36, 1], [5.8, 27.6, 1], [12.2, 28.4, 1], [9.4, 19.6], [3.6, 11.6], [stem, 0, 1]]);
const stalk = (x: number, low: number, high: number): Region => smoothRun([[x - stem, low, 1], [x - stem, high, 1], [x + stem, high, 1], [x + stem, low, 1]]);

const flip = (loops: readonly Region[]): Region[] => loops.map((loop) => loop.map(mirrored));
const spray: Part = { ink: carve([
  stalk(66.6, 5, 26), smoothRun(placed(broad, [66.6, 25])),
  ...[60, -60].map((turn) => smoothRun(placed(slim, [66.6, 8], turn, 0.88))),
], []) };
const upper: Part = { ink: carve([
  ...[54, -54].map((turn) => smoothRun(placed(slim, [0, 41], turn))),
  ...[65, -65].map((turn) => smoothRun(placed(slim, [0, 17], turn))),
], []) };
const head = smoothRun(placed(broad, [0, 58]));
const top: Part = { ink: carve([stalk(0, -8, 59), head], []) , edge: head };
const side: Part = { ink: carve([smoothRun(sideOuter)], [smoothRun(sideOpening)]), edge: smoothRun(sideOuter) };
const middle: Part = { ink: carve([smoothRun(outer)], [smoothRun(opening)]), edge: smoothRun(outer) };

export const kanGiriBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const placing = { k, at: [0, 0] as V };
  const [sprayInk, sideInk] = stacked([spray, side, middle], white);
  const [pairInk, topInk, middleInk] = stacked([upper, top, middle], white);
  c.group(() => {
    c.fill(band, toPath(middleInk, placing), "evenodd");
    c.fill(band, toPath(sideInk, placing), "evenodd");
    c.fill(band, toPath(flip(sideInk), placing), "evenodd");
    c.fill(flowers, toPath(carve([...pairInk, ...topInk], []), placing), "evenodd");
    c.fill(flowers, toPath(sprayInk, placing), "evenodd");
    c.fill(flowers, toPath(flip(sprayInk), placing), "evenodd");
  });
};
