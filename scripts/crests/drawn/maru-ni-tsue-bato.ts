// 丸ニつえ鳩, frame 8, right page, third row, third cell from the right.
// The dove is measured in the cell's pixels: x across the cell, y down it. The staff stands on the upright line through the ring's centre.
import { RING_GAP } from "../../construct/builder.ts";
import type { Builder } from "../../construct/builder.ts";
import { DEG, bowedArc, carve, disc, seg, thickSeg } from "../../construct/compass.ts";
import type { Piece, Region, V } from "../../construct/compass.ts";
import { fillPart, layerParts } from "../library/layers.ts";

/** The middle of the staff across the cell, and the ring's centre down it. */
const AXIS = 159;
const MIDDLE = 166;
/** The wing's longest feather ends at the dove's farthest point from the ring's centre, 115.8 pixels away. */
const TIP: V = [258, 106];
const FARTHEST = Math.hypot(TIP[0] - AXIS, MIDDLE - TIP[1]);
/** The staff is 23.5 pixels wide; its top lies under the dove. */
const STAFF = 23.5;
const STAFF_TOP = 150;
const GAP = 3.8;
const LINE = 3;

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

/** Head and body as one part: from the beak's tip up the face, over the crown, down the nape and under the wing, then the belly, the breast and the chin. */
const outline = loop([
  [79, 118.5], [85, 112.5, 0.8], [85, 89, 3], [95, 79.5, 0.5], [119, 79.5, 2], [133, 89.5, 1], [146, 106, 1], [215, 128, 0.5],
  [218, 134, 3], [190, 154.5, 1], [160, 160.3, 2.5], [124, 153, 2], [111, 130, 1], [103.5, 120, -0.4],
]);

/** The white eye. */
const eye = disc(at([97, 91.5]), 3);

const body = carve([outline], [eye]);

/** The spread wing: its upper edge from the shoulder out to the first feather, the feathers' ends, and its lower edge back. Four white lines part its five feathers and run out through their ends. */
const wing = carve(
  [loop([[258, 106, 1.5], [247, 131, 1], [223, 141, 3], [141, 119.5, 1.5], [139, 98, 1.8], [165, 84, 4.7], [224, 86.5, 1]])],
  [line([190, 94], 52, -1), line([196, 104.5], 66, 7), line([182, 114], 75, 8), line([180, 123.5], 64, 11)],
);

/** A dove with a spread wing sits on a staff that stands on the standard ring. The dove lies over the staff and its wing over its body, with a white line round each. */
export const maruNiTsueBatoBuild = (c: Builder): void => {
  c.precision(3);
  const inner = c.ring("ring-medium");
  const k = (inner - RING_GAP) / FARTHEST;
  const half = (STAFF / 2) * k;
  const top = (MIDDLE - STAFF_TOP) * k;
  const foot = -(inner + 1.5);
  const staff: Region = [seg([-half, top], [half, top]), seg([half, top], [half, foot]), seg([half, foot], [-half, foot]), seg([-half, foot], [-half, top])];
  layerParts(c, () => {
    fillPart(c, "dove", [staff], { k: 1 });
    fillPart(c, "dove", body, { k }, GAP * k);
    fillPart(c, "dove", wing, { k }, GAP * k);
  });
};
