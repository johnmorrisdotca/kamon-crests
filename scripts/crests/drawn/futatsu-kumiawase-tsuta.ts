import type { Builder } from "../../construct/builder.ts";
import { disc, mirrored, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { stacked, stripRun } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { solid } from "./solid-parts.ts";
import { both } from "./heart-tachibana.ts";

const leaf = both([
  [0, 93, 1], [12, 96], [21, 94], [32, 85, 1], [48, 82], [61, 70, 1],
  [73, 62], [80, 47], [82, 32, 1], [89, 23], [91, 10], [89, 0, 1],
  [91, -12], [89, -23], [82, -33, 1], [80, -46], [72, -60], [61, -68, 1],
  [54, -78], [43, -84], [34, -85, 1], [22, -94], [12, -96], [0, -93, 1],
]);
const middle = both([
  [0, 93, 1], [8, 85], [10, 74], [9, 65, 1], [14, 52], [12, 42], [8, 36, 1],
  [11, 28], [12, 16, 1], [18, 8], [19, 0], [17, -10], [12, -16, 1],
  [12, -27], [8, -37, 1], [14, -45], [15, -55], [10, -65, 1], [8, -77], [0, -93, 1],
]);
const w = 2;
const hub: V = [51, 0];
const seams = [
  ...stripRun([[60, 73], [64, 52], [61, 28], [53, 3]], w),
  ...stripRun([[53, -4], [62, -31], [64, -52], [60, -72]], w),
  ...stripRun([[52, 2], [38, 18], [23, 29], [8, 36]], w),
  ...stripRun([[52, -2], [39, -18], [25, -30], [8, -37]], w),
  disc(hub, 11),
];

export const futatsuKumiawaseTsutaBuild = (c: Builder): void => {
  c.precision(3);
  c.guideCircle(C0, R);
  const bothSides = (loops: Region[]): Region[] => [...loops, ...loops.map((loop) => loop.map(mirrored))];
  const parts = stacked([solid(leaf, bothSides(seams)), solid(middle)], w);
  for (const loops of parts) c.fill("ivy", toPath(loops.map(clockwiseOutline), { k: 1 }), "evenodd");
  for (const joint of bothSides([disc(hub, 9)])) c.fill("ivy", toPath([clockwiseOutline(joint)], { k: 1 }));
};
