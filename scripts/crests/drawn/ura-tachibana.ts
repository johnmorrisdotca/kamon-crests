// うらたちばな, frame 20, left page, fourth row, second cell from the right.
// Measurements are in the cell's pixels: x from the upright axis at 170, y down the cell, with the crest's middle at 147.
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, mirrored, reversedRun } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

/** The farthest points, the tips of the side leaves, the lower leaves' corners and the stem's foot, are 163.5 pixels from the middle. */
const K = 95 / 163.5;
const MIDDLE = 147;
const GAP = 4;

type Station = [x: number, y: number, bow?: number];
const at = ([x, y]: Station): V => [x, MIDDLE - y];

/** The outline through the stations, clockwise, each side bowed by its first station's bow. A straight side is turned to the nearest whole degree. */
const sides = (given: Station[], closed: boolean): Piece[] => {
  const stations = given.map((station): Station => [...station]);
  const count = closed ? stations.length : stations.length - 1;
  for (let i = 0; i < count; i += 1) {
    if ((stations[i][2] ?? 0) !== 0) continue;
    const j = (i + 1) % stations.length;
    const [a, b] = [stations[i], stations[j]];
    const far = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const lean = Math.round(Math.atan2(b[1] - a[1], b[0] - a[0]) / DEG) * DEG;
    // The closing side moves its own start; a side that ends on the axis keeps its end there.
    if (j === 0) stations[i] = [b[0] - far * Math.cos(lean), b[1] - far * Math.sin(lean), a[2]];
    else if (!closed && j === stations.length - 1) stations[j] = [b[0], a[1] + (b[0] - a[0]) * Math.tan(lean), b[2]];
    else stations[j] = [a[0] + far * Math.cos(lean), a[1] + far * Math.sin(lean), b[2]];
  }

  return Array.from({ length: count }, (_, i) => bowedArc(at(stations[i]), at(stations[(i + 1) % stations.length]), stations[i][2] ?? 0));
};

/** A part that lies across the axis: its right half from the axis round to the axis, and the mirror image. */
const across = (half: Station[]): Region => {
  const right = sides(half, false);

  return [...right, ...reversedRun(right.map(mirrored))];
};
/** The pointed leaf behind the top of the fruit; from its foot down it lies under the fruit. */
const topLeaf = across([[0, 11, 6], [50, 62, 1.5], [53, 76], [40, 100], [0, 100]]);

/** The leaf at the right behind the fruit: its upper edge, its tip and its bowed lower edge; the rest lies under the fruit. */
const sideLeaf = sides([[70, 84, 8], [148.5, 78.5, 15], [88, 155]], true);

/** The fruit from behind: a notch between two round shoulders, full sides, and a neck that runs down into the calyx. */
const fruit = across([[0, 98, 5], [42.5, 75, 3], [77.5, 83, 5.5], [101.5, 125, 2], [95, 158, 10], [18, 214], [18, 262], [0, 262]]);

/** The calyx and stem: a notch between two lobes, a sepal standing at either side of the fruit's neck, and a stem that flares up from a square foot. */
const calyx = across([[0, 260, 2], [18, 240], [18, 209], [34, 209], [58, 247, -8], [27.5, 292], [27.5, 308], [0, 308]]);

/** The lower leaf at the right, in front: its tip lies over the fruit, its outer edge is full and its inner edge hollow, and its base is cut straight. */
const lowerLeaf = sides([[76.5, 146, 8], [110, 215, 2], [108.5, 269, -2], [52.5, 248], [28.5, 210, -8]], true);

/** The back of a tachibana fruit with five plain leaves and its stem, each half the mirror image of the other. */
export const uraTachibanaBuild = (c: Builder): void => {
  c.precision(3);
  layerParts(c, () => {
    fillPart(c, "tachibana", [topLeaf], { k: K });
    for (const mirror of [false, true]) fillPart(c, "tachibana", [sideLeaf], { k: K, mirror });
    fillPart(c, "tachibana", [fruit], { k: K }, GAP * K);
    fillPart(c, "tachibana", [calyx], { k: K }, GAP * K);
    for (const mirror of [false, true]) fillPart(c, "tachibana", [lowerLeaf], { k: K, mirror }, GAP * K);
  });
};
