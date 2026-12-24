// 立ち橘: a little tachibana tree with three fruits, each with its leaves, on a trunk that spreads at the foot. Measured from frame 25 of
// the 1891 crest book; each side is the mean of the two printed ones.
import type { Builder } from "../../construct/builder.ts";
import { carve, mirrored, toPath } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import type { Mark, Part } from "../../construct/smooth-run.ts";
import { both, line } from "./heart-tachibana.ts";

const motif = "tachibana";
const W = 2;
const flip = (marks: readonly Mark[]): Mark[] => marks.map(([x, y, corner]): Mark => [-x, y, corner]);
const sides = (parts: Part[]): Part[] => parts.flatMap(({ ink, edge }) => [{ ink, edge }, { ink: ink.map((loop) => loop.map(mirrored)), edge: edge?.map(mirrored) }]);

const FACE: Mark[] = [[0, 47.3, 1], [7, 41.4], [14, 35.2], [20.4, 28.4], [25.2, 20.4], [26.8, 12], [24.8, 4.8], [20, 0.2], [13.4, -1.4], [7, -0.2], [0, 1.2]];
const MIDDLE: Mark[] = [[5.2, 31, 1], [6.4, 22], [6.2, 13], [4.2, 8.4], [0, 6.6]];
const OUTER: Mark[] = [[17.2, 23.6, 1], [17.6, 14], [14.4, 8.4], [9.6, 7], [5.6, 10, 1]];
const BUD: Mark[] = [[0, -1.6], [3.4, -1.9], [5.9, -4.2], [4.2, -8.1], [0, -9.6]];
const mirror = (half: Mark[]): Mark[] => [...half, ...flip(half.filter(([x]) => x !== 0)).reverse()];

/** A fruit `size` large with the small bud at its foot, its foot at `x`, `y` and its tip turned `turn` degrees clockwise from the top. */
const fruit = (size: number, x: number, y: number, turn: number): Part[] => {
  const [cos, sin] = [Math.cos((turn * Math.PI) / 180) * size, Math.sin((turn * Math.PI) / 180) * size];
  const at = (marks: readonly Mark[]): Mark[] => marks.map(([u, v, corner]): Mark => [x + u * cos + v * sin, y - u * sin + v * cos, corner]);
  const face = smoothRun(at(mirror(FACE)));
  const bud = smoothRun(at(mirror(BUD)));
  return [{ ink: [bud], edge: bud }, { ink: carve([face], [line(at(mirror(MIDDLE)), W), line(at(OUTER), W), line(at(flip(OUTER)), W)].flat()), edge: face }];
};
const leaf = (edge: Mark[], ...rib: Mark[]): Part => {
  const outline = smoothRun(edge);
  return { ink: carve([outline], line(rib, W)), edge: outline };
};

const tree = both([
  [0, 40, 1], [3.8, 40, 1], [3.8, -29, 1], [10.8, -17.5], [19.6, -3, 1], [25, -8, 1], [19, -19], [15.8, -32], [15.2, -43], [16.8, -53], [20.6, -62.6], [26.4, -71.6], [33, -80], [39, -87.6, 1], [0, -87.6, 1],
]);
const stalk = both([[0, 56, 1], [17.4, 56, 1], [16.6, 45], [13, 36.6], [7.6, 29.6], [0, 24, 1]]);
const hanging: Part = { ink: carve([stalk], line([[0, 60, 1], [0, 28, 1]], W)), edge: stalk };
const inward = leaf([[17, -4, 1], [22.4, 5], [29.6, 11.4], [39, 15.4, 1], [50, -2, 1], [40, -19, 1], [32.4, -16.6], [25, -11]], [19.6, -4, 1], [28, -3], [44, -2.5, 1]);
const above = leaf([[42.6, 42.2, 1], [52, 37.8], [59.8, 31.2], [64.8, 22.8], [66, 14, 1], [50, 0, 1], [44, 10, 1], [38.2, 15.4, 1], [37.4, 24], [39.2, 32.6]], [44, 37, 1], [46.6, 30], [50.4, 18, 1]);
const below = leaf([[45, -49.6, 1], [54.4, -42.6], [62, -34.6], [65.8, -26], [65, -15, 1], [50, 0, 1], [44, -12, 1], [38.8, -16.4, 1], [36.6, -24], [38, -34.6], [41, -42.4]], [45.8, -45, 1], [48, -36], [51, -24, 1]);
const shoulder = leaf([[43.4, 41, 1], [42.4, 53.6], [38.6, 62], [33, 68.4], [25, 71, 1], [10, 60, 1], [17, 47, 1], [28, 44]], [40.4, 46.4, 1], [33, 51.6], [22, 58, 1]);

export const tachiTachibanaBuild = (c: Builder): void => {
  c.precision(4);
  c.guideCircle(C0, R);
  c.group(() => {
    const [trunk] = stacked([{ ink: carve([tree], line([[0, -29, 1], [0, -96, 1]], W)), edge: tree }, hanging, ...sides([inward])], W);
    const side = stacked([inward, above, below, ...fruit(0.88, 40.4, -2.5, 84.5)], W);
    const top = stacked([...sides([shoulder]), hanging, ...fruit(1, 0, 48.7, 0)], W);
    for (const loops of [trunk, ...side, ...side.map((ink) => ink.map((loop) => loop.map(mirrored))), ...top]) c.fill(motif, toPath(loops, { k: 1 }), "evenodd");
  });
};
