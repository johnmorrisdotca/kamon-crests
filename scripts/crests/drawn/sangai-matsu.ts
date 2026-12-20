// 三がいまつ, frame 30, left page, third row, second cell from the right.
// Measurements are in the cell's pixels: x from each part's own upright axis, y down the cell, with the cell's middle at 168.5.
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, carve, inside, mirrored, reversedRun, seg, shortArc, thickArc, thickSeg } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

/** The farthest points, the lower points of the lower crown's twig ends, are 190.5 pixels from the middle of the cell. */
const K = 95 / 190.5;
const AXIS = 191;
const MIDDLE = 168.5;
const LINE = 4.5;
const GAP = 4;

type Station = [x: number, y: number, bow?: number];
const at = ([x, y]: Station | V): V => [x, MIDDLE - y];

/** The point as far from `a` as `b` is, in the nearest direction of a whole number of degrees, so that every ruled line leans by whole degrees. */
const squared = (a: V, b: V): V => {
  const far = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const lean = Math.round(Math.atan2(b[1] - a[1], b[0] - a[0]) / DEG) * DEG;

  return [a[0] + far * Math.cos(lean), a[1] + far * Math.sin(lean)];
};

/** A white line along a bowed or straight run. Its bow is taken to the nearest whole degree of turn, so that its square ends lean by whole degrees too. */
const cut = (a: V, b: V, bow: number, width = LINE): Region => {
  const to = squared(a, b);
  const half = Math.hypot(to[0] - a[0], to[1] - a[1]) / 2;
  const turn = Math.round((2 * Math.atan2(Math.abs(bow), half)) / DEG) * DEG;
  const edge = bowedArc(at(a), at(to), Math.sign(bow) * half * Math.tan(turn / 2));

  return edge.t === "A" ? thickArc(edge.c, edge.r, width, Math.min(edge.a0, edge.a1), Math.max(edge.a0, edge.a1)) : thickSeg(edge.a, edge.b, width);
};
const both = (sides: Region[]): Region[] => [...sides, ...sides.map((side) => side.map(mirrored))];

/** The arc about a point on the axis from the station on the axis to the one beside it. */
const onAxis = (top: Station, side: Station): Piece => {
  const [a, b] = [at(top), at(side)];
  const drop = a[1] - b[1];
  if (drop === 0) return seg(a, b);
  const radius = (b[0] ** 2 + drop ** 2) / (2 * drop);

  return shortArc({ c: [0, a[1] - radius], r: Math.abs(radius) }, a, b);
};

/** A half outline from the axis round to the axis, and its mirror image. A straight side is turned to the nearest whole degree. */
const outlineOf = (given: Station[]): Region => {
  const last = given.length - 1;
  const stations = given.map((station): Station => [...station]);
  for (let i = 1; i < last - 1; i += 1) {
    if ((stations[i][2] ?? 0) !== 0) continue;
    const [x, y] = squared([stations[i][0], stations[i][1]], [stations[i + 1][0], stations[i + 1][1]]);
    stations[i + 1] = [x, y, stations[i + 1][2]];
  }
  const half = stations.slice(0, -1).map((station, i): Piece => {
    if (i === 0) return onAxis(station, stations[1]);
    if (i === last - 1) return reversedRun([onAxis(stations[last], station)])[0];

    return bowedArc(at(station), at(stations[i + 1]), station[2] ?? 0);
  });

  return [...half, ...reversedRun(half.map(mirrored))];
};

type Crown = {
  axis: number;
  /** From the top on the axis: the shoulder, the lobe, the lobe's foot, the twig's two points with the notch between them, the heel, and the lip on the axis. */
  edge: Station[];
  rib: number;
  root: number;
  branch: { end: V; bow: number };
  needles: number;
  /** A bark mark a side in the lip under the branch, where the trunk shows between two crowns. */
  mark?: [V, V];
};

const crowns: Crown[] = [
  {
    axis: AXIS,
    edge: [[0, 10], [50, 15, 6], [85, 31, 6], [102, 52, 5], [97, 69, -2], [140, 76], [127, 80], [136, 88, 2], [88, 81], [0, 97]],
    rib: 18,
    root: 54,
    branch: { end: [88, 71], bow: 5 },
    needles: 7,
    mark: [[12, 68], [36, 76]],
  },
  {
    axis: 171,
    edge: [[0, 84], [46, 91, 6], [82, 104, 8], [122, 138, 6], [116, 170, -2], [156, 182], [142, 185], [151, 194, 2], [104, 182], [0, 182]],
    rib: 92,
    root: 148,
    branch: { end: [106, 171], bow: 6 },
    needles: 8,
    mark: [[14, 158], [38, 164]],
  },
  {
    axis: AXIS,
    edge: [[0, 172], [48, 179, 7], [96, 201, 8], [127, 240, 6], [110, 266, -2], [150, 280], [136, 283], [145, 292, 2], [98, 278], [0, 250]],
    rib: 180,
    root: 238,
    branch: { end: [100, 267], bow: 7 },
    needles: 8,
  },
];

/** A crown as ink: its outline with the rib, the branch and an even fan of needles left white. Each needle stops short of the edge. */
const crownInk = ({ edge, rib, root, branch, needles, mark }: Crown): Region[] => {
  const outline = outlineOf(edge);
  const base: V = [0, root];
  const fan = Array.from({ length: needles }, (_, i) => {
    const along = (i + 0.5) / needles;
    // The first needles leave the rib and the rest the branch, each leaning further out than the one before.
    const onRib = along < 0.3;
    const from: V = onRib
      ? [0, root - (0.3 - along) / 0.3 * (root - rib) * 0.55]
      : [(along - 0.3) / 0.7 * branch.end[0] * 0.92, root + (along - 0.3) / 0.7 * (branch.end[1] - root) * 0.92 - 3];
    const lean = (32 + 30 * along) * DEG;
    const step: V = [Math.sin(lean), -Math.cos(lean)];
    let reach = 8;
    while (inside(outline, at([from[0] + step[0] * (reach + 9), from[1] + step[1] * (reach + 9)]))) reach += 1;
    const to: V = [from[0] + step[0] * reach, from[1] + step[1] * reach];

    return reach < 16 ? [] : cut([from[0] + step[0] * 3, from[1] + step[1] * 3], to, -1.5, GAP);
  }).filter((needle) => needle.length > 0);

  const marks = mark === undefined ? [] : [cut(mark[0], mark[1], -3, GAP)];

  return carve([outline], [cut([0, rib], [0, root + 1], 0), ...both([cut(base, branch.end, branch.bow), ...fan, ...marks])]);
};

/** The foot of the trunk under the lower crown: a neck, a broad flare, two round arches cut into the base and two bark marks a side. */
const foot = carve(
  [outlineOf([[0, 244], [66, 262, 0], [52, 279, -4], [78, 296, 2], [84, 312, 0], [84, 327, 0], [50, 327, -13], [15, 327], [0, 327]])],
  both([cut([14, 293], [46, 292], 5, GAP), cut([11, 305], [50, 304], 6, GAP)]),
);

/** Three crowns on one trunk, each with a forked twig end at either side; the middle crown stands 20 pixels to the left, as printed. */
export const sangaiMatsuBuild = (c: Builder): void => {
  c.precision(3);
  layerParts(c, () => {
    fillPart(c, "pine", foot, { k: K });
    for (const crown of crowns) fillPart(c, "pine", crownInk(crown), { k: K, at: [(crown.axis - AXIS) * K, 0] }, GAP * K);
  });
};
