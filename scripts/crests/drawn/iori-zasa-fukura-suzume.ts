import type { Builder } from "../../construct/builder.ts";
import { DEG, arcA, carve, disc, mirrored, onCircle, thickArc, thickSeg, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked, stripRun } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";

const white = 2;
const placing = { k: 1, at: [0, 0] as V };
const flip = (loops: readonly Region[]): Region[] => loops.map((loop) => loop.map(mirrored));
const both = (half: readonly Mark[]): Mark[] => [...half, ...half.filter(([x]) => x !== 0).map(([x, y, corner]): Mark => [-x, y, corner]).reverse()];
/** A white line with round ends. */
const vein = (marks: readonly Mark[], width: number): Region[] => [...stripRun(marks, width), ...[marks[0], marks[marks.length - 1]].map(([x, y]) => disc([x, y], width / 2))];

// The roof: five bamboo leaves under two straight slopes, the middle one in front and the outer two at the back.
const peak: V = [0, 80];
const eave: V = [95.5, 6];
const slope = (x: number): Mark => [x, peak[1] + ((eave[1] - peak[1]) * x) / eave[0], 1];
const leaves: Part[] = [
  [slope(28), slope(eave[0]), [84, 6.4], [70, 8.2], [58, 13], [44, 21.6], [36, 27, 1]] as Mark[],
  [slope(10), slope(33), [38, 43], [41.6, 27], [43.2, 5, 1], [35, 7.2], [25, 15.4], [15, 28], [8, 42, 1]] as Mark[],
  both([[...peak, 1], slope(13.8), [14.8, 49], [13.2, 28], [6.6, 9], [0, -5.6, 1]]),
].map((marks) => ({ ink: [smoothRun(marks)], edge: smoothRun(marks) }));
const veins: Region[][] = [
  vein([[34, 41, 1], [52, 31], [68, 20.4], [83.6, 11.4, 1]], 2.2),
  vein([[19.8, 53.6, 1], [24, 42.6], [31, 25.6], [40, 10, 1]], 2.2),
  vein([[0, 73, 1], [0, 4, 1]], 2.2),
];
// A post: a bamboo stem with one joint, and its cut foot.
const post = smoothRun([
  [53.4, 26, 1], [53.4, 4], [57, -14], [57, -26], [55.4, -35, 1], [58.6, -47], [58.6, -66], [57, -80, 1],
  [65, -81.6], [73, -80, 1], [72, -64], [72, -47], [73.6, -36, 1], [70.6, -22], [68.8, -4], [69, 20, 1],
]);
const joints = [...stripRun([[52, -36.6, 1], [64.5, -33.6], [77, -37.4, 1]], white), ...stripRun([[54, -76.2, 1], [65, -75.2], [76, -76.2, 1]], white)];

// The sparrow: a round fan of wings and tail with a round belly in front, the head marked by its crown, eyes and beak.
const middle: V = [0, -61.5];
const fan = 50;
const tip = -20;
const under: Mark[] = [[18.4, -71.6], [22.4, -64.4, 1], [35.6, -69.6], [...onCircle(middle, fan, tip * DEG), 1]];
const bird: Region = [
  arcA(middle, fan, tip * DEG, (180 - tip) * DEG),
  ...smoothRun([...under.map(([x, y, corner]): Mark => [-x, y, corner]).reverse(), [0, -80.6], ...under], false),
];
const feathers = [-7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].map((n) => thickSeg(onCircle(middle, 34, (90 - 13.7 * n) * DEG), onCircle(middle, fan + 4, (90 - 13.7 * n) * DEG), white));
const crown = thickArc([0, -62.4], 14.6, white, 0, Math.PI);
const face = [
  ...[-1, 1].flatMap((s) => [thickSeg([s * 4.4, -60.4], [s * 8.2, -60.4], 2.8), disc([s * 4.4, -60.4], 1.4), disc([s * 8.2, -60.4], 1.4)]),
  ...vein([[-3.4, -66, 1], [0, -75, 1], [3.4, -66, 1]], white),
];

export const ioriZasaFukuraSuzumeBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const [outer, inner, front] = stacked(leaves, white).map((ink, i) => carve(ink, veins[i]));
  const [stem] = stacked([{ ink: [post] }, leaves[0]], white);
  const posts = carve(stem, joints);
  c.group(() => {
    c.fill("sparrow", toPath(carve([bird], [...feathers, crown, ...face]), placing), "evenodd");
    c.fill("bamboo-grass", toPath(front, placing), "evenodd");
    for (const leaf of [inner, outer]) c.fill("bamboo-grass", toPath([...leaf, ...flip(leaf)], placing), "evenodd");
    c.fill("frame", toPath([...posts, ...flip(posts)], placing), "evenodd");
  });
};
