// 竹わ二かい松, frame 34 of the 1891 book. The six joints stand between the lengths of cane.
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, carve, disc, mirrored, moved, onCircle, reversedRun, rotated, thickArc, toPath } from "../../construct/compass.ts";
import type { Region, V } from "../../construct/compass.ts";
import { C0, R } from "../../construct/geo.ts";
import { smoothRun } from "../../construct/smooth-run.ts";
import type { Mark } from "../../construct/smooth-run.ts";
import { bambooJointGeometry } from "../library/bamboo-joint.ts";
import { clockwiseOutline } from "../library/layers.ts";
import { line, pair } from "./heart-tachibana.ts";

const white = 1.7;
const origin: V = [0, 0];
const half = (marks: Mark[]): Region => {
  const side = smoothRun(marks, false);
  return [...side, ...reversedRun(side.map(mirrored))];
};

function cane() {
  const { ink, clearance } = bambooJointGeometry(15.5, 2.5, white);
  const joint = (loop: Region, turn: number) => loop.map((p) => rotated(moved(rotated(p, Math.PI / 2), [0, 82]), -turn * DEG));
  const strip = thickArc(origin, 82, 24, 30 * DEG, 90 * DEG);
  const streak = (radius: number, start: number) => {
    const tip = onCircle(origin, radius, start * DEG);
    return [thickArc(origin, radius, white, 30 * DEG, start * DEG), disc(tip, white / 2)];
  };
  const sheath = (r: number) => {
    const point = onCircle(origin, r, 39 * DEG);
    const foot = onCircle(origin, r + 6, 30 * DEG);
    return line([point, foot], white);
  };
  const paper = [joint(clearance, 0), joint(clearance, 60), ...streak(78, 80), ...streak(86, 62), ...sheath(78), ...sheath(86)];
  return [joint(ink, 0), ...carve([strip], paper)].map(clockwiseOutline);
}

function curve(a: V, b: V, bow: number) {
  const arc = bowedArc(a, b, bow);
  if (arc.t !== "A") throw new Error("A needle needs a bow");
  return [thickArc(arc.c, arc.r, white, arc.a0, arc.a1), disc(a, white / 2), disc(b, white / 2)];
}

// The arch turns up into the last needle at each end.
function crown(edge: Mark[], needles: [V, V, number][], top: number, arch: Mark[]) {
  const seam = line([...arch.slice(1).reverse().map(([x, y]): Mark => [-x, y]), ...arch], white);
  const rib = line([[0, top], arch[0]], white);
  const cuts = pair(needles.flatMap(([a, b, bow]) => curve(a, b, bow)));
  return { body: half(edge), cuts: [...seam, ...rib, ...cuts] };
}

const upper = crown([
  [0, 61], [10, 59], [15, 55, 1], [26, 54], [36, 44, 1],
  [48, 40], [53, 31], [48, 24], [39, 22], [21, 26], [0, 30],
], [
  [[0, 51], [9, 55], -1.1],
  [[0, 46], [13, 52], -1.4],
  [[0, 41], [19, 51], -2.1],
  [[0, 37], [24, 48], -2.3],
  [[12, 35.3], [29, 46], -1.8],
  [[20, 33.3], [34, 42], -1.3],
  [[27, 30.3], [39, 39], -1.2],
  [[34, 25.9], [44, 36], -1.5],
], 56, [[0, 36.5], [21, 33], [39, 25], [46, 26], [49, 31]]);

const lower = crown([
  [0, 20], [11, 18], [17, 12, 1], [33, 11], [47, -2, 1],
  [57, -12], [58, -24], [50, -31], [39, -29], [20, -22], [0, -18],
], [
  [[0, 9], [9, 15], -1.5],
  [[0, 4], [13, 11], -1.8],
  [[0, -1], [20, 10], -2.8],
  [[0, -7], [26, 6], -3],
  [[0, -9.5], [33, 3], -3.4],
  [[9, -14], [41, -1], -2.3],
  [[17, -16.1], [46, -6], -1.9],
  [[24, -18.4], [50, -11], -1.7],
  [[32, -22.7], [53, -16], -1.7],
], 15, [[0, -13], [20, -17], [43, -27], [50, -28], [54, -23]]);

function bark(y: number) {
  return pair([
    ...curve([5, y - 2], [24, y - 8], -5),
    ...curve([11, y - 3], [18, y - 5], -1.6),
  ]);
}
const neck = half([
  [0, 34], [16, 32], [30, 25], [34, 22], [27, 16], [18, 14, 1], [10, 20], [0, 22],
]);
const trunk = half([
  [0, -17], [15, -19], [35, -29], [32, -35], [25, -39, 1], [28, -42], [29, -48, 1],
  [35, -53], [37, -58, 1], [20, -58, 1], [14, -52], [7, -58, 1], [0, -58, 1],
]);
const root = pair(curve([7, -51], [24, -51], 5));
const branch = smoothRun([
  [34, 20, 1], [43, 17], [56, 19, 1], [51, 14, 1], [58, 9, 1], [51, 9], [43, 12, 1], [31, 16, 1],
]);
const fork = line([[33, 19], [43, 14.5], [49, 14]], white);

export function takewaNiNikaiMatsuBuild(c: Builder): void {
  c.precision(2);
  c.guideCircle(C0, R);
  c.guideCircle(C0, 94);
  c.guideCircle(C0, 70);
  const bamboo = cane();
  for (const turn of [0, 60, 120, 180, 240, 300]) c.fill("bamboo", toPath(bamboo, { k: 1, turn }), "evenodd");
  const top = carve([upper.body, neck, ...pair([branch])], [...upper.cuts, ...bark(33), ...pair(fork)]);
  const bottom = carve([lower.body, trunk], [...lower.cuts, ...bark(-18), ...root]);
  for (const ink of [top, bottom]) c.fill("pine", toPath(ink.map(clockwiseOutline), { k: 1 }), "evenodd");
}
