// 銀杏崩し祇園守（四筋）, frame 35 of the 1891 crest book. Four ginkgo leaves around the crossed strips.
import type { Builder } from "../../construct/builder.ts";
import { arcTo, carve, DEG, disc, onCircle, rotated, seg, thickArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun, stacked } from "../../construct/smooth-run.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { both, line, pair } from "./heart-tachibana.ts";
import { mirroredParts, solid } from "./solid-parts.ts";

const crown = smoothRun([[-61, 62], [-48, 78], [-21, 89], [4, 93], [31, 89], [52, 77], [61, 62], [53, 48], [32, 38], [0, 32], [-26, 36], [-52, 44]]);
const secondVeinEnd = 114 * DEG;
const secondVeinCentre: V = [0, -23];
const curlRadius = 5;
const curlCentre = onCircle(secondVeinCentre, 92 - curlRadius, secondVeinEnd);
const crownVeins = [
  ...[80, 58, 47].map((y) => thickArc([0, y - 92], 92, 1.9, 58 * DEG, 120 * DEG)),
  thickArc(secondVeinCentre, 92, 1.9, 58 * DEG, secondVeinEnd),
  thickArc(curlCentre, curlRadius, 1.9, -55 * DEG, 235 * DEG),
];
const foot = both([[0, -18, 1], [16, -32], [20, -48], [29, -61], [51, -73, 1], [39, -80], [32, -82, 1], [26, -87], [17, -87, 1], [10, -92], [0, -96]]);
const footVeins = [
  ...pair(line([[0, -19, 1], [4, -48], [4, -74], [0, -92, 1]], 1.8)),
  ...pair(line([[30, -84, 1], [26, -79], [29, -77], [32, -79], [30, -82]], 1.8)),
];
const wing = smoothRun([
  [43, 20], [61, 32], [70, 47], [72, 56, 1], [79, 49], [81, 41, 1], [87, 37], [89, 33], [87, 29, 1],
  [92, 22], [90, 14, 1], [95, 7], [96, -2], [92, -8, 1], [95, -16], [92, -25], [87, -28, 1],
  [82, -41], [71, -56, 1], [70, -43], [62, -29], [50, -18], [41, -14],
]);
const curls = [
  ...line([[88, 31, 1], [79, 31], [76, 27], [81, 24], [88, 26]], 1.9),
  ...line([[86, -28, 1], [82, -22], [76, -20], [74, -26], [79, -30], [83, -31]], 1.9),
];
const right = [
  ...curls,
  ...line([[45, 3, 1], [63, 3], [80, 3]], 1.9),
  ...line([[45, 6, 1], [62, 11], [73, 21]], 1.9),
  ...line([[45, 14, 1], [60, 22], [72, 35]], 1.9),
  ...line([[45, -3, 1], [65, -10], [76, -18]], 1.9),
  ...line([[45, -10, 1], [60, -20], [69, -33]], 1.9),
];
const left = [
  ...curls,
  ...line([[45, 3, 1], [63, 3], [80, 3]], 1.9),
  ...line([[45, 10, 1], [61, 17], [72, 30]], 1.9),
  ...line([[45, -4, 1], [61, -12], [72, -30]], 1.9),
];
const baton: Region = [
  arcTo({ c: [0, 55], r: 14 }, [-14, 55], [14, 55], false), seg([14, 55], [13, -52]),
  seg([13, -52], [-13, -52]), seg([-13, -52], [-14, 55]),
];
const cap = line([[-16, 54, 1], [16, 54, 1]], 1.8);

export function yosujiIchoKuzushiGionMamoriBuild(c: Builder): void {
  c.precision(3);
  c.guideCircle(C0, R);
  const ring = carve([disc([0, 0], 51)], [disc([0, 0], 35)]);
  const leaves = [solid(crown, crownVeins), solid(wing, right), ...mirroredParts([solid(wing, left)]), solid(foot, footVeins)];
  const turn = (loop: Region, angle: number): Region => loop.map((piece) => rotated(piece, angle * DEG));
  const front = solid(turn(baton, -45), cap.map((loop) => turn(loop, -45)));
  const behind = solid(turn(baton, 45), cap.map((loop) => turn(loop, 45)));
  const band = { ink: ring, edge: disc([0, 0], 51) };
  const upper = stacked([...leaves.slice(0, 3), band, behind, front], 2.2);
  const lower = stacked([leaves[3], behind, front], 2.2)[0];
  const lowerArc = thickArc([0, 0], 43, 20, 235 * DEG, 305 * DEG);
  const amulet = stacked([{ ink: carve(ring, [lowerArc]) }, leaves[3], behind, front], 1.8);
  for (const loops of [amulet[0], ...amulet.slice(2)]) c.fill("gion-amulet", toPath(loops.map(clockwiseOutline), { k: 1 }), "evenodd");
  for (const loops of [...upper.slice(0, 3), lower]) c.fill("ginkgo", toPath(loops.map(clockwiseOutline), { k: 1 }), "evenodd");
}
