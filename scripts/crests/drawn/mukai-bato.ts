// 向ひ鳩, frame 8, right page, fourth row, second cell from the right.
// One dove, the left one, is measured in the cell's pixels: x across the cell, y down it. The other is its mirror image.
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, carve, disc, thickSeg } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

/** The upright line between the two beaks, and the middle of the doves' height. */
const AXIS = 168.5;
const MIDDLE = 179;
/** The tips of the tails are the farthest points, 168.7 pixels from the middle. */
const K = 95 / Math.hypot(AXIS - 20, 259 - MIDDLE);
const GAP = 4.4;
const LINE = 3.4;

type Station = [x: number, y: number, bow?: number];
const at = ([x, y]: Station | V): V => [x - AXIS, MIDDLE - y];

/** The outline through the stations, clockwise, each side bowed by its first station's bow. A straight side is turned to the nearest whole degree. */
const loop = (given: Station[]): Region => {
  const stations = given.map((station): Station => [...station]);
  for (let i = 0; i < stations.length - 1; i += 1) {
    if ((stations[i][2] ?? 0) !== 0) continue;
    const [a, b] = [stations[i], stations[i + 1]];
    const far = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const lean = Math.round(Math.atan2(b[1] - a[1], b[0] - a[0]) / DEG) * DEG;
    stations[i + 1] = [a[0] + far * Math.cos(lean), a[1] + far * Math.sin(lean), b[2]];
  }

  return stations.map((station, i): Piece => bowedArc(at(station), at(stations[(i + 1) % stations.length]), station[2] ?? 0));
};

/** A straight white line from a point, so long, leaning by whole degrees down the cell. */
const line = (from: V, far: number, lean: number): Region =>
  thickSeg(at(from), at([from[0] + far * Math.cos(lean * DEG), from[1] + far * Math.sin(lean * DEG)]), LINE);

/** Head and body as one part: the nape, the round head, the beak, the throat, the full breast, the belly, and a side that lies under the wing. */
const outline = loop([
  [97, 143, 3], [90, 118, 7], [117, 94, 5.5], [143.5, 111, 0.8], [148, 119.5], [166, 124.5], [145, 127.5, -1.5], [138.5, 139, -1.5],
  [142, 152, 0.5], [157.5, 183, 3.5], [155, 205, 3], [134, 225, 1.5], [95, 229.3], [96, 199, 1],
]);

/** A white ring round the pupil. */
const eye = carve([disc(at([120, 119]), 8)], [disc(at([120, 119]), 3.5)]).flat();

const body = carve([outline], [eye]);

/** The folded wing: its shoulder, its rounded front, its lower edge out to the tip, and its upper edge back, fuller at the shoulder. Two white lines cross the shoulder and three run down the long feathers. */
const wing = carve(
  [loop([[95, 139, 4], [116, 163, 5], [97, 202, 4], [28, 217, 0.5], [63, 168, 4]])],
  [line([95, 149], 17, 53), line([86, 158], 29, 53), line([84.5, 166.5], 34.4, 140), line([91, 175], 39, 146), line([97.5, 183.5], 44, 150)],
);

/** The tail: four feathers parted by three white lines that run out through its end. Its root lies under the wing and the body. */
const tail = carve(
  [loop([[99, 222, 1], [72, 262], [21, 258.3], [70, 204, 1]])],
  [line([58.2, 230.1], 44, 130), line([69.9, 230.2], 44, 128), line([81.6, 230.3], 44, 126)],
);

/** A foot: a short leg under the belly and two toes. The second foot is the same, 28 pixels nearer the breast and 3 higher. */
const foot = (across: number, down: number): Region =>
  loop(([[100, 224], [106, 224], [107, 234], [114, 237.5], [112.5, 241], [104, 238.5], [98, 241.5], [95.5, 238], [101, 234.5, 0.3]] as Station[])
    .map(([x, y, bow]): Station => [x + across, y + down, bow]));

/** Two doves stand beak to beak, the one the mirror image of the other. The body lies over the tail and the wing over both, with a white line round each. */
export const mukaiBatoBuild = (c: Builder): void => {
  c.precision(3);
  layerParts(c, () => {
    for (const mirror of [false, true]) {
      const placing = { k: K, mirror };
      fillPart(c, "dove", tail, placing);
      fillPart(c, "dove", body, placing, GAP * K);
      fillPart(c, "dove", [foot(0, 0)], placing);
      fillPart(c, "dove", [foot(28, -3)], placing);
      fillPart(c, "dove", wing, placing, GAP * K);
    }
  });
};
